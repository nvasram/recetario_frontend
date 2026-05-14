const botonesFavoritos = document.querySelectorAll(".btn-favorito");

let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

botonesFavoritos.forEach((boton) => {
  const receta = boton.dataset.receta;

  if (favoritos.includes(receta)) {
    boton.textContent = "🤍 Favorito";
    boton.classList.remove("btn-outline-danger");
    boton.classList.add("btn-danger");
  }

  boton.addEventListener("click", () => {
    if (favoritos.includes(receta)) {
      favoritos = favoritos.filter((item) => item !== receta);

      boton.textContent = "🩶 Agregar a favoritos";
      boton.classList.remove("btn-danger");
      boton.classList.add("btn-outline-danger");
    } else {
      favoritos.push(receta);

      boton.textContent = "🤍 Favorito";
      boton.classList.remove("btn-outline-danger");
      boton.classList.add("btn-danger");
    }

    localStorage.setItem("favoritos", JSON.stringify(favoritos));
  });
});

