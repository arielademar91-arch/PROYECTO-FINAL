function cambiarImagen(img){
document.getElementById("imagenGrande").src = img.src;
}

const container = document.querySelector(".imagen-container");
const imgGrande = document.getElementById("imagenGrande");

container.addEventListener("mousemove", (e) => {

const rect = container.getBoundingClientRect();

const x = ((e.clientX - rect.left) / rect.width) * 100;
const y = ((e.clientY - rect.top) / rect.height) * 100;

imgGrande.style.transformOrigin = x + "% " + y + "%";
imgGrande.style.transform = "scale(2)";

});

container.addEventListener("mouseleave", () => {

imgGrande.style.transform = "scale(1)";

});

