 // 1. Seleccionamos los elementos
        const boton = document.getElementById('btnCambiar');
        const mensajeDiv = document.getElementById('mensaje');
        const cuerpo = document.body;

        // 2. Agregamos el "escucha" del evento click
        boton.addEventListener('click', function() {
            
            // Cambiar el color de fondo a celeste (como la segunda imagen)
            cuerpo.style.backgroundColor = 'lightblue'; 

            // Ocultar el botón
            boton.style.display = 'none';

            // Mostrar el mensaje
            mensajeDiv.style.display = 'block';
        });