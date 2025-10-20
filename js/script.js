
/* Esto es para el header, para que se amntenga fijo */
window.addEventListener("scroll", function() {
    var header = document.querySelector("header");
    if (window.scrollY > 50) { // Ajusta el valor según necesites
        header.classList.add("fixed");
    } else {
        header.classList.remove("fixed");
    }
});

/* para el navbar */
/* function verLista(){
    let container = document.getElementsByClassName('lista')[0];

    if(container.style.visibility == "hidden"){
        container.style.visibility = "visible";
    }
    else{
        container.style.visibility = "hidden";
    }
} */
const icono = document.querySelector('.icono');
const lista = document.querySelector('.lista');


icono.addEventListener('click', () => {
  if (lista.style.display === 'flex') {
    lista.style.display = 'none';
    icono.style.transform = 'rotate(0deg)';
  } else {
    lista.style.display = 'flex';
    icono.style.transform = 'rotate(90deg)';
  }
  
});
window.addEventListener('resize', () => {
  const esPantallaGrande = window.matchMedia("(min-width: 768px)").matches;

  if (esPantallaGrande) {
    lista.style.display = 'flex';
    icono.style.transform = 'rotate(0deg)';
  } else {
    lista.style.display = 'none';
    icono.style.transform = 'rotate(0deg)';
  }
});

  /* const enlaces = document.querySelectorAll('.lista a');
  const paginaActual = window.location.pathname;

  enlaces.forEach(enlace => {
    const href = enlace.getAttribute('href');
    if (paginaActual.includes(href) && href !== "") {
      enlace.classList.add('activo');
    }
  }); */

  document.querySelectorAll('.accordion-collapse').forEach(collapse => {
    const iframe = collapse.querySelector('iframe');
    if (iframe) {
      collapse.addEventListener('show.bs.collapse', () => {
        iframe.style.height = iframe.dataset.altura + 'px';
      });
      collapse.addEventListener('hide.bs.collapse', () => {
        iframe.style.height = '0';
      });
    }
  });



/* validacion para formularios con jquery*/
$(document).ready(function(){
    $('#error1').hide();
    $('#textpass').hide(); 

    let todoCorrecto = true;
    $('#formulario2').on('submit', function(event){
        event.preventDefault();

        let nombre = $('#nombre').val();
        let apellido = $('#apellido').val();
        let telefono = $('#telefono').val();

        let correo = $('#email').val();
        let contraseña = $('#pass').val();
        let contraseña2 = $('#pass2').val();

        /* Expresiones regulares */
        let regNombre = /^[A-Z][a-z]*$/;
        let regApellido = /^[A-Z][a-z]*$/;
        let regTelefono = /^[76]\d{7}$/;
        let regTelefono2 = /^(7|6)\d{7}$/;
        let regEdad = /^[1-9[0-9]$/;

        let regCorreo = /^\S{2,10}[@][a-z]+\.[a-z]{2,5}/;
        let regContraseña = /^[a-zA-Z0-9]{8,20}$/;
        let regContraseña2 = /^[a-zA-Z0-9!@#$%^&*()_+\-=\\[\]{};':"\\|,.<>\\/?]{8,20}$/;

        /* Validaciones */
        if(!regNombre.test(nombre)){
            $('#errorNombre').text('Ingrese un nombre valido');
            todoCorrecto = false;
        }
        else{
            $('#errorNombre').text('').hide();
            todoCorrecto = true;
        }

        if(!regApellido.test(apellido)){
            $('#errorApellido').text('Ingrese un apellido valido');
            todoCorrecto = false;
        }
        else{
            $('#errorApellido').text('').hide();
            todoCorrecto = true;
        }

        if(!regTelefono.test(telefono)){
            $('#errorTelefono').text('Ingrese un telefono valido');
            todoCorrecto = false;
        }
        else{
            $('#errorTelefono').text('').hide();
            todoCorrecto = true;
        }

        if(!regCorreo.test(correo)){
            $('#errorEmail').text('Ingrese un correo valido');
            todoCorrecto = false;
        }
        else{
            $('#errorEmail').text('').hide();
            todoCorrecto = true;
        }

        if(!regContraseña2.test(contraseña)){
            $('#errorPass').text('Ingrese una contraseña valida');
            todoCorrecto = false;
        }
        else{
            $('#errorPass').text('').hide();
            todoCorrecto = true;
        }

        if(contraseña2 != contraseña || contraseña2==''){
            $('#errorPass2').text('Las contraseñas no coinciden');
            todoCorrecto = false;
        }
        else{
            $('#errorPass2').text('').hide();
            todoCorrecto = true;
        }
        if(todoCorrecto){
            /* cerramos el modal sesion */
             $('#registro').modal('hide');

            /* Mostramos el nuevo modal */
            const successModal = new bootstrap.Modal(document.getElementById('success'));
            const sesion = new bootstrap.Modal(document.getElementById('sesion'));
            successModal.show();
            /* cerramos el modal nuevamente */
            setTimeout(function(){
                successModal.hide();
                sesion.show();
            }, 2000);
        }
        /* if(!regContraseña.test(contraseña)){
            $('#error').show();
            todoCorrecto = false;
        }
        else{
            $('#error').hide();
            todoCorrecto = true;
        } */
    })

    document.getElementById("pass").addEventListener("focus", function(){
        /* $('#errorPass').text('Debe tener al menos 8 caracteres').show(); */
        $('#textpass').show();  
    });

    document.getElementById("pass").addEventListener("blur", function(){
        $('#textpass').hide(); 
    });
    /* document.getElementById("pass").addEventListener("input", function(){
        let contraseña = $('#pass').val();
        if(contraseña.length < 8){
            $('#errorPass').text('minimo');
        }
        else{
            $('#errorPass').text('');
        }
        
    }); */
});

/* $(document).ready(function(){
    $('#pass').on('input', function(){
        let contraseña = $('#pass').val();
        let mensaje = '';

        // Verificar cada condición
        if (contraseña.length < 8) {
            mensaje += 'Min 8 caracteres. ';
        }
        if (!/[A-Z]/.test(contraseña)) {
            mensaje += 'Debe contener al menos una letra mayúscula. ';
        }
        if (!/[0-9]/.test(contraseña)) {
            mensaje += 'Debe contener al menos un número. ';
        }
        if (!/[!@#$%^&*()_+\-=\\[\]{};':"\\|,.<>\\/?]/.test(contraseña)) {
            mensaje += 'Debe contener al menos un signo especial. ';
        }

        // Mostrar mensaje de validación
        if (mensaje.length > 0) {
            $('#errorPass').text(mensaje).css('color', 'red');
        } else {
            $('#errorPass').text('Contraseña válida ✅').css('color', 'green');
        }
    });
}); */

/* formulario de login */
$(document).ready(function(){
    $('#error1').hide();
    $('#textpass').hide(); 

    
    let todoCorrecto = true;
    $('#formulario').on('submit', function(event){
        event.preventDefault();

        let email = $('#emailLogin').val();
        let contra = $('#passLogin').val();

        let user = 'gerar@gmail.com';
        let password = '1234';
        /* Validaciones */
 
        if(email.length == 0 || contra.length == 0){
            $('#error').text('Debe llenar los espacios');
            todoCorrecto = false;
        }
        else if(email != user || contra != password){
            $('#error').text('Error en los credenciales');
            todoCorrecto = false;
        }
        else{
            $('#error').text('').hide();
            todoCorrecto = true;
        }

        if(todoCorrecto){
            /* cerramos el modal sesion */
             $('#sesion').modal('hide');

            /* Mostramos el nuevo modal */
            const successModal = new bootstrap.Modal(document.getElementById('success'));/* 
            successModal.show(); */
            /* cerramos el modal nuevamente */
            setTimeout(function(){
                /* successModal.hide(); */
                 window.location.href = '../cursos.html';
            }, 1000);
        }
    })

    
});
