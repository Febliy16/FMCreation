import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';

const canvas =
document.getElementById('truckViewer');

const scene =
new THREE.Scene();

const camera =
new THREE.PerspectiveCamera(
45,
window.innerWidth/window.innerHeight,
0.1,
1000
);

const renderer =
new THREE.WebGLRenderer({
canvas,
antialias:true,
alpha:true
});

renderer.setSize(
window.innerWidth,
window.innerHeight
);

camera.position.set(0,2,8);

const light =
new THREE.DirectionalLight(
0xffffff,
2
);

light.position.set(
5,
10,
7
);

scene.add(light);

const ambient =
new THREE.AmbientLight(
0xffffff,
2
);

scene.add(ambient);

/*
sementara dummy
nanti diganti truck.fbx
*/

const geometry =
new THREE.BoxGeometry(
3,
2,
6
);

const material =
new THREE.MeshPhysicalMaterial({
color:0xffffff,
metalness:1,
roughness:.2
});

const truck =
new THREE.Mesh(
geometry,
material
);

scene.add(truck);

function animate(){

requestAnimationFrame(
animate
);

truck.rotation.y += 0.003;

renderer.render(
scene,
camera
);

}

animate();