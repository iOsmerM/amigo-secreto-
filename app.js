let amigos = [];

function agregarAmigo(){
    let nombres = document.getElementById('amigo').value;

    //Si no escriben nada, mostrar alerta
    if (nombres === '') {
        alert('Por favor, inserte un nombre.');
        return;   
    }
    //Añadimos el nombre al vector
    amigos.push(nombres);

    //Crear un nuevo <li> y agregarlo al <ul>
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = "";

    for (let index = 0; index < amigos.length; index++) {
        let nuevaLista = document.createElement('li');
        nuevaLista.textContent = amigos[index];
        lista.appendChild(nuevaLista);
    }
    //Limpiar entrada luego de añadir
    document.getElementById('amigo').value = '';
}

function sortearAmigo() {
    //Verificamos si hay nombres guardados
    if (amigos.length === 0) {
        alert('No hay nombres para sortear.');
        return;
    }
    //Limpiamos y usamos la segunda lista "resultado"
    let seleccion= Math.floor(Math.random()*amigos.length);
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = "";
    let resultadoFinal = document.getElementById('resultado');
    resultadoFinal.innerHTML = `El ganador es: ${amigos[seleccion]}`;
}