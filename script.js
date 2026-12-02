function toggleCheckbox(element){
    var xhr = new XMLHttpRequest();
    if(element.checked){
        xhr.open("GET","/update?output=" + element.id + "&state=1", true)
    } else{
        xhr.open("GET","/update?output=" + element.id + "&state=0", true)
    }
    xhr.send();// funcion del voton
}
const pato = 2
async function actualizarAlarma() {
    const activado = document.getElementById("activar-alarma").checked;
    if (activado){
         try {

            const response = await fetch('/input', { cache: "no-store"});
            const estado = (await response.text()).trim();
            document.getElementById("indicador").classList.toggle("activo", estado === "1")
	        document.getElementById("listaHorarios").classList.toggle("guardarHora", estado === "1") // mostrar las horas de alarma
        } catch (error) {
            console.error("Error al actualizar boton:", error)// si no anda
        }
    }else{
        pato = 0
    }
   
    setTimeout(actualizarAlarma, 1000);
}

const boton = document.getElementById('guardarHora');
const lista = document.getElementById('listaHorarios');
let horarios = [];

function actualizarLista() {
    lista.innerHTML = '';
    horarios.forEach(hora => {
    const li = document.createElement('li');//lista 
    li.textContent = hora;
    lista.appendChild(li);
    });
}

if (infinito == 1){
    const TEXTO_AL = "alarma"
    const ahora = new Date();
    const horaFormateada = ahora.toLocaleTimeString();
    horarios.unshift(horaFormateada); // Añade al inicio
    if (horarios.length > 4) horarios.pop(); // Elimina el último si hay más de 5
    actualizarLista();
}

actualizarAlarma();
