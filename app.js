require("sqreen");

const express = require("express");
const app = express();

// 🔥 Middleware tipo RASP
app.use((req, res, next) => {
  const query = JSON.stringify(req.query);

  // Detectar XSS
  if (query.includes("<script>")) {
    console.log("🚨 Ataque XSS detectado");
    return res.status(403).send("Bloqueado por RASP: XSS detectado");
  }

  // Detectar SQL Injection
  if (query.includes("' OR '1'='1")) {
    console.log("🚨 SQL Injection detectado");
    return res.status(403).send("Bloqueado por RASP: SQL Injection");
  }

  next();
});

app.get("/", (req, res) => {
  res.send("Aplicación protegida con RASP - Sqreen");
});

app.get("/buscar", (req, res) => {
  const q = req.query.q || "";
  res.send(`Búsqueda recibida: ${q}`);
});

app.listen(3000, () => {
  console.log("Servidor ejecutándose en http://localhost:3000");
});