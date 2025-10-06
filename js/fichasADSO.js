const urlJuicios = "https://raw.githubusercontent.com/CesarMCuellarCha/apis/main/SENA-CTPI.matriculados.json";

export async function fetchDatos() {
  const res = await fetch(urlJuicios);
  const data = await res.json();
  window.datosJuicios = data; // Guardar global para uso en app.js
  return data;
}

export function obtenerFichasUnicas(datos) {
  const fichas = new Set();
  datos.forEach(item => {
    const ficha = item.FICHA ?? item.Ficha ?? item.ficha;
    if (ficha) fichas.add(String(ficha).trim());
  });
  return Array.from(fichas);
}