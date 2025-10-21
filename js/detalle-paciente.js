// js/detalle-paciente.js
document.addEventListener("DOMContentLoaded", () => {
  const tablaHistorial = document.getElementById("tablaHistorial");
  const tituloPaciente = document.getElementById("tituloPaciente");

  const citas = JSON.parse(localStorage.getItem("citas")) || [];
  const pacienteSeleccionado = localStorage.getItem("pacienteSeleccionado");

  if (!pacienteSeleccionado) {
    window.location.href = "pacientes.html";
    return;
  }

  tituloPaciente.textContent = `Historial de citas de ${pacienteSeleccionado}`;

  const citasPaciente = citas.filter(
    (c) => c.paciente === pacienteSeleccionado
  );

  if (citasPaciente.length === 0) {
    tablaHistorial.innerHTML = `
      <tr>
        <td colspan="6" class="text-center text-muted">No hay citas registradas para este paciente.</td>
      </tr>`;
    return;
  }

  citasPaciente.forEach((cita) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${cita.fecha}</td>
      <td>${cita.hora}</td>
      <td>${cita.medico}</td>
      <td>${cita.especialidad}</td>
      <td>${cita.motivo}</td>
      <td>
        <span class="badge ${
          cita.estado === "Asistida"
            ? "bg-success"
            : cita.estado === "Cancelada"
            ? "bg-danger"
            : "bg-warning text-dark"
        }">${cita.estado}</span>
      </td>
    `;
    tablaHistorial.appendChild(tr);
  });
});
