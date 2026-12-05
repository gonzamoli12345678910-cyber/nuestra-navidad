// Fecha actual del dispositivo
const hoy = new Date();
const esDiciembre = hoy.getMonth() === 11; // 11 = diciembre en JavaScript
const diaActual = hoy.getDate();

// Sorpresas del 1 al 24 (podés editar cada texto y agregar fotos después)
const sorpresas = {
    1: {
        titulo: "Día 1 ❤️",
        foto: "fotos/foto1.jpg",
        mensaje: "¡Arrancamos diciembre! Gracias por hacer mis días tan lindos."
    },
    2: {
        titulo: "Día 2 ✨",
        foto: "fotos/foto5.jpeg",
        mensaje: "Me encanta compartir momentos con vos y espero que sea asi para siempre papita "
    },
    3: {
        titulo: "Día 3 💕",
        foto: "fotos/foto3.jpg",
        mensaje: "Cada día que pasa me gustas mas ,pasa una linda tarde con tu madre (salgaaan)."
    },
    4: { titulo: "Día 4 🌟", mensaje: "Hoy te pienso con una sonrisa, espero que vos tambien :) " },
    5: { titulo: "Día 5 🎄", mensaje: "Ya falta menos para Navidad aaaaaaaaaaaa" },
    6: { titulo: "Día 6 ❤️", 
         foto: "fotos/foto7.jpg",
        mensaje: "se que estas pasandola mal amor , pero quiero que sepas que estoy ahi para vos siempre, y si me quede sin fotos que usar jajajajajja , tenemos que sacarnos mas" },
    7: { titulo: "Día 7 ☕", mensaje: "ya es 7 no? que loco ya casi cumplimos un mes y ademas creo que tu madre se estara llendo , voy con vos a despedirla????." },
    8: { titulo: "Día 8 🎁", mensaje: "Ya vamos por el día 8, cada vez más cercaaaaaaa, me quede sin poemas para escribir  ,espero que no se note que escribo esto a las 6 de la mañana." },
    9: { titulo: "Día 9 💫", mensaje: "Espero que estees pasando un dia increible amor , ojala durmiendo a mi lado papita." },
    10: { titulo: "Día 10 ❤️",
          foto: "fotos/foto4.png",
         mensaje: "Llegamos a los 10 días. ¡feliz mesiversarioooo¡¡¡¡ te amo luciana , espero poder pasar mi vida a tu lado y que siempre tengamos este amor y calides" },
    11: { titulo: "Día 11 🌸", mensaje: "hola luciana , se que no soy el hombre mas cariñoso que hay pero espero que sepass que hice esto con mucho amor y esfuerzo , desde que vi que esto existia en un tik tok pense que seria muy lindo hacerte y programarte cada linea para que vos veas esto , eso es lo que siento por vos , un amor incondicional." },
    12: { titulo: "Día 12 🎶", mensaje: "Ya estamos a mitad de camino hacia el 24 jujujuujuu , ya me compraste el regalo?" },
    13: { titulo: "Día 13 🕯️", mensaje: "Gracias por estar siempre a mi lado y espero estar ahi cuando me nesesites , como vos lo estuviste para mi ." },
    14: { titulo: "Día 14 ❤️", mensaje: "ya me quede sin poemas de amor , pero te sigo amando y seguro cuando leas esto este por ahi en tu depa asiq te voy a dar un regalo   (cupon valido por 1 limpieza del depto antes de viajar asi no te estresas)." },
    15: { titulo: "Día 15 ⭐", mensaje: "Mitad de diciembre: que tengas un día increíble bonbonn , ya se acercan las fiestas y se que lo mas importante del mi año sos vos ." },
    16: { titulo: "Día 16 💌", mensaje: "Cada casilla tiene un pedacito de cariño para vos te amo papitaaa." },
    17: { titulo: "Día 17 🎄", 
          foto: "fotos/foto6.jpeg",
         mensaje: "Ya se siente el espíritu navideño por todos lados y el mayor regalo que me pudo dar el mundo es conocertee ." },
    18: { titulo: "Día 18 ❤️", mensaje: "Qué lindo poder regalarte este espacio día a día." },
    19: { titulo: "Día 19 ✨",
          foto: "fotos/foto8.jpeg",
         mensaje: "Faltan solo 5 días para Nochebuena." },
    20: { titulo: "Día 20 🎁", mensaje: "Entramos en la recta final hacia Navidad  ¡¡ QUE emocioooon ¡¡" },
    21: { titulo: "Día 21 💕", mensaje: "hoy nos separamos , espero que tengas un lindo dia amor y un buen viaje , que no se rompa el cole porfaaaaaa y espero que estes comoda y disfrutes con la familia." },
    22: { titulo: "Día 22 🌟", mensaje: "Nuestro primer dia tan lejos en un tiempo y ya te extrañooooo, te amo mi papita hermosa." },
    23: { titulo: "Día 23 ❤️", mensaje: "Último día antes de la sorpresa especial. " },
    24: { titulo: "Día 24 — ¡Feliz Navidad! 🎄❤️", 
          foto: "fotos/foto4.png",
         mensaje: "¡Llegó el día! Gracias por este año compartido. Te quiero muchísimo y muy feliz navidad para vos y toda tu familia , se que fue un año dificil pero ya caba y seguro estas en una mudasa solo espero que estes feliz y con un buuuen regalo jajaja." 
        
        }
};

const contenedorCalendario = document.getElementById("calendario");

// Elementos de la ventana modal para mostrar la sorpresa
const modal = document.createElement("div");
modal.id = "modal-sorpresa";
modal.className = "modal oculto";
modal.innerHTML = `
    <div class="modal-contenido">
        <button id="cerrar-modal" aria-label="Cerrar">✕</button>
        <h2 id="modal-titulo"></h2>
        <img id="modal-foto" class="oculta" alt="">
        <p id="modal-mensaje"></p>
    </div>
`;
document.body.appendChild(modal);

const modalTitulo = document.getElementById("modal-titulo");
const modalFoto = document.getElementById("modal-foto");
const modalMensaje = document.getElementById("modal-mensaje");
const cerrarModal = document.getElementById("cerrar-modal");

function mostrarModal(titulo, mensaje, fotoRuta = "") {
    modalTitulo.textContent = titulo;
    modalMensaje.textContent = mensaje;

    if (fotoRuta) {
        modalFoto.src = fotoRuta;
        modalFoto.alt = titulo;
        modalFoto.classList.remove("oculta");
    } else {
        modalFoto.removeAttribute("src");
        modalFoto.alt = "";
        modalFoto.classList.add("oculta");
    }

    modal.classList.remove("oculto");
}

function abrirSorpresa(dia) {
    const info = sorpresas[dia] || {
        titulo: `Día ${dia} ❤️`,
        mensaje: "Una sorpresa especial para este día."
    };
    mostrarModal(info.titulo, info.mensaje, info.foto || "");
}

cerrarModal.addEventListener("click", () => {
    modal.classList.add("oculto");
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.add("oculto");
    }
});

// Crear las 24 casillas
for (let dia = 1; dia <= 24; dia++) {
    const casilla = document.createElement("button");
    casilla.className = "casilla";
    casilla.type = "button";

    const desbloqueada = esDiciembre && diaActual >= dia;

    if (desbloqueada) {
        casilla.classList.add("desbloqueada");
        casilla.innerHTML = `<span class="numero">${dia}</span><span class="estado">Abrir</span>`;
        casilla.addEventListener("click", () => abrirSorpresa(dia));
    } else {
        casilla.classList.add("bloqueada");
        casilla.innerHTML = `<span class="numero">${dia}</span><span class="estado">🔒 ${dia} dic</span>`;
        casilla.addEventListener("click", () => {
            mostrarModal(
                `Día ${dia} 🔒`,
                `Esta casilla se desbloquea el ${dia} de diciembre.`
            );
        });
    }

    contenedorCalendario.appendChild(casilla);
}
