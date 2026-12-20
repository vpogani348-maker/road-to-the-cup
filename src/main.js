// Entry point. Step 0: a small preview scene that proves the visual contract works.
// The game always imports visuals from src/visual/index.js, never from the stub.
import * as THREE from "three";
import { createRenderer, loadEnvironment, createPlayer, createBall } from "./visual/index.js";

const canvas = document.getElementById("game");
const view = createRenderer(canvas);
const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 300);

function resize() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  view.resize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
addEventListener("resize", resize);
resize();

const env = await loadEnvironment(view.scene, "street");
env.setWeather("day");
const player = await createPlayer({ role: "field", kit: "home_blue", boots: "basic" });
const ball = await createBall({ ballId: "classic" });
view.scene.add(player.object3d, ball.object3d);
player.object3d.position.set(0, 0, -2);
ball.object3d.position.set(0.9, 0.11, -1.4);
player.setAnimation("idle");
ball.setSpin(4, 0, 0);

camera.position.set(0, 3.5, -8);
camera.lookAt(0, 0.8, 0);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  player.update(dt);
  ball.update(dt);
  env.update(dt);
  view.render(camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
