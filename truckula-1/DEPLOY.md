# 📦 Guía de Deploy — GitHub + Vercel

## PASO 1 — Subir a GitHub

```bash
# Entrar a la carpeta
cd truckula

# Inicializar git
git init

# Agregar todos los archivos
git add .

# Primer commit
git commit -m "🗺️ Initial commit — TruckUla"

# Crear repo en GitHub (necesitas cuenta en github.com)
# Ve a https://github.com/new
# Nombre: truckula
# Visibilidad: Public o Private
# NO marques "Initialize with README" (ya tenemos uno)

# Conectar con GitHub (cambia TU_USUARIO por tu usuario real)
git remote add origin https://github.com/TU_USUARIO/truckula.git

# Subir
git branch -M main
git push -u origin main
```

✅ Tu código ya está en GitHub.

---

## PASO 2 — Deploy en Vercel

### Opción A — Desde la web (más fácil)

1. Ve a https://vercel.com y crea cuenta gratis (puedes entrar con tu GitHub)
2. Click en **"Add New Project"**
3. Selecciona tu repo **truckula**
4. En **"Environment Variables"** agrega:
   - `VITE_MAPBOX_TOKEN` → tu token de Mapbox
   - `VITE_SOCKET_URL` → URL de tu backend (o déjalo vacío por ahora)
5. Click en **Deploy**
6. En ~1 minuto tendrás tu URL: `https://truckula-xxx.vercel.app`

### Opción B — Desde terminal

```bash
# Instalar CLI de Vercel
npm install -g vercel

# Hacer deploy (te pedirá login la primera vez)
vercel

# Para producción
vercel --prod
```

---

## PASO 3 — Obtener tu token de Mapbox (GRATIS)

1. Ve a https://account.mapbox.com/auth/signup
2. Crea cuenta gratis
3. Ve a https://account.mapbox.com/access-tokens
4. Copia el **Default public token**
5. Pégalo en tu `.env` como `VITE_MAPBOX_TOKEN=pk.eyJ1...`
6. En Vercel agrégalo como variable de entorno

---

## PASO 4 — Actualizar cambios

```bash
# Cada vez que hagas cambios:
git add .
git commit -m "descripción del cambio"
git push

# Vercel hace deploy automático al detectar el push ✅
```
