const btnFavoritos = document.getElementById("btnFavoritos");

btnFavoritos.addEventListener("click", () => {
  const favoritos =
    JSON.parse(localStorage.getItem("favoritos")) || [];

  if (favoritos.length === 0) {
    alert("No tienes recetas favoritas todavía.");
    return;
  }

  alert(
    "Tus recetas favoritas:\n\n" +
    favoritos.join("\n")
  );
});