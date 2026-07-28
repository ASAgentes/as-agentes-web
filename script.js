// Función para el filtrado del portafolio (Sección 4)
function filterSelection(category) {
    let items = document.getElementsByClassName("filter-item");
    
    for (let i = 0; i < items.length; i++) {
        // Ocultar todos los elementos primero
        items[i].style.display = "none";
        
        // Mostrar si es 'all' o si contiene la clase de la categoría
        if (category === 'all' || items[i].classList.contains(category)) {
            items[i].style.display = "block";
        }
    }

    // Cambiar la clase 'active' en los botones
    let btns = document.getElementsByClassName("filter-btn");
    for (let i = 0; i < btns.length; i++) {
        btns[i].addEventListener("click", function() {
            let current = document.getElementsByClassName("active");
            current[0].className = current[0].className.replace(" active", "");
            this.className += " active";
        });
    }
}

// Inicializar mostrando todos
filterSelection('all');
