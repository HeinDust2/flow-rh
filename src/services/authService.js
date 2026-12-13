const USUARIOS_MOCK = [
  { id: 1, usuario: 'admin', senha: '123', nome: 'Gestor RH', perfil: 'ADMIN' }
];

function autenticar(usuario, senha) {
  const encontrado = USUARIOS_MOCK.find(
    (u) => u.usuario === usuario && u.senha === senha
  );

  if (!encontrado) {
    return { sucesso: false, mensagem: 'Usuário ou senha inválidos.' };
  }

  return {
    sucesso: true,
    usuario: { id: encontrado.id, nome: encontrado.nome, perfil: encontrado.perfil }
  };
}

module.exports = { autenticar };
