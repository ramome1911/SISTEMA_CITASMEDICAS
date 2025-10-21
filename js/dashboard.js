document.addEventListener("DOMContentLoaded", () => {
  const tablaCitas = document.getElementById("tablaCitas");
  const listaNotificaciones = document.getElementById("listaNotificaciones");
  const historialNotificaciones = document.getElementById("historialNotificaciones");
  const ctx = document.getElementById("graficoCitas");

  const citas = JSON.parse(localStorage.getItem("citas")) || [];
  const notificaciones = JSON.parse(localStorage.getItem("notificaciones")) || [];

  // 🗓 Ordenar citas por fecha y hora (más próximas primero)
  citas.sort((a, b) => {
    const fechaA = new Date(`${a.fecha} ${a.hora}`);
    const fechaB = new Date(`${b.fecha} ${b.hora}`);
    return fechaA - fechaB;
  });

  // Mostrar citas
  if (citas.length === 0) {
    tablaCitas.innerHTML = `
      <tr>
        <td colspan="5" class="text-center text-muted">No hay citas programadas.</td>
      </tr>`;
  } else {
    tablaCitas.innerHTML = citas.map(cita => `
      <tr>
        <td>${cita.paciente}</td>
        <td>${cita.especialidad}</td>
        <td>${cita.fecha} - ${cita.hora}</td>
        <td>
          <span class="badge bg-${cita.estado === "Asistida" ? "success" : cita.estado === "Cancelada" ? "danger" : "warning"}">
            ${cita.estado}
          </span>
        </td>
        <td>
          <button class="btn btn-sm btn-outline-primary">Ver</button>
        </td>
      </tr>
    `).join("");
  }

  // 📊 Datos del gráfico (por estado)
  const estados = ["Programada", "Asistida", "Cancelada"];
  const cantidadPorEstado = estados.map(estado =>
    citas.filter(c => c.estado === estado).length
  );

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: estados,
      datasets: [{
        label: "Número de citas",
        data: cantidadPorEstado,
        backgroundColor: ["#f9c74f", "#43aa8b", "#f94144"],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
          ticks: { stepSize: 1 }
        }
      }
    }
  });

   mostrarNotificaciones(citas);
// 📢 FUNCIÓN: Mostrar notificaciones recientes
// ========================================================
function mostrarNotificaciones(citas) {
  const lista = document.getElementById("listaNotificaciones");
  lista.innerHTML = "";

  // Ordenar por fecha más reciente
  const recientes = citas.sort((a, b) => new Date(b.fecha) - new Date(a.fecha)).slice(0, 5);

  recientes.forEach((cita) => {
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.innerHTML = `
      <strong>${cita.paciente}</strong> tiene cita con <strong>${cita.medico}</strong> el 
      <span class="text-primary">${cita.fecha}</span> a las ${cita.hora}.
    `;
    lista.appendChild(li);
  });

  if (recientes.length === 0) {
    lista.innerHTML = `<li class="list-group-item text-muted">No hay citas registradas aún.</li>`;
  }
}
  
});
