import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";

const ThreeBackground = () => {
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>
      <ambientLight intensity={0.4} />
      <Stars radius={100} depth={50} count={4000} factor={4} fade />
    </Canvas>
  );
};

export default ThreeBackground;
