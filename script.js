const fechaEvento = new Date("August 22, 2026 14:30:00").getTime();

const intervalo = setInterval(() => {

    let ahora = new Date().getTime();
    let distancia = fechaEvento - ahora;

    if (distancia <= 0) {
        clearInterval(intervalo);

        document.getElementById("dias").textContent = "0";
        document.getElementById("horas").textContent = "0";
        document.getElementById("minutos").textContent = "0";
        document.getElementById("segundos").textContent = "0";

        return;
    }

    let dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
    let horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
    let segundos = Math.floor((distancia % (1000 * 60)) / 1000);

    // Agrega un 0 delante cuando sea menor a 10
    horas = horas.toString().padStart(2, "0");
    minutos = minutos.toString().padStart(2, "0");
    segundos = segundos.toString().padStart(2, "0");

    document.getElementById("dias").textContent = dias;
    document.getElementById("horas").textContent = horas;
    document.getElementById("minutos").textContent = minutos;
    document.getElementById("segundos").textContent = segundos;

}, 1000);

// Música
const botonAbrir = document.getElementById("abrirInvitacion");
const pantallaInicio = document.getElementById("inicio");
const contenido = document.getElementById("contenidoPrincipal");
const musica = document.getElementById("musica");

botonAbrir.addEventListener("click", () => {

    // Inicia la música
    musica.play();

    // Oculta la portada
    pantallaInicio.style.display = "none";

    // Muestra la invitación
    contenido.style.display = "block";

});


// carrucelconst fotos=document.querySelectorAll(".foto-galeria");

const lightbox=document.getElementById("lightbox");

const imagenGrande=document.getElementById("imagenGrande");

fotos.forEach(foto=>{

    foto.onclick=()=>{

        imagenGrande.src=foto.src;

        lightbox.style.display="flex";

    }

});

lightbox.onclick=()=>{

    lightbox.style.display="none";

}