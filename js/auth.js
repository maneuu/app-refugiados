// Funções de autenticação com Supabase
// Abrir e fechar modal de cadastro
document.getElementById('btnCriarConta').addEventListener('click', () => {
  document.getElementById('modal-cadastro').classList.remove('hidden');
});

document.getElementById('btnFecharModal').addEventListener('click', () => {
  document.getElementById('modal-cadastro').classList.add('hidden');
});

document.getElementById('btnFecharModal2').addEventListener('click', () => {
  document.getElementById('modal-cadastro').classList.add('hidden');
});

// Fechar modal ao clicar no overlay
document.getElementById('modal-cadastro').addEventListener('click', (e) => {
  if (e.target.id === 'modal-cadastro') {
    document.getElementById('modal-cadastro').classList.add('hidden');
  }
});

// Submissão do formulário de login
document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  console.log('Login submetido');
});

// Submissão do formulário de cadastro
document.getElementById('cadastroForm').addEventListener('submit', (e) => {
  e.preventDefault();
  console.log('Cadastro submetido');
});

// Logout
document.getElementById('btnLogout').addEventListener('click', () => {
  console.log('Logout clicado');
});
