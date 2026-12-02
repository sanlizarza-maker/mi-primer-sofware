// =====================================================================
//  DATOS DE LIGAS, EQUIPOS Y JUGADORES
//  Plantillas aproximadas (temporada 2025/26). Los fichajes cambian:
//  puedes editar este archivo libremente para actualizar nombres,
//  dorsales, colores o valoraciones.
//
//  Orden de los 11 jugadores (formación 4-3-3):
//  POR, LD, DFC, DFC, LI, MC, MC, MC, ED, DC, EI
//
//  kit: { p: color principal, s: color secundario, pattern, shorts, socks }
//  pattern: 'solid' | 'stripes' | 'halves' | 'sleeves' | 'hoops' | 'band' | 'sash'
// =====================================================================

const LEAGUES = [
  {
    id: 'laliga', name: 'LaLiga', country: 'España', color: '#ff4b44',
    teams: [
      { id: 'rma', name: 'Real Madrid', short: 'RMA', rating: 89,
        kit: { p: '#f4f4f4', s: '#d4af37', pattern: 'solid', shorts: '#f4f4f4', socks: '#f4f4f4' },
        players: [[1,'Courtois'],[12,'Alexander-Arnold'],[3,'Militão'],[24,'Huijsen'],[18,'Carreras'],[8,'Valverde'],[14,'Tchouaméni'],[5,'Bellingham'],[15,'Arda Güler'],[10,'Mbappé'],[7,'Vinícius Jr']] },
      { id: 'bar', name: 'FC Barcelona', short: 'BAR', rating: 88,
        kit: { p: '#a50044', s: '#004d98', pattern: 'stripes', shorts: '#0a2a6b', socks: '#a50044' },
        players: [[13,'Joan García'],[23,'Koundé'],[5,'Cubarsí'],[4,'Araujo'],[3,'Balde'],[8,'Pedri'],[21,'De Jong'],[6,'Gavi'],[10,'Lamine Yamal'],[9,'Lewandowski'],[11,'Raphinha']] },
      { id: 'atm', name: 'Atlético de Madrid', short: 'ATM', rating: 85,
        kit: { p: '#cb3524', s: '#ffffff', pattern: 'stripes', shorts: '#1c2c5b', socks: '#cb3524' },
        players: [[13,'Oblak'],[14,'Llorente'],[24,'Le Normand'],[2,'Giménez'],[17,'Hancko'],[6,'Koke'],[8,'Barrios'],[10,'Baena'],[20,'Giuliano'],[19,'Julián Álvarez'],[9,'Sørloth']] },
      { id: 'ath', name: 'Athletic Club', short: 'ATH', rating: 82,
        kit: { p: '#ee2523', s: '#ffffff', pattern: 'stripes', shorts: '#111111', socks: '#111111' },
        players: [[1,'Unai Simón'],[2,'Gorosabel'],[3,'Vivian'],[4,'Paredes'],[17,'Yuri'],[16,'Galarreta'],[18,'Jauregizar'],[8,'Sancet'],[9,'Iñaki Williams'],[12,'Guruzeta'],[10,'Nico Williams']] },
      { id: 'vil', name: 'Villarreal CF', short: 'VIL', rating: 81,
        kit: { p: '#ffe667', s: '#005187', pattern: 'solid', shorts: '#ffe667', socks: '#ffe667' },
        players: [[1,'Luiz Júnior'],[15,'Mouriño'],[12,'Renato Veiga'],[4,'Rafa Marín'],[23,'Cardona'],[10,'Parejo'],[14,'Comesaña'],[18,'Pape Gueye'],[20,'Moleiro'],[7,'Gerard Moreno'],[9,'Mikautadze']] },
      { id: 'bet', name: 'Real Betis', short: 'BET', rating: 80,
        kit: { p: '#00954c', s: '#ffffff', pattern: 'stripes', shorts: '#ffffff', socks: '#00954c' },
        players: [[25,'Pau López'],[2,'Bellerín'],[4,'Natan'],[5,'Bartra'],[12,'R. Rodríguez'],[8,'Fornals'],[21,'Marc Roca'],[22,'Isco'],[7,'Antony'],[19,'Cucho Hernández'],[10,'Abde']] },
    ]
  },
  {
    id: 'premier', name: 'Premier League', country: 'Inglaterra', color: '#7b2cff',
    teams: [
      { id: 'mci', name: 'Manchester City', short: 'MCI', rating: 88,
        kit: { p: '#6cabdd', s: '#1c2c5b', pattern: 'solid', shorts: '#ffffff', socks: '#6cabdd' },
        players: [[25,'Donnarumma'],[82,'Rico Lewis'],[3,'Rúben Dias'],[24,'Gvardiol'],[33,"O'Reilly"],[16,'Rodri'],[4,'Reijnders'],[47,'Foden'],[10,'Cherki'],[9,'Haaland'],[11,'Doku']] },
      { id: 'liv', name: 'Liverpool', short: 'LIV', rating: 88,
        kit: { p: '#c8102e', s: '#f6eb61', pattern: 'solid', shorts: '#c8102e', socks: '#c8102e' },
        players: [[1,'Alisson'],[30,'Frimpong'],[4,'Van Dijk'],[5,'Konaté'],[6,'Kerkez'],[10,'Mac Allister'],[38,'Gravenberch'],[8,'Szoboszlai'],[11,'Salah'],[9,'Isak'],[7,'Wirtz']] },
      { id: 'ars', name: 'Arsenal', short: 'ARS', rating: 88,
        kit: { p: '#ef0107', s: '#ffffff', pattern: 'sleeves', shorts: '#ffffff', socks: '#ef0107' },
        players: [[1,'Raya'],[12,'Timber'],[2,'Saliba'],[6,'Gabriel'],[33,'Calafiori'],[41,'Rice'],[36,'Zubimendi'],[8,'Ødegaard'],[7,'Saka'],[14,'Gyökeres'],[11,'Martinelli']] },
      { id: 'che', name: 'Chelsea', short: 'CHE', rating: 85,
        kit: { p: '#034694', s: '#ffffff', pattern: 'solid', shorts: '#034694', socks: '#ffffff' },
        players: [[1,'Robert Sánchez'],[24,'Reece James'],[29,'Fofana'],[6,'Colwill'],[3,'Cucurella'],[25,'Caicedo'],[8,'Enzo Fernández'],[10,'Palmer'],[7,'Pedro Neto'],[20,'João Pedro'],[41,'Estêvão']] },
      { id: 'mun', name: 'Manchester United', short: 'MUN', rating: 82,
        kit: { p: '#da291c', s: '#ffe500', pattern: 'solid', shorts: '#ffffff', socks: '#111111' },
        players: [[31,'Lammens'],[2,'Dalot'],[4,'De Ligt'],[15,'Yoro'],[23,'Shaw'],[18,'Casemiro'],[8,'Bruno Fernandes'],[7,'Mount'],[19,'Mbeumo'],[30,'Šeško'],[10,'Cunha']] },
      { id: 'new', name: 'Newcastle United', short: 'NEW', rating: 82,
        kit: { p: '#111111', s: '#ffffff', pattern: 'stripes', shorts: '#111111', socks: '#111111' },
        players: [[1,'Pope'],[2,'Trippier'],[4,'Botman'],[5,'Schär'],[3,'Lewis Hall'],[8,'Tonali'],[39,'Bruno Guimarães'],[7,'Joelinton'],[20,'Elanga'],[27,'Woltemade'],[10,'Gordon']] },
    ]
  },
  {
    id: 'bundesliga', name: 'Bundesliga', country: 'Alemania', color: '#d20515',
    teams: [
      { id: 'fcb', name: 'Bayern Múnich', short: 'FCB', rating: 89,
        kit: { p: '#dc052d', s: '#ffffff', pattern: 'solid', shorts: '#dc052d', socks: '#dc052d' },
        players: [[1,'Neuer'],[27,'Laimer'],[2,'Upamecano'],[4,'Tah'],[19,'Davies'],[6,'Kimmich'],[8,'Goretzka'],[10,'Musiala'],[17,'Olise'],[9,'Kane'],[14,'Luis Díaz']] },
      { id: 'bvb', name: 'Borussia Dortmund', short: 'BVB', rating: 84,
        kit: { p: '#fde100', s: '#111111', pattern: 'solid', shorts: '#111111', socks: '#fde100' },
        players: [[1,'Kobel'],[26,'Ryerson'],[3,'Anton'],[4,'Schlotterbeck'],[24,'Svensson'],[8,'Nmecha'],[20,'Sabitzer'],[10,'Brandt'],[27,'Adeyemi'],[9,'Guirassy'],[14,'Beier']] },
      { id: 'b04', name: 'Bayer Leverkusen', short: 'B04', rating: 83,
        kit: { p: '#e32221', s: '#111111', pattern: 'halves', shorts: '#111111', socks: '#e32221' },
        players: [[1,'Flekken'],[30,'Frimpong Jr'],[4,'Quansah'],[12,'Tapsoba'],[20,'Grimaldo'],[8,'Andrich'],[24,'Aleix García'],[10,'Tillman'],[19,'Poku'],[14,'Schick'],[7,'Hofmann']] },
      { id: 'rbl', name: 'RB Leipzig', short: 'RBL', rating: 81,
        kit: { p: '#ffffff', s: '#dd0741', pattern: 'solid', shorts: '#ffffff', socks: '#ffffff' },
        players: [[1,'Gulácsi'],[22,'Raum'],[4,'Orbán'],[23,'Lukeba'],[16,'Klostermann'],[13,'Seiwald'],[24,'Schlager'],[7,'Baumgartner'],[20,'Nusa'],[9,'Openda'],[17,'Ouédraogo']] },
      { id: 'vfb', name: 'VfB Stuttgart', short: 'VFB', rating: 80,
        kit: { p: '#ffffff', s: '#e32219', pattern: 'hoops', shorts: '#ffffff', socks: '#ffffff' },
        players: [[33,'Nübel'],[7,'Stenzel'],[4,'Chabot'],[24,'Jeltsch'],[3,'Mittelstädt'],[6,'Karazor'],[16,'Stiller'],[8,'Millot'],[10,'Leweling'],[9,'Undav'],[27,'Führich']] },
      { id: 'sge', name: 'Eintracht Frankfurt', short: 'SGE', rating: 80,
        kit: { p: '#111111', s: '#e1000f', pattern: 'solid', shorts: '#111111', socks: '#111111' },
        players: [[1,'Trapp'],[25,'Kristensen'],[4,'Koch'],[5,'Theate'],[21,'Brown'],[6,'Skhiri'],[15,'Larsson'],[27,'Götze'],[11,'Bahoya'],[9,'Burkardt'],[7,'Knauff']] },
    ]
  },
  {
    id: 'seriea', name: 'Serie A', country: 'Italia', color: '#008fd7',
    teams: [
      { id: 'int', name: 'Inter', short: 'INT', rating: 86,
        kit: { p: '#0068a8', s: '#111111', pattern: 'stripes', shorts: '#111111', socks: '#111111' },
        players: [[1,'Sommer'],[2,'Dumfries'],[15,'Acerbi'],[95,'Bastoni'],[32,'Dimarco'],[23,'Barella'],[20,'Çalhanoğlu'],[22,'Mkhitaryan'],[9,'Thuram'],[10,'Lautaro'],[14,'Bonny']] },
      { id: 'mil', name: 'AC Milan', short: 'MIL', rating: 84,
        kit: { p: '#fb090b', s: '#111111', pattern: 'stripes', shorts: '#ffffff', socks: '#111111' },
        players: [[16,'Maignan'],[56,'Saelemaekers'],[46,'Gabbia'],[31,'Pavlović'],[2,'Estupiñán'],[14,'Modrić'],[12,'Rabiot'],[29,'Fofana'],[11,'Pulisic'],[7,'Santiago Giménez'],[10,'Leão']] },
      { id: 'juv', name: 'Juventus', short: 'JUV', rating: 84,
        kit: { p: '#ffffff', s: '#111111', pattern: 'stripes', shorts: '#111111', socks: '#ffffff' },
        players: [[29,'Di Gregorio'],[15,'Kalulu'],[3,'Bremer'],[4,'Gatti'],[27,'Cambiaso'],[5,'Locatelli'],[19,'K. Thuram'],[8,'Koopmeiners'],[7,'Conceição'],[9,'Vlahović'],[10,'Yildiz']] },
      { id: 'nap', name: 'Napoli', short: 'NAP', rating: 85,
        kit: { p: '#12a0d7', s: '#ffffff', pattern: 'solid', shorts: '#ffffff', socks: '#12a0d7' },
        players: [[1,'Meret'],[22,'Di Lorenzo'],[13,'Rrahmani'],[4,'Buongiorno'],[37,'Spinazzola'],[68,'Lobotka'],[11,'De Bruyne'],[8,'McTominay'],[21,'Politano'],[19,'Højlund'],[7,'Neres']] },
      { id: 'rom', name: 'AS Roma', short: 'ROM', rating: 82,
        kit: { p: '#8e1f2f', s: '#f0bc42', pattern: 'solid', shorts: '#ffffff', socks: '#111111' },
        players: [[99,'Svilar'],[19,'Çelik'],[23,'Mancini'],[5,'Ndicka'],[3,'Angeliño'],[17,'Koné'],[4,'Cristante'],[7,'Pellegrini'],[18,'Soulé'],[11,'Dovbyk'],[92,'El Shaarawy']] },
      { id: 'ata', name: 'Atalanta', short: 'ATA', rating: 82,
        kit: { p: '#1e71b8', s: '#111111', pattern: 'stripes', shorts: '#111111', socks: '#111111' },
        players: [[29,'Carnesecchi'],[16,'Bellanova'],[19,'Djimsiti'],[4,'Hien'],[77,'Zappacosta'],[15,'De Roon'],[13,'Ederson'],[17,'De Ketelaere'],[11,'Lookman'],[9,'Scamacca'],[24,'Samardžić']] },
    ]
  },
  {
    id: 'arg', name: 'Liga Argentina', country: 'Argentina', color: '#75aadb',
    teams: [
      { id: 'boc', name: 'Boca Juniors', short: 'BOC', rating: 80,
        kit: { p: '#103f8f', s: '#f6c700', pattern: 'band', shorts: '#103f8f', socks: '#103f8f' },
        players: [[1,'Marchesín'],[17,'Advíncula'],[40,'Di Lollo'],[32,'Ayrton Costa'],[23,'Lautaro Blanco'],[5,'Paredes'],[21,'Ander Herrera'],[8,'Palacios'],[7,'Zeballos'],[10,'Cavani'],[16,'Merentiel']] },
      { id: 'riv', name: 'River Plate', short: 'RIV', rating: 80,
        kit: { p: '#f5f5f5', s: '#e30613', pattern: 'sash', shorts: '#111111', socks: '#f5f5f5' },
        players: [[1,'Armani'],[4,'Montiel'],[28,'Martínez Quarta'],[17,'Paulo Díaz'],[21,'Acuña'],[24,'Enzo Pérez'],[5,'Castaño'],[10,'Juanfer Quintero'],[7,'Maxi Salas'],[9,'Borja'],[11,'Colidio']] },
      { id: 'rac', name: 'Racing Club', short: 'RAC', rating: 78,
        kit: { p: '#75aadb', s: '#ffffff', pattern: 'stripes', shorts: '#111111', socks: '#ffffff' },
        players: [[21,'Gabriel Arias'],[34,'Martirena'],[6,'Di Césare'],[2,'Sosa'],[15,'Gabriel Rojas'],[5,'Zuculini'],[23,'Almendra'],[10,'Solari'],[11,'Vergara'],[9,'Maravilla Martínez'],[7,'Salas']] },
      { id: 'ind', name: 'Independiente', short: 'IND', rating: 76,
        kit: { p: '#d50000', s: '#ffffff', pattern: 'solid', shorts: '#1a237e', socks: '#d50000' },
        players: [[33,'Rodrigo Rey'],[4,'Vera'],[2,'Lomónaco'],[6,'Fedorco'],[3,'Valdez'],[23,'Marcone'],[20,'Loyola'],[10,'Cabral'],[7,'Montiel'],[9,'Ávalos'],[11,'Tarzia']] },
      { id: 'slo', name: 'San Lorenzo', short: 'SLO', rating: 75,
        kit: { p: '#1c2b6b', s: '#c8102e', pattern: 'stripes', shorts: '#1c2b6b', socks: '#1c2b6b' },
        players: [[1,'Gill'],[4,'Herrera'],[2,'Romaña'],[6,'Campi'],[3,'Braida'],[5,'Tripichio'],[8,'Reali'],[10,'Barrios'],[7,'Cerutti'],[9,'Vombergar'],[11,'Cuello']] },
      { id: 'est', name: 'Estudiantes', short: 'EST', rating: 77,
        kit: { p: '#e30613', s: '#ffffff', pattern: 'stripes', shorts: '#111111', socks: '#e30613' },
        players: [[25,'Muslera'],[4,'Meza'],[6,'Núñez'],[2,'Romero'],[3,'Benedetti'],[5,'Ascacíbar'],[8,'Amondarain'],[10,'Tiago Palacios'],[11,'Cetré'],[9,'Guido Carrillo'],[7,'Alexis Castro']] },
    ]
  },
];

const POSITIONS = ['POR','LD','DFC','DFC','LI','MC','MC','MC','ED','DC','EI'];

// Posiciones base (equipo que ataca hacia +x). x: -52.5 (propia portería) .. 52.5
const FORMATION_433 = [
  { x: -49,  z:   0 },   // POR
  { x: -32,  z:  22 },   // LD
  { x: -36,  z:   8 },   // DFC
  { x: -36,  z:  -8 },   // DFC
  { x: -32,  z: -22 },   // LI
  { x: -18,  z:  12 },   // MC
  { x: -24,  z:   0 },   // MC (pivote)
  { x: -18,  z: -12 },   // MC
  { x:  -4,  z:  24 },   // ED
  { x:  -2,  z:   0 },   // DC
  { x:  -4,  z: -24 },   // EI
];
