import * as THREE from "three";

// Create the scene
const container = document.getElementById("scene-container");

if (container) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xeeeeee);

  // Create the camera and set its position
  const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
  camera.position.z = 3;

  // Create the renderer and add it to the page
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(500, 350);
  container.appendChild(renderer.domElement);

  // Create the cube's geometry
  const geometry = new THREE.BoxGeometry(1, 1, 1);

  // Give each side of the cube a different color
  const materials = [
    new THREE.MeshBasicMaterial({ color: 0xff0000 }),
    new THREE.MeshBasicMaterial({ color: 0xff8800 }),
    new THREE.MeshBasicMaterial({ color: 0xffff00 }),
    new THREE.MeshBasicMaterial({ color: 0x00ff00 }),
    new THREE.MeshBasicMaterial({ color: 0x0000ff }),
    new THREE.MeshBasicMaterial({ color: 0xff00ff }),
  ];

  // Create the cube and add it to the scene
  const cube = new THREE.Mesh(geometry, materials);
  scene.add(cube);

  // Animate the cube by continuously rotating it
  function animate() {
    requestAnimationFrame(animate);

    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;

    // Render the scene from the camera's perspective
    renderer.render(scene, camera);
  }

  // Start the animation
  animate();
}
