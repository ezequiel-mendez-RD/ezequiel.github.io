function avisar() {
    alert("¡Has hecho clic en el botón!");
}

function cambiar() {
    const imagen = document.getElementById("imagen");
    if (imagen.src.includes("VXSpio")) {
        imagen.src = "https://acortar.link/DH6RFz";
    } else {
    imagen.src = "https://acortar.link/VXSpio";
    }
}

function calcularEdad() {
    const fechaNacimiento = document.getElementById("edad").value;
    if (!fechaNacimiento) {
    alert("Por favor, introduce tu fecha de nacimiento.");
    return;
    }
    const hoy = new Date();
    const nacimiento = new Date(fechaNacimiento);
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();
    if (edad >= 18) {
        alert("Eres mayor de edad.");
    } else {
        alert("No eres mayor de edad.");
    }
}

function calcularCumpleannos() {
    const fechaNacimiento = document.getElementById("edad").value;
    if (!fechaNacimiento) {
    alert("Por favor, introduce tu fecha de nacimiento.");
    return;
    }
    const hoy = new Date(Date.now());
    const nacimiento = new Date(fechaNacimiento);
    let proximoCumple = new Date(hoy.getFullYear(), nacimiento.getMonth(), nacimiento.getDate());
    let diferencia = proximoCumple - hoy;
    let diasQueFaltan = diferencia / (1000 * 60 * 60 * 24);
    let anno= hoy.getFullYear();
    if (diasQueFaltan < 0) {
        anno++;
        proximoCumple = new Date(anno, nacimiento.getMonth(), nacimiento.getDate());
        diferencia = proximoCumple - hoy;
        diasQueFaltan = diferencia / (1000 * 60 * 60 * 24);
    }
    alert(`Faltan ${Math.round(diasQueFaltan)} días para tu cumpleaños.`)
}