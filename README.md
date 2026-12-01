# Barça App (Ionic + React + TypeScript)

Consume https://api-barca.onrender.com (cambia la URL en `src/config.ts`).

## Probar en el navegador
npm install
npm run dev

## Logo / ícono
Pon tu logo en `assets/icon-only.png` (1024x1024 PNG) antes de subir a GitHub.

## Generar el APK (sin Android Studio)
1. Sube esta carpeta a un repositorio de GitHub (rama `main`).
2. Ve a la pestaña **Actions** → **Build APK** → **Run workflow** (también corre solo en cada push).
3. Al terminar, abre la ejecución y descarga el artefacto `barca-app-apk` (contiene `app-debug.apk`).
4. Pasa el APK al celular e instálalo (permite "instalar apps desconocidas").

## Fotos de jugadores
Ver `public/players/LEEME.txt`: ahí está el nombre exacto de archivo de cada jugador.
Si no hay foto, la app muestra un ícono de persona.
