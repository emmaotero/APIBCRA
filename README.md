# Comparador de Financiamiento BCRA
### Para emprendedores · Consultora de Negocios

Datos en tiempo real del **Régimen de Transparencia del BCRA v1.0**.  
Sin costo de APIs de IA. Sin autenticación requerida.

---

## Estructura del proyecto

```
bcra-comparador/
├── api/
│   └── bcra.js          ← Proxy serverless (Vercel Function)
├── public/
│   └── index.html       ← Frontend completo
└── vercel.json          ← Configuración de Vercel
```

---

## Deploy en Vercel (5 pasos, ~10 minutos)

### 1. Crear cuenta en Vercel
Ir a [vercel.com](https://vercel.com) → Sign up con GitHub/Google (gratis).

### 2. Subir el proyecto a GitHub
```bash
cd bcra-comparador
git init
git add .
git commit -m "Comparador BCRA inicial"
# Crear repo en github.com y luego:
git remote add origin https://github.com/TU_USUARIO/bcra-comparador.git
git push -u origin main
```

### 3. Importar en Vercel
- Dashboard de Vercel → **Add New Project**
- Elegir el repo `bcra-comparador`
- **Framework Preset**: Other
- **Root Directory**: `.` (dejar como está)
- Click **Deploy**

### 4. ¡Listo!
Vercel te da una URL del tipo `https://bcra-comparador-xxx.vercel.app`.

### 5. Dominio propio (opcional)
En Vercel → Settings → Domains → agregar `comparador.tuconsultora.com.ar`.

---

## Integrarlo en tu página existente

Si tu consultora ya tiene web en Vercel/Netlify, hay dos opciones:

### Opción A — Subdominio dedicado
Deployar este proyecto como `comparador.tuconsultora.com.ar`.
Enlazarlo desde tu web principal con un botón o link.

### Opción B — Dentro de tu proyecto existente
Copiar los archivos a tu proyecto:
- `api/bcra.js` → en la carpeta `api/` de tu proyecto
- El contenido de `public/index.html` → en una página nueva (ej: `/herramientas/financiamiento`)

---

## Cómo funciona (sin costo de IA)

```
Usuario → Tu frontend → /api/bcra (Vercel Function) → API BCRA → respuesta
```

El proxy en `api/bcra.js`:
- ✅ Resuelve el problema de CORS
- ✅ Agrega 5 minutos de cache (menos llamadas al BCRA)
- ✅ Valida los endpoints permitidos
- ✅ Gratis en el plan Free de Vercel (hasta 100k requests/mes)

---

## Endpoints disponibles

| Producto              | Endpoint                        |
|-----------------------|---------------------------------|
| Préstamos personales  | `/Prestamos/Personales`         |
| Préstamos prendarios  | `/Prestamos/Prendarios`         |
| Préstamos hipotecarios| `/Prestamos/Hipotecarios`       |
| Tarjetas de crédito   | `/TarjetasCredito`              |
| Cajas de ahorro       | `/CajasAhorros`                 |
| Paquetes de productos | `/PaquetesProductos`            |
| Plazos fijos          | `/PlazosFijos`                  |

---

## Personalización rápida

En `public/index.html`, buscar y cambiar:
- **"Comparador de Financiamiento"** → el nombre que prefieras
- **"Para emprendedores · Consultora de Negocios"** → el tagline de tu marca
- Colores principales: variables CSS al inicio del `<style>` (`--accent`, `--bg`, etc.)
