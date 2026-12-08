// Boton hamburguesa para pantallas pequeñas
window.addEventListener('load', iniciarMenu);

function iniciarMenu() {
    const btnHamburguesa = document.getElementById('btnHamburguesa');
    const columnaLateral = document.getElementById('columnaLateral');
    const btnCerrar = document.getElementById('btnCerrar');

    if (columnaLateral) {
        const enlacesMenu = columnaLateral.querySelectorAll('a');

        if (btnHamburguesa) {
            btnHamburguesa.addEventListener('click', () => {
                columnaLateral.classList.toggle('activo');
            });
        }

        if (btnCerrar) {
            btnCerrar.addEventListener('click', () => {
                columnaLateral.classList.remove('activo');
            });
        }

        enlacesMenu.forEach(enlace => {
            enlace.addEventListener('click', () => {
                columnaLateral.classList.remove('activo');
            });
        });
    }
}


// Validacion de formulario  (Si cumple es verde y si no cumple es rojo)
window.addEventListener('load', ValidacionContacto);

function ValidacionContacto() {
    const formulario = document.querySelector('.Pantalla-Final form');

    if (formulario) {
        const campos = formulario.querySelectorAll('input, textarea');

        campos.forEach(campo => {
            ['input', 'change'].forEach(evento => {
                campo.addEventListener(evento, () => {
                    validarCampo(campo);
                });
            });
        });
    }

    function validarCampo(campo) {
        if (campo.type === 'submit') return;

        if (!campo.checkValidity() || (campo.value.trim() === '' && campo.hasAttribute('required'))) {
            campo.classList.add('campo-error');
            campo.classList.remove('campo-valido');
        } else {
            campo.classList.remove('campo-error');
            
            if (campo.value.trim() !== '') { 
                campo.classList.add('campo-valido');
            } else {
                campo.classList.remove('campo-valido');
            }
        }
    }
}


//Boton para cambiar de modo claro a modo oscuro 
window.addEventListener('load', cambioDeColor);

function cambioDeColor() {
  const boton = document.getElementById('btnModo');
  const partes = document.querySelectorAll('.parte');
  const columna = document.getElementById('columnaLateral');


  function aplicarTema(esOscuro) {
    partes.forEach((parte) => {
      parte.classList.toggle('parteOscuro', esOscuro);
    });

    if (columna) {
      columna.classList.toggle('Columna-Lateral-Oscuro', esOscuro);
    }
  }

  const modoGuardado = localStorage.getItem('modoOscuro') === 'activado';
  aplicarTema(modoGuardado);

  if (boton) {
    boton.addEventListener('click', () => {
      const estaOscuroAhora = partes[0].classList.contains('parteOscuro');
      const nuevoEstadoOscuro = !estaOscuroAhora;
      aplicarTema(nuevoEstadoOscuro);
      localStorage.setItem('modoOscuro', nuevoEstadoOscuro ? 'activado' : 'desactivado');
    });
  }
}

//API de los Terremotos del servicio de USGS
window.addEventListener('load', cargarSismos);

async function cargarSismos() {
    const contenedor = document.getElementById('listaSismos');
    const estado = document.getElementById('estadoSismos');

    if (!contenedor){ 
        return
    }

    try {
        const respuesta = await fetch('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_week.geojson');

        if (!respuesta.ok){ 
            throw new Error('Error ' + respuesta.status);
        }

        const datos = await respuesta.json();
        estado.textContent = 'Sismos de magnitud 4.5 o más, en la última semana:';

        datos.features.slice(0, 10).forEach(sismo => {
            const { mag, place, time } = sismo.properties;
            const tarjeta = document.createElement('div');
            tarjeta.className = 'sismo';
            tarjeta.innerHTML = ` <strong>Magnitud ${mag}</strong> <p>${place}</p> <p>${new Date(time).toLocaleString('es-AR')}</p> `;
            contenedor.appendChild(tarjeta);
        });
    } catch (error) {
        estado.textContent = 'No se pudieron cargar los datos. Intentá más tarde.';
        console.error(error);
    }
}