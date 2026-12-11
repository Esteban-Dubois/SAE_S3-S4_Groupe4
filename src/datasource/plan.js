export const dimensionsPlan = { largeur: 1540, hauteur: 940 }

export const zones = [
  {
    code: 'A', nom: 'Marché pop culture', libelle: 'Marché pop\nculture', couleur: '#facdbd',
    contour: [[665, 280], [880, 280], [900, 300], [900, 680], [875, 705], [665, 705]],
    titre: { x: 780, y: 318, texte: 'A  MARCHÉ\nPOP CULTURE' },
  },
  {
    code: 'B', nom: 'Ateliers et créateurs', libelle: 'Ateliers et\ncréateurs', couleur: '#ead8f6',
    contour: [[300, 130], [560, 335], [585, 495], [490, 570], [360, 555], [255, 485], [155, 330], [155, 240]],
    titre: { x: 405, y: 272, texte: 'B  ATELIERS\nET CRÉATEURS' },
  },
  {
    code: 'C', nom: 'Gaming et simulateurs', libelle: 'Gaming et\nsimulateurs', couleur: '#cce7fa',
    contour: [[1220, 90], [1420, 190], [1520, 330], [1470, 540], [1350, 650], [1080, 595], [925, 565], [925, 410]],
    titre: { x: 1240, y: 215, texte: 'C  GAMING &\nSIMULATEURS' },
  },
  {
    code: 'D', nom: 'Scène et cosplay', libelle: 'Scène et cosplay', couleur: '#f8d2df',
    contour: [[185, 490], [470, 610], [650, 700], [605, 890], [420, 925], [35, 790], [10, 705]],
    titre: { x: 345, y: 580, texte: 'D  SCÈNE & COSPLAY', rotation: 0.32 },
  },
  {
    code: 'E', nom: 'Restauration', libelle: 'Restauration', couleur: '#ffe5b1',
    contour: [[635, 35], [955, 35], [955, 255], [930, 280], [635, 280], [610, 255], [610, 60]],
    titre: { x: 790, y: 72, texte: 'E  RESTAURATION' },
  },
  {
    code: 'F', nom: 'Accueil et services', libelle: 'Accueil et services', couleur: '#c9eeee',
    contour: [[755, 740], [1015, 680], [1125, 735], [1090, 835], [1045, 850], [775, 850], [715, 805]],
    titre: { x: 920, y: 740, texte: 'F  ACCUEIL & SERVICES' },
  },
]

function rectangle(x, y, largeur, hauteur) {
  return [[x, y], [x + largeur, y], [x + largeur, y + hauteur], [x, y + hauteur]]
}

export const amenagements = [
  {
    type: 'galerie', couleur: '#f6f5f0',
    contour: [[625, 270], [665, 270], [665, 705], [625, 690], [625, 380], [565, 435], [545, 405], [625, 335]],
  },
  {
    type: 'galerie', couleur: '#f6f5f0',
    contour: [[900, 260], [935, 260], [935, 670], [1020, 660], [1030, 700], [900, 740]],
  },
  {
    type: 'galerie', couleur: '#f6f5f0',
    contour: [[330, 525], [380, 535], [485, 600], [470, 640], [380, 585], [320, 555]],
  },
  {
    type: 'galerie', couleur: '#f6f5f0',
    contour: [[485, 605], [630, 650], [780, 735], [770, 785], [665, 740], [615, 705], [465, 640]],
  },
  {
    type: 'galerie', couleur: '#f6f5f0',
    contour: rectangle(890, 840, 50, 60),
  },
  {
    type: 'jardin', nom: 'Jardin', couleur: '#e1edce',
    contour: [[625, 450], [625, 640], [500, 585], [595, 500]],
    position: [590, 565], taille: 18,
  },
  {
    type: 'terrasse', nom: 'Terrasse', couleur: '#efeee6',
    contour: [[955, 80], [1065, 78], [1110, 115], [1110, 150], [985, 265], [955, 265]],
    position: [1030, 145], taille: 16,
  },
]

export const espaces = [
  { zone: 'E', nom: 'TERRASSE', contour: [[955, 80], [1065, 78], [1110, 115], [1110, 150], [985, 265], [955, 265]], couleur: '#efeee6', position: [1030, 145] },
  { zone: 'E', nom: 'RÉSERVES /\nCUISINES', contour: [[525, 160], [540, 135], [605, 85], [605, 255], [535, 255], [535, 215], [525, 215]], couleur: '#e1e1e1', position: [570, 185], taille: 13 },
  { zone: 'E', nom: 'CUISINES', contour: rectangle(625, 96, 320, 28), couleur: '#dedede', position: [785, 110], taille: 13 },
  { zone: 'E', nom: 'ESPACE REPAS', contour: rectangle(642, 190, 190, 65), couleur: '#fffaf0', position: [737, 222], taille: 15 },
  { zone: 'E', nom: 'RETOUR\nVAISSELLE', contour: rectangle(850, 200, 44, 52), couleur: '#fffaf0', position: [872, 226], taille: 9 },
  { zone: 'E', nom: 'TRI', contour: rectangle(902, 200, 44, 52), couleur: '#fffaf0', position: [924, 226], taille: 12 },
  { zone: 'B', nom: 'ATELIER 1', contour: [[175, 245], [245, 205], [285, 265], [210, 300]], couleur: '#f5eafa', position: [230, 253], taille: 13, rotation: -0.5 },
  { zone: 'B', nom: 'ATELIER 2', contour: [[260, 205], [325, 170], [365, 225], [295, 260]], couleur: '#f5eafa', position: [312, 216], taille: 13, rotation: -0.5 },
  { zone: 'B', nom: 'ACCÈS\nLIVRAISONS B', contour: [[172, 330], [202, 310], [258, 385], [220, 425]], couleur: '#e1e1e1', position: [210, 365], taille: 12 },
  { zone: 'C', nom: 'SPECTATEURS', contour: [[980, 375], [1080, 375], [1080, 455], [1040, 455], [1020, 515], [950, 515], [950, 410]], couleur: '#e7f2fa', position: [1018, 430], taille: 13 },
  { zone: 'C', nom: 'ACCUEIL\nJOUEURS', contour: rectangle(945, 480, 75, 50), couleur: '#f5faff', position: [982, 505], taille: 12 },
  { zone: 'C', nom: 'LOCAL\nTECHNIQUE\nGAMING', contour: [[1320, 175], [1370, 200], [1430, 260], [1400, 270]], couleur: '#e1e1e1', position: [1370, 225], taille: 9, rotation: 0.45 },
  { zone: 'C', nom: 'ACCÈS\nLIVRAISONS C', contour: [[1465, 330], [1500, 350], [1460, 500], [1425, 485]], couleur: '#e1e1e1', position: [1460, 415], taille: 11 },
  { zone: 'D', nom: 'SCÈNE', contour: [[150, 575], [245, 610], [185, 770], [75, 735]], couleur: '#e982ae', position: [160, 675], taille: 22 },
  { zone: 'D', nom: 'COULISSES', contour: [[130, 565], [145, 580], [75, 735], [40, 710]], couleur: '#e1e1e1', position: [94, 655], taille: 11, rotation: -1.12 },
  { zone: 'D', nom: 'ESPACE PUBLIC', contour: [[270, 610], [555, 680], [540, 720], [255, 650]], couleur: '#fde6ed', position: [405, 665], taille: 15, rotation: 0.24 },
  { zone: 'D', nom: 'ESPACE PUBLIC', contour: [[250, 670], [535, 735], [520, 775], [235, 710]], couleur: '#fde6ed', position: [385, 722], taille: 15, rotation: 0.24 },
  { zone: 'D', nom: 'ESPACE PUBLIC', contour: [[230, 730], [515, 790], [500, 820], [215, 770]], couleur: '#fde6ed', position: [365, 778], taille: 15, rotation: 0.24 },
  { zone: 'D', nom: 'JURY', contour: rectangle(245, 810, 65, 28), couleur: '#fde6ed', position: [277, 824], taille: 12 },
  { zone: 'D', nom: 'LOGISTIQUE', contour: [[45, 773], [410, 917], [425, 895], [110, 770]], couleur: '#dedede', position: [280, 858], taille: 12, rotation: 0.37 },
  { zone: 'F', nom: 'VESTIAIRE', contour: rectangle(745, 775, 85, 42), couleur: '#effafa', position: [787, 796], taille: 12 },
  { zone: 'F', nom: 'ACCUEIL', contour: rectangle(850, 760, 120, 50), couleur: '#effafa', position: [910, 785], taille: 16 },
  { zone: 'F', nom: 'WC', contour: rectangle(995, 750, 74, 35), couleur: '#effafa', position: [1032, 767], taille: 15 },
  { zone: 'F', nom: 'SECOURS', contour: rectangle(995, 795, 74, 35), couleur: '#effafa', position: [1032, 812], taille: 12 },
]

export const entree = {
  position: [915, 915],
  fleche: [[915, 858], [900, 880], [908, 880], [908, 894], [922, 894], [922, 880], [930, 880]],
}

export const stands = []

export const affectations = [
  { prestataireId: 1, emplacementId: 'A01' },
  { prestataireId: 2, emplacementId: 'E01' },
]

function ajouterStand(zone, numero, type, x, y, largeur, hauteur) {
  const code = zone + String(numero).padStart(2, '0')
  stands.push({
    id: code,
    numero: code,
    zone: zone,
    type: type,
    x: x,
    y: y,
    largeur: largeur,
    hauteur: hauteur,
    statut: 'libre',
    prestataireId: null,
  })
}

const rangeesMarche = [
  { y: 350, colonnes: [678, 722, 788, 832], largeur: 44 },
  { y: 398, colonnes: [705, 779], largeur: 73 },
  { y: 446, colonnes: [678, 722, 788, 832], largeur: 44 },
  { y: 494, colonnes: [678, 722, 788, 832], largeur: 44 },
  { y: 542, colonnes: [678, 722, 788, 832], largeur: 44 },
  { y: 590, colonnes: [678, 722, 788, 832], largeur: 44 },
  { y: 638, colonnes: [705, 779], largeur: 73 },
]
let numero = 1
for (const rangee of rangeesMarche) {
  for (const x of rangee.colonnes) {
    ajouterStand('A', numero, 'boutique', x, rangee.y, rangee.largeur, 28)
    numero++
  }
}

numero = 1
for (let colonne = 0; colonne < 3; colonne++) {
  for (let ligne = 0; ligne < 10; ligne++) {
    ajouterStand('B', numero, 'createur', 300 + colonne * 85, 315 + ligne * 20, 56, 18)
    numero++
  }
}

numero = 1
for (let ligne = 0; ligne < 2; ligne++) {
  for (let colonne = 0; colonne < 2; colonne++) {
    ajouterStand('C', numero, 'tournoi', 1100 + colonne * 170, 280 + ligne * 100, 150, 80)
    numero++
  }
}
for (let colonne = 0; colonne < 4; colonne++) {
  ajouterStand('C', colonne + 5, 'simulateur', 1040 + colonne * 92, 495, 74, 64)
}

ajouterStand('D', 1, 'location_costume', 405, 810, 90, 62)
ajouterStand('D', 2, 'location_costume', 510, 810, 90, 62)

for (let colonne = 0; colonne < 8; colonne++) {
  ajouterStand('E', colonne + 1, 'restauration', 620 + colonne * 42, 136, 40, 36)
}
