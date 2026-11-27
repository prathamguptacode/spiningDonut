import * as THREE from "three"
import { AsciiEffect } from 'three/addons/effects/AsciiEffect.js';
import { TrackballControls } from 'three/addons/controls/TrackballControls.js';
const ASCII_CHARS = " .',:;l!i<?][}{1)(|abFG/#MW&8%B@$"


const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(75, (window.innerWidth / window.innerHeight), 0.1, 1000)
camera.position.setZ(25)

const geometry = new THREE.TorusGeometry(12, 4, 16, 100);
const material = new THREE.MeshNormalMaterial({ wireframe: false });
// const material = new THREE.MeshBasicMaterial({ color: 0xFFBBFF, wireframe: true })
const torus = new THREE.Mesh(geometry, material);
scene.add(torus);




const renderer = new THREE.WebGLRenderer()
renderer.setPixelRatio(window.devicePixelRatio)
renderer.setSize(window.innerWidth, window.innerHeight)
const effect = new AsciiEffect(renderer, ASCII_CHARS, { invert: true })
effect.setSize(window.innerWidth, window.innerHeight);
effect.domElement.style.color = 'white';
effect.domElement.style.backgroundColor = '#141414';
document.body.appendChild(effect.domElement);
const control = new TrackballControls(camera, effect.domElement)
function animation(time) {
  torus.rotation.x = time / 1500
  torus.rotation.y = time / 1800
  control.update()
  effect.render(scene, camera)
}
renderer.setAnimationLoop(animation)
