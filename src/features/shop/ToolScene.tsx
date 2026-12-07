import { Suspense, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls, useGLTF, Center } from "@react-three/drei";
import { Color, Group, Mesh, MeshStandardMaterial, SRGBColorSpace } from "three";
import model from "@/assets/models/torque-wrench.glb.asset.json";
function Wrench({ ready }: { ready: () => void }) {
  const { scene } = useGLTF(model.url);
  const copy = useMemo(() => scene.clone(true), [scene]);
  useLayoutEffect(() => {
    const palette = getComputedStyle(document.documentElement);
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    const context = canvas.getContext("2d");
    if (!context) return;
    function tokenColor(token: string) {
      if (!context) return new Color();
      context.fillStyle = palette.getPropertyValue(token).trim();
      context.fillRect(0, 0, 1, 1);
      const pixel = context.getImageData(0, 0, 1, 1).data;
      return new Color().setRGB(
        (pixel[0] ?? 0) / 255,
        (pixel[1] ?? 0) / 255,
        (pixel[2] ?? 0) / 255,
        SRGBColorSpace,
      );
    }
    copy.traverse((node) => {
      if (!(node instanceof Mesh)) return;
      const isGrip = node.name.endsWith("_1");
      const isLever = node.name.endsWith("_2");
      node.material = new MeshStandardMaterial({
        color: tokenColor(isGrip ? "--primary" : isLever ? "--industrial" : "--steel"),
        metalness: isGrip || isLever ? 0.15 : 1,
        roughness: isGrip ? 0.48 : isLever ? 0.5 : 0.16,
      });
    });
  }, [copy]);
  const signaled = useRef(false);
  useFrame(() => {
    if (!signaled.current) {
      signaled.current = true;
      ready();
    }
  });
  return (
    <group rotation={[-1.05, 0.25, -0.75]}>
      <Center>
        <primitive object={copy} scale={15} />
      </Center>
    </group>
  );
}
export default function ToolScene() {
  const [ready, setReady] = useState(false);
  const group = useRef<Group>(null);
  return (
    <div className="tool-scene" {...(ready ? { "data-scene-ready": "true" } : {})}>
      <Canvas camera={{ position: [0, 0, 6.5], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={1.4} />
        <directionalLight position={[3, 5, 4]} intensity={3} />
        <Environment resolution={64}>
          <Lightformer intensity={3} position={[0, 3, 3]} scale={[8, 4, 1]} />
          <Lightformer intensity={2} position={[-3, 0, 2]} scale={[3, 8, 1]} />
        </Environment>
        <group ref={group}>
          <Suspense fallback={null}>
            <Wrench ready={() => setReady(true)} />
          </Suspense>
        </group>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.2} />
      </Canvas>
      <span className="scene-caption">TORCOFIX · 360°</span>
    </div>
  );
}
