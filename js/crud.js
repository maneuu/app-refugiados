// Operações CRUD de refugiados com Supabase
// Submissão do formulário de refugiado
document.getElementById('formRefugiado').addEventListener('submit', (e) => {
  e.preventDefault();
  console.log('Formulário de refugiado submetido');
});

// Limpar formulário
document.querySelector('button[type="reset"]').addEventListener('click', () => {
  console.log('Formulário limpo');
});

// Delegação de eventos para botões de editar e deletar na tabela
document.getElementById('tabelaRefugiados').addEventListener('click', (e) => {
  if (e.target.classList.contains('btn-editar')) {
    console.log('Editar refugiado:', e.target.dataset.id);
  }
  if (e.target.classList.contains('btn-deletar')) {
    console.log('Deletar refugiado:', e.target.dataset.id);
  }
});

// Exemplo: Popular tabela com dados fictícios (apenas visual)
document.addEventListener('DOMContentLoaded', () => {
  const tabelaRefugiados = document.getElementById('tabelaRefugiados');

  const linhaExemplo = `
    <tr>
      <td>João Silva</td>
      <td>32</td>
      <td>Rua Principal, 123</td>
      <td>Muçulmano</td>
      <td>Centro</td>
      <td>Engenheiro</td>
      <td>2</td>
      <td>R$ 3.500,00</td>
      <td>Superior</td>
      <td>
        <button class="btn-editar" data-id="1">Editar</button>
        <button class="btn-deletar" data-id="1">Deletar</button>
      </td>
    </tr>
  `;

  tabelaRefugiados.innerHTML = linhaExemplo;
});
