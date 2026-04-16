# 🚛 TruckUla

App de navegación en tiempo real con tráfico, reportes de usuarios y rutas inteligentes.

## 🚀 Stack

| Capa | Tecnología |
|------|-----------|
| Frontend | React + Vite |
| Mapa | Mapbox GL JS |
| Tiempo real | Socket.io |
| Rutas | Mapbox Directions API |
| Estilos | CSS Variables |
| Deploy | Vercel |

## ⚡ Instalación local

```bash
# 1. Clonar el repo
git clone https://github.com/TU_USUARIO/truckula.git
cd truckula

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Edita .env y agrega tu token de Mapbox

# 4. Correr en desarrollo
npm run dev
```

Abre http://localhost:5173

## 🔑 APIs necesarias

| API | Para qué | Link | Precio |
|-----|---------|------|--------|
| **Mapbox** | Mapa + rutas + tráfico | https://account.mapbox.com | Gratis hasta 50k req/mes |
| **OpenRouteService** | Rutas alternativas | https://openrouteservice.org | Gratis |
| **HERE Maps** | Tráfico extra | https://developer.here.com | Gratis tier |
| **Google Maps** | Geocoding opcional | https://console.cloud.google.com | Pago por uso |

## 📁 Estructura del proyecto

```
truckula/
├── public/
├── src/
│   ├── components/
│   │   ├── MapPage.jsx        ← Mapa principal
│   │   ├── SearchBar.jsx      ← Buscador con autocomplete
│   │   ├── ReportButton.jsx   ← Reportar incidentes
│   │   ├── BottomPanel.jsx    ← Panel de ruta
│   │   ├── TrafficAlerts.jsx  ← Alertas en tiempo real
│   │   └── LoginPage.jsx      ← Autenticación
│   ├── hooks/
│   │   ├── useLocation.js     ← GPS del dispositivo
│   │   └── useSocket.js       ← Conexión Socket.io
│   ├── services/
│   │   └── routingService.js  ← Cálculo de rutas
│   └── styles/
│       └── global.css
├── .env.example
├── vercel.json
└── vite.config.js
```

## 🌐 Deploy en Vercel

```bash
# Opción 1: desde la web
# 1. Sube el repo a GitHub
# 2. Ve a https://vercel.com/new
# 3. Importa tu repo
# 4. En "Environment Variables" agrega VITE_MAPBOX_TOKEN
# 5. Click en Deploy ✅

# Opción 2: desde terminal
npm i -g vercel
vercel
```

## ✨ Features

- 📍 Geolocalización en tiempo real con watchPosition
- 🗺️ Mapa con capa de tráfico (verde/amarillo/rojo)
- 🔍 Búsqueda de destinos con autocomplete
- ⚠️ Reportes de usuarios: policía, accidente, peligro, tráfico
- 📡 Actualizaciones en tiempo real via Socket.io
- 🧭 Cálculo de rutas con ETA dinámico

## 📌 Próximos pasos

- [ ] Backend Node.js + Socket.io
- [ ] Base de datos PostgreSQL + PostGIS
- [ ] Autenticación JWT completa
- [ ] Instrucciones de voz
- [ ] App móvil con React Native
