import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.164/build/three.module.js";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x222831);

const camera = new THREE.PerspectiveCamera(
  75, window.innerWidth / window.innerHeight, 0.1, 1000
);

const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector("#myCanvas")
});
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xffffff, 1.2);
pointLight.position.set(5, 5, 5);
scene.add(pointLight);

const materials = 
[
  new THREE.MeshStandardMaterial({ color: 0xff0000 }),
  new THREE.MeshStandardMaterial({ color: 0x00ff00 }),
  new THREE.MeshStandardMaterial({ color: 0x0000ff }),
  new THREE.MeshStandardMaterial({ color: 0xffff00 }),
  new THREE.MeshStandardMaterial({ color: 0xff00ff })
];

const geometries = 
[
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.SphereGeometry(0.7, 32, 32),
  new THREE.ConeGeometry(0.7, 1.5, 32),
  new THREE.CylinderGeometry(0.5, 0.5, 1.5, 32),
  new THREE.TorusGeometry(0.6, 0.2, 16, 100)
];

const meshes = geometries.map((geometry, index) => {
  const mesh = new THREE.Mesh(geometry, materials[index]);
  mesh.position.x = (index - 2) * 2.5;
  scene.add(mesh);
  return mesh;
});

camera.position.z = 8;

function animate() 
{
  requestAnimationFrame(animate);

  meshes.forEach((mesh, index) => {
    mesh.rotation.x += 0.01 + index * 0.002;
    mesh.rotation.y += 0.01 + index * 0.002;
  });

  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => 
{
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
