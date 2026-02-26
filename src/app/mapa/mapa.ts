// --- NÚCLEO DE ANGULAR ---
import {
  AfterViewInit, // Ciclo de vida: se ejecuta cuando el HTML ya está listo (necesario para Leaflet).
  Component,     // Decorador para definir que esta clase es un componente.
  signal,        // Estado reactivo: actualiza el HTML de forma ultra-rápida sin recargar todo.
  NgZone,        // Control de rendimiento: permite ejecutar código "fuera" del motor de Angular.
  inject,         // Forma moderna de inyectar servicios (Angular 16+).
  ViewChild,
  ElementRef
} from '@angular/core';

import { CommonModule } from '@angular/common'; // Directivas básicas: *ngIf, *ngFor, etc.
import { FormsModule } from '@angular/forms';   // Soporte para formularios ([(ngModel)]).

// --- MAPAS (LEAFLET) ---
import * as L from 'leaflet'; // Importa la librería Leaflet para renderizar el mapa.

// --- PRIMENG 18 (Interfaz de Usuario) ---
import { ToolbarModule } from 'primeng/toolbar';     // Barra de herramientas superior.
import { TabsModule } from 'primeng/tabs';           // Pestañas (Capas / Herramientas).
import { ButtonModule } from 'primeng/button';       // Botones estilizados.
import { InputTextModule } from 'primeng/inputtext'; // Campos de texto de búsqueda.
import { CardModule } from 'primeng/card';           // Contenedor tipo tarjeta para el panel lateral.
import { TreeModule } from 'primeng/tree';           // Árbol jerárquico para las capas SIG.
import { IconFieldModule } from 'primeng/iconfield'; // Contenedor para iconos dentro de inputs.
import { InputIconModule } from 'primeng/inputicon'; // Icono específico para campos de búsqueda.
import { TooltipModule } from 'primeng/tooltip';     // Mensajes flotantes al pasar el mouse.
import { DrawerModule } from 'primeng/drawer';       // Panel lateral responsivo (sustituye a Sidebar).
import { TreeNode } from 'primeng/api';              // Interfaz para definir la estructura del árbol de capas.


// Configuración de mapas (Asegúrate de tener este archivo con las URLs)
import { BASE_MAPS_CONFIG } from './../config/tipos_mapa';



@Component({
  selector: 'app-mapa',
  standalone: true, // Indica que no necesita un AppModule.
  imports: [
    CommonModule,
    ToolbarModule,
    TabsModule,
    ButtonModule,
    InputTextModule,
    CardModule,
    TreeModule,
    IconFieldModule,
    InputIconModule,
    TooltipModule,
    DrawerModule,

  ],
  templateUrl: './mapa.html',
  styleUrl: './mapa.scss'
})
export class Mapa implements AfterViewInit {
  // Referencias privadas al mapa y a la capa actual de fondo (satélite, calles, etc.)
  private map!: L.Map;
  private currentTileLayer?: L.TileLayer;

  // Inyectamos NgZone para gestionar el rendimiento de los eventos del mouse
  private zone = inject(NgZone);

  // --- VARIABLES DE ESTADO (UI) ---
  activeTab: string = 'capas';      // Controla qué pestaña está abierta en el panel.
  selectedBaseMapId: string = 'streets'; // ID del mapa base seleccionado actualmente.
  drawerVisible: boolean = false;   // Controla si el menú lateral móvil está abierto o cerrado.

  // --- REACTIVIDAD CON SIGNALS ---
  // Guardamos lat y lon en una señal. Esto hace que cuando cambien,
  // Angular solo refresque el pequeño texto de las coordenadas en el footer.
  coordenadas = signal({ lat: '-16.5000', lng: '-68.1500' });


  @ViewChild('mapContainer') mapContainer!: ElementRef;

  // Datos para los componentes de PrimeNG
  selectedCapas: TreeNode[] = []; // Almacena qué capas del árbol han sido marcadas.
  readonly baseMaps = BASE_MAPS_CONFIG; // Configuración de URLs y nombres de los mapas base.

  // Estructura de datos para el p-tree (Capas SIG)
  capasGis: TreeNode[] = [
    {
      label: 'Infraestructura',
      expanded: true,
      children: [
        { label: 'Red Vial Fundamental', icon: 'pi pi-map', key: 'vias' },
        { label: 'Centros de Salud', icon: 'pi pi-building', key: 'salud' }
      ]
    }
  ];

  /**
   * Ciclo de vida: Se ejecuta después de que Angular renderiza el HTML.
   * Es vital para Leaflet porque necesita que el <div id="map"> ya exista.
   */
  ngAfterViewInit(): void {
    this.initMap();
  }

  /**
   * Inicializa el objeto de mapa, eventos y configuración inicial.
   */
  private initMap(): void {
    // 1. Crear el objeto mapa y centrarlo
    this.map = L.map('map', {
      center: [-16.5, -68.15],
      zoom: 6,
      zoomControl: false // Desactivamos el zoom nativo de Leaflet para usar nuestros botones PrimeNG.
    });

    // 2. OPTIMIZACIÓN CRÍTICA (NgZone):
    // El evento 'mousemove' se dispara muchísimas veces por segundo.
    // 'runOutsideAngular' evita que Angular ejecute su pesado motor de detección de cambios
    // cada vez que el mouse se mueve un píxel. Solo la Signal actualizará el DOM.
    this.zone.runOutsideAngular(() => {
      this.map.on('mousemove', (e: L.LeafletMouseEvent) => {
        this.coordenadas.set({
          lat: e.latlng.lat.toFixed(4),
          lng: e.latlng.lng.toFixed(4)
        });
      });
    });

    // 3. Cargar el mapa base por defecto
    this.changeBaseMap(this.baseMaps[0]);

    // 4. Escuchar el redimensionamiento de la ventana para que el mapa no se vea cortado
    window.addEventListener('resize', () => this.map.invalidateSize());
  }

  /**
   * Cambia la capa de fondo (TileLayer) del mapa.
   * @param config Objeto con la URL y atribución del proveedor de mapas.
   */
  changeBaseMap(config: any) {
    this.selectedBaseMapId = config.id;
    // Si ya hay una capa puesta, la quitamos antes de poner la nueva
    if (this.currentTileLayer) {
      this.map.removeLayer(this.currentTileLayer);
    }
    // Creamos la nueva capa y la añadimos al mapa
    this.currentTileLayer = L.tileLayer(config.url, {
      attribution: config.attr,
      maxZoom: 19
    }).addTo(this.map);
  }

  // --- MÉTODOS DE NAVEGACIÓN ---
  zoomIn() { this.map.zoomIn(); } // Aumentar zoom
  zoomOut() { this.map.zoomOut(); } // Disminuir zoom

  /**
   * Usa la API del navegador para obtener la ubicación GPS del usuario.
   */
  locateMe() {
    this.map.locate({ setView: true, maxZoom: 16 });
  }
}
