const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('apiRH', {
  fazerLogin: (credenciais) => ipcRenderer.invoke('fazer-login', credenciais),
  fazerLogout: () => ipcRenderer.invoke('fazer-logout'),

  listarColaboradores: () => ipcRenderer.invoke('listar-colaboradores'),
  salvarColaborador: (dados) => ipcRenderer.invoke('salvar-colaborador', dados),
  atualizarColaborador: (dados) => ipcRenderer.invoke('atualizar-colaborador', dados),
  excluirColaborador: (id) => ipcRenderer.invoke('excluir-colaborador', id)
});
