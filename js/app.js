    // 1. Escuchador para el campo de entrada (Limpia el resultado al escribir)
document.getElementById("palabra").addEventListener("input", () => {
    const resultadoParrafo = document.getElementById("parrafoResultado");
    resultadoParrafo.innerText = "";
    resultadoParrafo.className = "hidden"; // Oculta el contenedor de Tailwind
});

// 2. Escuchador maestro para el envío del formulario (Evento submit)
document.getElementById("formPalabra").addEventListener("submit", (evento) => {
    // Frenar el reinicio automático de la página web
    evento.preventDefault();

    // Captura directa de los elementos del DOM
    const palabraInput = document.getElementById("palabra");
    const resultadoParrafo = document.getElementById("parrafoResultado");

    // Extracción de valores limpios y conversión a minúsculas
    const palabraOriginal = palabraInput.value.trim();
    const palabraLimpia = palabraOriginal.toLowerCase();
    
    const longitud = palabraLimpia.length;
    let esBonita = false;
    
    if (longitud === 9 && palabraLimpia.startsWith('h')) {
        esBonita = true; // 9 letras y empieza por H
    } else if (longitud === 5 && palabraLimpia.startsWith('p')) {
        esBonita = true; // 5 letras y empieza por P
    } else {
        esBonita = false; // No cumple ninguna regla
    }

    // Renderizado directo en la interfaz aplicando los estilos visuales de Tailwind
    if (esBonita) {
        resultadoParrafo.innerText = `¡Sí! La palabra "${palabraOriginal}" es bonita.`;
        resultadoParrafo.className = "mt-6 p-4 rounded-lg text-center font-semibold bg-pink-100 text-pink-800 border border-pink-200 block";
    } else {
        resultadoParrafo.innerText = `Lo sentimos, la palabra "${palabraOriginal}" no es bonita.`;
        resultadoParrafo.className = "mt-6 p-4 rounded-lg text-center font-semibold bg-slate-100 text-slate-600 border border-slate-200 block";
    }
});
