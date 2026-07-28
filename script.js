// ==============================
// AS AGENTES
// script.js
// ==============================

// Cambiar estilo del header al hacer scroll
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "#ffffff";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.12)";

    } else {

        header.style.background = "#ffffff";
        header.style.boxShadow = "none";

    }

});


// ==============================
// Animación al aparecer
// ==============================

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.15
});

document.querySelectorAll("section").forEach(section=>{

    section.classList.add("hidden");

    observer.observe(section);

});


// ==============================
// Scroll suave
// ==============================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const destino=document.querySelector(this.getAttribute("href"));

        if(destino){

            destino.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


// ==============================
// Validación del formulario
// ==============================

const form = document.getElementById("contactForm");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

const nombre=form.querySelector('input[type="text"]').value.trim();

const correo=form.querySelector('input[type="email"]').value.trim();

const telefono=form.querySelector('input[type="tel"]').value.trim();

if(nombre===""){

alert("Escribe tu nombre.");

return;

}

if(correo===""){

alert("Escribe tu correo.");

return;

}

if(telefono===""){

alert("Escribe tu teléfono.");

return;

}

alert("Gracias por tu interés.\n\nEn la siguiente versión conectaremos este formulario con Google Sheets.");

form.reset();

});

}


// ==============================
// Año automático
// ==============================

const copy=document.querySelector(".copy");

if(copy){

copy.innerHTML=`© ${new Date().getFullYear()} AS Agentes. Todos los derechos reservados.`;

}
