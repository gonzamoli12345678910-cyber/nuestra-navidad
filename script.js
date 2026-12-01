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
        foto: "fotos/foto2.jpg",
        mensaje: "Me encanta compartir momentos con vos y espero que sea asi para siempre papita "
    },
    3: {
        titulo: "Día 3 💕",
        foto: "fotos/foto3.jpg",
        mensaje: "Cada día que pasa me gustas mas ,pasa una linda tarde con tu madre (salgaaan)."
    },
    4: { titulo: "Día 4 🌟", mensaje: "Hoy te pienso con una sonrisa, espero que vos tambien :) " },
    5: { titulo: "Día 5 🎄", mensaje: "Ya falta menos para Navidad aaaaaaaaaaaa" },
    6: { titulo: "Día 6 ❤️", mensaje: "Un pequeño detalle para recordarte lo importante que sos , y si me quede sin fotos que usar jajajajajja" },
    7: { titulo: "Día 7 ☕", mensaje: "ya es 7 no? que loco ya casi cumplimos un mes y ademas creo que tu madre se estara llendo , fui a despedirla?." },
    8: { titulo: "Día 8 🎁", mensaje: "Ya vamos por el día 8, cada vez más cercaaaaaaa ,espero que no se note que escribo esto a las 6 de la mañana." },
    9: { titulo: "Día 9 💫", mensaje: "Espero que estees pasando un dia increible amor , ojala durmiendo a mi lado." },
    10: { titulo: "Día 10 ❤️",
          foto: "fotos/foto4.jpg",
         mensaje: "Llegamos a los 10 días. ¡feliz mesiversarioooo¡¡¡¡ te amo luciana , espero poder pasar mi vida a tu lado y que siempre tengamos este amor y calides" },
    11: { titulo: "Día 11 🌸", mensaje: "Un mensaje corto para sacarte una sonrisa hoy." },
    12: { titulo: "Día 12 🎶", mensaje: "Ya estamos a mitad de camino hacia el 24." },
    13: { titulo: "Día 13 🕯️", mensaje: "Gracias por estar siempre y hacer todo más fácil." },
    14: { titulo: "Día 14 ❤️", mensaje: "Dos semanas de sorpresas y todavía queda lo mejor." },
    15: { titulo: "Día 15 ⭐", mensaje: "Mitad de diciembre: que tengas un día increíble." },
    16: { titulo: "Día 16 💌", mensaje: "Cada casilla tiene un pedacito de cariño para vos." },
    17: { titulo: "Día 17 🎄", mensaje: "Ya se siente el espíritu navideño por todos lados." },
    18: { titulo: "Día 18 ❤️", mensaje: "Qué lindo poder regalarte este espacio día a día." },
    19: { titulo: "Día 19 ✨", mensaje: "Faltan solo 5 días para Nochebuena." },
    20: { titulo: "Día 20 🎁", mensaje: "Entramos en la recta final hacia Navidad." },
    21: { titulo: "Día 21 💕", mensaje: "Un recuerdo y un deseo lindo para este día." },
    22: { titulo: "Día 22 🌟", mensaje: "Ya casi llega el 24, qué emoción." },
    23: { titulo: "Día 23 ❤️", mensaje: "Último día antes de la sorpresa especial." },
    24: { titulo: "Día 24 — ¡Feliz Navidad! 🎄❤️", mensaje: "¡Llegó el día! Gracias por este año compartido. Te quiero muchísimo." }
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
