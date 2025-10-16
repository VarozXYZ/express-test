import express from "express";

const app = express();

app.use(express.json())

let db = {
    "juan": ["Pokémon", "Resident Evil", "Zelda"],
    "alba": ["Animal Crossing", "Mario", "Silent Hill"],
    "pepe": ["Final Fantasy", "Goat Simulator"]
}

app.listen(3030, () => {
    console.log(`Aplicación de gestión de videojuegos lanzada en puerto 3030`);
});

app.get("/:nombre", (req, res) => {
    const nombre = req.params.nombre;
    res.send(db[nombre]);
    console.log(db)
})

app.post("/nuevaPersona", (req, res) => {
    console.log("Intento de agregar persona a la base de datos.");
    const nuevaPersona = req.body;
    db = { ...db, ...nuevaPersona};
    res.send(`Persona añadida: ${nuevaPersona} `);
})

app.post("/:nombre/nuevoJuego", (req, res) => {
    const nuevoJuego = Object.values(req.body)[0];
    const nombre = req.params.nombre;
    console.log(`Intentando añadir ${nuevoJuego} a la lista de ${nombre}`);
    db[nombre].push(nuevoJuego);
    res.send(db[nombre]);
    console.log(`Juego ${nuevoJuego} añadido correctamente.`);
})

app.delete("/:nombre/:juego", (req, res) => {
    const nombre = req.params.nombre;
    const juego = req.params.juego;
    console.log(`Intentando borrar ${juego} de la lista de ${nombre}`);
    db[nombre] = db[nombre].filter((j, i) => j != juego);
    console.log(`Juego ${juego} borrado correctamente.`);
    res.send(db[nombre])
})

app.delete("/:nombre/", (req, res) => {
    const nombre = req.params.nombre;
    console.log(`Intentando borrar al usuario ${nombre}`);
    delete db[nombre]
    console.log(`Usuario ${nombre} borrado correctamente.`);
    res.send(db)
})



