// api/bcra.js  –  Vercel Serverless Function
// Actúa como proxy entre tu frontend y la API del BCRA,
// resolviendo el problema de CORS sin costo adicional.

const BCRA_BASE = "https://api.bcra.gob.ar/transparencia/v1.0";

const ALLOWED_ENDPOINTS = [
  "/Prestamos/Personales",
  "/Prestamos/Prendarios",
  "/Prestamos/Hipotecarios",
  "/TarjetasCredito",
  "/CajasAhorros",
  "/PaquetesProductos",
  "/PlazosFijos",
];

export default async function handler(req, res) {
  // CORS: permitir llamadas desde tu propio dominio (o cualquiera en desarrollo)
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "GET")     return res.status(405).json({ error: "Método no permitido" });

  // El frontend llama a /api/bcra?path=/Prestamos/Personales&codigoEntidad=11
  const { path, ...queryParams } = req.query;

  if (!path || !ALLOWED_ENDPOINTS.includes(path)) {
    return res.status(400).json({ error: "Endpoint no permitido: " + path });
  }

  // Construir URL con query params opcionales
  const params = new URLSearchParams(queryParams);
  const url = `${BCRA_BASE}${path}${params.toString() ? "?" + params : ""}`;

  try {
    const bcraRes = await fetch(url, {
      headers: { "Accept": "application/json" },
      // Timeout de 10 segundos
      signal: AbortSignal.timeout(10_000),
    });

    if (!bcraRes.ok) {
      return res.status(bcraRes.status).json({ error: "Error del BCRA: " + bcraRes.status });
    }

    const data = await bcraRes.json();

    // Cache: los datos del BCRA no cambian cada segundo,
    // con 5 minutos de cache evitamos llamadas repetidas
    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");

    return res.status(200).json(data);

  } catch (err) {
    if (err.name === "TimeoutError") {
      return res.status(504).json({ error: "Timeout al conectar con el BCRA" });
    }
    console.error("Error proxy BCRA:", err);
    return res.status(500).json({ error: "Error interno del proxy" });
  }
}
