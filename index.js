import express from "express";
import cors from "cors";
import crypto from "crypto";

const app = express();
app.use(cors());
app.use(express.json());

function gerarPwd({ tamanho = 12, maiusculas = true, numeros = true, simbolos = true }) {
  const charsMin = "abcdefghijklmnopqrstuvwxyz";
  const charsMai = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const charsNum = "0123456789";
  const charsSim = "!@#$%^&*()-_=+[]{};:,.<>/?";

  let pool = charsMin;
  if (maiusculas) pool += charsMai;
  if (numeros) pool += charsNum;
  if (simbolos) pool += charsSim;

  if (tamanho < 4) tamanho = 4;

  let senha = "";
  for (let i = 0; i < tamanho; i++) {
    const idx = crypto.randomInt(0, pool.length);
    senha += pool[idx];
  }
  return senha;
}

app.get("/gerarsenha", (req, res) => {
  const opts = {
    tamanho: Number(req.query.tamanho) || 12,
    maiusculas: req.query.maiusculas !== "false",
    numeros: req.query.numeros !== "false",
    simbolos: req.query.simbolos !== "false",
  };

  const senha = gerarPwd(opts);
  res.json({ senha });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor online, Porta: ${PORT}`));
