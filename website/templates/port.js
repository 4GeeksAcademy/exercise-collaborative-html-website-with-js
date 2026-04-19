let botones = document.querySelectorAll(".boton");


botones.forEach(function(boton) {

  boton.addEventListener("click", function() {

    if (boton.classList.contains("activo")) {
      
      boton.classList.remove("activo");
      boton.textContent = "Añadir";
    } else {
      
      boton.classList.add("activo");
      boton.textContent = "Añadido ✔";
    }

  });

});