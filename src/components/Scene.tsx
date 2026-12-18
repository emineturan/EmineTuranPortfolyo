import { useI18n } from '../i18n';
import { useEffect, useRef, useState } from 'react';
import { CodeArt } from './CodeArt';
export default function Scene() {
  const { theme, language, t } = useI18n();
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let disposed = false;
    let cleanup = () => {};
    setReady(false);
    const c = (light: string, dark: string) => (theme === 'dark' ? dark : light);
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    async function init() {
      try {
        const limited =
          (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
            ?.saveData || navigator.hardwareConcurrency <= 2;
        if (
          new URLSearchParams(location.search).has('static') ||
          motion.matches ||
          limited ||
          matchMedia('(max-width:900px)').matches
        )
          return;
        const THREE = await import('three');
        const { RoomEnvironment } = await import(
          'three/addons/environments/RoomEnvironment.js'
        );
        if (disposed) return;
        const renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: 'low-power',
        });
        renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
        renderer.setClearColor(0, 0);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.0;
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 40);
        camera.position.set(0, 0, 9.4);
        const pmrem = new THREE.PMREMGenerator(renderer);
        const room = new RoomEnvironment();
        const environment = pmrem.fromScene(room, 0.05);
        scene.environment = environment.texture;
        room.dispose();
        pmrem.dispose();
        const group = new THREE.Group();
        group.rotation.set(-0.1, -0.32, -0.06);
        scene.add(group);
        const textures: InstanceType<typeof THREE.CanvasTexture>[] = [];
        function panel(
          width: number,
          height: number,
          x: number,
          y: number,
          z: number,
          kind: 'main' | 'pipeline' | 'back',
        ) {
          const shape = new THREE.Shape();
          const w = width / 2,
            h = height / 2,
            r = 0.1;
          shape.moveTo(-w + r, -h);
          shape.lineTo(w - r, -h);
          shape.quadraticCurveTo(w, -h, w, -h + r);
          shape.lineTo(w, h - r);
          shape.quadraticCurveTo(w, h, w - r, h);
          shape.lineTo(-w + r, h);
          shape.quadraticCurveTo(-w, h, -w, h - r);
          shape.lineTo(-w, -h + r);
          shape.quadraticCurveTo(-w, -h, -w + r, -h);
          const body = new THREE.Mesh(
            new THREE.ExtrudeGeometry(shape, {
              depth: 0.09,
              bevelEnabled: true,
              bevelSegments: 2,
              steps: 1,
              bevelSize: 0.024,
              bevelThickness: 0.023,
              curveSegments: 6,
            }),
            new THREE.MeshStandardMaterial({
              color:
                theme === 'dark'
                  ? kind === 'back'
                    ? 0x303c55
                    : 0x667599
                  : kind === 'back'
                    ? 0xc2cbd8
                    : 0xcbd2dc,
              metalness: theme === 'dark' ? 0.65 : 0.28,
              roughness: theme === 'dark' ? 0.32 : 0.46,
            }),
          );
          const part = new THREE.Group();
          part.add(body);
          part.position.set(x, y, z);
          group.add(part);
          const canvas = document.createElement('canvas');
          canvas.width = kind === 'main' ? 1200 : 800;
          canvas.height = Math.round((canvas.width * height) / width);
          const ctx = canvas.getContext('2d');
          if (!ctx) return part;
          ctx.fillStyle =
            kind === 'back' ? c('#e4e9f0', '#252e42') : c('#fafbf9', '#1d293d');
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          if (kind === 'main') {
            ctx.fillStyle = c('#e9edf4', '#303c55');
            ctx.fillRect(0, 0, 1200, 112);
            [
              c('#a98568', '#d9bf98'),
              c('#99a8bf', '#8990b3'),
              c('#99a8bf', '#8990b3'),
            ].forEach((c, i) => {
              ctx.fillStyle = c;
              ctx.beginPath();
              ctx.arc(48 + i * 32, 55, 9, 0, Math.PI * 2);
              ctx.fill();
            });
            ctx.font = '27px monospace';
            ctx.fillStyle = c('#4a5d7b', '#ccd2e0');
            ctx.fillText('build.ts', 180, 64);
            ctx.fillStyle = c('#5d6f88', '#98a1b5');
            ctx.font = '24px monospace';
            ctx.fillText('TYPESCRIPT', 985, 63);
            const lines = [
              ['// From an idea to a system.', c('#5e708b', '#8190a7')],
              ['type Idea = { name: string };', c('#685887', '#b3bdec')],
              ['', c('#685887', '#b3bdec')],
              ['const build = (idea: Idea) => ({', c('#345e97', '#acc4f5')],
              ['  ...idea,', c('#384859', '#ece7e1')],
              ["  state: 'in progress'", c('#8a6348', '#d8c198')],
              ['});', c('#345e97', '#acc4f5')],
            ];
            ctx.font = '32px monospace';
            lines.forEach(([line, color], i) => {
              ctx.fillStyle = c('#77869e', '#647089');
              ctx.font = '25px monospace';
              ctx.fillText(String(i + 1).padStart(2, '0'), 45, 202 + i * 76);
              ctx.fillStyle = color;
              ctx.font = '32px monospace';
              ctx.fillText(line, 132, 202 + i * 76);
            });
            ctx.fillStyle = c('#c5cede', '#343951');
            ctx.fillRect(38, canvas.height - 85, 1124, 1);
            ctx.font = '22px monospace';
            ctx.fillStyle = c('#5a6e90', '#a6afc7');
            ctx.fillText(t('FİKİR → MANTIK → DENEYİM'), 48, canvas.height - 40);
          } else if (kind === 'pipeline') {
            ctx.fillStyle = c('#926e4f', '#d6be96');
            ctx.font = '28px monospace';
            ctx.fillText('PIPELINE', 55, 62);
            ctx.fillStyle = c('#455c7e', '#dcddea');
            ctx.font = '32px monospace';
            ctx.fillText('input → model → output', 55, 125);
            ctx.fillStyle = c('#6c8fc7', '#a1b4e7');
            ctx.fillRect(55, 177, 690, 3);
          } else {
            ctx.fillStyle = c('#92a8cc', '#8f9fcc');
            ctx.fillRect(38, 42, canvas.width - 76, 2);
            ctx.fillStyle = c('#a7b6cd', '#8991ad');
            for (let i = 0; i < 6; i++)
              ctx.fillRect(45, 90 + i * 48, canvas.width * 0.6 - i * 20, 8);
          }
          const texture = new THREE.CanvasTexture(canvas);
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
          textures.push(texture);
          const face = new THREE.Mesh(
            new THREE.PlaneGeometry(width - 0.025, height - 0.025),
            new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }),
          );
          face.position.z = 0.117;
          part.add(face);
          return part;
        }
        panel(4.1, 3.2, 0.35, 0.28, -0.5, 'back');
        panel(4.1, 3.2, 0.15, 0.13, -0.25, 'back');
        panel(4.1, 3.2, 0, 0, 0, 'main');
        const small = panel(2.35, 0.75, -1.6, -1.6, 0.55, 'pipeline');
        small.rotation.z = 0.04;
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(1.8, -1.7, -0.3),
          new THREE.Vector3(2.15, -1.9, -0.3),
          new THREE.Vector3(2.5, -1.9, -0.3),
        ]);
        group.add(
          new THREE.Mesh(
            new THREE.TubeGeometry(curve, 10, 0.009, 5, false),
            new THREE.MeshStandardMaterial({
              color: 0x7b98c5,
              emissive: 0x6b7d98,
              emissiveIntensity: 0.12,
            }),
          ),
        );
        const node = new THREE.Mesh(
          new THREE.SphereGeometry(0.04, 10, 8),
          new THREE.MeshStandardMaterial({ color: 0xd6c49e }),
        );
        node.position.set(2.5, -1.9, -0.3);
        group.add(node);
        scene.add(new THREE.HemisphereLight(0xe1eaff, 0x9ca7b8, 2));
        const light = new THREE.DirectionalLight(0xfffbf5, 3);
        light.position.set(-2, 4, 5);
        scene.add(light);
        const rim = new THREE.DirectionalLight(0x9db5dc, 1.2);
        rim.position.set(4, 0, -1);
        scene.add(rim);
        element!.appendChild(renderer.domElement);
        renderer.domElement.setAttribute('aria-hidden', 'true');
        renderer.domElement.style.pointerEvents = 'none';
        let inView = true,
          raf = 0,
          time = 0,
          last = 0,
          targetX = 0,
          targetY = 0,
          scroll = 0,
          lostContext = false;
        const render = () => renderer.render(scene, camera);
        const animate = (now: number) => {
          raf = 0;
          if (disposed || lostContext || !inView || document.hidden || motion.matches)
            return;
          const delta = last ? Math.min((now - last) / 1000, 0.04) : 0;
          last = now;
          time += delta;
          group.rotation.y += (-0.32 + targetX * 0.12 - group.rotation.y) * 0.035;
          group.rotation.x +=
            (-0.1 + targetY * 0.08 + scroll * 0.06 - group.rotation.x) * 0.035;
          group.position.y = Math.sin(time * 0.6) * 0.055;
          render();
          raf = requestAnimationFrame(animate);
        };
        const sync = () => {
          cancelAnimationFrame(raf);
          raf = 0;
          last = 0;
          if (!inView || document.hidden || lostContext) return;
          if (motion.matches) {
            setReady(false);
            return;
          }
          setReady(true);
          raf = requestAnimationFrame(animate);
        };
        const resize = () => {
          const { width, height } = element!.getBoundingClientRect();
          if (!width || !height) return;
          renderer.setSize(width, height);
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          if (!lostContext) render();
        };
        const pointer = (e: PointerEvent) => {
          if (motion.matches) return;
          targetX = e.clientX / innerWidth - 0.5;
          targetY = e.clientY / innerHeight - 0.5;
        };
        const onScroll = () => {
          scroll = Math.min(window.scrollY / innerHeight, 1);
        };
        const observer = new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          sync();
        });
        observer.observe(element!);
        const sizes = new ResizeObserver(resize);
        sizes.observe(element!);
        document.addEventListener('visibilitychange', sync);
        motion.addEventListener('change', sync);
        window.addEventListener('pointermove', pointer, { passive: true });
        window.addEventListener('scroll', onScroll, { passive: true });
        const lost = (e: Event) => {
          e.preventDefault();
          lostContext = true;
          cancelAnimationFrame(raf);
          setReady(false);
        };
        const restore = () => {
          lostContext = false;
          resize();
          sync();
        };
        renderer.domElement.addEventListener('webglcontextlost', lost);
        renderer.domElement.addEventListener('webglcontextrestored', restore);
        cleanup = () => {
          cancelAnimationFrame(raf);
          observer.disconnect();
          sizes.disconnect();
          document.removeEventListener('visibilitychange', sync);
          motion.removeEventListener('change', sync);
          window.removeEventListener('pointermove', pointer);
          window.removeEventListener('scroll', onScroll);
          renderer.domElement.removeEventListener('webglcontextlost', lost);
          renderer.domElement.removeEventListener('webglcontextrestored', restore);
          scene.traverse((o) => {
            if (o instanceof THREE.Mesh) {
              o.geometry.dispose();
              const ms = Array.isArray(o.material) ? o.material : [o.material];
              ms.forEach((m) => m.dispose());
            }
          });
          textures.forEach((t) => t.dispose());
          environment.dispose();
          renderer.dispose();
          renderer.domElement.remove();
        };
        resize();
        setReady(true);
        sync();
      } catch {
        cleanup();
        setReady(false);
      }
    }
    init();
    return () => {
      disposed = true;
      cleanup();
    };
  }, [theme, language]);
  return (
    <div
      className={'scene code-scene ' + (ready ? 'webgl-ready' : '')}
      aria-label={t('Derinlikli ve katmanlı üç boyutlu kod çalışma alanı')}
    >
      <div className={'scene-fallback ' + (ready ? 'is-hidden' : '')}>
        <CodeArt />
      </div>
      <div
        className="scene-canvas"
        ref={host}
      />
      <span className="scene-coordinate">BUILD / CODE / CREATE</span>
      <span className="scene-caption">{t('Bir fikir. Bir satır. Bir sistem.')}</span>
    </div>
  );
}
