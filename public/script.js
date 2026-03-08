let url = "/canciones";
let tbody = document.getElementById("cuerpo");
let cancion = document.getElementById("cancion");
let artista = document.getElementById("artista");
let tono = document.getElementById("tono");

let canciones = [];
window.onload = getData;

async function getData() {
  try {
    const response = await axios.get(url);
    canciones = response.data;
    tbody.innerHTML = "";

    canciones.forEach((c, i) => {
      tbody.innerHTML += `
        <tr>
          <td>${i + 1}</td>
          <td>${c.titulo}</td>
          <td>${c.artista}</td>
          <td>${c.tono}</td>
          <td>
            <button class="btn btn-warning btn-sm" onclick="prepararCancion(${i}, '${c.id}')">Editar</button>
            <button class="btn btn-danger btn-sm" onclick="eliminarCancion('${c.id}')">Eliminar</button>
          </td>
        </tr>
      `;
    });

    cancion.value = "";
    artista.value = "";
    tono.value = "";
  } catch (error) {
    console.error("Error al obtener canciones:", error);
  }
}

async function agregarCancion() {
  try {
    const nuevaCancion = {
      titulo: cancion.value,
      artista: artista.value,
      tono: tono.value,
    };

    await axios.post(url, nuevaCancion);
    getData();
  } catch (error) {
    console.error("Error al agregar canción:", error);
  }
}

function prepararCancion(i, id) {
  const c = canciones[i];

  cancion.value = c.titulo;
  artista.value = c.artista;
  tono.value = c.tono;

  const botonAgregar = document.querySelector(".btn-primary");
  botonAgregar.textContent = "Guardar cambios";
  botonAgregar.setAttribute("onclick", `editarCancion('${id}')`);
}

async function editarCancion(id) {
  try {
    const cancionEditada = {
      titulo: cancion.value,
      artista: artista.value,
      tono: tono.value,
    };

    await axios.put(`${url}/${id}`, cancionEditada);

    const botonAgregar = document.querySelector(".btn-primary");
    botonAgregar.textContent = "Agregar Canción";
    botonAgregar.setAttribute("onclick", "agregarCancion()");

    getData();
  } catch (error) {
    console.error("Error al editar canción:", error);
  }
}

async function eliminarCancion(id) {
  try {
    await axios.delete(`${url}/${id}`);
    getData();
  } catch (error) {
    console.error("Error al eliminar canción:", error);
  }
}