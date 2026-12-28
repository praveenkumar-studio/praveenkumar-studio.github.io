// Praveen in 3D on the first screen: the same pose, camera and light as img/jump.webp, so the change from picture to 3D is not seen.
import * as THREE from 'three';
import { RoomEnvironment } from './RoomEnvironment.js';
import { makeHero } from './me.js?v=1';
import { BONES } from './body.js';
const LEAP = (y, w = 0) => ({ hips: [.03, y, 0], hipsR: [-.1, .08, -.05], chestR: [-.04, .06, -.09], headR: [.06, .22, -.13], lh: [.63, 1.66 + y + w, .14], rh: [-.55, 1.78 + y - w, .14], lp: [.2, -1, -.35], rp: [-.3, -1, -.35], rf: [-.6, .47 + y - w, .42], lf: [.05, .43 + y + w, .12], rfR: [-.85, -.35, .12], lfR: [.3, .12, -.1], kn: [1.25, -.1] });
const WIDE = [{ y: [.62, .8, .05], n: [-.1, .1, 1] }, { y: [-.55, .85, .05], n: [.1, .05, 1] }];
export async function live(canvas, stage) {
  const ren = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }), scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, .05, 60);
  ren.setClearColor(0, 0); ren.toneMapping = THREE.ACESFilmicToneMapping; ren.toneMappingExposure = 1; scene.environment = new THREE.PMREMGenerator(ren).fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .5;
  [['#fff4e8', 2.4, -2.2, 3.6, 4], ['#fff', 2.6, 3, 2.6, -3], ['#fff', 1.8, -3, 2.2, -3]].forEach(([c, k, x, y, z]) => { const l = new THREE.DirectionalLight(c, k); l.position.set(x, y, z); scene.add(l); });
  const me = await makeHero(scene, { small: true }), out = Array.from({ length: BONES }, () => new THREE.Matrix4()), m4 = new THREE.Matrix4();
  cam.position.set(.05, 1.2 + Math.sin(.06) * 5, Math.cos(.06) * 5); cam.lookAt(.05, 1.2, 0);
  const size = () => { ren.setPixelRatio(Math.min(1.75, devicePixelRatio)); ren.setSize(stage.offsetWidth, stage.offsetWidth, false); }; size(); new ResizeObserver(size).observe(stage);
  let t = 0, on = true, shown = false, slow = 0, n = 0, blink = 2, wild = 0; new IntersectionObserver(([e]) => { on = e.isIntersecting; }).observe(stage);
  stage.closest('.hero').addEventListener('click', e => { if (!e.target.closest('a,button')) wild = 1; }); // a tap makes him kick
  const draw = (dt, M) => { t += dt; wild *= Math.exp(-dt * 2.2); blink -= dt; if (blink < -.16) blink = 1.8 + Math.random() * 3; const k = Math.min(1, t), s = Math.sin(t * 1.35) * k, c = (Math.cos(t * 1.35) - 1) * k, w = Math.sin(t * 11) * wild, y = .3 + s * .035 + wild * .06, p = LEAP(y, .01 + c * .022 + w * .05);
    p.headR[0] += M.y * .2 * k; p.headR[1] += (M.x - .45) * .42 * k; p.chestR[1] += (M.x - .45) * .1 * k; p.lh[0] += s * .02; p.rh[0] -= s * .02; p.lh[1] += w * .1; p.rh[1] -= w * .1; p.rf[2] += wild * .1;
    const H = me.hold(p, WIDE); m4.makeRotationY((M.x - .45) * .14 * k); me.solve(H.pose, m4, out); me.dress(m4, out, H.Q, [false, false], { blink: blink < 0 ? Math.sin(-blink / .16 * Math.PI) : 0, sway: [s * .004, c * .004, 0] }); ren.render(scene, cam); };
  draw(0, { x: .45, y: 0 });
  return (_, dt, M) => { if (!on || document.hidden) return; const a = performance.now(); draw(dt, M); if (!shown) { shown = true; stage.classList.add('live'); } if (++n > 40) { slow = slow * .95 + dt * 50; if (n > 120 && slow > 33 && ren.getPixelRatio() > 1) { ren.setPixelRatio(1); n = 0; slow = 0; } } };
}
