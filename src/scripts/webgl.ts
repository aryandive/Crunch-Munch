import * as THREE from 'three';

export type ThemeWorld = 'editorial' | 'daylight' | 'street';

interface PaletteColors {
  primary: THREE.Color;
  secondary: THREE.Color;
  alphaScale: number;
}

const THEME_PALETTES: Record<ThemeWorld, PaletteColors> = {
  editorial: {
    primary: new THREE.Color('#D8B778'),
    secondary: new THREE.Color('#8C5F2B'),
    alphaScale: 0.48,
  },
  daylight: {
    primary: new THREE.Color('#C98A3E'),
    secondary: new THREE.Color('#2B4C36'),
    alphaScale: 0.22,
  },
  street: {
    primary: new THREE.Color('#F59E0B'),
    secondary: new THREE.Color('#D94A2B'),
    alphaScale: 0.52,
  },
};

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;

  attribute float aScale;
  attribute float aPhase;
  attribute float aMix;

  varying float vMix;
  varying float vTwinkle;

  void main() {
    vMix = aMix;

    vec3 pos = position;
    pos.y += sin(uTime * 0.28 + aPhase) * 0.16;
    pos.x += cos(uTime * 0.22 + aPhase * 1.3) * 0.12;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float baseSize = 18.0 * aScale * uPixelRatio;
    gl_PointSize = clamp(baseSize / max(-mvPosition.z, 0.8), 1.5, 22.0);
    vTwinkle = 0.65 + 0.35 * sin(uTime * 0.65 + aPhase * 2.1);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uAlphaScale;

  varying float vMix;
  varying float vTwinkle;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;

    float softGlow = smoothstep(0.5, 0.0, dist);
    softGlow = softGlow * softGlow;

    vec3 color = mix(uColorA, uColorB, vMix);
    gl_FragColor = vec4(color, softGlow * uAlphaScale * vTwinkle);
  }
`;

function getCappedDpr(): number {
  const isMobile = window.innerWidth < 768;
  const maxDpr = isMobile ? 1.5 : 2;
  return Math.min(window.devicePixelRatio || 1, maxDpr);
}

function getActiveTheme(): ThemeWorld {
  const raw = document.body.dataset.theme;
  if (raw === 'daylight' || raw === 'street' || raw === 'editorial') {
    return raw;
  }
  return 'editorial';
}

export function initAmbientWebGL(): void {
  const canvas = document.getElementById('ambient-canvas');
  if (!(canvas instanceof HTMLCanvasElement)) return;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  let renderer: THREE.WebGLRenderer | null = null;
  let rafId = 0;
  let isContextLost = false;
  let observer: MutationObserver | null = null;

  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: 'low-power',
      stencil: false,
      depth: false,
    });
  } catch {
    canvas.style.display = 'none';
    return;
  }

  const dpr = getCappedDpr();
  renderer.setPixelRatio(dpr);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    55,
    window.innerWidth / Math.max(window.innerHeight, 1),
    0.1,
    25
  );
  camera.position.z = 5;

  // Single Points geometry = strictly 1 draw call per frame
  const isMobileViewport = window.innerWidth < 768;
  const particleCount = isMobileViewport ? 42 : 76;

  const positions = new Float32Array(particleCount * 3);
  const scales = new Float32Array(particleCount);
  const phases = new Float32Array(particleCount);
  const mixes = new Float32Array(particleCount);

  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 10;
    positions[i3 + 1] = (Math.random() - 0.5) * 6.5;
    positions[i3 + 2] = (Math.random() - 0.5) * 3.2;
    scales[i] = 0.55 + Math.random() * 1.15;
    phases[i] = Math.random() * Math.PI * 2;
    mixes[i] = Math.random();
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
  geometry.setAttribute('aMix', new THREE.BufferAttribute(mixes, 1));

  const initialTheme = THEME_PALETTES[getActiveTheme()];
  const currentColorA = initialTheme.primary.clone();
  const currentColorB = initialTheme.secondary.clone();
  let targetTheme = initialTheme;

  const material = new THREE.ShaderMaterial({
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: dpr },
      uColorA: { value: currentColorA },
      uColorB: { value: currentColorB },
      uAlphaScale: { value: initialTheme.alphaScale },
    },
  });

  const points = new THREE.Points(geometry, material);
  scene.add(points);

  const renderSingleFrame = (elapsedSeconds: number) => {
    if (!renderer || isContextLost) return;
    material.uniforms.uTime.value = elapsedSeconds;
    renderer.render(scene, camera);
  };

  // Sync shader palette smoothly with body[data-theme]
  observer = new MutationObserver(() => {
    targetTheme = THEME_PALETTES[getActiveTheme()];
    if (reducedMotionQuery.matches) {
      currentColorA.copy(targetTheme.primary);
      currentColorB.copy(targetTheme.secondary);
      material.uniforms.uAlphaScale.value = targetTheme.alphaScale;
      renderSingleFrame(0);
    }
  });
  observer.observe(document.body, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });

  const handleResize = () => {
    if (!renderer || isContextLost) return;
    const nextDpr = getCappedDpr();
    renderer.setPixelRatio(nextDpr);
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    material.uniforms.uPixelRatio.value = nextDpr;
    camera.aspect = window.innerWidth / Math.max(window.innerHeight, 1);
    camera.updateProjectionMatrix();
    if (reducedMotionQuery.matches) {
      renderSingleFrame(0);
    }
  };
  window.addEventListener('resize', handleResize, { passive: true });

  const stopLoop = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  const startTime = performance.now();
  const tick = (now: number) => {
    if (isContextLost || document.hidden || reducedMotionQuery.matches) {
      rafId = 0;
      return;
    }

    const elapsed = (now - startTime) * 0.001;
    currentColorA.lerp(targetTheme.primary, 0.06);
    currentColorB.lerp(targetTheme.secondary, 0.06);
    material.uniforms.uAlphaScale.value +=
      (targetTheme.alphaScale - material.uniforms.uAlphaScale.value) * 0.06;

    renderSingleFrame(elapsed);
    rafId = requestAnimationFrame(tick);
  };

  const startLoopIfAllowed = () => {
    stopLoop();
    if (reducedMotionQuery.matches) {
      renderSingleFrame(0);
      return;
    }
    if (!document.hidden && !isContextLost) {
      rafId = requestAnimationFrame(tick);
    }
  };

  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    isContextLost = true;
    stopLoop();
    canvas.style.opacity = '0';
  });

  canvas.addEventListener('webglcontextrestored', () => {
    isContextLost = false;
    canvas.style.opacity = '1';
    startLoopIfAllowed();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopLoop();
    } else {
      startLoopIfAllowed();
    }
  });

  reducedMotionQuery.addEventListener('change', () => {
    startLoopIfAllowed();
  });

  // Initial render: either 1 static frame (reduced motion) or smooth loop
  startLoopIfAllowed();
}
