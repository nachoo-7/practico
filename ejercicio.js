// =============================================
//  ARRAY inicial de alumnos
//  Cada alumno: { nombre, notas: [n1, n2, n3], asistencia }
// =============================================

let alumnos = [
  { nombre: "Abad",      notas: [7, 6, 9],   asistencia: 75 },
  { nombre: "Acosta",    notas: [0, 7, 9],   asistencia: 70 },
  { nombre: "Alba",      notas: [8, 4, 8],   asistencia: 75 },
  { nombre: "Benja",     notas: [7, 5, 7],   asistencia: 75 },
  { nombre: "Birt",      notas: [7, 0, 8],   asistencia: 80 },
  { nombre: "Bustos",    notas: [6, 5, 6],   asistencia: 85 },
  { nombre: "Cordoba",   notas: [9, 9, 9],   asistencia: 75 },
  { nombre: "Correa",    notas: [10, 5, 10], asistencia: 75 },
  { nombre: "Cuty",      notas: [6, 6, 6],   asistencia: 70 },
  { nombre: "Diez",      notas: [10, 10, 10],asistencia: 50 },
  { nombre: "Duarte",    notas: [7, 10, 6],  asistencia: 80 },
  { nombre: "Fernandez", notas: [7, 7, 7],   asistencia: 70 },
  { nombre: "Figueroa",  notas: [8, 6, 8],   asistencia: 80 },
  { nombre: "Gutierrez", notas: [7, 5, 8],   asistencia: 75 },
];


//  SEGUNDO ARRAY de alumnos

let alumnos2 = [
  { nombre: "Sosa",      notas: [7, 8, 9],   asistencia: 80 },
  { nombre: "Paz",       notas: [9, 8, 7],   asistencia: 90 },
  { nombre: "Nazar",     notas: [10, 5, 6],  asistencia: 75 },
  { nombre: "Molina",    notas: [7, 5, 9],   asistencia: 80 },
  { nombre: "Lopez",     notas: [6, 6, 5],   asistencia: 75 },
  { nombre: "Cordoba",   notas: [5, 5, 5],   asistencia: 70 },
  { nombre: "Brito",     notas: [6, 6, 6],   asistencia: 70 },
  { nombre: "Adler",     notas: [4, 5, 7],   asistencia: 75 },
];


//  LÓGICA DEL EJERCICIO

// Encapsulamos la lógica en una función para poder reutilizarla
function evaluarYMostrar(listaAlumnos, titulo) {
  listaAlumnos.forEach(alumno => {
    // 1. Calcular el promedio de las notas
    let sumaNotas = alumno.notas.reduce((acc, nota) => acc + nota, 0);
    let promedio = sumaNotas / alumno.notas.length;
    
    // Guardamos el promedio (redondeado a 2 decimales para que se vea mejor)
    alumno.promedio = parseFloat(promedio.toFixed(2));
    
    // 2. Condición de aprobación: Promedio >= 7 y Asistencia >= 75%
    alumno.estado = (alumno.promedio >= 7 && alumno.asistencia >= 75) ? "Aprobado 🟢" : "Reprobado 🔴";
  });

  // 3. Mostrar el resultado final de forma ordenada
  console.log(`\n=== ${titulo} ===`);
  console.table(listaAlumnos);
}

// Función para concatenar dos listas de alumnos
function concatenarListas(lista1, lista2) {
  return [...lista1, ...lista2];
}

let todosLosAlumnos = concatenarListas(alumnos, alumnos2);

// Evaluamos el array combinado
evaluarYMostrar(todosLosAlumnos, "Resultado Todos los Alumnos");


