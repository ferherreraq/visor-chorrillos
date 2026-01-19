# 🗺️ Visor Geográfico - Distrito de Chorrillos

Sistema de información geográfica web para la visualización y gestión de equipamiento urbano del distrito de Chorrillos, Lima, Perú.

## 📁 Estructura de Archivos

```
visor-chorrillos/
│
├── index.html              # Página principal
├── styles.css              # Estilos CSS
├── config.js               # Configuración de capas
├── app.js                  # Lógica de la aplicación
├── logo_chorrillos.png     # Logo del distrito
│
└── data/                   # Carpeta de datos GeoJSON
    ├── limites_chorrillos.geojson
    ├── educacion_chorrillos.geojson
    ├── salud_chorrillos.geojson
    ├── parques_chorrillos.geojson
    ├── deportes_chorrillos.geojson
    ├── camaras_chorrillos.geojson
    ├── comisarias_chorrillos.geojson
    ├── serenazgo_chorrillos.geojson
    └── mercados_chorrillos.geojson
```

## 🚀 Instalación y Uso

### Opción 1: Servidor Local Simple

1. **Crea la estructura de carpetas:**
```bash
mkdir visor-chorrillos
cd visor-chorrillos
mkdir data
```

2. **Copia todos los archivos** (index.html, styles.css, config.js, app.js)

3. **Coloca tu logo** (`logo_chorrillos.png`) en la raíz

4. **Coloca tus archivos GeoJSON** en la carpeta `data/`

5. **Inicia un servidor local:**

#### Usando Python 3:
```bash
python -m http.server 8000
```

#### Usando Python 2:
```bash
python -m SimpleHTTPServer 8000
```

#### Usando Node.js (http-server):
```bash
npx http-server -p 8000
```

6. **Abre tu navegador:** `http://localhost:8000`

### Opción 2: Live Server en VSC

1. Instala la extensión **"Live Server"** en Visual Studio Code
2. Haz clic derecho en `index.html`
3. Selecciona **"Open with Live Server"**

## 📋 Configuración de Capas

Edita el archivo `config.js` para agregar o modificar capas:

```javascript
{
    id: "tu_capa",
    name: "Nombre de tu Capa",
    file: "data/tu_archivo.geojson",
    type: "geojson",
    visible: true,
    icon: "map-marker",        // Icono de Font Awesome
    color: "#ff5733",          // Color del icono
    category: "tu_categoria"
}
```

## 🗂️ Formato de Archivos GeoJSON

### Para Puntos (Equipamiento):
```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [-77.0128, -12.1694]
      },
      "properties": {
        "nombre": "Centro Educativo XYZ",
        "tipo": "Secundaria",
        "direccion": "Av. Principal 123"
      }
    }
  ]
}
```

### Para Polígonos (Límites):
```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[
          [-77.0, -12.1],
          [-77.0, -12.2],
          [-77.1, -12.2],
          [-77.1, -12.1],
          [-77.0, -12.1]
        ]]
      },
      "properties": {
        "nombre": "Distrito de Chorrillos"
      }
    }
  ]
}
```

## 🎨 Características

- ✅ Visualización de múltiples capas temáticas
- ✅ Control de visibilidad de capas
- ✅ Carga dinámica de GeoJSON
- ✅ Soporte para servicios WMS
- ✅ Geolocalización
- ✅ Búsqueda de ubicaciones
- ✅ Impresión de mapas
- ✅ Pantalla completa
- ✅ Diseño responsive
- ✅ Popups informativos

## 🛠️ Tecnologías

- **Leaflet.js** - Librería de mapas
- **Font Awesome** - Iconografía
- **HTML5/CSS3** - Estructura y diseño
- **JavaScript ES6** - Lógica de la aplicación

## 📝 Notas Importantes

1. **CORS**: Si tienes problemas cargando archivos locales, usa un servidor local (no abras el archivo directamente en el navegador)

2. **Logo**: El sistema buscará `logo_chorrillos.png` en la raíz. Si no existe, mostrará un espacio en blanco.

3. **GeoJSON**: Si algún archivo GeoJSON no existe, el sistema continuará cargando las demás capas sin detenerse.

4. **Coordenadas**: Asegúrate de usar el formato correcto: `[longitud, latitud]` (X, Y)

## 🔧 Resolución de Problemas

### Los GeoJSON no se cargan:
- Verifica la ruta en `config.js`
- Asegúrate de estar usando un servidor local
- Verifica la consola del navegador (F12) para errores

### El logo no aparece:
- Verifica que el archivo se llame exactamente `logo_chorrillos.png`
- Verifica la ruta del archivo

### Error CORS:
- Usa un servidor local (Python, Node.js, o Live Server)
- No abras el HTML directamente con doble clic

## 📞 Soporte

Para consultas o problemas, revisa la consola del navegador (F12) que muestra mensajes detallados de cada operación.

## 📄 Licencia

Proyecto desarrollado para la Municipalidad Distrital de Chorrillos.

---

**Desarrollado por ferherreraq para el Distrito de Chorrillos**