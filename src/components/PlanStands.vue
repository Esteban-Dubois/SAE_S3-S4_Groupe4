<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import Map from 'ol/Map.js'
import View from 'ol/View.js'
import Projection from 'ol/proj/Projection.js'
import Feature from 'ol/Feature.js'
import Polygon, { fromExtent } from 'ol/geom/Polygon.js'
import Circle from 'ol/geom/Circle.js'
import Point from 'ol/geom/Point.js'
import VectorLayer from 'ol/layer/Vector.js'
import VectorSource from 'ol/source/Vector.js'
import { Style, Fill, Stroke, Text } from 'ol/style.js'
import 'ol/ol.css'

const plan = ref(null)
const etendue = [0, 0, 1000, 700]
const couleurs = { libre: '#8ac78a', pris: '#e58a8a' }
const grille = { lignes: 5, colonnes: 8, largeur: 80, hauteur: 44, alleeX: 22, alleeY: 34 }
const stands = []
let map

for (let ligne = 0; ligne < grille.lignes; ligne++) {
  for (let colonne = 0; colonne < grille.colonnes; colonne++) {
    const id = stands.length + 1
    stands.push({
      id,
      libre: id % 4 !== 0,
      forme: ligne === grille.lignes - 1 ? 'rond' : colonne === 0 || colonne === grille.colonnes - 1 ? 'carre' : 'rectangle',
      x: 60 + colonne * (grille.largeur + grille.alleeX) + (colonne >= grille.colonnes / 2 ? 80 : 0),
      y: 530 - ligne * (grille.hauteur + grille.alleeY),
    })
  }
}

function creerForme(geometry, couleur, texte = '') {
  const feature = new Feature({ geometry })
  feature.setStyle(new Style({
    fill: new Fill({ color: couleur }),
    stroke: new Stroke({ color: '#888', width: 1 }),
    text: new Text({
      text: texte,
      font: '13px sans-serif',
      fill: new Fill({ color: '#111' }),
      overflow: true,
    }),
  }))
  return feature
}

function creerStand(stand) {
  const centreX = stand.x + grille.largeur / 2
  const largeur = stand.forme === 'carre' ? grille.hauteur : grille.largeur
  const geometry = stand.forme === 'rond'
    ? new Circle([centreX, stand.y + grille.hauteur / 2], grille.hauteur / 2)
    : fromExtent([centreX - largeur / 2, stand.y, centreX + largeur / 2, stand.y + grille.hauteur])
  const feature = creerForme(geometry, stand.libre ? couleurs.libre : couleurs.pris, String(stand.id))
  feature.setProperties(stand)
  return feature
}

function cadrerPlan() {
  const taille = map.getSize()
  if (!taille || !taille[0] || !taille[1]) return
  const vue = map.getView()
  const zoom = vue.getZoomForResolution(vue.getResolutionForExtent(etendue, taille))
  vue.setMinZoom(zoom)
  vue.setMaxZoom(zoom + 2)
  vue.fit(etendue, { size: taille })
}

onMounted(() => {
  const elements = [
    creerForme(new Polygon([[
      [30, 160], [440, 160], [440, 60], [560, 60], [560, 160],
      [970, 160], [970, 660], [30, 660], [30, 160],
    ]]), '#fff'),
    creerForme(fromExtent([470, 100, 530, 600]), '#eee'),
    creerForme(fromExtent([350, 600, 650, 645]), '#ddd', 'Scène'),
    creerForme(fromExtent([820, 175, 930, 200]), '#ddd', 'Toilettes'),
    creerForme(new Point([500, 85]), '#fff', 'Entrée'),
    ...stands.map(creerStand),
  ]

  map = new Map({
    target: plan.value,
    layers: [new VectorLayer({
      source: new VectorSource({ features: elements, wrapX: false }),
    })],
    view: new View({
      projection: new Projection({ code: 'PLAN', units: 'pixels', extent: etendue }),
      center: [500, 350], zoom: 0, extent: etendue,
      showFullExtent: true, enableRotation: false,
      smoothExtentConstraint: false, smoothResolutionConstraint: false,
    }),
  })
  map.on('change:size', cadrerPlan)
  cadrerPlan()
})

onUnmounted(() => {
  map.un('change:size', cadrerPlan)
  map.setTarget(undefined)
  map.dispose()
})
</script>

<template>
  <section>
    <h2>Plan</h2>
    <p class="legende">
      <span :style="{ background: couleurs.libre }"></span> Libre
      <span :style="{ background: couleurs.pris }"></span> Pris
    </p>
    <div ref="plan" class="plan" tabindex="0" aria-label="Plan des stands"></div>
  </section>
</template>

<style scoped>
.legende { display: flex; align-items: center; gap: 8px; }
.legende span { width: 15px; height: 15px; }
.plan { width: 100%; height: 70vh; min-height: 350px; background: #f4f4f4; border: 1px solid #aaa; }
</style>
