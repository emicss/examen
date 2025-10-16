function saludo() {
    let nom = document.getElementById("nombre");
    let email = document.getElementById("email");
    let edad = document.getElementById("edad");
    let pais = document.getElementById("pais");


    if (nom.value === "" || email.value === "" || edad.value === "" || pais.value === "") {
        document.getElementById("validacion").innerHTML = "Por favor, rellena todos los campos.";
        return;
    }

    if (isNaN(edad.value) || edad.value <= 0) {
        document.getElementById("validacionedad").innerHTML = "Por favor, ingresa una edad válida.";
        return;
    }

    document.getElementById("validacion").innerHTML = "";
    document.getElementById("validacionedad").innerHTML = "";

    localStorage.setItem("nombre", nom.value);
    localStorage.setItem("email", email.value);
    localStorage.setItem("edad", edad.value);
    localStorage.setItem("pais", pais.value);

    document.getElementById("miparrafo").innerHTML = 
        `Hola ${nom.value}, tu email es ${email.value}, tu edad es ${edad.value}, y tu país de origen es ${pais.value}.`;
}

window.onload = function () {
    let nombre = localStorage.getItem("nombre");
    let email = localStorage.getItem("email");
    let edad = localStorage.getItem("edad");
    let pais = localStorage.getItem("pais");

    if (nombre && email && edad && pais) {
        document.getElementById("miparrafo").innerHTML =
            `Hola ${nombre}, tu email es ${email}, tu edad es ${edad}, y tu país de origen es ${pais}.`;

        document.getElementById("nombre").value = nombre;
        document.getElementById("email").value = email;
        document.getElementById("edad").value = edad;
        document.getElementById("pais").value = pais;
    }
}
