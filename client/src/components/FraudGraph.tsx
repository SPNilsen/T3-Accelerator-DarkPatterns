/*
 * FraudGraph — WebGL force-directed graph visualization
 * Styled as NVIDIA Omniverse-inspired HUD
 * Design: Insurance/Fraud vertical, Cinematic Ops Center
 *
 * Phases:
 *   0 = INTRO (not shown)
 *   1 = NOMINAL — diffuse galaxy, all nodes calm
 *   2 = TRIGGER — community detection runs, 7 amber clusters emerge, zoom Cluster 4
 *   3 = AGENT   — graph stays zoomed, NIM panel overlaid
 *   4 = COMMS   — graph fades to background
 *   5 = RESOLVE — pull back, all 7 clusters visible
 *   6 = OUTCOME — hidden
 */
import { useEffect, useRef } from "react";
import * as THREE from "three";

interface FraudGraphProps {
  phase: number;
}

// ---- Data model ----
const NODE_TYPES = {
  claimant: { color: 0x3b82f6, label: "Claimant" },
  attorney: { color: 0xf97316, label: "Attorney" },
  bodyshop: { color: 0x22c55e, label: "Body Shop" },
  medical:  { color: 0xef4444, label: "Medical Provider" },
  phone:    { color: 0xe2e8f0, label: "Phone / Address" },
  witness:  { color: 0xa78bfa, label: "Witness" },
};

type NodeType = keyof typeof NODE_TYPES;

interface GraphNode {
  id: number;
  type: NodeType;
  cluster: number; // 0 = legitimate, 1-7 = fraud ring
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  targetX: number; targetY: number; targetZ: number;
}

interface GraphEdge {
  a: number;
  b: number;
  cluster: number;
}

function buildGraph(): { nodes: GraphNode[]; edges: GraphEdge[] } {
  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];
  let id = 0;

  const rng = (seed: number) => {
    let s = seed;
    return () => { s = (s * 16807 + 0) % 2147483647; return (s - 1) / 2147483646; };
  };
  const r = rng(42);

  // 7 fraud ring clusters
  const ringConfigs = [
    { size: 47, cx: 0,    cy: 0,   cz: 0   }, // Cluster 4 — Operation Whiplash (hero)
    { size: 38, cx: 4.5,  cy: 1,   cz: -2  },
    { size: 32, cx: -4,   cy: 0.5, cz: 3   },
    { size: 29, cx: 3,    cy: -2,  cz: 4   },
    { size: 25, cx: -3.5, cy: 2,   cz: -4  },
    { size: 22, cx: 5,    cy: -1,  cz: 1   },
    { size: 19, cx: -5,   cy: -1,  cz: -1  },
  ];

  const ringTypes: NodeType[] = ["claimant","claimant","claimant","attorney","bodyshop","medical","phone","witness"];

  ringConfigs.forEach((cfg, ringIdx) => {
    const baseId = id;
    for (let i = 0; i < cfg.size; i++) {
      const theta = r() * Math.PI * 2;
      const phi = r() * Math.PI;
      const rad = 0.5 + r() * 0.8;
      nodes.push({
        id: id++,
        type: ringTypes[i % ringTypes.length],
        cluster: ringIdx + 1,
        x: cfg.cx + rad * Math.sin(phi) * Math.cos(theta),
        y: cfg.cy + rad * Math.sin(phi) * Math.sin(theta),
        z: cfg.cz + rad * Math.cos(phi),
        vx: 0, vy: 0, vz: 0,
        targetX: 0, targetY: 0, targetZ: 0,
      });
    }
    // Dense intra-cluster edges
    for (let i = 0; i < cfg.size * 2; i++) {
      const a = baseId + Math.floor(r() * cfg.size);
      const b = baseId + Math.floor(r() * cfg.size);
      if (a !== b) edges.push({ a, b, cluster: ringIdx + 1 });
    }
  });

  // 600 legitimate nodes — diffuse cloud
  for (let i = 0; i < 600; i++) {
    const theta = r() * Math.PI * 2;
    const phi = r() * Math.PI;
    const rad = 3 + r() * 8;
    nodes.push({
      id: id++,
      type: "claimant",
      cluster: 0,
      x: rad * Math.sin(phi) * Math.cos(theta),
      y: rad * Math.sin(phi) * Math.sin(theta),
      z: rad * Math.cos(phi),
      vx: 0, vy: 0, vz: 0,
      targetX: 0, targetY: 0, targetZ: 0,
    });
  }

  // Sparse legitimate edges
  for (let i = 0; i < 200; i++) {
    const a = 212 + Math.floor(r() * 600);
    const b = 212 + Math.floor(r() * 600);
    if (a !== b) edges.push({ a, b, cluster: 0 });
  }

  return { nodes, edges };
}

export default function FraudGraph({ phase }: FraudGraphProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  useEffect(() => {
    if (!mountRef.current) return;
    const el = mountRef.current;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, el.clientWidth / el.clientHeight, 0.1, 200);
    camera.position.set(0, 0, 18);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);

    const { nodes, edges } = buildGraph();

    // Node spheres
    const nodeGroup = new THREE.Group();
    const sphereGeo = new THREE.SphereGeometry(0.08, 8, 8);
    const meshes: THREE.Mesh[] = [];

    nodes.forEach((n) => {
      const color = NODE_TYPES[n.type].color;
      const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85 });
      const mesh = new THREE.Mesh(sphereGeo, mat);
      mesh.position.set(n.x, n.y, n.z);
      nodeGroup.add(mesh);
      meshes.push(mesh);
    });
    scene.add(nodeGroup);

    // Edge lines
    const edgeGroup = new THREE.Group();
    const edgeLines: THREE.Line[] = [];

    edges.forEach((e) => {
      const a = nodes[e.a];
      const b = nodes[e.b];
      if (!a || !b) return;
      const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(a.x, a.y, a.z),
        new THREE.Vector3(b.x, b.y, b.z),
      ]);
      const color = e.cluster === 0 ? 0x1e293b : 0x8b5cf6;
      const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: e.cluster === 0 ? 0.15 : 0.35 });
      const line = new THREE.Line(geo, mat);
      edgeGroup.add(line);
      edgeLines.push(line);
    });
    scene.add(edgeGroup);

    // Camera targets per phase
    const camTargets: Record<number, { pos: THREE.Vector3; look: THREE.Vector3 }> = {
      1: { pos: new THREE.Vector3(0, 0, 18),  look: new THREE.Vector3(0, 0, 0) },
      2: { pos: new THREE.Vector3(0, 0, 6),   look: new THREE.Vector3(0, 0, 0) },
      3: { pos: new THREE.Vector3(0, 0, 5),   look: new THREE.Vector3(0, 0, 0) },
      4: { pos: new THREE.Vector3(0, 0, 5),   look: new THREE.Vector3(0, 0, 0) },
      5: { pos: new THREE.Vector3(0, 2, 22),  look: new THREE.Vector3(0, 0, 0) },
      6: { pos: new THREE.Vector3(0, 0, 18),  look: new THREE.Vector3(0, 0, 0) },
    };

    let time = 0;
    let animId: number;
    const currentCamPos = camera.position.clone();
    const targetCamPos = new THREE.Vector3();
    const lookTarget = new THREE.Vector3();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      time += 0.008;
      const p = phaseRef.current;

      // Camera lerp
      const ct = camTargets[p] || camTargets[1];
      targetCamPos.copy(ct.pos);
      lookTarget.copy(ct.look);
      currentCamPos.lerp(targetCamPos, 0.025);
      camera.position.copy(currentCamPos);
      camera.lookAt(lookTarget);

      // Slow rotation in nominal phase
      if (p === 1) {
        nodeGroup.rotation.y = time * 0.12;
        edgeGroup.rotation.y = time * 0.12;
      } else {
        nodeGroup.rotation.y += (0 - nodeGroup.rotation.y) * 0.02;
        edgeGroup.rotation.y += (0 - edgeGroup.rotation.y) * 0.02;
      }

      // Node visibility and color per phase
      meshes.forEach((mesh, i) => {
        const n = nodes[i];
        const mat = mesh.material as THREE.MeshBasicMaterial;

        if (p === 1) {
          // Nominal: all visible, dim
          mat.opacity = n.cluster === 0 ? 0.3 : 0.7;
          mat.color.setHex(NODE_TYPES[n.type].color);
        } else if (p === 2 || p === 3) {
          // Trigger/Agent: fraud clusters amber, cluster 4 brighter
          if (n.cluster === 0) {
            mat.opacity = 0.08;
          } else if (n.cluster === 1) {
            // Hero cluster — full color
            mat.opacity = 0.95;
            mat.color.setHex(NODE_TYPES[n.type].color);
          } else {
            // Other fraud rings — amber
            mat.opacity = 0.6;
            mat.color.setHex(0xf59e0b);
          }
        } else if (p === 5) {
          // Resolve: all 7 clusters visible, amber
          if (n.cluster === 0) {
            mat.opacity = 0.05;
          } else {
            mat.opacity = 0.7 + 0.3 * Math.sin(time * 3 + n.cluster);
            mat.color.setHex(0xf59e0b);
          }
        } else {
          mat.opacity = n.cluster === 0 ? 0.08 : 0.4;
        }
      });

      // Edge visibility
      edgeLines.forEach((line, i) => {
        const e = edges[i];
        if (!e) return;
        const mat = line.material as THREE.LineBasicMaterial;
        if (p === 1) {
          mat.opacity = e.cluster === 0 ? 0.08 : 0.25;
        } else if (p === 2 || p === 3) {
          if (e.cluster === 0) mat.opacity = 0.02;
          else if (e.cluster === 1) mat.opacity = 0.5;
          else mat.opacity = 0.2;
        } else if (p === 5) {
          mat.opacity = e.cluster === 0 ? 0.01 : 0.3;
        } else {
          mat.opacity = e.cluster === 0 ? 0.02 : 0.15;
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    const onResize = () => {
      if (!el) return;
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{ width: "100%", height: "100%", position: "absolute", inset: 0 }}
    />
  );
}
