// Estado global compartido entre módulos
export const G = {
  scene: null, camera: null, renderer: null,
  time: 0, hour: 10, night: 0,
  player: null,
  vehicles: [], peds: [],
  buildingMeshes: [],
  money: 0, crime: 0, wanted: 0, lostTimer: 0,
  progress: 0, mission: null,
  noises: [],
  shake: 0,
  started: false, paused: false, uiOpen: false,
  pointScale: { value: 600 },
  plane: null,
  quality: 'alta',
  helis: [], lastSeen: null, nearRob: null,
};
