import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF, Float } from '@react-three/drei';
import * as THREE from 'three';
import useStore from '../lib/store.js';
import { useScroll, useTempus } from '../lib/hooks.js';
import { mapRange } from '../lib/math.js';

const armMaterial = new THREE.MeshStandardMaterial({
  color: new THREE.Color('#FF98A2'),
  metalness: 1,
  roughness: 0.4,
  wireframe: true,
  side: THREE.DoubleSide,
});

const degToRad = (d) => THREE.MathUtils.degToRad(d);

const ARM_KEYS = [
  { position: [-0.1, -1.75, 0], scale: 0.045, rotation: [0, 0.5 * Math.PI, 0], type: 1 },
  { position: [0.15, -0.4, 0], scale: 0.02, rotation: [degToRad(-45), degToRad(-135), degToRad(-45)], type: 1 },
  { position: [0.15, -0.4, 0], scale: 0.02, rotation: [degToRad(45), degToRad(-315), degToRad(-45)], type: 1 },
  { position: [-0.2, -0.35, 0], scale: 0.02, rotation: [degToRad(-90), degToRad(-405), degToRad(-45)], type: 1 },
  { position: [-1.2, -0.6, 0], scale: 0.05, rotation: [degToRad(-90), degToRad(-405), degToRad(-45)], type: 1 },
  { position: [-1.6, -0.6, 0], scale: 0.05, rotation: [degToRad(-90), degToRad(-405), degToRad(-45)], type: 1 },
  { position: [0.16, -1.38, 0], scale: 0.05, rotation: [degToRad(0), degToRad(200), degToRad(-16)], type: 2 },
  { position: [0, -0.68, 0], scale: 0.04, rotation: [degToRad(0), degToRad(-14), degToRad(-16)], type: 2 },
  { position: [0.2, -0.46, 0], scale: 0.03, rotation: [degToRad(0), degToRad(-700), degToRad(-16)], type: 2 },
];

const applyArmMaterial = (child) => {
  if (child.material) child.material = armMaterial;
};

function RenderLoop({ render = true }) {
  const { advance } = useThree();
  useTempus((t) => render && advance(t / 1000));
  return null;
}

function Particles({
  width = 250,
  height = 250,
  depth = 250,
  count = 1000,
  size = 100,
}) {
  const pointsRef = useRef(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(3 * count);
    for (let i = 0; i < arr.length; i += 3) {
      arr[i] = THREE.MathUtils.randFloatSpread(width);
      arr[i + 1] = THREE.MathUtils.randFloatSpread(height);
      arr[i + 2] = THREE.MathUtils.randFloatSpread(depth);
    }
    return arr;
  }, [count, width, height, depth]);

  const noise = useMemo(
    () => Float32Array.from(Array.from({ length: 3 * count }, () => 100 * Math.random())),
    [count]
  );
  const sizeAttr = useMemo(
    () => Float32Array.from(Array.from({ length: count }, () => Math.random() * size)),
    [count, size]
  );
  const speed = useMemo(
    () => Float32Array.from(Array.from({ length: count }, () => 0.2 * Math.random())),
    [count]
  );
  const scaleAttr = useMemo(
    () => Float32Array.from(Array.from({ length: count }, () => 100 * Math.random())),
    [count]
  );

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color('rgb(255, 207, 206)') },
      uScroll: { value: 0 },
      uResolution: { value: new THREE.Vector2(width, height) },
    }),
    [width, height]
  );

  useEffect(() => {
    uniforms.uResolution.value.set(width, height);
  }, [width, height, uniforms]);

  useFrame(({ clock }) => {
    uniforms.uTime.value = clock.elapsedTime;
  });

  useScroll(({ scroll }) => {
    uniforms.uScroll.value = scroll;
  });

  const vertexShader = `
vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }

float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
           -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy) );
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
  + i.x + vec3(0.0, i1.x, 1.0 ));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
    dot(x12.zw,x12.zw)), 0.0);
  m = m*m ;
  m = m*m ;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

attribute float size;
attribute float speed;
attribute vec3 noise;
attribute float scale;

uniform float uTime;
uniform float uScroll;
uniform vec2 uResolution;

void main() {
  vec4 modelPosition = modelMatrix * vec4(position, 1.0);

  modelPosition.x += snoise(vec2(noise.x, uTime * speed)) * scale;
  modelPosition.y += snoise(vec2(noise.y, uTime * speed)) * scale;
  modelPosition.z += snoise(vec2(noise.z, uTime * speed)) * scale;

  float depth = (1.0 / - (viewMatrix * modelPosition).z);

  modelPosition.y += uScroll * depth * 100.;
  modelPosition.y = mod(modelPosition.y, uResolution.y) - uResolution.y/2.;

  vec4 viewPosition = viewMatrix * modelPosition;
  vec4 projectionPostion = projectionMatrix * viewPosition;

  gl_Position = projectionPostion;
  gl_PointSize = size * 100.;
  gl_PointSize *= (1.0 / - viewPosition.z);
}`;

  const fragmentShader = `
uniform float uTime;
uniform vec3 uColor;

void main() {
  float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
  float strength = 0.05 / distanceToCenter - 0.1;

  gl_FragColor = vec4(uColor,strength);
}`;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-noise" args={[noise, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizeAttr, 1]} />
        <bufferAttribute attach="attributes-speed" args={[speed, 1]} />
        <bufferAttribute attach="attributes-scale" args={[scaleAttr, 1]} />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        uniforms={uniforms}
      />
    </points>
  );
}

function Arm() {
  const groupRef = useRef(null);
  const { viewport } = useThree();
  const { scene: armScene } = useGLTF('/assets/misc/arm.glb');
  const { scene: arm2Scene } = useGLTF('/assets/misc/arm2.glb');
  const thresholds = useStore((s) => s.thresholds);

  const [modelType, setModelType] = useState(1);
  const [themeFrame, setThemeFrame] = useState(0);

  const [matColor, setMatColor] = useState('#b0b0b0');
  const [matRoughness, setMatRoughness] = useState(0.4);
  const [matMetalness, setMatMetalness] = useState(1);
  const [light1Intensity, setLight1Intensity] = useState(0.35);
  const [light2Intensity, setLight2Intensity] = useState(0.15);
  const [lightsColor, setLightsColor] = useState('#FF98A2');
  const [ambientColor, setAmbientColor] = useState('#FF98A2');

  useEffect(() => {
    if (armScene) armScene.traverse(applyArmMaterial);
  }, [armScene]);
  useEffect(() => {
    if (arm2Scene) arm2Scene.traverse(applyArmMaterial);
  }, [arm2Scene]);

  useEffect(() => {
    if (themeFrame === 0) {
      setLight1Intensity(0.35);
      setLight2Intensity(0.15);
      setLightsColor('#FF98A2');
      setAmbientColor('#FF98A2');
      setMatColor('#b0b0b0');
      setMatRoughness(0.4);
      setMatMetalness(1);
    } else {
      setLight1Intensity(1);
      setLight2Intensity(1);
      setLightsColor('#efefef');
      setAmbientColor('#b0B0B0');
      setMatColor('#efefef');
      setMatRoughness(0.4);
      setMatMetalness(0.6);
    }
  }, [themeFrame]);

  useEffect(() => {
    armMaterial.color = new THREE.Color(matColor);
    armMaterial.roughness = matRoughness;
    armMaterial.metalness = matMetalness;
    armMaterial.wireframe = false;
  }, [matColor, matRoughness, matMetalness]);

  useScroll(({ scroll }) => {
    setThemeFrame(scroll < thresholds['light-start'] ? 0 : 1);
  }, [thresholds]);

  useScroll(({ scroll }) => {
    const group = groupRef.current;
    if (!group) return;
    const keys = Object.values(thresholds).sort((a, b) => a - b);
    let n = keys.findIndex((t) => scroll < t) - 1;
    const from = ARM_KEYS[n];
    const to = ARM_KEYS[n + 1];
    group.visible = !to || from?.type === to?.type;
    if (!to) return;
    const a = mapRange(keys[n], keys[n + 1], scroll, 0, 1);
    const s = mapRange(0, 1, a, from.scale, to.scale);
    const pos = new THREE.Vector3(
      viewport.width * mapRange(0, 1, a, from.position[0], to.position[0]),
      viewport.height * mapRange(0, 1, a, from.position[1], to.position[1]),
      0
    );
    const rot = new THREE.Euler().fromArray(
      [0, 0, 0].map((_, t) => mapRange(0, 1, a, from.rotation[t], to.rotation[t]))
    );
    group.scale.setScalar(viewport.height * s);
    group.position.copy(pos);
    group.rotation.copy(rot);
    setModelType(to.type);
  }, [thresholds, viewport]);

  return (
    <>
      <ambientLight args={[new THREE.Color(ambientColor)]} />
      <group position={[-200, 150, 50]}>
        <directionalLight args={[new THREE.Color(lightsColor), light1Intensity]} />
      </group>
      <group position={[300, -100, 150]}>
        <directionalLight args={[new THREE.Color(lightsColor), light2Intensity]} />
      </group>
      <Float floatIntensity={1} rotationIntensity={1}>
        <group ref={groupRef}>
          {modelType === 1 && <primitive object={armScene} scale={[1, 1, 1]} />}
          {modelType === 2 && <primitive object={arm2Scene} scale={[1, 1, 1]} />}
        </group>
      </Float>
    </>
  );
}

function Background() {
  const { scene } = useThree();
  const thresholds = useStore((s) => s.thresholds);
  useScroll(({ scroll }) => {
    scene.background = new THREE.Color(
      scroll >= thresholds['light-start'] ? '#efefef' : '#000000'
    );
  }, [thresholds]);
  return null;
}

function Scene({ arm = true }) {
  const { viewport } = useThree();
  return (
    <>
      <Background />
      <Particles
        width={viewport.width}
        height={viewport.height}
        depth={500}
        count={100}
        scale={500}
        size={150}
      />
      {arm && <Arm />}
    </>
  );
}

export default function WebGL({ render = true, arm = true }) {
  return (
    <Canvas
      gl={{ powerPreference: 'high-performance', antialias: true, alpha: true }}
      dpr={[1, 2]}
      frameloop="never"
      orthographic
      camera={{ near: 0.01, far: 10000, position: [0, 0, 1000] }}
    >
      <RenderLoop render={render} />
      <Suspense fallback={null}>
        <Scene arm={arm} />
      </Suspense>
    </Canvas>
  );
}
