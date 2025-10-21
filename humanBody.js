import * as THREE from 'three';
//movement
export const keys = { w: false, a: false, s: false, d: false, u: false, b: false };
document.addEventListener('keydown', (e) => {
  if (keys[e.key.toLowerCase()] !== undefined) {
    keys[e.key.toLowerCase()] = true;
  }
});
document.addEventListener('keyup', (e) => {
  if (keys[e.key.toLowerCase()] !== undefined) {
    keys[e.key.toLowerCase()] = false;
  }
});
export function humanBody() {
  //face

  const geometry = new THREE.SphereGeometry(0.25, 12, 8);
  const material = new THREE.MeshPhongMaterial({ color: 0xE0AB8B });
  const face = new THREE.Mesh(geometry, material);




  // Left eye
  const leftEyeGeometry = new THREE.SphereGeometry(0.03, 16, 8);
  const leftEyeMaterial = new THREE.MeshPhongMaterial({ color: 0x000000 });
  const leftEye = new THREE.Mesh(leftEyeGeometry, leftEyeMaterial);
  leftEye.position.set(-0.07, 0.05, 0.23);  // X, Y, Z positions


  // Right eye
  const rightEyeGeometry = new THREE.SphereGeometry(0.03, 16, 8);
  const rightEyeMaterial = new THREE.MeshPhongMaterial({ color: 0x000000 });
  const rightEye = new THREE.Mesh(rightEyeGeometry, rightEyeMaterial);
  rightEye.position.set(0.07, 0.05, 0.23);

  //nose
  const noseGeometry = new THREE.ConeGeometry(0.02, 0.05, 8);
  const noseMaterial = new THREE.MeshPhongMaterial({ color: 0x000000 });
  const nose = new THREE.Mesh(noseGeometry, noseMaterial);
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, 0, 0.25);

  //mouth
  const mouthGeometry = new THREE.TorusGeometry(0.05, 0.01, 8, 16, Math.PI);
  const mouthMaterial = new THREE.MeshPhongMaterial({ color: 0x990000 });
  const mouth = new THREE.Mesh(mouthGeometry, mouthMaterial);
  mouth.rotation.x = Math.PI / 2;
  mouth.position.set(0, -0.07, 0.23);

  //neck
  const points = [];
  points.push(new THREE.Vector2(0.0, 0.0));
  points.push(new THREE.Vector2(0.15, 0.05));
  points.push(new THREE.Vector2(0.23, 0.2));
  points.push(new THREE.Vector2(0.20, 0.35));
  points.push(new THREE.Vector2(0.1, 0.5));
  const eggGeometry = new THREE.LatheGeometry(points, 64);
  const eggMaterial = new THREE.MeshPhongMaterial({ color: 0x00ff00 });
  const egg = new THREE.Mesh(eggGeometry, eggMaterial);
  egg.position.y = -0.65;

  //Right hand
  const rightHandGeometry = new THREE.CylinderGeometry(0.025, 0.025, 0.5);
  const rightHandMaterial = new THREE.MeshPhongMaterial({ color: 0xE0AB8B })
  const rightHand = new THREE.Mesh(rightHandGeometry, rightHandMaterial);
  rightHand.position.set(0.3, -0.4, 0);
  rightHand.rotation.z = Math.PI / 4;
  rightHand.rotation.x = Math.PI / 9;

  //Left Hand
  const leftHandGeometry = new THREE.CylinderGeometry(0.025, 0.025, 0.5);
  const leftHandMaterial = new THREE.MeshPhongMaterial({ color: 0xE0AB8B })
  const leftHand = new THREE.Mesh(leftHandGeometry, leftHandMaterial);
  leftHand.position.set(-0.3, -0.4, 0);
  leftHand.rotation.z = -Math.PI / 4;
  leftHand.rotation.x = Math.PI / 9;

  // Left Leg
  const leftLegGeometry = new THREE.CylinderGeometry(0.025, 0.025, 0.6);
  const leftLegMaterial = new THREE.MeshPhongMaterial({ color: 0x0000ff });
  const leftLeg = new THREE.Mesh(leftLegGeometry, leftLegMaterial);
  leftLeg.position.set(-0.1, -0.8, 0);

  //Right Leg
  const rightLegGeometry = new THREE.CylinderGeometry(0.025, 0.025, 0.4);
  const rightLegMaterial = new THREE.MeshPhongMaterial({ color: 0x0000ff });
  const rightLeg = new THREE.Mesh(rightLegGeometry, rightLegMaterial);
  rightLeg.position.set(0.1, -0.8, 0);

  //body
  const body = new THREE.Group();
  body.add(face, leftEye, rightEye, egg, rightHand, leftHand, rightLeg, leftLeg, mouth, nose);
  body.leftLeg=leftLeg;
  body.rightLeg=rightLeg;
  body.leftHand=leftHand;
  body.rightHand=rightHand;
  return body;



}
