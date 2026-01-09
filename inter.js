$ (document).ready(function(){                  // Siempre necesitaremos jquery para hacer esta sintaxis 
    $("#texto").hover(                          // pero es mejor con eventos evenlisten eso
        function(){
    $(this).css({
     "transform": "scale(1.2)"

    });
  },
  function(){
    $(this).css({
        "transform": "scale(1)"
    });
  }
    );

});

$ (document).ready(function(){                  // Siempre necesitaremos jquery para hacer esta sintaxis 
    $("#titulo").hover(                          // pero es mejor con eventos evenlisten eso
        function(){
    $(this).css({
     "transform": "scale(1.2)"

    });
  },
  function(){
    $(this).css({
        "transform": "scale(1)"
    });
  }
    );

});
//////////////////

$ (document).ready(function(){                  // Siempre necesitaremos jquery para hacer esta sintaxis 
    $("#imagen").hover(                          // pero es mejor con eventos evenlisten eso
        function(){
    $(this).css({
     "transform": "scale(1.2)"

    });
  },
  function(){
    $(this).css({
        "transform": "scale(1)"
    });
  }
    );

});


let temporizador = null;

function cambiarContenido(opcion) {
  const imagen = document.getElementById("imagen");
  const descripcion = document.getElementById("descripcion");
  const textoExtra = document.getElementById("textoExtra");

  if (temporizador) {
    clearTimeout(temporizador);
  }

  switch (opcion) {
    case 1:
      imagen.src = "banda.jpg";
      descripcion.textContent = "Las armas rosas";
      textoExtra.textContent = "Es una banda de rock cultura ";
      break;

    case 2:
      imagen.src = "rey.jpg";
      descripcion.textContent = "Un Rey";
      textoExtra.textContent = "Pero de los god banda";
      break;

    case 3:
      imagen.src = "bunny.jpg";
      descripcion.textContent = "Es el que dice: ¡Qué hay de nuevo viejo!";
      textoExtra.textContent = "Es un conejo bro por si tenias dudas ";
      break;

    case 4:
      imagen.src = "gohan.jpg";
      descripcion.textContent = "Dragon Ball";
      textoExtra.textContent = "Es un anime de los god ";
      break;

    case 5:
      imagen.src = "spiderman.jpeg";
      descripcion.textContent = "Spiderman";
      textoExtra.textContent = "La arañita de la marvel banda";
      break;
  }

  
  temporizador = setTimeout(() => {
    imagen.src = "pablo.jpg";
    descripcion.textContent = "TA CON MADRE EL PABLO SI O NO?";
    textoExtra.textContent = ":b";
  }, 6000);
}



