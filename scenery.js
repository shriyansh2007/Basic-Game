import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/Addons.js';
import { humanBody, keys } from './humanBody';
const canvas = document.querySelector('#c');
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true, canvas });
document.body.appendChild(renderer.domElement);
camera.position.set(2, 1.5, 5);
camera.lookAt(0, 0, 0);
const controls = new OrbitControls(camera, renderer.domElement);

const scene = new THREE.Scene();
// controls.update();

const light = new THREE.DirectionalLight(0xffffff, 1.5);
light.position.set(5, 5, 5);
scene.add(light);

//house;
const wallGeometry = new THREE.BoxGeometry(1, 1, 1);
const wallMaterial = new THREE.MeshPhongMaterial({ color: 0xCB3D3D });
const wall = new THREE.Mesh(wallGeometry, wallMaterial);
scene.add(wall);

const roofGeometry = new THREE.ConeGeometry(0.7, 0.5, 4)

const roofMaterial = new THREE.MeshPhongMaterial({ color: 0x6A4A3C });
const roof = new THREE.Mesh(roofGeometry, roofMaterial);
roof.position.set(0, 0.75, 0)
roof.rotation.y = Math.PI / 4;
scene.add(roof);

const house = new THREE.Group();
house.add(wall, roof);
scene.add(house);


const groundGeometry = new THREE.PlaneGeometry(20, 20);
const groundMaterial = new THREE.MeshPhongMaterial({ color: 0x228b22 });
const ground = new THREE.Mesh(groundGeometry, groundMaterial);

ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.5;
scene.add(ground);

//road
const roadGeometry = new THREE.PlaneGeometry(3.5, 20);
const roadMaterial = new THREE.MeshPhongMaterial({ color: 0x333333 });
const road = new THREE.Mesh(roadGeometry, roadMaterial);

road.rotation.x = -Math.PI / 2;
road.position.y = -0.51;
road.position.x = 2;
scene.add(road);

//sky
scene.background = new THREE.Color(0x87ceeb);
//character integration
const character = humanBody();
scene.add(character);
character.position.set(0, 0.6, 10);
const houseMinX = house.position.x - 0.5;
const houseMaxX = house.position.x + 0.5;
const houseMinZ = house.position.z - 0.5;
const houseMaxZ = house.position.z + 0.5;
const houseMinY = house.position.y - 0.5;
const houseMaxY = house.position.y + 0.5;
const groundMinX = -10;
const groundMaxX = 10;
const groundMinZ = -10;
const groundMaxZ = 10;
function isPositionValid(newX, newZ) {
  if (newX >= houseMinX && newX <= houseMaxX && newZ >= houseMinZ && newZ <= houseMaxZ) {
    return false;
  }


  if (newX < groundMinX || newX > groundMaxX || newZ < groundMinZ || newZ > groundMaxZ) {
    return false;
  }
  return true;
}


function resizeRendererToDisplaySize(renderer) {
  const canvas = renderer.domElement;
  const pixelRatio = window.devicePixelRatio;
  const width = Math.floor(canvas.clientWidth * pixelRatio);
  const height = Math.floor(canvas.clientHeight * pixelRatio);
  const needResize = canvas.width !== width || canvas.height !== height;
  if (needResize) {
    renderer.setSize(width, height, false);
  }
  return needResize;
}
function render(time) {
  time *= 0.001;

  if (resizeRendererToDisplaySize(renderer)) {
    const canvas = renderer.domElement;

    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();

  }
  controls.update();


  const speed = 1
  const rot = time * speed;

}

//Animation Loop
function animate(time) {
  render(time);
  const speed= 0.02;
  const swingSpeed=0.000005;
  character.position.y=0.4;
  let newX = character.position.x;
  let newZ = character.position.z;
  let moved = false;

  if (keys.w) {
    newZ -= speed;
    character.rotation.y = Math.PI;
    moved = true;
  }
  if (keys.s) {
    newZ += speed;
    character.rotation.y = 0;
    moved = true;
  }
  if (keys.a) {
    newX -= speed;
    character.rotation.y = -Math.PI / 2;
    moved = true;
  }
  if (keys.d) {
    newX += speed;
    character.rotation.y = Math.PI / 2
    moved = true;
  }


  if (isPositionValid(newX, newZ)) {
    character.position.x = newX;
    character.position.z = newZ;
  } else {
    moved = false;
  }


  if (keys.u) {
    character.position.y += speed;
  }
  if (keys.b) {
    character.position.y -= speed;
  }


  
  const walk = Math.sin(time * swingSpeed * 1000);
  if (moved) {
    // character.position.y = Math.abs(Math.sin(time * swingSpeed * 1000)) * 0.05;

    
    character.leftLeg.rotation.x = walk * 0.5;
    character.rightLeg.rotation.x = -walk * 0.5;
    character.leftHand.rotation.x = -walk * 0.5;
    character.rightHand.rotation.x = walk * 0.45;
  } else {
    
    character.leftLeg.rotation.x = 0;
    character.rightLeg.rotation.x = 0;
    character.leftHand.rotation.x = 0;
    character.rightHand.rotation.x = 0;
    
  }
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

animate(0); 
