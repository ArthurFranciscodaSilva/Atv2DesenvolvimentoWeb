/* script.js — Nosso Lar
   Interatividade: doações, PIX, WhatsApp, contribuintes, projetos e área admin
*/

document.addEventListener("DOMContentLoaded", () => {

  // ==========================================================
  // UTILITÁRIOS E CONFIGURAÇÕES GERAIS
  // ==========================================================

  // Atualiza automaticamente os anos no rodapé
  document.querySelectorAll('#year, #year-2, #year-3')
    .forEach(e => { if (e) e.textContent = new Date().getFullYear(); });

  // Escape de HTML para evitar injeções
  function escapeHtml(text) {
    if (!text) return '';
    return String(text).replace(/[&<>"]/g, c =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  // Validação de CPF
  function isValidCPF(cpf) {
    if (!cpf) return false;
    cpf = cpf.replace(/\D/g, '');
    if (cpf.length !== 11 || /^([0-9])\1+$/.test(cpf)) return false;
    const calc = (t) => {
      let s = 0;
      for (let i = 0; i < t; i++) s += parseInt(cpf.charAt(i)) * (t + 1 - i);
      let d = 11 - (s % 11);
      return d > 9 ? 0 : d;
    };
    return calc(9) === parseInt(cpf.charAt(9)) && calc(10) === parseInt(cpf.charAt(10));
  }

  // ==========================================================
  // CARREGAMENTO DE DADOS (DESPESAS E AVISOS)
  // ==========================================================

  const despesas = JSON.parse(localStorage.getItem("despesas")) || [];
  const tabela = document.getElementById("tabela-despesas");
  let total = 0;

  if (tabela) {
    tabela.innerHTML = "";
    despesas.forEach(d => {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td>${d.descricao}</td><td>R$ ${parseFloat(d.valor).toFixed(2)}</td>`;
      tabela.appendChild(tr);
      total += parseFloat(d.valor);
    });
    document.getElementById("total-transparencia").textContent = `R$ ${total.toFixed(2)}`;
  }

  const avisos = JSON.parse(localStorage.getItem("avisos")) || [];
  const listaAvisos = document.getElementById("lista-avisos");
  if (listaAvisos) {
    listaAvisos.innerHTML = "";
    avisos.forEach(a => {
      const artigo = document.createElement("article");
      artigo.classList.add("post");
      artigo.innerHTML = `<h3>${a.titulo}</h3><p>${a.texto}</p>`;
      listaAvisos.appendChild(artigo);
    });
  }

  // ==========================================================
  // DOAÇÕES / CONTRIBUINTES
  // ==========================================================

  const form = document.getElementById('formDoacao');
  const submitBtn = document.getElementById('submitBtn');
  const cancelEditBtn = document.getElementById('cancelEditBtn');
  let editingId = null;

  // Máscara de CPF
  const cpfInput = document.getElementById('doadorCPF');
  if (cpfInput) {
    cpfInput.addEventListener('input', () => {
      let v = cpfInput.value.replace(/\D/g, '');
      v = v.replace(/(\d{3})(\d)/, '$1.$2');
      v = v.replace(/(\d{3})(\d)/, '$1.$2');
      v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
      cpfInput.value = v;
    });
  }

  // Máscara e busca automática de CEP (ViaCEP)
  const cepInput = document.getElementById('doadorCEP');
  if (cepInput) {
    cepInput.addEventListener('input', async () => {
      let cep = cepInput.value.replace(/\D/g, '');
      if (cep.length > 8) cep = cep.slice(0, 8);
      cepInput.value = cep.replace(/(\d{5})(\d{1,3})/, (m, p1, p2) => p2 ? p1 + '-' + p2 : p1);

      if (cep.length === 8) {
        try {
          const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
          const data = await res.json();
          if (!data.erro) {
            document.getElementById('doadorRua').value = data.logradouro || '';
            document.getElementById('doadorBairro').value = data.bairro || '';
            document.getElementById('doadorCidade').value = data.localidade || '';
            document.getElementById('doadorEstado').value = data.uf || '';
          }
        } catch (err) {
          console.error('Erro ao buscar CEP', err);
        }
      }
    });
  }

  // Exibir PIX
  const pixBtn = document.getElementById('pixBtn');
  const pixWrap = document.getElementById('pixWrap');
  if (pixBtn && pixWrap) {
    pixBtn.addEventListener('click', () => {
      pixWrap.style.display = 'block';
      pixWrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  // Renderizar lista de contribuintes
  function renderContribuintes() {
    const listEl = document.getElementById('listaDoadores');
    if (!listEl) return;
    listEl.innerHTML = '';
    const doadores = JSON.parse(localStorage.getItem('doadores') || '[]').slice().reverse();

    if (doadores.length === 0) {
      listEl.innerHTML = '<li>Nenhum contribuinte registrado ainda.</li>';
      return;
    }

    doadores.forEach(d => {
      const li = document.createElement('li');
      const left = document.createElement('div');
      left.innerHTML = `<strong>${escapeHtml(d.nome)}</strong><br><small class="muted">${d.cidade ? d.cidade + ' - ' + d.estado : ''}</small>`;
      const right = document.createElement('div');
      right.innerHTML = `<span>R$ ${Number(d.valor).toLocaleString('pt-BR')}</span>`;
      const actions = document.createElement('div');
      actions.className = 'actions';
      const delBtn = document.createElement('button');
      delBtn.textContent = 'Excluir';
      delBtn.className = 'btn small danger';
      delBtn.addEventListener('click', () => deleteDonor(d.id));
      actions.appendChild(delBtn);

      const row = document.createElement('div');
      row.style.display = 'flex';
      row.style.justifyContent = 'space-between';
      row.style.alignItems = 'center';
      row.style.width = '100%';
      row.appendChild(left);
      const mid = document.createElement('div');
      mid.appendChild(right);
      row.appendChild(mid);
      row.appendChild(actions);

      li.appendChild(row);
      listEl.appendChild(li);
    });
  }

  function deleteDonor(id) {
    if (!confirm('Deseja realmente excluir este doador?')) return;
    let doadores = JSON.parse(localStorage.getItem('doadores') || '[]');
    doadores = doadores.filter(d => d.id !== id);
    localStorage.setItem('doadores', JSON.stringify(doadores));
    renderContribuintes();
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = (document.getElementById('doadorNome') || {}).value.trim();
      const cpf = (document.getElementById('doadorCPF') || {}).value.trim();
      const email = (document.getElementById('doadorEmail') || {}).value.trim();
      const valor = (document.getElementById('valorDoacao') || {}).value.trim();
      const cep = (document.getElementById('doadorCEP') || {}).value.trim();
      const rua = (document.getElementById('doadorRua') || {}).value.trim();
      const numero = (document.getElementById('doadorNumero') || {}).value.trim();
      const bairro = (document.getElementById('doadorBairro') || {}).value.trim();
      const cidade = (document.getElementById('doadorCidade') || {}).value.trim();
      const estado = (document.getElementById('doadorEstado') || {}).value.trim();

      if (!nome || !email || !valor) { alert('Preencha nome, e-mail e valor da doação.'); return; }
      if (cpf && !isValidCPF(cpf)) { if (!confirm('CPF parece inválido. Deseja continuar?')) return; }

      const doadores = JSON.parse(localStorage.getItem('doadores') || '[]');

      if (editingId) {
        const idx = doadores.findIndex(d => d.id === editingId);
        if (idx > -1) {
          doadores[idx] = { ...doadores[idx], nome, cpf, email, valor, cep, rua, numero, bairro, cidade, estado, date: new Date().toISOString() };
        }
        editingId = null;
        submitBtn.textContent = 'Cadastrar doação';
        cancelEditBtn.classList.add('d-none');
      } else {
        doadores.push({ id: Date.now().toString(), nome, cpf, email, valor, cep, rua, numero, bairro, cidade, estado, date: new Date().toISOString() });
      }

      localStorage.setItem('doadores', JSON.stringify(doadores));
      alert('Obrigado pela doação, ' + nome + '!');
      form.reset();
      renderContribuintes();
    });
  }

  if (cancelEditBtn) {
    cancelEditBtn.addEventListener('click', () => {
      editingId = null;
      form.reset();
      submitBtn.textContent = 'Cadastrar doação';
      cancelEditBtn.classList.add('d-none');
    });
  }

  // ==========================================================
  // PROJETOS
  // ==========================================================

  function renderProjetosPage() {
    const container = document.querySelector('.projects-grid');
    if (!container) return;

    const projetos = JSON.parse(localStorage.getItem('projetos') || '[]');
    container.innerHTML = '';

    projetos.forEach(p => {
      const item = document.createElement('div');
      item.className = 'project-item';
      item.innerHTML = `
        <img src="${p.imagem}" alt="${p.titulo}">
        <div>
          <h3>${p.titulo}</h3>
          <p>${p.descricao}</p>
          <button class="project-cta btn small" data-id="${p.id}">Ver Detalhes</button>
        </div>
      `;
      container.appendChild(item);
    });

    document.querySelectorAll('.project-cta').forEach(btn => {
      btn.addEventListener('click', e => {
        const id = e.currentTarget.dataset.id;
        localStorage.setItem('projetoSelecionado', id);
        window.location.href = 'projeto-detalhes.html';
      });
    });
  }

  function renderDetalhesPage() {
    const container = document.querySelector('.projeto-detalhes');
    const id = localStorage.getItem('projetoSelecionado');
    if (!container || !id) return;
    const projetos = JSON.parse(localStorage.getItem('projetos') || '[]');
    const projeto = projetos.find(p => p.id === id);
    if (!projeto) return;
    container.innerHTML = `
      <h2>${projeto.titulo}</h2>
      <img src="${projeto.imagem}" alt="${projeto.titulo}">
      <p>${projeto.descricao}</p>
    `;
  }

  // ==========================================================
  // ADMIN — GERENCIAMENTO DE CARDS
  // ==========================================================

  function renderAdminCards() {
    const container = document.getElementById('admin-cards');
    if (!container) return;

    const cards = JSON.parse(localStorage.getItem('adminCards') || '[]');
    container.innerHTML = '';

    if (cards.length === 0) {
      container.innerHTML = '<p>Nenhum card disponível.</p>';
      return;
    }

    cards.forEach(card => {
      const div = document.createElement('div');
      div.className = 'project-item';
      div.innerHTML = `
        <img src="${card.imagem}" alt="${card.titulo}">
        <div>
          <h3>${card.titulo}</h3>
          <p>${card.descricao}</p>
          <div class="card-actions">
            <button class="btn small edit-card" data-id="${card.id}">Editar</button>
            <button class="btn small danger delete-card" data-id="${card.id}">Excluir</button>
          </div>
        </div>
      `;
      container.appendChild(div);
    });

    container.querySelectorAll('.edit-card').forEach(btn => {
      btn.addEventListener('click', e => startEditCard(e.currentTarget.dataset.id));
    });
    container.querySelectorAll('.delete-card').forEach(btn => {
      btn.addEventListener('click', e => deleteCard(e.currentTarget.dataset.id));
    });
  }

  function startEditCard(id) {
    const cards = JSON.parse(localStorage.getItem('adminCards') || '[]');
    const card = cards.find(c => c.id === id);
    if (!card) return;
    // Aqui entra a lógica de preencher formulário admin (opcional)
  }

  function deleteCard(id) {
    if (!confirm('Deseja realmente excluir este card?')) return;
    let cards = JSON.parse(localStorage.getItem('adminCards') || '[]');
    cards = cards.filter(c => c.id !== id);
    localStorage.setItem('adminCards', JSON.stringify(cards));
    renderAdminCards();
  }

  // ==========================================================
  // EXECUÇÃO GERAL
  // ==========================================================

  renderContribuintes();
  renderProjetosPage();
  renderDetalhesPage();
  renderAdminCards();

});

// Apenas para usuários (index.html)
function renderCardsForUsers() {
  const container = document.querySelector('.projects-grid'); // grid de cards na página pública
  if (!container) return;

  const cards = JSON.parse(localStorage.getItem('adminCards') || '[]');
  container.innerHTML = '';

  cards.forEach(card => {
    const div = document.createElement('div');
    div.className = 'project-item';
    div.innerHTML = `
      <img src="${card.imagem}" alt="${card.titulo}">
      <div>
        <h3>${card.titulo}</h3>
        <p>${card.descricao}</p>
      </div>
    `;
    container.appendChild(div);
  });
}
