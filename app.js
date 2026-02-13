// --- Modelado de Datos ---

class Persona {
    #nombre; // Campo privado
    constructor(nombre) {
        this.#nombre = nombre;
    }
    getNombre() { return this.#nombre; }
}

class Alumno extends Persona {
    #carnet;
    #promedio;
    constructor(nombre, carnet, promedio) {
        super(nombre);
        this.#carnet = carnet;
        this.#promedio = promedio;
    }
    getCarnet() { return this.#carnet; }
    getPromedio() { return this.#promedio; }
    
    // Método para devolver la info como texto
    getInfo() {
        return `Alumno: ${this.getNombre()} | Carnet: ${this.#carnet} | Promedio: ${this.#promedio}`;
    }
}

class Instructor extends Persona {
    #especialidad;
    constructor(nombre, especialidad) {
        super(nombre);
        this.#especialidad = especialidad;
    }
}

// --- Gestión del Sistema (Encapsulamiento de Lógica) ---

class SistemaAcademia {
    #alumnos = []; // Nuestra "ArrayList" privada

    inscribir(alumno) {
        // Validar que el carnet no se repita
        const existe = this.#alumnos.find(a => a.getCarnet() === alumno.getCarnet());
        if (existe) {
            throw new Error("⚠️ El carnet ya está registrado.");
        }
        this.#alumnos.push(alumno);
        return "✅ Alumno inscrito con éxito.";
    }

    listar() {
        if (this.#alumnos.length === 0) return "No hay alumnos inscritos.";
        return this.#alumnos.map(a => a.getInfo()).join("<br>");
    }

    buscar(carnet) {
        const alumno = this.#alumnos.find(a => a.getCarnet() === carnet);
        return alumno ? alumno.getInfo() : "❌ Alumno no encontrado.";
    }
}

// --- Interfaz de Usuario (Controlador) ---

const academia = new SistemaAcademia();
const display = document.getElementById('output');

const app = {
    inscribirAlumno: () => {
        const nom = document.getElementById('nombre').value;
        const car = document.getElementById('carnet').value;
        const pro = document.getElementById('promedio').value;

        if (!nom || !car || !pro) return alert("Por favor, llena todos los campos");

        try {
            const nuevoAlumno = new Alumno(nom, car, parseFloat(pro));
            const msj = academia.inscribir(nuevoAlumno);
            display.innerHTML = `<span style="color: green">${msj}</span>`;
        } catch (error) {
            display.innerHTML = `<span style="color: red">${error.message}</span>`;
        }
    },

    listarAlumnos: () => {
        display.innerHTML = `<h3>Lista de Alumnos:</h3>${academia.listar()}`;
    },

    buscarAlumno: () => {
        const car = document.getElementById('searchCarnet').value;
        display.innerHTML = academia.buscar(car);
    }
};