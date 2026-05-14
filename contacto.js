const API_URL = "https://recetario-backend-me0v.onrender.com/api";

const formResena = document.getElementById("formResena");
const formMensaje = document.getElementById("formMensaje");

formResena.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nuevaResena = {
    nombre: document.getElementById("nombreResena").value,
    receta: document.getElementById("receta").value,
    calificacion: Number(document.getElementById("calificacion").value),
    comentario: document.getElementById("comentario").value
  };

  try {
    const respuesta = await fetch(`${API_URL}/resenas`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(nuevaResena)
    });

    const data = await respuesta.json();

    if (!respuesta.ok) {
      alert(data.mensaje || "Error al enviar la reseña");
      return;
    }

    alert("Reseña enviada correctamente");
    formResena.reset();

  } catch (error) {
    console.error(error);
    alert("Error de conexión con el servidor");
  }
});

formMensaje.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nuevoMensaje = {
    nombre: document.getElementById("nombre").value,
    correo: document.getElementById("correo").value,
    asunto: document.getElementById("asunto").value,
    mensaje: document.getElementById("mensaje").value
  };

  try {
    const respuesta = await fetch(`${API_URL}/contactos`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(nuevoMensaje)
    });

    const data = await respuesta.json();

    if (!respuesta.ok) {
      alert(data.mensaje || "Error al enviar el mensaje");
      return;
    }

    alert("Mensaje enviado correctamente");
    formMensaje.reset();

  } catch (error) {
    console.error(error);
    alert("Error de conexión con el servidor");
  }
});