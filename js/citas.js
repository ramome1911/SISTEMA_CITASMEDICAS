// js/citas.js
document.addEventListener("DOMContentLoaded", () => {
  const btnNuevaCita = document.getElementById("btnNuevaCita");
  const formContainer = document.getElementById("formCitaContainer");
  const formCita = document.getElementById("formCita");
  const listaCitas = document.getElementById("listaCitas");
  const btnBorrarTodo = document.getElementById("btnBorrarTodo");
  const especialidadSelect = document.getElementById("especialidad");
  const medicoSelect = document.getElementById("medico");

  let citas = JSON.parse(localStorage.getItem("citas")) || [];

  // Lista de médicos por especialidad
  const medicosDisponibles = {
    "Medicina General": ["Dr. José Gómez", "Dra. Ana López"],
    "Pediatría": ["Dra. Laura Torres", "Dr. Juan Pérez"],
    "Odontología": ["Dra. Natalia Díaz"],
    "Psicología": ["Dr. Camilo Rojas", "Dra. Paola Martínez"],
    "Cardiología": ["Dr. Fernando Castillo"]
  };

  // Mostrar/Ocultar formulario
  btnNuevaCita.addEventListener("click", () => {
    formContainer.style.display =
      formContainer.style.display === "none" ? "block" : "none";
  });

  // Cargar médicos según especialidad
  especialidadSelect.addEventListener("change", () => {
    const especialidad = especialidadSelect.value;
    medicoSelect.innerHTML = "";
    if (especialidad && medicosDisponibles[especialidad]) {
      medicosDisponibles[especialidad].forEach((medico) => {
        const option = document.createElement("option");
        option.textContent = medico;
        medicoSelect.appendChild(option);
      });
    } else {
      const opt = document.createElement("option");
      opt.textContent = "Seleccione una especialidad primero";
      medicoSelect.appendChild(opt);
    }
  });

  // Registrar nueva cita
  formCita.addEventListener("submit", (e) => {
    e.preventDefault();

    const nuevaCita = {
      id: Date.now(),
      paciente: document.getElementById("paciente").value,
      especialidad: especialidadSelect.value,
      medico: medicoSelect.value,
      fecha: document.getElementById("fecha").value,
      hora: document.getElementById("hora").value,
      motivo: document.getElementById("motivo").value,
      estado: "Programada" // estado inicial
    };

    // 🔹 Validar disponibilidad del médico (máx 15 por día)
    const citasMedico = citas.filter(
      (c) => c.medico === nuevaCita.medico && c.fecha === nuevaCita.fecha
    );

    if (citasMedico.length >= 15) {
      alert(
        `⚠️ El ${nuevaCita.medico} ya tiene el cupo máximo de 15 citas para el día ${nuevaCita.fecha}.`
      );
      return;
    }

    // Guardar cita
    citas.push(nuevaCita);
    localStorage.setItem("citas", JSON.stringify(citas));
    formCita.reset();
    mostrarCitas();
    alert("✅ Cita registrada exitosamente.");
  });

  // Mostrar citas en la tabla
  function mostrarCitas() {
    listaCitas.innerHTML = "";
    citas.forEach((cita) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${cita.paciente}</td>
        <td>${cita.medico}</td>
        <td>${cita.especialidad}</td>
        <td>${cita.fecha}</td>
        <td>${cita.hora}</td>
        <td>${cita.motivo}</td>
        <td>
          <select onchange="actualizarEstado(${cita.id}, this.value)" class="form-select form-select-sm">
            <option value="Programada" ${cita.estado === "Programada" ? "selected" : ""}>Programada</option>
            <option value="Asistida" ${cita.estado === "Asistida" ? "selected" : ""}>Asistida</option>
            <option value="Cancelada" ${cita.estado === "Cancelada" ? "selected" : ""}>Cancelada</option>
          </select>
          <button class="btn btn-sm btn-danger mt-1" onclick="eliminarCita(${cita.id})">🗑️</button>
        </td>
      `;
      listaCitas.appendChild(tr);
    });
  }

  // Actualizar estado de cita
  window.actualizarEstado = (id, nuevoEstado) => {
    const index = citas.findIndex((c) => c.id === id);
    if (index !== -1) {
      citas[index].estado = nuevoEstado;
      localStorage.setItem("citas", JSON.stringify(citas));
    }
  };

  // Eliminar una cita
  window.eliminarCita = (id) => {
    citas = citas.filter((c) => c.id !== id);
    localStorage.setItem("citas", JSON.stringify(citas));
    mostrarCitas();
  };

  // Borrar todas
  btnBorrarTodo.addEventListener("click", () => {
    if (confirm("¿Desea borrar todas las citas?")) {
      citas = [];
      localStorage.removeItem("citas");
      mostrarCitas();
    }
  });

  mostrarCitas();
});
