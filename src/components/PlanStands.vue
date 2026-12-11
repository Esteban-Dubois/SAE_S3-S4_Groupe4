<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import Map from 'ol/Map.js'
import View from 'ol/View.js'
import Projection from 'ol/proj/Projection.js'
import Feature from 'ol/Feature.js'
import Polygon from 'ol/geom/Polygon.js'
import Point from 'ol/geom/Point.js'
import { buffer, getCenter } from 'ol/extent.js'
import VectorLayer from 'ol/layer/Vector.js'
import VectorSource from 'ol/source/Vector.js'
import { Style, Fill, Stroke, Text } from 'ol/style.js'
import { dimensionsPlan, zones, amenagements, espaces, entree, stands } from '../datasource/plan.js'
import 'ol/ol.css'

const props = defineProps({
  emplacements: { type: Array, default: () => stands },
  zoneInitiale: { type: String, default: '' },
})
const emit = defineEmits(['selection-stand', 'selection-zone'])
const plan = ref(null)
const zoneActive = ref(null)
const standSelectionne = ref(null)
const emplacementSurvole = ref(null)
const infobulle = ref(null)
const positionInfobulle = ref({ x: 0, y: 0 })
const nomsTypes = {
  boutique: 'Boutique',
  createur: 'Créateur',
  tournoi: 'Tournoi',
  simulateur: 'Animation / simulateur',
  restauration: 'Restauration',
  location_costume: 'Location de costumes',
}
const etendue = [0, 0, dimensionsPlan.largeur, dimensionsPlan.hauteur]
const sourceFond = new VectorSource({ wrapX: false })
const sourceZones = new VectorSource({ wrapX: false })
const sourceStands = new VectorSource({ wrapX: false })
const projection = new Projection({
  code: 'PLAN-CONVENTION',
  units: 'pixels',
  extent: etendue,
})
let map
let coucheZones
let coucheStands
let elementSurvole = null

const compteursZones = computed(() => {
  const compteurs = {}
  for (const zone of zones) {
    compteurs[zone.code] = { libres: 0, occupes: 0 }
  }
  for (const emplacement of props.emplacements) {
    const compteur = compteurs[emplacement.zone]
    if (!compteur) continue
    if (emplacement.statut === 'pris') {
      compteur.occupes++
    } else if (emplacement.statut === 'libre') {
      compteur.libres++
    }
  }
  return compteurs
})

function convertirPoint(point) {
  return [point[0], dimensionsPlan.hauteur - point[1]]
}

function creerPolygone(points) {
  const coordonnees = []
  for (const point of points) {
    coordonnees.push(convertirPoint(point))
  }
  coordonnees.push(convertirPoint(points[0]))
  return new Polygon([coordonnees])
}

function creerElement(geometry, style, largeurTrait = 1.2) {
  const element = new Feature({ geometry: geometry })
  element.set('stylePlan', style)
  element.set('largeurTrait', largeurTrait)
  return element
}

function creerSurface(points, couleur) {
  const style = new Style({
    fill: new Fill({ color: couleur }),
    stroke: new Stroke({ color: '#555d64' }),
  })
  return creerElement(creerPolygone(points), style)
}

function creerTexte(position, texte, taille = 16, rotation = 0) {
  const style = new Style({
    text: new Text({
      text: texte,
      font: 'bold ' + taille + 'px sans-serif',
      fill: new Fill({ color: '#20252a' }),
      rotation: rotation,
      overflow: true,
    }),
    zIndex: 2,
  })
  return creerElement(new Point(convertirPoint(position)), style)
}

function creerZone(zone) {
  const element = creerSurface(zone.contour, zone.couleur)
  const style = element.get('stylePlan')
  style.setText(new Text({
    text: zone.code + '\n' + zone.libelle,
    font: 'bold 22px sans-serif',
    fill: new Fill({ color: '#20252a' }),
    overflow: true,
  }))
  element.set('zone', zone)
  element.set('largeurTrait', 1.8)
  return element
}

function creerVueGenerale() {
  const elements = []
  for (const amenagement of amenagements) {
    elements.push(creerSurface(amenagement.contour, amenagement.couleur))
    if (amenagement.nom) {
      elements.push(creerTexte(amenagement.position, amenagement.nom, amenagement.taille))
    }
  }
  elements.push(creerSurface(entree.fleche, '#008b8b'))
  elements.push(creerTexte(entree.position, 'ENTRÉE', 22))
  return elements
}

function creerDetailZone(zone) {
  const elements = [creerSurface(zone.contour, zone.couleur)]
  for (const espace of espaces) {
    if (espace.zone === zone.code) {
      elements.push(creerSurface(espace.contour, espace.couleur))
      elements.push(creerTexte(espace.position, espace.nom, espace.taille, espace.rotation))
    }
  }
  const titre = zone.titre
  elements.push(creerTexte([titre.x, titre.y], titre.texte, 20, titre.rotation))
  if (zone.code === 'F') {
    elements.push(creerSurface(entree.fleche, '#008b8b'))
    elements.push(creerTexte(entree.position, 'ENTRÉE', 22))
  }
  return elements
}

function creerStand(stand) {
  let couleur = 'rgba(255,255,255,0.35)'
  let couleurTexte = 'rgba(32,37,42,0.8)'
  let libelle = stand.numero
  let taille = 13

  if (stand.statut === 'pris') {
    couleur = '#737b85'
    couleurTexte = '#ffffff'
  }
  if (stand.type === 'tournoi') {
    libelle = stand.numero + '\nTOURNOI'
    taille = 19
  } else if (stand.type === 'simulateur') {
    libelle = stand.numero + '\nSIMULATEUR'
    taille = 11
  } else if (stand.type === 'location_costume') {
    libelle = stand.numero + '\nLOCATION\nCOSTUMES'
    taille = 13
  }

  const points = [
    [stand.x, stand.y],
    [stand.x + stand.largeur, stand.y],
    [stand.x + stand.largeur, stand.y + stand.hauteur],
    [stand.x, stand.y + stand.hauteur],
  ]
  const style = new Style({
    fill: new Fill({ color: couleur }),
    stroke: new Stroke({ color: '#555d64' }),
    text: new Text({
      text: libelle,
      font: 'bold ' + taille + 'px sans-serif',
      fill: new Fill({ color: couleurTexte }),
      overflow: true,
    }),
  })
  const element = creerElement(creerPolygone(points), style, 0.9)
  element.setId(stand.id)
  element.set('stand', stand)
  return element
}

function afficherStyle(element, resolution) {
  const style = element.get('stylePlan')
  const texte = style.getText()
  const trait = style.getStroke()
  let largeurTrait = element.get('largeurTrait')
  const stand = element.get('stand')
  const zone = element.get('zone')

  if (zone) {
    trait.setColor('#555d64')
    texte.getFill().setColor('#20252a')
    if (element === elementSurvole) {
      trait.setColor('#006f79')
      texte.getFill().setColor('#006f79')
      largeurTrait = 3.2
    }
  }
  if (stand) {
    trait.setColor('#555d64')
    if (stand.statut === 'libre') {
      trait.setColor('rgba(85,93,100,0.5)')
    }
    if (element === elementSurvole || (standSelectionne.value && standSelectionne.value.id === stand.id)) {
      trait.setColor('#006f79')
      largeurTrait = 3
    }
  }
  if (texte) {
    texte.setScale(1 / resolution)
  }
  if (trait) {
    trait.setWidth(largeurTrait / resolution)
  }
  return style
}

function cadrerPlan() {
  if (!map) return
  const taille = map.getSize()
  if (!taille || taille[0] === 0 || taille[1] === 0) return

  let limites = etendue
  if (zoneActive.value) {
    limites = sourceFond.getExtent()
  }
  const limitesCamera = buffer(limites, 24)
  const largeur = limitesCamera[2] - limitesCamera[0]
  const hauteur = limitesCamera[3] - limitesCamera[1]
  const resolution = Math.max(largeur / taille[0], hauteur / taille[1])
  const vue = new View({
    projection: projection,
    center: getCenter(limitesCamera),
    extent: limitesCamera,
    resolution: resolution,
    maxResolution: resolution,
    minResolution: resolution / 8,
    showFullExtent: true,
    enableRotation: false,
    smoothExtentConstraint: false,
    smoothResolutionConstraint: false,
  })
  map.setView(vue)
}

function actualiserPlan() {
  effacerSurvol()
  sourceFond.clear()
  sourceZones.clear()
  sourceStands.clear()

  if (zoneActive.value) {
    sourceFond.addFeatures(creerDetailZone(zoneActive.value))
    for (const stand of props.emplacements) {
      if (stand.zone === zoneActive.value.code) {
        sourceStands.addFeature(creerStand(stand))
      }
    }
  } else {
    sourceFond.addFeatures(creerVueGenerale())
    for (const zone of zones) {
      sourceZones.addFeature(creerZone(zone))
    }
  }
  map.getTargetElement().style.cursor = 'grab'
  cadrerPlan()
}

function ouvrirZone(zone, notifier = true) {
  zoneActive.value = zone
  standSelectionne.value = null
  emit('selection-stand', null)
  actualiserPlan()
  if (notifier) {
    emit('selection-zone', zone)
  }
}

function revenirAuPlanGeneral(notifier = true) {
  zoneActive.value = null
  standSelectionne.value = null
  emit('selection-stand', null)
  actualiserPlan()
  if (notifier) {
    emit('selection-zone', null)
  }
}

function restaurerZone(code) {
  const zone = zones.find(item => item.code === code)
  if (zone) {
    if (!zoneActive.value || zoneActive.value.code !== zone.code) {
      ouvrirZone(zone, false)
    }
  } else if (zoneActive.value) {
    revenirAuPlanGeneral(false)
  }
}

function gererClic(event) {
  let coucheCible = coucheZones
  if (zoneActive.value) {
    coucheCible = coucheStands
  }
  const element = map.forEachFeatureAtPixel(event.pixel, function(feature) {
    return feature
  }, {
    layerFilter: function(couche) {
      return couche === coucheCible
    },
    hitTolerance: 2,
  })

  if (!zoneActive.value) {
    if (element) {
      ouvrirZone(element.get('zone'))
    }
    return
  }

  let stand = null
  if (element) {
    stand = element.get('stand')
  }
  standSelectionne.value = stand
  coucheStands.changed()
  emit('selection-stand', stand)
}

async function positionnerInfobulle(pixel) {
  await nextTick()
  if (!map || !infobulle.value || !emplacementSurvole.value) return
  const taille = map.getSize()
  if (!taille) return
  const dimensions = infobulle.value.getBoundingClientRect()
  const decalage = 14
  const marge = 8
  let x = pixel[0] + decalage
  let y = pixel[1] + decalage

  if (x + dimensions.width > taille[0] - marge) {
    x = pixel[0] - dimensions.width - decalage
  }
  if (y + dimensions.height > taille[1] - marge) {
    y = pixel[1] - dimensions.height - decalage
  }
  x = Math.max(marge, Math.min(x, taille[0] - dimensions.width - marge))
  y = Math.max(marge, Math.min(y, taille[1] - dimensions.height - marge))
  positionInfobulle.value = { x: x, y: y }
}

async function survolerPlan(event) {
  const conteneur = map.getTargetElement()
  if (event.dragging) {
    effacerSurvol()
    conteneur.style.cursor = 'grabbing'
    return
  }
  let coucheCible = coucheZones
  if (zoneActive.value) {
    coucheCible = coucheStands
  }
  const element = map.forEachFeatureAtPixel(event.pixel, function(feature) {
    return feature
  }, {
    layerFilter: function(couche) {
      return couche === coucheCible
    },
  })
  if (elementSurvole !== (element || null)) {
    elementSurvole = element || null
    coucheZones.changed()
    coucheStands.changed()
  }
  conteneur.title = ''
  emplacementSurvole.value = null
  if (element) {
    conteneur.style.cursor = 'pointer'
    const zone = element.get('zone')
    const stand = element.get('stand')
    if (zone) {
      conteneur.title = 'Ouvrir la zone ' + zone.nom
    } else if (stand) {
      emplacementSurvole.value = stand
      await positionnerInfobulle(event.pixel)
    }
  } else {
    conteneur.style.cursor = 'grab'
  }
}

function effacerSurvol() {
  emplacementSurvole.value = null
  if (!map) return
  if (elementSurvole) {
    elementSurvole = null
    coucheZones.changed()
    coucheStands.changed()
  }
  const conteneur = map.getTargetElement()
  conteneur.style.cursor = 'grab'
  conteneur.title = ''
}

watch(() => props.zoneInitiale, function(code) {
  if (map) restaurerZone(code)
})

watch(() => props.emplacements, function() {
  if (!map) return
  standSelectionne.value = null
  actualiserPlan()
})

onMounted(() => {
  const coucheFond = new VectorLayer({ source: sourceFond, style: afficherStyle })
  coucheZones = new VectorLayer({ source: sourceZones, style: afficherStyle })
  coucheStands = new VectorLayer({ source: sourceStands, style: afficherStyle })
  map = new Map({
    target: plan.value,
    layers: [coucheFond, coucheZones, coucheStands],
    view: new View({ projection: projection }),
  })
  map.on('change:size', cadrerPlan)
  map.on('singleclick', gererClic)
  map.on('pointermove', survolerPlan)
  map.on('movestart', effacerSurvol)
  map.getTargetElement().addEventListener('pointerleave', effacerSurvol)
  actualiserPlan()
  restaurerZone(props.zoneInitiale)
})

onUnmounted(() => {
  if (!map) return
  map.un('change:size', cadrerPlan)
  map.un('singleclick', gererClic)
  map.un('pointermove', survolerPlan)
  map.un('movestart', effacerSurvol)
  map.getTargetElement().removeEventListener('pointerleave', effacerSurvol)
  map.setTarget(undefined)
  map.dispose()
  map = undefined
})
</script>

<template>
  <section class="plan-convention">
    <h2 v-if="zoneActive">{{ zoneActive.code }} — {{ zoneActive.nom }}</h2>
    <h2 v-else>Plan de la convention</h2>

    <ul v-if="!zoneActive" class="legende-zones">
      <li v-for="zone in zones" :key="zone.code">
        <button type="button" class="bouton-zone" @click="ouvrirZone(zone)">
          <span class="couleur-zone" :style="{ backgroundColor: zone.couleur }"></span>
          <span class="libelle-zone">
            {{ zone.code }} — {{ zone.nom }}
            <small v-if="zone.code !== 'F'">
              Libres : {{ compteursZones[zone.code].libres }} · Occupés : {{ compteursZones[zone.code].occupes }}
            </small>
          </span>
        </button>
      </li>
    </ul>

    <div class="outils">
      <button v-if="zoneActive" type="button" @click="revenirAuPlanGeneral">Retour au plan général</button>
      <button type="button" @click="cadrerPlan">Recentrer</button>
      <template v-if="zoneActive && zoneActive.code !== 'F'">
        <span><i class="statut libre"></i> Libres : {{ compteursZones[zoneActive.code].libres }}</span>
        <span><i class="statut pris"></i> Occupés : {{ compteursZones[zoneActive.code].occupes }}</span>
      </template>
    </div>

    <div class="carte">
      <div
        ref="plan"
        class="plan"
        tabindex="0"
        aria-label="Plan interactif des zones de la convention"
        :aria-describedby="emplacementSurvole ? 'info-emplacement' : undefined"
      ></div>
      <div
        v-if="emplacementSurvole"
        id="info-emplacement"
        ref="infobulle"
        class="infobulle"
        role="tooltip"
        :style="{ left: positionInfobulle.x + 'px', top: positionInfobulle.y + 'px' }"
      >
        <strong v-if="emplacementSurvole.prestataireId !== null">{{ emplacementSurvole.nomPrestataire || 'Stand occupé' }}</strong>
        <strong v-else>Emplacement libre</strong>
        <span>{{ emplacementSurvole.numero }} · Zone {{ emplacementSurvole.zone }}</span>
        <span>{{ nomsTypes[emplacementSurvole.type] || 'Stand' }}</span>
        <small v-if="emplacementSurvole.prestataireId !== null">Cliquer pour consulter la fiche</small>
      </div>
    </div>

    <p v-if="!zoneActive" class="indications">Cliquer sur une zone pour l’explorer.</p>
    <template v-else>
      <p class="indications">Glisser pour déplacer le plan · Molette pour zoomer</p>
      <p v-if="zoneActive.code !== 'F'" class="selection" aria-live="polite">
        <template v-if="standSelectionne && standSelectionne.prestataireId !== null">Ouverture de {{ standSelectionne.nomPrestataire }}…</template>
        <template v-else-if="standSelectionne">Emplacement {{ standSelectionne.numero }} libre.</template>
        <template v-else>Cliquer sur un stand occupé pour consulter sa fiche.</template>
      </p>
    </template>
  </section>
</template>

<style scoped>
.plan-convention { margin-top: 20px; }
.legende-zones {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 20px;
  padding: 0;
  list-style: none;
}
.bouton-zone {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 0;
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.bouton-zone:hover { text-decoration: underline; }
.libelle-zone { text-align: left; }
.libelle-zone small { display: block; margin-top: 3px; color: #52616b; font-size: 12px; }
.couleur-zone, .statut {
  display: inline-block;
  width: 18px;
  height: 14px;
  border: 1px solid #555d64;
}
.outils, .outils > span { display: flex; align-items: center; gap: 8px; }
.outils { flex-wrap: wrap; gap: 8px 18px; margin-bottom: 12px; font-size: 14px; }
.libre { background: rgba(255,255,255,0.35); border-color: rgba(85,93,100,0.5); }
.pris { background: #737b85; }
.carte { position: relative; }
.plan {
  height: 78vh;
  min-height: 500px;
  max-height: 900px;
  background: white;
  border: 1px solid #b5bbc0;
  cursor: grab;
}
.indications, .selection { margin: 8px 0; font-size: 13px; }
.selection { min-height: 18px; }
.infobulle {
  position: absolute;
  z-index: 5;
  pointer-events: none;
  width: max-content;
  max-width: min(250px, calc(100% - 16px));
  box-sizing: border-box;
  padding: 8px 10px;
  background: #fff;
  color: #20252a;
  border: 1px solid #b5bbc0;
  border-radius: 4px;
  font-size: 13px;
  line-height: 1.4;
}
.infobulle strong {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.infobulle span { display: block; margin-top: 2px; }
.infobulle small { display: block; margin-top: 5px; color: #52616b; }
</style>
