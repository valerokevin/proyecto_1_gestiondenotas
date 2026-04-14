const aprendices = [
    { nombre: "Sergio", nota: 4.7, programa: "ADSO" },
    { nombre: "Camilo", nota: 2.3, programa: "ADSO" },
    { nombre: "Kevin", nota: 3.4, programa: "Diseno Web" },
    { nombre: "Dilan", nota: 2.5, programa: "ADSO" },
    { nombre: "Silvana", nota: 4.0, programa: "Diseno Web" },
    { nombre: "David", nota: 3.6, programa: "Diseno Web" },
    { nombre: "Julian", nota: 3.9, programa: "ADSO" },
    { nombre: "Valentina", nota: 5.0, programa: "Diseno Web" }
];

const resultado = document.getElementById("resultado");

// Mostrar en pantalla
function pintar(lista) {
    resultado.innerHTML = "";
    lista.forEach(apr => {
    resultado.innerHTML += <p>${apr.nombre} - ${apr.nota} - ${apr.programa}</p>;
    });
}

// 1
function mostrarAprendices() {
    pintar(aprendices);
}

// 2
function mostrarAprobados() {
    pintar(aprendices.filter(a => a.nota >= 3));
}

// 3
function mostrarReprobados() {
    pintar(aprendices.filter(a => a.nota < 3));
}