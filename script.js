// Agregar tarea: lo cual permitira escribir sus tareas con su fecha de venciminetno 
// Eliminar tarea: lo cual permitira eliminar las tareas que ya no se necesitan
// Marcar tarea como completada: lo cual permitira marcar las tareas que ya se han completado
// mostrar tarea en progreso : permite filtrar tareas que no se han completado
// mostrar tarea completada : permite filtrar tareas completadas
// mostar tareas vencidas : permite filtrar tareas que ya han pasado su fecha de vencimiento
// exportar tareas : permite exportar las tareas a un archivo de texto o CSV para su respaldo o uso en otras aplicaciones

class Tarea {
    constructor(nombre, fechaVencimiento) {
        this.nombre = nombre;
        this.fechaVencimiento = fechaVencimiento;
        this.completada = false;
    }
    cambiarNombre(nuevoNombre) {
        this.nombre = nuevoNombre;
    }
    cambiarFechaVencimiento(nuevaFecha) {
        this.fechaVencimiento = nuevaFecha;
    }
    cambiarCompletada(nuevoCompletada) {
        this.completada = nuevoCompletada;
    }
    estaVencida() {
        return new Date() > this.fechaVencimiento && !this.completada;
    }
}

class ListaDeTareas {
    constructor() {
        this.nombreInput = document.getElementById("nombreInput");
        this.fechaInput = document.getElementById("fechaInput")
        this.contenedor = document.getElementById("tareasContenedor");
        this.tareas = [];

        
    }

    agregar() {
        let nombre = this.nombreInput.value.trim();
        let fechaVencimiento = new Date(this.fechaInput.value);

        if (nombre === "" || isNaN(fechaVencimiento.getTime())) {
            document.getElementById("error").textContent = "Por favor, ingresa una tarea y una fecha válida.";
            return;
        }

        setTimeout(() => {
            document.getElementById("error").textContent = "";
        }, 3000);

        let nuevaTarea = new Tarea(nombre, fechaVencimiento);
        this.tareas.push(nuevaTarea);

        this.nombreInput.value = "";
        this.fechaInput.value = "";

        this.mostrarTodas();
    }

    eliminarTodas() {
        this.tareas = [];
        this.mostrarTodas();
    }

    marcarCompletadas() {
        this.tareas.forEach((tarea, i) => {
            tarea.cambiarCompletada(true)
        })
        this.mostrarTodas()
    }

    mostrarTodas() {
        this.contenedor.innerHTML = "";

        this.tareas.forEach((tarea, i) => {
            let item = document.createElement("li");
            item.textContent = `${tarea.nombre} - Vence el: ${tarea.fechaVencimiento.toLocaleDateString()} - ${tarea.completada ? "Completada" : "En progreso"}`;

            if (tarea.estaVencida()) {
                item.style.color = "red";
            }

            let input = document.createElement("input");
            input.type = "checkbox";
            input.checked = tarea.completada;

            input.onchange = () => {
                tarea.cambiarCompletada(input.checked);
                this.mostrarTodas();
            };
            
            if (tarea.completada) {
                item.classList.add("completada");
            }
            
            item.appendChild(input);
            this.contenedor.appendChild(item);
        });
    }

    mostrarEnProgreso() {
        this.contenedor.innerHTML = "";

        this.tareas.forEach((tarea, i) => {
            if (!tarea.completada) {
                let item = document.createElement("li");
                item.textContent = `${tarea.nombre} - Vence el: ${tarea.fechaVencimiento.toLocaleDateString()} - ${tarea.completada ? "Completada" : "En progreso"}`;

                if (tarea.estaVencida()) {
                    item.style.color = "red";
                }

                let input = document.createElement("input");
                input.type = "checkbox";
                input.checked = tarea.completada;

                input.onchange = () => {
                    tarea.cambiarCompletada(input.checked);
                    this.mostrarEnProgreso();
                };

                if (tarea.completada) {
                    item.classList.add("completada");
                }

                item.appendChild(input);
                this.contenedor.appendChild(item);
            }
        });

    }
    mostrarVencidas() {
        this.contenedor.innerHTML = "";

        this.tareas.forEach((tarea, i) => {
            if (tarea.estaVencida()) {
                let item = document.createElement("li");
                item.textContent = `${tarea.nombre} - Vence el: ${tarea.fechaVencimiento.toLocaleDateString()} - ${tarea.completada ? "Completada" : "En progreso"}`;
                item.style.color = "red";

                let input = document.createElement("input");
                input.type = "checkbox";
                input.checked = tarea.completada;

                input.onchange = () => {
                    tarea.cambiarCompletada(input.checked);
                    this.mostrarVencidas();
                };

                if (tarea.completada) {
                    item.classList.add("completada");
                }

                item.appendChild(input);
                this.contenedor.appendChild(item);
            }
        });
    }

    mostrarCompletadas() {
        this.contenedor.innerHTML = "";

        this.tareas.forEach((tarea, i) => {
            if (tarea.completada) {
                let item = document.createElement("li");
                item.textContent = `${tarea.nombre} - Vence el: ${tarea.fechaVencimiento.toLocaleDateString()} - ${tarea.completada ? "Completada" : "En progreso"}`;

                if (tarea.estaVencida()) {
                    item.style.color = "red";
                }

                let input = document.createElement("input");
                input.type = "checkbox";
                input.checked = tarea.completada;

                input.onchange = () => {
                    tarea.cambiarCompletada(input.checked);
                    this.mostrarCompletadas();
                };

                if (tarea.completada) {
                    item.classList.add("completada");
                }

                item.appendChild(input);
                this.contenedor.appendChild(item);
            }
        });
    }

    exportarTareas() {
        let csvContent = "Nombre;Fecha de Vencimiento;Completada\n";
        this.tareas.forEach(tarea => {
            let row = `"${tarea.nombre}";"${tarea.fechaVencimiento.toLocaleDateString()}";"${tarea.completada}"`;
            csvContent += row + "\n";
        });

        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "tareas.csv";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

let tareas = new ListaDeTareas()