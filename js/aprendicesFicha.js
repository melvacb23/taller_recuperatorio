export function obtenerAprendicesPorFicha(datos, ficha) {
  return datos.filter(a => String(a.FICHA) === String(ficha));
}

export function obtenerJuiciosAprendiz(datos, ficha, doc) {
  const aprendiz = datos.find(a => String(a.FICHA) === String(ficha) && String(a.NUMERO_DOCUMENTO) === String(doc));
  if (!aprendiz || !aprendiz.JUICIOS) return [];
  return aprendiz.JUICIOS;
}

export function resumenJuicios(juicios) {
  const aprobados = juicios.filter(j => j.JUICIO && j.JUICIO.toLowerCase() === "aprobado").length;
  const porEvaluar = juicios.filter(j => j.JUICIO && j.JUICIO.toLowerCase() === "por evaluar").length;
  return { aprobados, porEvaluar };
}