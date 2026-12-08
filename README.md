# Documentación técnica y funcional del proyecto

## 1. Documentación técnica

El proyecto utiliza JavaScript para implementar distintas funcionalidades interactivas dentro de la página web. El código se encuentra organizado en un archivo externo denominado `funciones.js`, que contiene las funciones encargadas de controlar determinados elementos de la interfaz.

Las funciones principales se ejecutan una vez que el documento termina de cargarse, utilizando el evento `window.addEventListener('load', ...)`. De esta manera, se garantiza que los elementos HTML estén disponibles antes de asignarles sus respectivos eventos.

Las funcionalidades principales implementadas mediante JavaScript son las siguientes:

- **Botón hamburguesa:** el sistema de navegación es adaptable a pantallas pequeñas mediante un botón hamburguesa. Al presionarlo, se muestra u oculta la columna lateral de navegación utilizando clases CSS. También se incorpora un botón de cierre y un mecanismo que permite cerrar automáticamente el menú al seleccionar cualquiera de sus enlaces.

- **Validación de formularios:** se utiliza la API de validación de formularios de JavaScript para comprobar que los campos ingresados cumplan con las condiciones establecidas. Dependiendo del resultado, se agregan o eliminan clases CSS que permiten identificar visualmente los campos válidos e inválidos mediante los colores verde y rojo, respectivamente. También se comprueba que los campos obligatorios no se encuentren vacíos.

- **Modo oscuro:** se incorpora una función que permite alternar entre el modo claro y el modo oscuro de la página. Esto se realiza mediante la modificación de clases CSS en las distintas secciones de contenido y en la columna lateral de navegación.

- **Integración de API externa (USGS):** se implementó una API del Servicio Geológico de Estados Unidos (USGS), una agencia científica dedicada al estudio de la Tierra (terremotos), volcanes, recursos naturales, etc. La información se obtiene mediante una solicitud HTTP realizada con `fetch()` a un servicio que devuelve datos en formato GeoJSON sobre sismos de magnitud 4.5 o superior registrados durante la última semana.

## 2. Documentación de funcionalidad

El proyecto cuenta con diferentes herramientas que permiten mejorar la experiencia de navegación y la interacción del usuario con la página web.

- **Navegación mediante menú hamburguesa:** el usuario puede acceder a las distintas secciones de la misma página o de otra mediante un botón hamburguesa. Al seleccionarlo, se despliega un menú lateral que contiene los enlaces de navegación. Este menú puede cerrarse mediante su botón correspondiente o seleccionando alguna de sus opciones.

- **Cambio entre modo claro y modo oscuro:** se ofrece la posibilidad de alternar entre dos apariencias visuales de la página: modo claro y modo oscuro. Esta herramienta permite modificar la presentación de las secciones de contenido y del menú lateral en las páginas donde se encuentra implementada.

- **Validación visual del formulario:** al completar los campos del formulario de contacto, el sistema comprueba automáticamente si la información ingresada cumple con los requisitos establecidos. Los campos que cumplen las condiciones se identifican en color verde, mientras que aquellos que presentan errores se muestran en color rojo.

- **API del USGS:** en la sección destinada a los terremotos, la página consulta información publicada por el USGS y muestra hasta diez eventos de magnitud 4.5 o superior registrados durante la última semana. De esta manera, el usuario puede conocer la magnitud de cada evento, el lugar donde se produjo y su fecha y hora (en formato de Argentina). El nombre de cada lugar donde ocurrió un terremoto está en inglés debido a que el USGS es de Estados Unidos.
