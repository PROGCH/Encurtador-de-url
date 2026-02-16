const express = require("express");
const cors = require("cors");
const { nanoid } = require("nanoid");

const app = express();
app.use(cors());
app.use(express.json());

const urls = {}; // banco fake (memória)

app.post("/shorten", (req, res) => {
  const { url } = req.body;
  const id = nanoid(6);
  urls[id] = url;

  res.json({
    shortUrl: `http://localhost:3000/${id}`
  });
});

app.get("/:id", (req, res) => {
  const url = urls[req.params.id];
  if (url) {
    res.redirect(url);
  } else {
    res.send("URL não encontrada");
  }
});

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));
