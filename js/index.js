// AD-18: La API de Almacenamiento Web

// Funcion auxiliar para agregar un color a la lista HTML
function addItem(name, color, year, pantone) {
    const list = document.getElementById("color-list");
    const li = document.createElement("li");
    li.style.backgroundColor = color;
    li.innerHTML = `<span>${name} (${year})</span><span>${pantone}</span>`;
    list.appendChild(li);
}

// Datos del endpoint https://reqres.in/api/unknown (respaldo local)
const COLORS_DATA = [
    { id: 1, name: "cerulean", year: 2000, color: "#98B2D1", pantone_value: "15-4020" },
    { id: 2, name: "fuchsia rose", year: 2001, color: "#C74375", pantone_value: "17-2031" },
    { id: 3, name: "true red", year: 2002, color: "#BF1932", pantone_value: "19-1664" },
    { id: 4, name: "aqua sky", year: 2003, color: "#7BC4C4", pantone_value: "14-4811" },
    { id: 5, name: "tigerlily", year: 2004, color: "#E2583E", pantone_value: "17-1456" },
    { id: 6, name: "blue turquoise", year: 2005, color: "#53B0AE", pantone_value: "15-5217" }
];

// ============================================================
// Tarea 1 y 2: Implementar fetchColorsList() usando Fetch API
// Tarea 3: Almacenar los datos en localStorage al descargarlos
// ============================================================
function fetchColorsList() {
    // Limpiar la lista actual antes de cargar
    document.getElementById("color-list").innerHTML = "";

    fetch("https://reqres.in/api/unknown")
        .then(function(response) {
            if (!response.ok) throw new Error("API requiere API key");
            return response.json();
        })
        .then(function(json) {
            return json.data;
        })
        .catch(function(error) {
            console.warn("API no disponible, usando datos locales:", error.message);
            return COLORS_DATA;
        })
        .then(function(colors) {
            // Tarea 3: Guardar en localStorage
            const colorsString = JSON.stringify(colors);
            localStorage.setItem("colorsList", colorsString);

            // Tarea 2: Mostrar cada color en la lista usando addItem()
            colors.forEach(function(item) {
                addItem(item.name, item.color, item.year, item.pantone_value);
            });

            console.log("Colores cargados y guardados en localStorage");
        });
}

// ============================================================
// Tarea 4: Implementar loadColorsFromStorage()
// ============================================================
function loadColorsFromStorage() {
    // Limpiar la lista actual
    document.getElementById("color-list").innerHTML = "";

    const colorsString = localStorage.getItem("colorsList");

    if (colorsString) {
        // Convertir la cadena de vuelta a un objeto JSON
        const colors = JSON.parse(colorsString);

        colors.forEach(function(item) {
            addItem(item.name, item.color, item.year, item.pantone_value);
        });

        console.log("Colores cargados desde localStorage");
    } else {
        console.log("No hay colores guardados en localStorage");
    }
}

// ============================================================
// Tarea 5: Boton "borrar" que elimine todos los elementos
// ============================================================
function clearList() {
    document.getElementById("color-list").innerHTML = "";
    localStorage.removeItem("colorsList");
    console.log("Lista y localStorage limpiados");
}
