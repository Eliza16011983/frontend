const API_URL = "http://127.0.0.1:5000/users/";

async function cargarUsuarios() {
  const response = await fetch(API_URL);
  const data = await response.json();

  const tbody = document.querySelector("#tabla-usuarios tbody");
  tbody.innerHTML = "";
  data.forEach(user => {
    const fila = `<tr>
      <td>${user.nombre}</td>
      <td>${user.email}</td>
      <td>${user.telefono}</td>
    </tr>`;
    tbody.innerHTML += fila;
  });
}

async function agregarUsuario() {
  const nombre = document.getElementById("nombre").value;
  const email = document.getElementById("email").value;
  const telefono = document.getElementById("telefono").value;

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre, email, telefono })
  });

  alert("Usuario agregado correctamente.");
  document.getElementById("nombre").value = "";
  document.getElementById("email").value = "";
  document.getElementById("telefono").value = "";
  cargarUsuarios();
}

cargarUsuarios();
