// ===== VARIABLES GLOBALES =====
let map;
const layers = {};
const customLayers = [];

// ===== INICIALIZACIÓN DEL MAPA =====
function initMap() {
    // Crear el mapa
    map = L.map('map').setView(mapConfig.center, mapConfig.zoom);

    // Configurar límites de zoom
    map.setMinZoom(mapConfig.minZoom);
    map.setMaxZoom(mapConfig.maxZoom);

    // Agregar capa base
    L.tileLayer(baseLayers.openstreetmap.url, {
        maxZoom: mapConfig.maxZoom,
        attribution: baseLayers.openstreetmap.attribution
    }).addTo(map);

    console.log('✓ Mapa inicializado correctamente');
}

// ===== FUNCIÓN PARA CREAR ICONOS =====
function createIcon(iconName, color) {
    return L.divIcon({
        className: 'custom-icon',
        html: `<div style="background: ${color}; width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 16px; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"><i class="fas fa-${iconName}"></i></div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15]
    });
}

// ===== FUNCIÓN PARA CARGAR GEOJSON =====
function loadGeoJSON(config) {
    console.log(`Cargando capa: ${config.name}...`);
    document.querySelector('.loading').classList.add('active');
    
    fetch(config.file)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            let geojsonLayer;

            // Si tiene estilo definido (para polígonos como límites)
            if (config.style) {
                geojsonLayer = L.geoJSON(data, {
                    style: config.style,
                    onEachFeature: function(feature, layer) {
                        if (feature.properties) {
                            let popupContent = `<div class="popup-content"><h4>${config.name}</h4>`;
                            Object.keys(feature.properties).forEach(key => {
                                popupContent += `<p><strong>${key}:</strong> ${feature.properties[key]}</p>`;
                            });
                            popupContent += '</div>';
                            layer.bindPopup(popupContent);
                        }
                    }
                });
            } else {
                // Para puntos con iconos
                geojsonLayer = L.geoJSON(data, {
                    pointToLayer: function(feature, latlng) {
                        return L.marker(latlng, {
                            icon: createIcon(config.icon, config.color)
                        });
                    },
                    onEachFeature: function(feature, layer) {
                        if (feature.properties) {
                            let popupContent = `<div class="popup-content"><h4>${
                                feature.properties.nombre || 
                                feature.properties.name || 
                                feature.properties.NOMBRE ||
                                config.name
                            }</h4>`;
                            
                            Object.keys(feature.properties).forEach(key => {
                                if (key.toLowerCase() !== 'nombre' && key.toLowerCase() !== 'name') {
                                    popupContent += `<p><strong>${key}:</strong> ${feature.properties[key]}</p>`;
                                }
                            });
                            popupContent += '</div>';
                            layer.bindPopup(popupContent);
                        }
                    }
                });
            }

            // Guardar la capa
            layers[config.id] = geojsonLayer;

            // Agregar al mapa si está visible
            if (config.visible) {
                geojsonLayer.addTo(map);
            }

            // Si es la capa de límites, ajustar el zoom
            if (config.zoomToBounds) {
                map.fitBounds(geojsonLayer.getBounds(), {padding: [50, 50]});
            }

            document.querySelector('.loading').classList.remove('active');
            console.log(`✓ Capa ${config.name} cargada exitosamente`);
        })
        .catch(error => {
            document.querySelector('.loading').classList.remove('active');
            console.warn(`⚠ No se pudo cargar ${config.name}: ${error.message}`);
            // No mostrar alert para no interrumpir la demo
        });
}

// ===== CARGAR TODAS LAS CAPAS CONFIGURADAS =====
function initializeLayers() {
    console.log('Iniciando carga de capas...');
    layersConfig.forEach(config => {
        loadGeoJSON(config);
    });
}

// ===== CONTROL DE CAPAS =====
function setupLayerControls() {
    document.querySelectorAll('.layer-item input[type="checkbox"]').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const layerId = this.id.replace('layer-', '');
            if (layers[layerId]) {
                if (this.checked) {
                    layers[layerId].addTo(map);
                    console.log(`✓ Capa ${layerId} activada`);
                } else {
                    map.removeLayer(layers[layerId]);
                    console.log(`✓ Capa ${layerId} desactivada`);
                }
            }
        });
    });
}

// ===== TOGGLE SIDEBAR =====
function setupSidebar() {
    document.getElementById('toggle-sidebar').addEventListener('click', function() {
        document.getElementById('sidebar').classList.toggle('collapsed');
        const icon = this.querySelector('i');
        icon.className = document.getElementById('sidebar').classList.contains('collapsed') ? 
            'fas fa-bars' : 'fas fa-times';
    });
}

// ===== CARGAR GEOJSON EXTERNO =====
function setupCustomGeoJSON() {
    document.getElementById('load-geojson').addEventListener('click', function() {
        const url = document.getElementById('geojson-url').value.trim();
        if (!url) {
            alert('Por favor ingrese una URL válida');
            return;
        }

        document.querySelector('.loading').classList.add('active');
        
        fetch(url)
            .then(response => response.json())
            .then(data => {
                const geojsonLayer = L.geoJSON(data, {
                    onEachFeature: function(feature, layer) {
                        if (feature.properties) {
                            let popupContent = '<div class="popup-content"><h4>Capa Externa</h4>';
                            Object.keys(feature.properties).forEach(key => {
                                popupContent += `<p><strong>${key}:</strong> ${feature.properties[key]}</p>`;
                            });
                            popupContent += '</div>';
                            layer.bindPopup(popupContent);
                        }
                    }
                }).addTo(map);
                
                customLayers.push(geojsonLayer);
                map.fitBounds(geojsonLayer.getBounds());
                document.querySelector('.loading').classList.remove('active');
                alert('GeoJSON cargado exitosamente');
                console.log('✓ GeoJSON externo cargado');
            })
            .catch(error => {
                document.querySelector('.loading').classList.remove('active');
                alert('Error al cargar GeoJSON: ' + error.message);
                console.error('✗ Error al cargar GeoJSON:', error);
            });
    });
}

// ===== CARGAR WMS EXTERNO =====
function setupCustomWMS() {
    document.getElementById('load-wms').addEventListener('click', function() {
        const url = document.getElementById('wms-url').value.trim();
        const layerName = document.getElementById('wms-layers').value.trim();
        
        if (!url || !layerName) {
            alert('Por favor complete todos los campos');
            return;
        }

        const wmsLayer = L.tileLayer.wms(url, {
            layers: layerName,
            format: 'image/png',
            transparent: true,
            attribution: 'WMS Layer'
        }).addTo(map);

        customLayers.push(wmsLayer);
        alert('Capa WMS agregada exitosamente');
        console.log('✓ Capa WMS agregada');
    });
}

// ===== MI UBICACIÓN =====
function setupGeolocation() {
    document.getElementById('btn-locate').addEventListener('click', function() {
        map.locate({setView: true, maxZoom: 16});
    });

    map.on('locationfound', function(e) {
        L.marker(e.latlng, {
            icon: L.divIcon({
                className: 'custom-icon',
                html: '<div style="background: #3498db; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px rgba(0,0,0,0.5);"></div>',
                iconSize: [20, 20],
                iconAnchor: [10, 10]
            })
        }).addTo(map)
            .bindPopup('Usted está aquí')
            .openPopup();
        console.log('✓ Ubicación encontrada');
    });

    map.on('locationerror', function(e) {
        alert('No se pudo obtener su ubicación: ' + e.message);
        console.error('✗ Error de geolocalización:', e.message);
    });
}

// ===== PANTALLA COMPLETA =====
function setupFullscreen() {
    document.getElementById('btn-fullscreen').addEventListener('click', function() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
            this.querySelector('i').className = 'fas fa-compress';
        } else {
            document.exitFullscreen();
            this.querySelector('i').className = 'fas fa-expand';
        }
    });
}

// ===== IMPRIMIR =====
function setupPrint() {
    document.getElementById('btn-print').addEventListener('click', function() {
        window.print();
    });
}

// ===== BÚSQUEDA =====
function setupSearch() {
    document.getElementById('search-btn').addEventListener('click', performSearch);
    document.getElementById('search-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

function performSearch() {
    const query = document.getElementById('search-input').value.trim();
    if (query) {
        console.log('Búsqueda:', query);
        alert(`Función de búsqueda: "${query}"\n\nPara implementar búsqueda completa, integrar con:\n- Nominatim (OpenStreetMap)\n- Google Geocoding API\n- Servicios de la municipalidad`);
    }
}

// ===== INICIALIZACIÓN PRINCIPAL =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('=================================');
    console.log('VISOR GEOGRÁFICO - CHORRILLOS');
    console.log('=================================');
    
    // Inicializar mapa
    initMap();
    
    // Configurar controles
    setupLayerControls();
    setupSidebar();
    setupCustomGeoJSON();
    setupCustomWMS();
    setupGeolocation();
    setupFullscreen();
    setupPrint();
    setupSearch();
    
    // Cargar capas después de un breve delay
    setTimeout(initializeLayers, 500);
    
    console.log('✓ Sistema inicializado correctamente');
});