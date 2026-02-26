// src/app/config/map.config.ts

export const BASE_MAPS_CONFIG = [

  {
    id: 'streets1',
    name: 'Calles',
    url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
    img: 'https://a.basemaps.cartocdn.com/light_all/7/63/42.png',
    attr: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
  },
  {
    id: 'streets',
    name: 'Calles',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    // Miniatura de OpenStreetMap (estilo estándar)
    img: 'https://b.tile.openstreetmap.org/7/63/42.png',
    attr: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  },
  {
    id: 'satellite',
    name: 'Satélite',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    // Miniatura de Esri Satélite
    img: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/4/5/9',
    attr: 'Esri, Maxar, Earthstar Geographics, and the GIS User Community'
  },
  {
    id: 'dark',
    name: 'Oscuro',
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    // Miniatura de CartoDB Dark Matter
    img: 'https://a.basemaps.cartocdn.com/dark_all/4/4/6.png',
    attr: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
  },
  {
    id: 'topo',
    name: 'Relieve',
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    img: 'https://a.tile.opentopomap.org/7/63/42.png',
    attr: 'Map data: &copy; OSM contributors, SRTM | Map style: &copy; OpenTopoMap'
  }
];
