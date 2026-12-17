import {
  BufferGeometry, DoubleSide, DynamicDrawUsage, ExtrudeGeometry, Group, InstancedBufferAttribute, InstancedMesh,
  Matrix4, Mesh, PerspectiveCamera, Plane, PlaneGeometry, Quaternion, Raycaster, Scene, ShaderMaterial, Shape,
  SphereGeometry, Texture, TextureLoader, Vector2, Vector3, Vector4, WebGLRenderer, Euler,
} from "three";

const CARDS = 24;
const RIPPLES = 10;
const ORB_R = 1;
const TAU = Math.PI * 2;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (v: number) => { const t = clamp(v); return t * t * t * (t * (t * 6 - 15) + 10); };
const span = (p: number, a: number, b: number) => ease((p - a) / (b - a));

/* Pearl glass in the indigo–periwinkle ramp, lit from the top left. */
const ORB_GLSL = /* glsl */ `
vec3 orbShade(vec3 n, vec3 v) {
  float d = dot(n, normalize(vec3(-0.55, 0.75, 0.5))) * 0.5 + 0.5;
  float fres = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 2.4);
  vec3 c = mix(vec3(0.49, 0.52, 0.84), vec3(0.733, 0.741, 1.0), smoothstep(0.04, 0.5, d));
  c = mix(c, vec3(0.86, 0.92, 1.0), smoothstep(0.44, 0.82, d));
  c = mix(c, vec3(1.0), smoothstep(0.78, 1.0, d));
  vec3 r = refract(-v, n, 0.72);
  float band = smoothstep(-0.28, 0.1, r.y) * (1.0 - smoothstep(0.1, 0.5, r.y));
  c += band * vec3(0.05, 0.07, 0.07) * (1.0 - d * 0.5);
  c = mix(c, vec3(0.9, 0.955, 1.0), fres * 0.6);
  c += smoothstep(0.0, -1.0, n.y) * vec3(0.06, 0.07, 0.04);
  vec3 h = normalize(normalize(vec3(-0.5, 0.8, 0.65)) + v);
  c += pow(max(dot(n, h), 0.0), 130.0) * 0.55;
  return min(c, vec3(1.0));
}`;

function slab(): BufferGeometry {
  const w = 0.4, h = 0.5, r = 0.07;
  const s = new Shape();
  s.moveTo(-w + r, -h);
  s.lineTo(w - r, -h); s.quadraticCurveTo(w, -h, w, -h + r);
  s.lineTo(w, h - r); s.quadraticCurveTo(w, h, w - r, h);
  s.lineTo(-w + r, h); s.quadraticCurveTo(-w, h, -w, h - r);
  s.lineTo(-w, -h + r); s.quadraticCurveTo(-w, -h, -w + r, -h);
  const g = new ExtrudeGeometry(s, { depth: 0.025, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2, curveSegments: 6 });
  g.translate(0, 0, -0.0125);
  return g;
}

export type StageOptions = { still: boolean; onReady: () => void };

export function createStage(canvas: HTMLCanvasElement, { still, onReady }: StageOptions) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setClearColor(0x000000, 0);
  const scene = new Scene();
  const camera = new PerspectiveCamera(34, 1, 0.1, 60);

  const orbUniforms = { uTime: { value: 0 }, uWobble: { value: 0 } };
  const orb = new Mesh(
    new SphereGeometry(ORB_R, 72, 48),
    new ShaderMaterial({
      uniforms: orbUniforms,
      vertexShader: /* glsl */ `
        uniform float uTime, uWobble; varying vec3 vN; varying vec3 vP;
        void main() {
          vec3 p = position;
          float n = sin(p.x * 2.3 + uTime * 0.7) * sin(p.y * 2.1 - uTime * 0.6) * sin(p.z * 2.5 + uTime * 0.5);
          p += normal * n * uWobble;
          vec4 w = modelMatrix * vec4(p, 1.0);
          vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,
      fragmentShader: /* glsl */ `
        varying vec3 vN; varying vec3 vP; ${ORB_GLSL}
        void main() { gl_FragColor = vec4(orbShade(normalize(vN), normalize(cameraPosition - vP)), 1.0); }`,
    }),
  );
  scene.add(orb);

  const ripples = Array.from({ length: RIPPLES }, () => new Vector4(0, 0, -100, 0));
  const waterUniforms = {
    uTime: { value: 0 },
    uRipples: { value: ripples },
    uOrb: { value: new Vector4(0, 1.2, 0, 1) },
    uFade: { value: 1 },
  };
  const water = new Mesh(
    new PlaneGeometry(70, 70),
    new ShaderMaterial({
      uniforms: waterUniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: /* glsl */ `
        varying vec3 vP;
        void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: /* glsl */ `
        uniform float uTime; uniform vec4 uRipples[${RIPPLES}]; uniform vec4 uOrb; varying vec3 vP; ${ORB_GLSL}
        void main() {
          vec2 p = vP.xz; vec2 slope = vec2(0.0); float crest = 0.0;
          for (int i = 0; i < ${RIPPLES}; i++) {
            vec4 r = uRipples[i]; float age = uTime - r.z;
            if (age < 0.0 || age > 7.0) continue;
            vec2 d = p - r.xy; float dist = length(d) + 0.0001;
            float front = age * 0.95;
            float env = exp(-pow((dist - front * 0.72) / (0.3 + front * 0.34), 2.0)) * exp(-age * 0.5) * smoothstep(0.0, 0.25, age) * r.w;
            float ph = (dist - front) * 7.0;
            slope += d / dist * cos(ph) * env;
            crest += pow(max(sin(ph), 0.0), 5.0) * env;
          }
          float dCam = length(vP - cameraPosition);
          float calm = 1.0 / (1.0 + dCam * 0.09);
          slope += calm * 0.045 * vec2(sin(p.x * 1.1 + p.y * 0.6 + uTime * 0.5) + 0.5 * sin(p.y * 2.3 - uTime * 0.7), cos(p.y * 1.3 - p.x * 0.4 + uTime * 0.42));
          vec3 n = normalize(vec3(-slope.x * 0.34, 1.0, -slope.y * 0.34));
          vec3 v = normalize(cameraPosition - vP);
          float fres = pow(1.0 - max(dot(n, v), 0.0), 3.0);
          vec3 refl = reflect(-v, n); refl.y = abs(refl.y);
          vec3 deep = mix(vec3(0.70, 0.77, 0.985), vec3(0.80, 0.86, 1.0), smoothstep(3.0, 11.0, dCam));
          vec3 sky = mix(vec3(0.86, 0.925, 1.0), vec3(1.0), smoothstep(0.02, 0.6, refl.y + refl.x * -0.12));
          vec3 c = mix(deep, sky, 0.22 + fres * 0.62);
          c += dot(slope, normalize(vec2(-0.6, -0.5))) * 0.2;
          c = mix(c, vec3(0.63, 0.66, 0.93), clamp(crest * 0.42, 0.0, 0.5));
          /* Analytic reflection of the orb, bent by the ripples. */
          vec3 oc = vP - uOrb.xyz; float b = dot(oc, refl); float q = b * b - dot(oc, oc) + uOrb.w * uOrb.w;
          if (q > 0.0 && uOrb.w > 0.01) {
            vec3 hit = vP + refl * (-b - sqrt(q)); vec3 on = normalize(hit - uOrb.xyz);
            float edge = smoothstep(0.0, 0.12 * uOrb.w, sqrt(q));
            c = mix(c, orbShade(on, -refl) * vec3(0.9, 0.93, 1.0), edge * (0.42 + fres * 0.4));
          }
          float under = length(p - uOrb.xz);
          c -= vec3(0.16, 0.15, 0.06) * exp(-under * under / (uOrb.w * uOrb.w * 0.7 + 0.001)) * smoothstep(2.6, 0.7, uOrb.y);
          float alpha = 0.86 * (1.0 - smoothstep(9.0, 24.0, dCam));
          gl_FragColor = vec4(clamp(c, 0.0, 1.0), alpha);
        }`,
    }),
  );
  water.rotation.x = -Math.PI / 2;
  water.renderOrder = 1;
  scene.add(water);

  /* One set of 24 panes: ring of work -> ribbon -> layers. */
  const geometry = slab();
  const cell = new InstancedBufferAttribute(new Float32Array(CARDS), 1).setUsage(DynamicDrawUsage);
  const tone = new InstancedBufferAttribute(new Float32Array(CARDS), 1).setUsage(DynamicDrawUsage);
  geometry.setAttribute("aCell", cell);
  geometry.setAttribute("aTone", tone);
  const cardUniforms = { uMap: { value: null as Texture | null }, uArt: { value: 0 }, uHasMap: { value: 0 } };
  const cardMaterial = (mirror: boolean) => new ShaderMaterial({
    uniforms: { ...cardUniforms, uSide: { value: mirror ? -1 : 1 } },
    transparent: true,
    depthWrite: false,
    side: DoubleSide,
    vertexShader: /* glsl */ `
      attribute float aCell, aTone; varying vec3 vL, vNl, vN, vP; varying float vCell, vTone;
      void main() {
        vL = position; vNl = normal; vCell = aCell; vTone = aTone;
        mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position, 1.0);
        vP = w.xyz; vN = normalize(mat3(m) * normal); gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap; uniform float uArt, uHasMap, uSide;
      varying vec3 vL, vNl, vN, vP; varying float vCell, vTone;
      void main() {
        if (vP.y * uSide < 0.0) discard;
        vec3 v = normalize(cameraPosition - vP); vec3 n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
        vec2 uv = vec2(vL.x / 0.82 + 0.5, vL.y / 1.02 + 0.5);
        float face = smoothstep(0.5, 0.9, abs(vNl.z));
        vec3 light = mix(vec3(0.93, 0.965, 1.0), vec3(0.79, 0.84, 1.0), vTone);
        vec3 dark = mix(vec3(0.73, 0.765, 0.985), vec3(0.42, 0.45, 0.77), vTone);
        float g = clamp((1.0 - uv.y) * 0.62 + uv.x * 0.42, 0.0, 1.0);
        vec3 c = mix(light, dark, g);
        float d = dot(n, normalize(vec3(-0.55, 0.75, 0.5)));
        c = mix(c, vec3(1.0), smoothstep(0.35, 1.0, d) * 0.38);
        float fres = pow(1.0 - abs(dot(n, v)), 3.0);
        c = mix(c, vec3(0.97, 0.985, 1.0), fres * 0.6);
        float rim = 1.0 - face;
        c = mix(c, vec3(1.0), rim * 0.75);
        float a = mix(0.8, 0.96, rim);
        float art = uArt * uHasMap * face;
        if (art > 0.001) {
          vec2 q = uv; if (vNl.z < 0.0) q.x = 1.0 - q.x;
          q = clamp(q, 0.006, 0.994);
          float col = mod(vCell, 4.0), row = floor(vCell / 4.0);
          vec3 t = texture2D(uMap, vec2((col + q.x) / 4.0, 1.0 - (row + 1.0 - q.y) / 3.0)).rgb;
          t = mix(t, vec3(0.9, 0.945, 1.0), smoothstep(7.0, 14.0, length(cameraPosition - vP)) * 0.6);
          c = mix(c, t, art); a = mix(a, 1.0, art);
        }
        if (uSide < 0.0) a *= 0.75;
        gl_FragColor = vec4(c, a);
      }`,
  });
  const cards = new InstancedMesh(geometry, cardMaterial(false), CARDS);
  const mirror = new InstancedMesh(geometry, cardMaterial(true), CARDS);
  mirror.instanceMatrix = cards.instanceMatrix;
  cards.instanceMatrix.setUsage(DynamicDrawUsage);
  cards.frustumCulled = mirror.frustumCulled = false;
  cards.renderOrder = 2;
  const flip = new Group();
  flip.scale.y = -1;
  flip.add(mirror);
  scene.add(cards, flip);

  let wantsMap = false;
  function loadArtwork() {
    if (wantsMap) return;
    wantsMap = true;
    new TextureLoader().load("/work/atlas.webp", (t) => {
      t.generateMipmaps = true;
      t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      cardUniforms.uMap.value = t;
      for (const m of [cards, mirror]) {
        const u = (m.material as ShaderMaterial).uniforms;
        u.uMap.value = t; u.uHasMap.value = 1;
      }
    });
  }

  let progress = 0, target = 0, time = 0, last = 0, raf = 0, running = false, disposed = false;
  let width = 1, height = 1, portrait = false, ratio = 1, slow = 0;
  let nextRipple = 0, lastEmit = -10, touched = still, start = -1;
  const pointer = new Vector2(), eased = new Vector2(), lastDrop = new Vector3(99, 0, 99);

  function drop(x: number, z: number, strength: number) {
    ripples[nextRipple].set(x, z, time, strength);
    nextRipple = (nextRipple + 1) % RIPPLES;
  }

  const ray = new Raycaster(), surface = new Plane(new Vector3(0, 1, 0), 0), hit = new Vector3();
  function touch(clientX: number, clientY: number, strength: number) {
    const box = canvas.getBoundingClientRect();
    pointer.set(((clientX - box.left) / box.width) * 2 - 1, -((clientY - box.top) / box.height) * 2 + 1);
    ray.setFromCamera(pointer, camera);
    if (!ray.ray.intersectPlane(surface, hit) || hit.distanceTo(camera.position) > 16) return;
    if (strength >= 1 || hit.distanceTo(lastDrop) > 0.7) { drop(hit.x, hit.z, strength); lastDrop.copy(hit); }
  }

  const pos = [0, 1, 2].map(() => new Vector3()), rot = [0, 1, 2].map(() => new Quaternion()), size = [0, 1, 2].map(() => new Vector3());
  const P = new Vector3(), Q = new Quaternion(), S = new Vector3(), E = new Euler(), lay = new Quaternion(), M = new Matrix4();
  const flat = new Quaternion().setFromEuler(new Euler(-Math.PI / 2, 0, 0));
  const items = Array.from({ length: CARDS }, (_, i) => ({ i, depth: 0, m: new Matrix4(), tone: 0 }));

  function ribbonY(t: number) { return 1.35 + Math.sin(t * TAU * 1.1 + 3.8 + Math.sin(time * 0.35) * 0.3) * 0.55 + (t - 0.5) * 1.1; }

  function layout(p: number) {
    const rise = (p - 0.1) / 0.2, toRibbon = (p - 0.47) / 0.15, toLayers = (p - 0.73) / 0.15;
    const ringR = portrait ? 2.35 : 3.1;
    const spin = time * 0.07 + p * 5.2;
    const reach = portrait ? 7.2 : 10.5;

    for (const item of items) {
      const { i } = item, t = i / (CARDS - 1);
      const a = (i / CARDS) * TAU + spin;
      const up = ease(rise * 1.6 - ((i * 7) % CARDS) / CARDS * 0.6);
      pos[0].set(Math.sin(a) * ringR, mix(-1.2, 1.12, up) + Math.sin(time * 0.6 + i) * 0.03, Math.cos(a) * ringR);
      rot[0].setFromEuler(E.set(mix(-0.9, 0, up), a, 0));
      const k = portrait ? 0.78 : 1;
      size[0].set(k, k, 1);

      const x = (t - 0.5) * reach, y = ribbonY(t), slope = (ribbonY(t + 0.01) - ribbonY(t - 0.01)) / (reach * 0.02);
      pos[1].set(x, y, Math.sin(t * TAU * 0.9 + time * 0.2) * 0.7);
      lay.setFromEuler(E.set(-1.02 + Math.sin(t * TAU + time * 0.28) * 0.5, 0, 0));
      rot[1].setFromEuler(E.set(0, -0.12, Math.atan(slope) + 0.2)).multiply(lay);
      size[1].set(portrait ? 0.72 : 0.94, 1.75, 1);

      const level = Math.floor(i / 4), q = i % 4, sx = (q % 2) * 2 - 1, sz = q > 1 ? 1 : -1;
      const yaw = Math.PI / 4 + Math.sin(time * 0.22) * 0.22, gap = 0.515 * (portrait ? 0.82 : 1);
      const lx = sx * gap, lz = sz * gap;
      pos[2].set(lx * Math.cos(yaw) + lz * Math.sin(yaw), 0.35 + level * 0.36 + Math.sin(time * 0.7 - level * 0.5) * 0.035, -lx * Math.sin(yaw) + lz * Math.cos(yaw));
      rot[2].setFromEuler(E.set(0, yaw, 0)).multiply(flat);
      size[2].set((portrait ? 0.82 : 1) * 1.25, portrait ? 0.82 : 1, 1.4);

      const r = ease(toRibbon * 1.5 - t * 0.5), l = ease(toLayers * 1.5 - (1 - t) * 0.5);
      P.lerpVectors(pos[0], pos[1], r).lerp(pos[2], l);
      P.y += Math.sin(r * Math.PI) * 0.5 + Math.sin(l * Math.PI) * 0.55;
      Q.slerpQuaternions(rot[0], rot[1], r).slerp(rot[2], l);
      S.lerpVectors(size[0], size[1], r).lerp(size[2], l);
      item.m.compose(P, Q, S);
      item.depth = P.distanceToSquared(camera.position);
      item.tone = mix(mix(0.1, 0.5 + 0.5 * Math.sin(t * TAU * 1.2), r), level / 5, l);
    }
    items.sort((a, b) => b.depth - a.depth);
    items.forEach((item, n) => {
      cards.setMatrixAt(n, item.m);
      cell.array[n] = item.i % 12;
      tone.array[n] = item.tone;
    });
    cards.instanceMatrix.needsUpdate = cell.needsUpdate = tone.needsUpdate = true;
    const art = 1 - span(p, 0.47, 0.57);
    for (const m of [cards, mirror]) (m.material as ShaderMaterial).uniforms.uArt.value = art;
    cards.visible = flip.visible = p > 0.09;
  }

  const look = new Vector3();
  function pose(p: number) {
    const age = still ? 99 : time - start;
    const ring = span(p, 0.1, 0.32), ribbon = span(p, 0.47, 0.62), layers = span(p, 0.73, 0.88);

    /* Entrance: the orb comes down, touches the water once, and lifts. */
    let y = age < 1.5 ? mix(4.4, 0.96, ease(age / 1.5)) : mix(0.96, 1.36, ease((age - 1.5) / 2.2));
    if (!touched && age > 1.15) { touched = true; drop(0, 0, 1.5); lastEmit = time; }
    y += Math.sin(time * 0.8) * 0.05 * clamp((age - 3.5) / 2);
    let s = mix(1, 0.74, ring), x = 0;
    y = mix(y, 1.2, ring);
    const tr = mix(0.2, 0.74, clamp((p - 0.55) / 0.2));
    const rx = (tr - 0.5) * (portrait ? 7.2 : 10.5);
    s = mix(mix(s, 0.34, ribbon), 0.5, layers);
    x = mix(mix(x, rx, ribbon), 0, layers);
    y = mix(mix(y, ribbonY(tr) + 1.0, ribbon), 3.0 + Math.sin(time * 0.8) * 0.06, layers);
    orb.position.set(x, y, 0);
    orb.scale.setScalar(s);
    waterUniforms.uOrb.value.set(x, y, 0, s);
    if (touched && time - lastEmit > 3.6) { lastEmit = time; drop(x, 0, 0.75 * mix(1, 0.6, ribbon)); }

    const far = portrait ? 12.4 : 10.4;
    const camY = mix(mix(mix(1.75, 4.1, ring), 2.3, ribbon), 4.3, layers);
    const camZ = mix(mix(mix(far, far + (portrait ? 1.6 : 0.6), ring), far - (portrait ? 0 : 0.4), ribbon), far - 0.6, layers);
    camera.position.set(eased.x * 0.45, camY + eased.y * 0.18, camZ);
    camera.lookAt(look.set(0, mix(mix(mix(1.2, 0.75, ring), 1.35, ribbon), 1.35, layers), 0));

    /* Keep the object clear of the copy: right of it on wide screens, above it on tall ones. */
    const sx = portrait ? 0 : mix(mix(mix(0.2, window.innerWidth < 1280 ? 0.2 : 0.15, ring), 0.07, ribbon), 0.2, layers);
    const sy = portrait ? mix(mix(0.15, 0.17, ring), 0.17, ribbon) : mix(mix(mix(0.02, 0, ring), -0.1, ribbon), 0, layers);
    camera.setViewOffset(width, height, -width * sx, height * sy, width, height);
  }

  function render() {
    orbUniforms.uTime.value = waterUniforms.uTime.value = time;
    orbUniforms.uWobble.value = 0.05;
    pose(progress);
    camera.updateMatrixWorld();
    if (progress > 0.09) layout(progress);
    else cards.visible = flip.visible = false;
    renderer.render(scene, camera);
  }

  function frame(now: number) {
    if (!running || disposed) return;
    raf = requestAnimationFrame(frame);
    const raw = (now - last) / 1000;
    const dt = Math.min(raw, 0.1), chase = Math.min(raw, 0.5);
    last = now;
    time += dt;
    if (start < 0) { start = time; onReady(); }
    progress += (target - progress) * (1 - Math.exp(-chase * 7));
    eased.lerp(pointer, 1 - Math.exp(-dt * 2.5));
    render();
    /* Step the resolution down on devices that cannot keep up. */
    if (raw > 0.026 && raw < 0.2) slow++; else slow = Math.max(0, slow - 0.5);
    if (slow > 40 && ratio > 1) { ratio = Math.max(1, ratio - 0.35); slow = 0; resize(); }
  }

  function resize() {
    width = canvas.clientWidth || 1;
    height = canvas.clientHeight || 1;
    portrait = window.innerWidth < 768 || window.innerWidth / window.innerHeight < 0.95;
    camera.aspect = width / height;
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    if (still) render();
  }

  ratio = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 1.75);
  resize();
  if (still) {
    time = 4; drop(0, 0, 1); time = 5.6; drop(0, 0, 0.8); time = 6.8;
    render();
    onReady();
  }

  return {
    setProgress(p: number) { target = p; if (p > 0.005) loadArtwork(); },
    loadArtwork,
    touch,
    resize,
    play() { if (!running && !still && !disposed) { running = true; last = performance.now(); raf = requestAnimationFrame(frame); } },
    pause() { running = false; cancelAnimationFrame(raf); },
    dispose() {
      disposed = true; running = false; cancelAnimationFrame(raf);
      cardUniforms.uMap.value?.dispose();
      for (const m of [orb, water, cards, mirror]) { m.geometry.dispose(); (m.material as ShaderMaterial).dispose(); }
      renderer.dispose();
    },
  };
}
