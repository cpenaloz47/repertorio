const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());
app.use(express.static("public"));

const leerCanciones = () => {
  const data = fs.readFileSync("canciones.json", "utf8");
  return JSON.parse(data);
};

const guardarCanciones = (canciones) => {
  fs.writeFileSync("canciones.json", JSON.stringify(canciones, null, 2));
};


app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html")
});

app.get("/canciones", (req, res) => {
  try {
    const canciones = leerCanciones();
    res.json(canciones);
  } catch (error) {
    res.status(500).json({ error: "Error al leer las canciones" });
  }
});

app.post("/canciones", (req, res) => {
  try {
    const { titulo, artista, tono } = req.body;

    if (!titulo || !artista || !tono) {
      return res.status(400).json({ error: "Faltan datos" });
    }

    const canciones = leerCanciones();

    const nuevaCancion = {
      id: Date.now(),
      titulo,
      artista,
      tono,
    };

    canciones.push(nuevaCancion);
    guardarCanciones(canciones);

    res.status(201).json(nuevaCancion);
  } catch (error) {
    res.status(500).json({ error: "Error al guardar la canción" });
  }
});

app.put("/canciones/:id", (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, artista, tono } = req.body;

    const canciones = leerCanciones();
    const index = canciones.findIndex((c) => c.id == id);

    if (index === -1) {
      return res.status(404).json({ error: "Canción no encontrada" });
    }

    canciones[index] = {
      ...canciones[index],
      titulo,
      artista,
      tono,
    };

    guardarCanciones(canciones);
    res.json(canciones[index]);
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar la canción" });
  }
});

app.delete("/canciones/:id", (req, res) => {
  try {
    const { id } = req.params;
    const canciones = leerCanciones();

    const nuevasCanciones = canciones.filter((c) => c.id != id);

    if (canciones.length === nuevasCanciones.length) {
      return res.status(404).json({ error: "Canción no encontrada" });
    }

    guardarCanciones(nuevasCanciones);
    res.json({ mensaje: "Canción eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar la canción" });
  }
});

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});