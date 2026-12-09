import * as THREE from 'three';

// Architectural-model palette: matte ivory card, charcoal plinth, one muted
// blue for glass and screens. Shared instances keep draw state small.
export const mats = {
  model: new THREE.MeshStandardMaterial({ color: '#efebe2', roughness: 0.88 }),
  furniture: new THREE.MeshStandardMaterial({ color: '#d6cfc1', roughness: 0.8 }),
  floor: new THREE.MeshStandardMaterial({ color: '#f4f1ea', roughness: 0.9 }),
  // Own instance so the roof can fade without fading the walls.
  roof: new THREE.MeshStandardMaterial({ color: '#efebe2', roughness: 0.88, transparent: true }),
  site: new THREE.MeshStandardMaterial({ color: '#dcd6ca', roughness: 0.95 }),
  plinth: new THREE.MeshStandardMaterial({ color: '#26272b', roughness: 0.6, metalness: 0.05 }),
  wood: new THREE.MeshStandardMaterial({ color: '#c8b394', roughness: 0.7 }),
  foliage: new THREE.MeshStandardMaterial({ color: '#d7d8cc', roughness: 0.9, flatShading: true }),
  dark: new THREE.MeshStandardMaterial({ color: '#33353a', roughness: 0.5 }),
  glass: new THREE.MeshStandardMaterial({
    color: '#9fb1c5',
    roughness: 0.15,
    metalness: 0.1,
    transparent: true,
    opacity: 0.35,
    depthWrite: false,
  }),
  screen: new THREE.MeshStandardMaterial({
    color: '#47607e',
    emissive: '#5d7ea6',
    emissiveIntensity: 0.35,
    roughness: 0.3,
  }),
};

export const box = new THREE.BoxGeometry(1, 1, 1);
export const cyl = new THREE.CylinderGeometry(0.5, 0.5, 1, 24);
export const ball = new THREE.IcosahedronGeometry(0.5, 1);
