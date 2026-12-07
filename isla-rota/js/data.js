/* Isla Rota - datos del juego: armas, personajes, tienda */
'use strict';
(function () {
  const G = window.G;

  G.RARITY = {
    comun: { name: 'Común', color: '#9aa4ad', mult: 1.0 },
    raro: { name: 'Raro', color: '#3d8bff', mult: 1.1 },
    epico: { name: 'Épico', color: '#b45cff', mult: 1.2 },
    legendario: { name: 'Legendario', color: '#ffb52e', mult: 1.32 }
  };
  G.RARITY_ORDER = ['comun', 'raro', 'epico', 'legendario'];

  // Armas. dmg por bala; rate = segundos entre disparos; spread en radianes
  G.WEAPONS = {
    pico: { name: 'Pico', kind: 'melee', dmg: 20, rate: 0.45, range: 2.6, mag: 0, icon: '⛏' },
    pistola: { name: 'Pistola Brisa', kind: 'pistol', dmg: 24, rate: 0.22, mag: 12, reload: 1.2, spread: 0.018, range: 160, auto: false, speed: 0, color: 0x555c66 },
    subfusil: { name: 'Subfusil Avispa', kind: 'smg', dmg: 15, rate: 0.075, mag: 30, reload: 1.8, spread: 0.045, range: 120, auto: true, speed: 0, color: 0x2d3640 },
    escopeta: { name: 'Escopeta Trueno', kind: 'shotgun', dmg: 11, pellets: 9, rate: 0.9, mag: 5, reload: 2.4, spread: 0.11, range: 45, auto: false, speed: 0, color: 0x6b4a2b },
    rifle: { name: 'Rifle Halcón', kind: 'rifle', dmg: 30, rate: 0.14, mag: 30, reload: 2.1, spread: 0.022, range: 260, auto: true, speed: 0, color: 0x3c4a3a },
    franco: { name: 'Francotirador Cóndor', kind: 'sniper', dmg: 105, rate: 1.4, mag: 1, reload: 2.2, spread: 0.002, range: 900, auto: false, speed: 420, gravity: 9, color: 0x1f2a33, zoom: true },
    cohetes: { name: 'Lanzacohetes Volcán', kind: 'rocket', dmg: 90, splash: 7, rate: 1.2, mag: 1, reload: 2.8, spread: 0.004, range: 600, auto: false, speed: 75, gravity: 2, color: 0x4b5a2a }
  };
  G.WEAPON_LOOT = ['pistola', 'pistola', 'subfusil', 'subfusil', 'escopeta', 'escopeta', 'rifle', 'rifle', 'rifle', 'franco', 'cohetes'];

  // Objetos de curación
  G.ITEMS = {
    venda: { name: 'Venda', heal: 15, max: 75, time: 2.5, stack: 15, icon: '✚', color: '#ffffff' },
    botiquin: { name: 'Botiquín', heal: 100, max: 100, time: 6, stack: 3, icon: '✚', color: '#ff5a5a' },
    escudito: { name: 'Escudo pequeño', shield: 25, max: 50, time: 2, stack: 6, icon: '◆', color: '#4fc3ff' },
    escudo: { name: 'Escudo grande', shield: 50, max: 100, time: 5, stack: 3, icon: '◆', color: '#2a7bff' }
  };

  // Personajes originales de Isla Rota
  G.SKINS = [
    { id: 'recluta', name: 'Recluta Rota', price: 0, rarity: 'comun', body: 0x3b6e8f, legs: 0x2b2f3a, skin: 0xe0b48c, hair: 0x3a2a1a, acc: 'gorra', accColor: 0xd94b3b, desc: 'Lista para saltar desde el primer día.' },
    { id: 'zorro', name: 'Zorro Neón', price: 400, rarity: 'raro', body: 0xff7a1a, legs: 0x1c1c24, skin: 0xf2dcc0, hair: 0xff7a1a, acc: 'orejas', accColor: 0xff7a1a, glow: 0x00f0ff, desc: 'Orejas de zorro y franjas que brillan de noche.' },
    { id: 'marea', name: 'Capitana Marea', price: 600, rarity: 'raro', body: 0x1d6f8a, legs: 0xe8e1cf, skin: 0xb07a52, hair: 0x101010, acc: 'tricornio', accColor: 0x1a1a22, desc: 'Manda en el Muelle Salado.' },
    { id: 'chatarra', name: 'Robot Chatarra', price: 800, rarity: 'epico', body: 0x8a8f96, legs: 0x5a5f66, skin: 0xa9b0b8, hair: 0x8a8f96, acc: 'antena', accColor: 0xff3b3b, glow: 0x7dff6a, robot: true, desc: 'Construido con piezas del aeropuerto.' },
    { id: 'samurai', name: 'Samurái Coral', price: 1000, rarity: 'epico', body: 0xd84a5f, legs: 0x231f2e, skin: 0xe8c39e, hair: 0x111111, acc: 'kabuto', accColor: 0xd8b04a, desc: 'Armadura lacada en rojo coral.' },
    { id: 'ambar', name: 'Astronauta Ámbar', price: 1200, rarity: 'legendario', body: 0xf0f0f0, legs: 0xf0f0f0, skin: 0xf0f0f0, hair: 0xf0f0f0, acc: 'casco', accColor: 0xffb52e, glow: 0xffb52e, desc: 'Cayó en la isla con su visor dorado.' },
    { id: 'lava', name: 'Caballero Lava', price: 1500, rarity: 'legendario', body: 0x2a1a1a, legs: 0x1a1010, skin: 0x2a1a1a, hair: 0x2a1a1a, acc: 'cuernos', accColor: 0xff5a1a, glow: 0xff4a00, desc: 'Grietas de lava en toda la armadura.' },
    { id: 'glaciar', name: 'Fantasma Glaciar', price: 2000, rarity: 'legendario', body: 0xbfe8ff, legs: 0x8cc8ee, skin: 0xdff4ff, hair: 0xffffff, acc: 'capucha', accColor: 0xe9f8ff, glow: 0x9ef0ff, translucent: true, desc: 'Medio hielo, medio niebla.' }
  ];
  G.skinById = (id) => G.SKINS.find((s) => s.id === id) || G.SKINS[0];

  G.WRAPS = [
    { id: 'wrap_none', name: 'Sin envoltura', price: 0, rarity: 'comun', color: null },
    { id: 'wrap_camo', name: 'Camuflaje Selva', price: 300, rarity: 'raro', color: 0x4b6b3a, emissive: 0x000000 },
    { id: 'wrap_neon', name: 'Neón Rosa', price: 400, rarity: 'raro', color: 0xff3fae, emissive: 0x661040 },
    { id: 'wrap_oro', name: 'Oro Puro', price: 500, rarity: 'epico', color: 0xffc83a, emissive: 0x3a2600, metal: true },
    { id: 'wrap_lava', name: 'Magma', price: 600, rarity: 'epico', color: 0xff5a1a, emissive: 0x801800 },
    { id: 'wrap_galaxia', name: 'Galaxia', price: 900, rarity: 'legendario', color: 0x3b2a8a, emissive: 0x2a1a7a, metal: true }
  ];
  G.GLIDERS = [
    { id: 'glider_lona', name: 'Lona Básica', price: 0, rarity: 'comun', color: 0x3d8bff, color2: 0xffffff },
    { id: 'glider_murcielago', name: 'Alas de Murciélago', price: 300, rarity: 'raro', color: 0x2a2030, color2: 0x8a2be2 },
    { id: 'glider_ave', name: 'Ave del Paraíso', price: 500, rarity: 'epico', color: 0x18c38a, color2: 0xffd23a },
    { id: 'glider_dragon', name: 'Dragón de Fuego', price: 800, rarity: 'legendario', color: 0xd8261a, color2: 0xffa21a }
  ];
  // Kit inicial: empiezas la partida con este arma
  G.KITS = [
    { id: 'kit_none', name: 'Sin kit', price: 0, rarity: 'comun', weapon: null, wr: null },
    { id: 'kit_pistola', name: 'Kit Pistola', price: 200, rarity: 'comun', weapon: 'pistola', wr: 'raro' },
    { id: 'kit_subfusil', name: 'Kit Subfusil', price: 600, rarity: 'raro', weapon: 'subfusil', wr: 'raro' },
    { id: 'kit_rifle', name: 'Kit Rifle Épico', price: 1200, rarity: 'epico', weapon: 'rifle', wr: 'epico' }
  ];

  // Recompensas por puesto
  G.rewardFor = function (place, total, kills) {
    let coins = 40, xp = 60;
    if (place === 1) { coins = 500; xp = 600; }
    else if (place <= 3) { coins = 250; xp = 350; }
    else if (place <= 10) { coins = 120; xp = 200; }
    else if (place <= Math.ceil(total / 2)) { coins = 70; xp = 110; }
    coins += kills * 25; xp += kills * 50;
    return { coins, xp };
  };

  G.BOT_NAMES = ['Tormenta', 'Pixel', 'Coyote', 'Nebula', 'Rayo', 'Cactus', 'Mango', 'Sombra', 'Bruma', 'Turbo', 'Kiwi', 'Lince', 'Trueno', 'Coral', 'Orca', 'Volt', 'Delta', 'Pingüino', 'Fénix', 'Canela', 'Brasa', 'Tigre', 'Nube', 'Jaguar', 'Menta', 'Ciclón', 'Ámbar', 'Piraña', 'Halcón', 'Viento', 'Roca', 'Lobo', 'Cometa', 'Espiga', 'Zafiro', 'Gecko', 'Neón', 'Bambú', 'Tifón', 'Marea'];
})();
