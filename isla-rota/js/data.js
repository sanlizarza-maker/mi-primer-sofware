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
  // Atuendos humanos realistas (mismos ids que antes para no romper partidas guardadas)
  G.SKINS = [
    { id: 'recluta', name: 'Recluta Rota', price: 0, rarity: 'comun', skin: 0xd9a77f, hair: 'corto', hairColor: 0x3a2616, eyes: 0x4a6a3a, top: 0x5b7a8f, sleeve: 'short', bottom: 0x4c4a3a, pockets: true, boots: true, shoes: 0x4a3524, sole: 0x2a2018, vest: 0x5a6340, acc: 'gorra', accColor: 0xc8402f, pack: 0x4a4e36, collar: true, desc: 'Lista para saltar desde el primer día: chaleco táctico y botas.' },
    { id: 'zorro', name: 'Zorro Neón', price: 400, rarity: 'raro', female: true, skin: 0xf0d2b8, hair: 'coleta', hairColor: 0xd8541a, eyes: 0x3a7a5a, top: 0xff7a1a, sleeve: 'long', zip: 0x222222, stripes: 0x00e8ff, bottom: 0x1c1c24, shoes: 0xf2f2f2, sole: 0xffffff, acc: 'orejas', accColor: 0xff7a1a, hoodBack: 0xe86a10, glow: 0x00f0ff, desc: 'Chaqueta con franjas que brillan de noche y diadema de zorro.' },
    { id: 'marea', name: 'Capitana Marea', price: 600, rarity: 'raro', female: true, skin: 0x9a6a46, hair: 'largo', hairColor: 0x141010, eyes: 0x3a2414, top: 0x1d4f6a, sleeve: 'long', zip: 0xd8b04a, collar: true, collarColor: 0xe8e1cf, bottom: 0xe8e1cf, boots: true, shoes: 0x1a1412, sole: 0x100c0a, beltColor: 0x3a2412, acc: 'tricornio', accColor: 0x1a1a22, desc: 'Manda en el Muelle Salado. Casaca azul y botas altas.' },
    { id: 'chatarra', name: 'Mecánico Chatarra', price: 800, rarity: 'epico', skin: 0x7a5236, hair: 'rapado', hairColor: 0x2e2018, beard: true, eyes: 0x2a1a10, top: 0xd8d2c4, sleeve: 'short', bottom: 0x4f6b8a, overalls: true, pockets: true, boots: true, shoes: 0x3a2a1c, sole: 0x1a1410, gloves: 0xff8a1a, glovesCuff: 0x2a2a2a, acc: 'gafas', accColor: 0x2a2a2a, glow: 0x7dff6a, belt: false, desc: 'Arregla cualquier cosa con piezas del aeropuerto. Gafas de soldar.' },
    { id: 'samurai', name: 'Samurái Coral', price: 1000, rarity: 'epico', skin: 0xe2bc96, hair: 'mono', hairColor: 0x101010, eyes: 0x2a1a10, top: 0x2a2230, sleeve: 'long', bottom: 0x231f2e, armor: true, armorColor: 0xc8404f, boots: true, shoes: 0x1a1414, sole: 0x2a1a10, gloves: 0x1a1414, acc: 'cinta', accColor: 0xd8b04a, collar: true, collarColor: 0xd8b04a, desc: 'Armadura lacada en rojo coral y cinta dorada.' },
    { id: 'ambar', name: 'Astronauta Ámbar', price: 1200, rarity: 'legendario', female: true, skin: 0xc8946a, hair: 'corto', hairColor: 0x2a1a10, eyes: 0x5a3a1a, top: 0xf0f0ee, sleeve: 'long', zip: 0xffb52e, bottom: 0xf0f0ee, boots: true, shoes: 0xe0e0dc, sole: 0x8a8a8a, gloves: 0xe8e8e4, glovesCuff: 0xffb52e, pack: 0xe8e8e4, packGlow: 0xffb52e, acc: 'casco', accColor: 0xffb52e, glow: 0xffb52e, belt: false, desc: 'Cayó en la isla con su casco de visor dorado.' },
    { id: 'lava', name: 'Caballero Lava', price: 1500, rarity: 'legendario', skin: 0x5a3a26, hair: 'rapado', hairColor: 0x241810, beard: true, eyes: 0x8a3a10, top: 0x1a1414, sleeve: 'long', bottom: 0x1a1010, armor: true, armorColor: 0x2a2222, armorGlow: 0xff5a00, boots: true, shoes: 0x1a1414, sole: 0x0a0808, gloves: 0x2a2222, acc: 'cuernos', accColor: 0x2a2424, desc: 'Armadura negra con grietas de lava encendidas.' },
    { id: 'glaciar', name: 'Exploradora Glaciar', price: 2000, rarity: 'legendario', female: true, skin: 0xf2dccb, hair: 'largo', hairColor: 0xe8dcb0, eyes: 0x3a7ab8, top: 0x8cc8ee, sleeve: 'long', zip: 0xffffff, stripes: 0x9ef0ff, bottom: 0x3a5a7a, boots: true, shoes: 0xf0f0f0, sole: 0x5a6a7a, gloves: 0x2a4a6a, acc: 'capucha', hoodColor: 0x8cc8ee, furColor: 0xf6f2ea, glow: 0x9ef0ff, desc: 'Parka con capucha de pelo para la Cumbre Rota.' }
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
