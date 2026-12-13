const { ipcMain } = require('electron');
const authService = require('../services/authService');
const colabService = require('../services/colabService');

function registrarHandlers(mainWindow, carregarTela) {
  ipcMain.handle('fazer-login', (event, { usuario, senha }) => {
    const resultado = authService.autenticar(usuario, senha);
    if (resultado.sucesso) {
      carregarTela('dashboard.html');
    }
    return resultado;
  });

  ipcMain.handle('fazer-logout', () => {
    carregarTela('login.html');
  });

  ipcMain.handle('listar-colaboradores', () => colabService.listar());
  ipcMain.handle('salvar-colaborador', (event, dados) => colabService.salvar(dados));
  ipcMain.handle('atualizar-colaborador', (event, dados) => colabService.atualizar(dados));
  ipcMain.handle('excluir-colaborador', (event, id) => colabService.excluir(id));
}

module.exports = { registrarHandlers };
