/*Hacer un servidor con express que gestione las notas de cierta asignatura de varios estudiantes. Para ello:
Simular una base de datos, creando un objeto que almacene los estudiantes y sus notas. La estructura podría ser:
{
    "Luis”: [7.8, 5, 9.3],
    “José”: [5.6, 8, 2.5],
    “Laura”: [8.2, 7.9, 9.4]
}
Crear una ruta “GET /estudiantes/<nombre>/notas” que devuelva la lista de notas de un estudiante.
Si <nombre> no existe, devolver un error 404.
Crear una ruta “POST /estudiantes” que reciba en el cuerpo de la petición un objeto con el nombre de un estudiante y su lista de notas y lo añada a la base de datos.
Si el nombre del estudiante ya existe, devolver un error 400.
Crear una ruta “POST /estudiantes/<nombre>/notas” que reciba en el cuerpo de la petición una nota, y que añada dicha nota a la lista de notas del estudiante indicado en la ruta.
Crear una ruta “DELETE /estudiantes/<nombre>” que elimine el estudiante indicado en la ruta.
Crear una ruta “GET /estudiantes/<nombre>/media” que devuelva la nota media del estudiante indicado en la ruta.
Crear una ruta “GET /estudiantes/media” que devuelva la nota media grupal de todos los estudiantes.
Crear una colección de Postman que pruebe todas las rutas indicadas.
*/

import express from 'express';

const app = express();

let db = {
    "Luis": [7.8, 5, 9.3],
    "José": [5.6, 8, 2.5],
    "Laura": [8.2, 7.9, 9.4]
}

app.use(express.json());

app.listen(3030, () => {
    console.log(`Aplicación de gestión de notas lanzada en puerto 3030`);
});

app.get("/estudiantes", (req, res) => {
    res.send(db);
})

app.get("/estudiantes/:nombre/notas", (req, res) => {
    const estudiante = req.params.nombre;
    if (!db.hasOwnProperty(estudiante)) {
        res.status(404).send("Estudiante no encontrado");
    } else {
        res.send(`Las notas del estudiante son: ${JSON.stringify(db[estudiante])}`);
    }
})

app.post("/estudiantes", (req, res) => {
    const estudiante = req.body;
    if (Object.keys(estudiante) in db) {
        console.log("El estudiante no se puede añadir porque ya está en la lista");
        res.status(400).send("El estudiante ya está en la lista")
    } else {
        db = { ...db, ...estudiante };
        res.send(`Estudiante añadido correctamente. ${estudiante}`)
    }
})

app.post("/estudiantes/:nombre/notas", (req, res) => {
    const estudiante = req.params.nombre;
    const nota = Object.values(req.body)[0];
    db[estudiante].push(nota);
    res.send("Nota añadida")
})

app.delete("/estudiantes/:nombre", (req, res) =>  {
    const nombre = req.params.nombre;
    delete db[nombre];
    res.send("Estudiante eliminado");
})

app.get("/estudiantes/:nombre/media", (req, res) => {
    const nombre = req.params.nombre;
    let suma = 0;
    db[nombre].forEach(n => suma += n);
    const media = suma / db[nombre].length;
    res.send(`La media del ${nombre} es ${media}`)
})

app.get("/estudiantes/media", (req, res) => {
    let suma = 0;
    let i = 0;
    for (const est in db) {
        db[est].forEach(n => {
            suma += n;
            i++;
        })
    }
    const media = suma / i;
    res.send(`La media general de todos los estudiantes es ${media}`)
})


