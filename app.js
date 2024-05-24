const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const path = require("path"); // Añade esta línea también

const app = express();

// configuracion de archivos estaticos
app.use(express.static(path.join(__dirname, "public")));

//configuracion para el uso peticiones post
app.use(bodyParser.urlencoded({ extended: false }));

//platillas que sean dinamicas
app.set("view engine", "ejs");

//crear la conexion
const db = mysql.createConnection({
  host: "localhost",
  user: "root", // tu usuario de MySQL
  password: "1234", // tu contraseña de MySQL
  database: "basedatospruebas",
  port: 3306,
});

//comprobacion de la conexion de la base de datos
db.connect((err) => {
  if (err) {
    console.error("Error connecting to the database:", err);
  } else {
    console.log("Connected to the MySQL database");
  }
});

//iniciamos el server

//const hostname= '192.168.3.115';
const hostname = "127.0.0.1";
const port = 3009;
app.listen(port, () => {
  console.log(`Servidor en funcionamiento desde http://${hostname}:${port}`);
});

//index

app.get("/", (req, res) => {
  const query = "SELECT * FROM persona";
  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching users:", err);
      res.send("Error");
    } else {
      res.render("index", { users: results });
    }
  });
});

//agregar usuarios

app.post("/add", (req, res) => {
  const { nombre, apellido } = req.body;
  const query = "INSERT INTO persona (nombre, apellido) VALUES (?, ?)";
  db.query(query, [nombre, apellido], (err) => {
    if (err) {
      console.error("Error adding user:", err);
      res.send("Error");
    } else {
      res.redirect("/");
    }
  });
});

// editar usuario
// Mostrar el formulario de edición
app.get("/edit/:id", (req, res) => {
  const { id } = req.params;
  const query = "SELECT * FROM persona WHERE id = ?";
  db.query(query, [id], (err, results) => {
    if (err) {
      console.error("Error fetching user:", err);
      res.send("Error");
    } else {
      res.render("edit", { user: results[0] });
    }
  });
});

// Procesar la actualización del usuario
app.post("/edit/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, apellido } = req.body;
  const query = "UPDATE persona SET nombre = ?, apellido = ? WHERE id = ?";

  db.query(query, [nombre, apellido, id], (err) => {
    if (err) {
      console.error("Error updating user:", err);
      res.send("Error");
    } else {
      res.redirect("/"); // Cambia esta ruta a donde quieras redirigir después de actualizar
    }
  });
});

//eliminar usuario

app.get("/delete/:id", (req, res) => {
  const { id } = req.params;
  const query = "DELETE FROM persona WHERE id = ?";
  db.query(query, [id], (err) => {
    if (err) {
      console.error("Error deleting user:", err);
      res.send("Error");
    } else {
      res.redirect("/");
    }
  });
});
