const { app } = require('electron');
const path = require('path');
const fs = require('fs');

const dataPath = path.join(app.getPath('userData'), 'colaboradores.json');

function listar() {
  if (!fs.existsSync(dataPath)) return [];
  return JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
}

function salvar(novoColaborador) {
  const lista = listar();
  novoColaborador.id = Date.now();
  lista.push(novoColaborador);
  fs.writeFileSync(dataPath, JSON.stringify(lista, null, 2));
  return lista;
}

function atualizar(colaboradorEditado) {
  const lista = listar().map((c) =>
    c.id === colaboradorEditado.id ? { ...c, ...colaboradorEditado } : c
  );
  fs.writeFileSync(dataPath, JSON.stringify(lista, null, 2));
  return lista;
}

function excluir(id) {
  const lista = listar().filter((c) => c.id !== id);
  fs.writeFileSync(dataPath, JSON.stringify(lista, null, 2));
  return lista;
}

module.exports = { listar, salvar, atualizar, excluir };
