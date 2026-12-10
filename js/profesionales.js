/* =========================================================
   DATOS DE LOS PROFESIONALES  ·  js/profesionales.js

   Este es el ÚNICO archivo que se edita para agregar, quitar
   o cambiar profesionales en el directorio (profesionales/index.html).

   Cada profesional es un bloque entre llaves { }, separado del
   siguiente por una coma. Las tarjetas y las pestañas se generan
   solas a partir de aquí. El orden de la lista es el orden en que
   aparecen las tarjetas.

   CAMPOS
   nombre          (obligatorio) Nombre público, con título si aplica.
   rol             Frase corta bajo el nombre. Ej.: "Docente y asesor".
   area            Área principal. Define su pestaña en el directorio.
                   Escríbela siempre igual en todos los perfiles.
   especialidades  Lista de etiquetas. Ej.: ["Finanzas", "Informática"].
   foto            Ruta desde la raíz del sitio. Ej.: "img/nombre.jpg".
                   Si se omite, la tarjeta muestra sus iniciales.
   pagina          Ruta desde la raíz de su página de perfil.
                   Ej.: "profesionales/nombre-apellido.html".
                   Si se omite, la tarjeta no muestra el botón "Ver perfil".
   distintivo      Texto de insignia. Ej.: "Fundador".
   miembroDesde    Año de ingreso. Si no hay "distintivo", muestra
                   "Miembro seleccionado desde AÑO".

   Los campos que no tengas, bórralos: la tarjeta no muestra
   nada vacío. No pongas datos de ejemplo.

   Rutas: aquí van SIEMPRE desde la raíz del sitio, sin "../".
   El directorio les agrega el "../" que necesita.
   ========================================================= */

window.PROFESIONALES = [

  {
    nombre: "Ing. Dio Josue Salazar Medina",
    rol: "Docente, asesor y especialista",

    // PROVISIONAL: confirma o cambia el área principal de este perfil.
    area: "Finanzas y negocios",

    especialidades: ["Finanzas", "Informática", "Audio profesional"],
    foto: "img/fundador.png",
    pagina: "profesionales/dio-salazar.html",
    distintivo: "Fundador"
  }

];
