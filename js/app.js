import { initLogin, requireLogin, doLogout, getUsuarioActual } from "./validarIngreso.js";
import { fetchDatos, obtenerFichasUnicas } from "./fichasADSO.js";
import { obtenerAprendicesPorFicha, obtenerJuiciosAprendiz, resumenJuicios } from "./aprendicesFicha.js";

document.addEventListener("DOMContentLoaded", async () => {
  initLogin();

  const fichaInput = document.getElementById("fichaInput");
  if (!fichaInput) return;

  if (!requireLogin("index.html")) return;

  const user = getUsuarioActual();
  if (user) {
    document.getElementById("navbarUser").classList.remove("d-none");
    document.getElementById("btnLogout").classList.remove("d-none");
    document.getElementById("nombreUsuario").textContent = user;
    document.getElementById("btnLogout").addEventListener("click", doLogout);
  }

  const datos = await fetchDatos();

  const fichas = obtenerFichasUnicas(datos);
  const datalist = document.getElementById("listaFichas");
  datalist.innerHTML = "";
  fichas.forEach(f => {
    const opt = document.createElement("option");
    opt.value = f;
    datalist.appendChild(opt);
  });

  const aprendizSelect = document.getElementById("aprendizSelect");
  const programaInput = document.getElementById("programaInput");
  const aprobadosCnt = document.getElementById("aprobadosCnt");
  const porEvaluarCnt = document.getElementById("porEvaluarCnt");
  const tablaJuicios = document.getElementById("tablaJuicios");

  fichaInput.addEventListener("change", () => {
    const f = fichaInput.value.trim();
    programaInput.value = "";
    aprendizSelect.innerHTML = `<option value="">Seleccione aprendiz</option>`;
    tablaJuicios.innerHTML = "";
    aprobadosCnt.value = "";
    porEvaluarCnt.value = "";

    if (!f) return;
    const aprendices = obtenerAprendicesPorFicha(datos, f);
    aprendices.forEach(a => {
      const opt = document.createElement("option");
      opt.value = a.NUMERO_DOCUMENTO;
      opt.textContent = `${a.NOMBRE} ${a.PRIMER_APELLIDO} ${a.SEGUNDO_APELLIDO}`;
      aprendizSelect.appendChild(opt);
    });

    const primer = datos.find(d => String(d.FICHA) === f);
    if (primer) {
      const programKey = Object.keys(primer).find(k => k.toLowerCase().includes("program"));
      programaInput.value = programKey ? (primer[programKey] ?? "") : (primer.PROGRAMA ?? "");
    }
  });

  aprendizSelect.addEventListener("change", () => {
    const f = fichaInput.value.trim();
    const doc = aprendizSelect.value;
    if (!f || !doc) return;

    const juicios = obtenerJuiciosAprendiz(window.datosJuicios, f, doc);
    const resumen = resumenJuicios(juicios);
    aprobadosCnt.value = resumen.aprobados;
    porEvaluarCnt.value = resumen.porEvaluar;

    tablaJuicios.innerHTML = `
      <thead class="table-dark">
        <tr><th>Competencia</th><th>Resultado</th><th>Juicio</th><th>Fecha</th><th>Instructor</th></tr>
      </thead>
      <tbody></tbody>
    `;

    const tbody = tablaJuicios.querySelector("tbody");
    if (juicios.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" class="text-center">No hay juicios para este aprendiz.</td></tr>`;
    } else {
      juicios.forEach(j => {
        const clase = /aprob/i.test(j.JUICIO || "") ? "estado-aprobado" : (/eval|pend|por evalu/i.test(j.JUICIO || "") ? "estado-porevaluar" : "estado-otro");
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${j.COMPETENCIA}</td>
          <td>${j.RESULTADO}</td>
          <td><span class="${clase}">${j.JUICIO}</span></td>
          <td>${j.FECHA}</td>
          <td>${j.INSTRUCTOR}</td>
        `;
        tbody.appendChild(tr);
      });
    }
  });
});