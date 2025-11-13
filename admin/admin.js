function abrirSecao(id) {
  document.querySelectorAll('.secao').forEach(sec => sec.classList.add('oculto'));
  document.getElementById(id).classList.remove('oculto');
}

// ====== AVISOS ======
function carregarAvisos() {
  const avisos = JSON.parse(localStorage.getItem("avisos")) || [];
  const lista = document.getElementById("lista-avisos");
  if (!lista) return;
  lista.innerHTML = "";
  avisos.forEach((a, i) => {
    const li = document.createElement("li");
    li.textContent = `${a.titulo} — ${a.texto}`;
    const btn = document.createElement("button");
    btn.textContent = "Excluir";
    btn.onclick = () => {
      avisos.splice(i, 1);
      localStorage.setItem("avisos", JSON.stringify(avisos));
      carregarAvisos();
    };
    li.appendChild(btn);
    lista.appendChild(li);
  });
}

function adicionarAviso(aviso) {
  const avisos = JSON.parse(localStorage.getItem("avisos")) || [];
  avisos.push(aviso);
  localStorage.setItem("avisos", JSON.stringify(avisos));
}

// ====== DESPESAS ======
function carregarDespesas() {
  const despesas = JSON.parse(localStorage.getItem("despesas")) || [];
  const lista = document.getElementById("lista-despesas");
  if (!lista) return;
  lista.innerHTML = "";
  despesas.forEach((d, i) => {
    const li = document.createElement("li");
    li.textContent = `${d.descricao} — R$ ${parseFloat(d.valor).toFixed(2)}`;
    const btn = document.createElement("button");
    btn.textContent = "Excluir";
    btn.onclick = () => {
      despesas.splice(i, 1);
      localStorage.setItem("despesas", JSON.stringify(despesas));
      carregarDespesas();
    };
    li.appendChild(btn);
    lista.appendChild(li);
  });
}

function adicionarDespesa(despesa) {
  const despesas = JSON.parse(localStorage.getItem("despesas")) || [];
  despesas.push(despesa);
  localStorage.setItem("despesas", JSON.stringify(despesas));
}




// --- PROJETOS ---
const formProjetos = document.getElementById('form-projetos');
const listaProjetos = document.getElementById('lista-projetos');
function carregarProjetos() {
  listaProjetos.innerHTML = '';
  const projetos = JSON.parse(localStorage.getItem('projetos') || '[]');
  projetos.forEach((p, i) => {
    const div = document.createElement('div');
    div.className = 'item';
    div.innerHTML = `<strong>${p.titulo}</strong><p>${p.descricao}</p>
      <button onclick="excluirProjeto(${i})">Excluir</button>`;
    listaProjetos.appendChild(div);
  });
}
function excluirProjeto(i) {
  const projetos = JSON.parse(localStorage.getItem('projetos') || '[]');
  projetos.splice(i, 1);
  localStorage.setItem('projetos', JSON.stringify(projetos));
  carregarProjetos();
}
formProjetos?.addEventListener('submit', e => {
  e.preventDefault();
  const titulo = document.getElementById('tituloProjeto').value;
  const descricao = document.getElementById('descricaoProjeto').value;
  const projetos = JSON.parse(localStorage.getItem('projetos') || '[]');
  projetos.push({ titulo, descricao });
  localStorage.setItem('projetos', JSON.stringify(projetos));
  formProjetos.reset();
  carregarProjetos();
});

// --- CONQUISTAS ---
const formConquistas = document.getElementById('form-conquistas');
const listaConquistas = document.getElementById('lista-conquistas');
function carregarConquistas() {
  listaConquistas.innerHTML = '';
  const conquistas = JSON.parse(localStorage.getItem('conquistas') || '[]');
  conquistas.forEach((c, i) => {
    const div = document.createElement('div');
    div.className = 'item';
    div.innerHTML = `<p>${c.descricao}</p>
      <button onclick="excluirConquista(${i})">Excluir</button>`;
    listaConquistas.appendChild(div);
  });
}
function excluirConquista(i) {
  const conquistas = JSON.parse(localStorage.getItem('conquistas') || '[]');
  conquistas.splice(i, 1);
  localStorage.setItem('conquistas', JSON.stringify(conquistas));
  carregarConquistas();
}
formConquistas?.addEventListener('submit', e => {
  e.preventDefault();
  const descricao = document.getElementById('descricaoConquista').value;
  const conquistas = JSON.parse(localStorage.getItem('conquistas') || '[]');
  conquistas.push({ descricao });
  localStorage.setItem('conquistas', JSON.stringify(conquistas));
  formConquistas.reset();
  carregarConquistas();
});

// --- EQUIPE ---
const formEquipe = document.getElementById('form-equipe');
const listaEquipe = document.getElementById('lista-equipe');
function carregarEquipe() {
  listaEquipe.innerHTML = '';
  const equipe = JSON.parse(localStorage.getItem('equipe') || '[]');
  equipe.forEach((m, i) => {
    const div = document.createElement('div');
    div.className = 'item';
    div.innerHTML = `<strong>${m.nome}</strong> - ${m.cargo}<p>${m.descricao}</p>
      <button onclick="excluirMembro(${i})">Excluir</button>`;
    listaEquipe.appendChild(div);
  });
}
function excluirMembro(i) {
  const equipe = JSON.parse(localStorage.getItem('equipe') || '[]');
  equipe.splice(i, 1);
  localStorage.setItem('equipe', JSON.stringify(equipe));
  carregarEquipe();
}
formEquipe?.addEventListener('submit', e => {
  e.preventDefault();
  const nome = document.getElementById('nomeMembro').value;
  const cargo = document.getElementById('cargoMembro').value;
  const descricao = document.getElementById('descricaoMembro').value;
  const equipe = JSON.parse(localStorage.getItem('equipe') || '[]');
  equipe.push({ nome, cargo, descricao });
  localStorage.setItem('equipe', JSON.stringify(equipe));
  formEquipe.reset();
  carregarEquipe();
});

// --- CAMPANHAS ---
const formCampanhas = document.getElementById('form-campanhas');
const listaCampanhas = document.getElementById('lista-campanhas');
function carregarCampanhas() {
  listaCampanhas.innerHTML = '';
  const campanhas = JSON.parse(localStorage.getItem('campanhas') || '[]');
  campanhas.forEach((c, i) => {
    const div = document.createElement('div');
    div.className = 'item';
    div.innerHTML = `<strong>${c.titulo}</strong><p>${c.descricao}</p>
      <button onclick="excluirCampanha(${i})">Excluir</button>`;
    listaCampanhas.appendChild(div);
  });
}
function excluirCampanha(i) {
  const campanhas = JSON.parse(localStorage.getItem('campanhas') || '[]');
  campanhas.splice(i, 1);
  localStorage.setItem('campanhas', JSON.stringify(campanhas));
  carregarCampanhas();
}
formCampanhas?.addEventListener('submit', e => {
  e.preventDefault();
  const titulo = document.getElementById('tituloCampanha').value;
  const descricao = document.getElementById('descricaoCampanha').value;
  const campanhas = JSON.parse(localStorage.getItem('campanhas') || '[]');
  campanhas.push({ titulo, descricao });
  localStorage.setItem('campanhas', JSON.stringify(campanhas));
  formCampanhas.reset();
  carregarCampanhas();
});

// --- Inicialização ---
window.addEventListener('DOMContentLoaded', () => {
  carregarProjetos();
  carregarConquistas();
  carregarEquipe();
  carregarCampanhas();


});
// Renderiza tabela de contribuintes
function renderContribuintesRelatorio() {
  const tbody = document.querySelector('#tabelaContribuintes tbody');
  if (!tbody) return;

  const doadores = JSON.parse(localStorage.getItem('doadores') || '[]').slice().reverse();
  tbody.innerHTML = '';

  if (doadores.length === 0) {
    const tr = document.createElement('tr');
    tr.innerHTML = '<td colspan="6">Nenhum contribuinte registrado.</td>';
    tbody.appendChild(tr);
    return;
  }

  doadores.forEach(d => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${d.nome || ''}</td>
      <td>${d.cpf || ''}</td>
      <td>${d.email || ''}</td>
      <td>R$ ${Number(d.valor).toLocaleString('pt-BR')}</td>
      <td>${[d.rua, d.numero, d.bairro, d.cidade, d.estado].filter(Boolean).join(', ')}</td>
      <td>${d.date ? new Date(d.date).toLocaleDateString('pt-BR') : ''}</td>
    `;
    tbody.appendChild(tr);
  });
}

// Função para renderizar a tabela de contribuintes
function renderContribuintesRelatorio() {
  const tbody = document.querySelector('#tabelaContribuintes tbody');
  if (!tbody) return;
  const doadores = JSON.parse(localStorage.getItem('doadores') || '[]').slice().reverse();
  tbody.innerHTML = '';

  if (doadores.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6">Nenhum contribuinte registrado ainda.</td></tr>';
    return;
  }

  doadores.forEach(d => {
    const endereco = [d.rua, d.numero, d.bairro, d.cidade, d.estado].filter(Boolean).join(', ');
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${d.nome || ''}</td>
      <td>${d.cpf || ''}</td>
      <td>${d.email || ''}</td>
      <td>R$ ${Number(d.valor).toLocaleString('pt-BR')}</td>
      <td>${endereco}</td>
      <td>${d.date ? new Date(d.date).toLocaleDateString('pt-BR') : ''}</td>
    `;
    tbody.appendChild(tr);
  });
}

// Função para exportar CSV
function exportContribuintesCSV() {
  const doadores = JSON.parse(localStorage.getItem('doadores') || '[]');
  if (doadores.length === 0) { 
    alert('Nenhum contribuinte para exportar'); 
    return; 
  }

  // Cabeçalho CSV
  const csvHeader = ['Nome','CPF','E-mail','Valor','Endereço','Data'];
  const csvRows = [csvHeader.join(';')]; // <-- ponto e vírgula

  // Conteúdo
  doadores.forEach(d => {
    const endereco = [d.rua, d.numero, d.bairro, d.cidade, d.estado].filter(Boolean).join(', ');
    const row = [
      d.nome || '', 
      d.cpf || '', 
      d.email || '', 
      d.valor || '', 
      endereco, 
      d.date ? new Date(d.date).toLocaleDateString('pt-BR') : ''
    ].map(v => `"${v}"`).join(';'); // <-- ponto e vírgula
    csvRows.push(row);
  });
  
    const csvContent = csvRows.join('\n');
  // Adiciona BOM (Byte Order Mark) para Excel ler UTF-8 corretamente
  const bom = new Uint8Array([0xEF, 0xBB, 0xBF]);
  const blob = new Blob([bom, csvContent], { type: 'text/csv;charset=utf-8;' });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', 'relatorio_contribuintes.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Event listener do botão CSV
document.getElementById('exportCsvBtn').addEventListener('click', exportContribuintesCSV);

// Renderiza a tabela ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
  renderContribuintesRelatorio();
});


// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  renderContribuintesRelatorio();
  const exportBtn = document.getElementById('exportCsvBtn');
  if (exportBtn) exportBtn.addEventListener('click', exportContribuintesCSV);
});

// admin.js — Gerenciamento de cards e outros conteúdos do site

// Função para salvar cards no localStorage
function salvarCards(cards) {
  localStorage.setItem('cardsHero', JSON.stringify(cards));
}

// Função para obter cards do localStorage
function obterCards() {
  const cards = localStorage.getItem('cardsHero');
  return cards ? JSON.parse(cards) : [];
}

// Função para renderizar cards no painel de admin
function renderPainelCards() {
  const container = document.getElementById('painel-cards');
  if (!container) return;

  container.innerHTML = '';
  const cards = obterCards();
  cards.forEach((card, index) => {
    const cardDiv = document.createElement('div');
    cardDiv.classList.add('admin-card');
    cardDiv.innerHTML = `
      <input type="text" value="${card.titulo}" placeholder="Título do Card" class="input-card-titulo"/>
      <textarea class="input-card-texto" placeholder="Texto do Card">${card.texto}</textarea>
      <input type="text" value="${card.img}" placeholder="URL da imagem" class="input-card-img"/>
      <input type="text" value="${card.link}" placeholder="Link do Card" class="input-card-link"/>
      <button class="btn-salvar">Salvar</button>
      <button class="btn-excluir">Excluir</button>
    `;
    container.appendChild(cardDiv);

    // Eventos dos botões
    cardDiv.querySelector('.btn-salvar').addEventListener('click', () => {
      card.titulo = cardDiv.querySelector('.input-card-titulo').value;
      card.texto = cardDiv.querySelector('.input-card-texto').value;
      card.img = cardDiv.querySelector('.input-card-img').value;
      card.link = cardDiv.querySelector('.input-card-link').value;
      salvarCards(cards);
      alert('Card atualizado com sucesso!');
    });

    cardDiv.querySelector('.btn-excluir').addEventListener('click', () => {
      cards.splice(index, 1);
      salvarCards(cards);
      renderPainelCards();
    });
  });
}

// Função para adicionar novo card
function adicionarNovoCard() {
  const cards = obterCards();
  cards.push({ titulo: 'Novo Card', texto: '', img: '', link: '#' });
  salvarCards(cards);
  renderPainelCards();
}

// Renderiza cards na página inicial (index.html)
function renderIndexCards() {
  const container = document.querySelector('.projects-grid, .hero-card, .gallery');
  if (!container) return;

  container.innerHTML = '';
  const cards = obterCards();
  cards.forEach(card => {
    const div = document.createElement('div');
    div.classList.add('card');
    div.innerHTML = `
      ${card.img ? `<img src="${card.img}" alt="${card.titulo}"/>` : ''}
      <h3>${card.titulo}</h3>
      <p>${card.texto}</p>
      ${card.link ? `<a href="${card.link}" class="btn">Saiba mais</a>` : ''}
    `;
    container.appendChild(div);
  });
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  // Painel admin
  if (document.getElementById('painel-cards')) {
    renderPainelCards();
    document.getElementById('btn-add-card').addEventListener('click', adicionarNovoCard);
  }

  // Página index
  renderIndexCards();
});

let cards = JSON.parse(localStorage.getItem('adminCards') || '[]');

// Adicionar novo card
cards.push({
  id: Date.now().toString(),
  titulo: 'Título do card',
  descricao: 'Descrição do card',
  imagem: 'caminho/para/imagem.jpg'
});

localStorage.setItem('adminCards', JSON.stringify(cards));

/* admin-content.js
   Gerencia edição do conteúdo estático do site:
   - Card principal (sobre)
   - Card meta (meta atual)
   - Histórico (lista de marcos)
   - Equipe (texto + foto)
   - Galeria (lista de imagens)
   Salva em localStorage (nossolar_sitecontent).
*/

(function(){
  // chave no localStorage
  const KEY = 'nossolar_sitecontent';

  // conteúdo padrão (mantém seu texto atual)
  const DEFAULT = {
    sobre: {
      titulo: 'Nosso Lar — Casa de Apoio',
      texto: 'Oferecemos um lar seguro, acolhedor e digno para pessoas com mais de 65 anos que não possuem renda. Sua doação transforma vidas.',
      imagem: '' // opcional
    },
    meta: {
      titulo: 'Meta atual',
      texto: 'Manutenção da Casa — IPTU, energia, alimentos e medicamentos.',
      valor: 'R$ 250.000,00',
      nota: 'Meta anual'
    },
    historico: [
      { ano: '2018', texto: 'Reforma das áreas de convivência...' },
      { ano: '2019', texto: 'Início dos projetos de fisioterapia...' },
      { ano: '2021', texto: 'Ampliação do refeitório...' },
      { ano: '2023', texto: 'Parceria com clínicas médicas...' },
      { ano: '2024', texto: 'Reconhecimento público em programas de TV...' }
    ],
    equipe: {
      titulo: 'Equipe de Profissionais',
      texto: 'Nosso trabalho é conduzido por uma equipe dedicada e multidisciplinar...',
      imagem: '' // opcional
    },
   
  };

  // helpers
  function read() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT));
      return JSON.parse(raw);
    } catch (e) {
      console.error('Erro ao ler content', e);
      return JSON.parse(JSON.stringify(DEFAULT));
    }
  }

  function save(obj) {
    localStorage.setItem(KEY, JSON.stringify(obj));
  }

  // Expor API global para admin e index
  window.nossolarContent = {
    read,
    save,
    resetToDefault: () => { save(DEFAULT); location.reload(); }
  };


  // ---------- RENDERIZAÇÃO: funções para atualizar o index.html ----------
  // Chamadas que o index.html deve executar ao carregar
  window.applySiteContentToIndex = function() {
    const content = read();

    // SOBRE (card principal)
    const elSobreTitulo = document.getElementById('sobre-titulo');
    const elSobreTexto  = document.getElementById('sobre-texto');
    const elHeroImage   = document.getElementById('sobre-imagem');
    if (elSobreTitulo) elSobreTitulo.textContent = content.sobre.titulo || '';
    if (elSobreTexto) elSobreTexto.textContent = content.sobre.texto || '';
    if (elHeroImage) {
      if (content.sobre.imagem) {
        elHeroImage.src = content.sobre.imagem;
        elHeroImage.style.display = '';
      } else {
        // opcional: esconder imagem se vazio
        elHeroImage.style.display = 'none';
      }
    }

    // META
    const elMetaTitulo = document.getElementById('meta-titulo');
    const elMetaTexto  = document.getElementById('meta-texto');
    const elMetaValor  = document.getElementById('meta-valor');
    const elMetaNota   = document.getElementById('meta-nota');
    if (elMetaTitulo) elMetaTitulo.textContent = content.meta.titulo || '';
    if (elMetaTexto)  elMetaTexto.textContent = content.meta.texto || '';
    if (elMetaValor)  elMetaValor.textContent = content.meta.valor || '';
    if (elMetaNota)   elMetaNota.textContent = content.meta.nota || '';

    // HISTÓRICO
    const histContainer = document.getElementById('historico-list');
    if (histContainer) {
      histContainer.innerHTML = '';
      content.historico.forEach(h => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${escapeHtml(h.ano)}:</strong> ${escapeHtml(h.texto)}`;
        histContainer.appendChild(li);
      });
    }

    // EQUIPE
    const equipeTitulo = document.getElementById('equipe-titulo');
    const equipeTexto  = document.getElementById('equipe-texto');
    const equipeImg    = document.getElementById('equipe-imagem');
    if (equipeTitulo) equipeTitulo.textContent = content.equipe.titulo || '';
    if (equipeTexto)  equipeTexto.textContent = content.equipe.texto || '';
    if (equipeImg) {
      if (content.equipe.imagem) { equipeImg.src = content.equipe.imagem; equipeImg.style.display = ''; }
      else equipeImg.style.display = 'none';
    }

    // GALERIA
    const galContainer = document.getElementById('galeria-container');
    if (galContainer) {
      galContainer.innerHTML = '';
      content.galeria.forEach(img => {
        const el = document.createElement('img');
        el.src = img.dataUrl;
        el.alt = img.alt || 'Momento na nossa casa';
        el.loading = 'lazy';
        galContainer.appendChild(el);
      });
    }
  };

  // small helper
  function escapeHtml (s) { if (!s) return ''; return String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }

  // ---------- ADMIN UI: montar área de edição no painel  ----------
  // Essa função monta dinamicamente o HTML de edição dentro de um container admin (se existir)
  function mountAdminEditor() {
    const root = document.getElementById('admin-sitecontent');
    if (!root) return; // nothing to mount

    const content = read();

    // limpa
    root.innerHTML = '';

    // --- SOBRE editor (Apresentação) ---
  const sobreBox = document.createElement('div');
  sobreBox.className = 'admin-block';
  sobreBox.innerHTML = `
    <h3>Card: Apresentação (Sobre)</h3>
    <div id="admin-sobre-list"></div>
    <div style="margin-top:.5rem">
      <input id="admin-sobre-titulo" placeholder="Título do card" value="${escapeHtml(content.sobre?.titulo || '')}">
      <input id="admin-sobre-texto" placeholder="Texto do card" value="${escapeHtml(content.sobre?.texto || '')}">
      <input id="admin-sobre-img-url" placeholder="URL da imagem (opcional)" value="${escapeHtml(content.sobre?.imagem || '')}">
      <button id="admin-sobre-add" class="btn">Adicionar / Atualizar</button>
    </div>
  `;
  root.appendChild(sobreBox);

  // função para renderizar visualização do card no admin
function renderAdminSobre() {
  const sobreList = document.getElementById('admin-sobre-list');
  const content = JSON.parse(localStorage.getItem('nossolar_sitecontent') || '{}');
  
  if (sobreList) {
    if (content.sobre) {
      sobreList.innerHTML = `
        <p><strong>Título:</strong> ${escapeHtml(content.sobre.titulo || '')}</p>
        <p><strong>Texto:</strong> ${escapeHtml(content.sobre.texto || '')}</p>
        <p><strong>Imagem:</strong> ${content.sobre.imagem ? `<img src="${content.sobre.imagem}" style="max-width:150px; display:block">` : 'Nenhuma'}</p>
        <button id="admin-sobre-delete">Excluir</button>
      `;
      // adiciona evento ao botão de excluir
      document.getElementById('admin-sobre-delete')?.addEventListener('click', () => {
        if (confirm('Tem certeza que deseja excluir este card?')) {
          delete content.sobre;
          localStorage.setItem('nossolar_sitecontent', JSON.stringify(content));
          renderAdminSobre();
          alert('Card Apresentação excluído com sucesso!');
        }
      });
    } else {
      sobreList.innerHTML = '<p>Nenhum card de apresentação salvo.</p>';
    }
  }
}

renderAdminSobre();

// botão adicionar / atualizar
document.getElementById('admin-sobre-add')?.addEventListener('click', () => {
  const titulo = document.getElementById('admin-sobre-titulo').value;
  const texto = document.getElementById('admin-sobre-texto').value;
  const imagem = document.getElementById('admin-sobre-img-url').value;

  const content = JSON.parse(localStorage.getItem('nossolar_sitecontent') || '{}');
  content.sobre = { titulo, texto, imagem };
  localStorage.setItem('nossolar_sitecontent', JSON.stringify(content));

  renderAdminSobre();
  alert('Card Apresentação salvo com sucesso!');
});

  // --- HISTÓRICO editor (Histórico de Conquistas) ---
  const histBox = document.createElement('div');
  histBox.className = 'admin-block';
  histBox.innerHTML = `
    <h3>Histórico de Conquistas</h3>
    <div id="admin-hist-list"></div>
    <div style="margin-top:.5rem">
      <input id="admin-hist-ano" placeholder="Ano (ex: 2025)">
      <input id="admin-hist-texto" placeholder="Texto do marco">
      <button id="admin-hist-add" class="btn">Adicionar / Atualizar</button>
    </div>
  `;
  root.appendChild(histBox);

  // função para renderizar visualização do histórico no admin
  function renderAdminHistorico() {
    const histList = document.getElementById('admin-hist-list');
    const content = JSON.parse(localStorage.getItem('nossolar_sitecontent') || '{}');
    const historico = content.historico || [];

    if (histList) {
      if (historico.length > 0) {
        histList.innerHTML = historico
          .map(
            (item, index) => `
            <div class="hist-item" style="border-bottom:1px solid #ccc; padding:.5rem 0;">
              <p><strong>Ano:</strong> ${escapeHtml(item.ano)}</p>
              <p><strong>Texto:</strong> ${escapeHtml(item.texto)}</p>
              <button class="btn-del" data-index="${index}">Excluir</button>
            </div>
          `
          )
          .join('');
      } else {
        histList.innerHTML = '<p>Nenhum item de histórico cadastrado.</p>';
      }

      // adiciona eventos de exclusão
      document.querySelectorAll('.btn-del').forEach(btn => {
        btn.addEventListener('click', e => {
          const idx = e.target.dataset.index;
          if (confirm('Tem certeza que deseja excluir este item do histórico?')) {
            historico.splice(idx, 1);
            content.historico = historico;
            localStorage.setItem('nossolar_sitecontent', JSON.stringify(content));
            renderAdminHistorico();
            alert('Item excluído com sucesso!');
          }
        });
      });
    }
  }

  renderAdminHistorico();

  // botão adicionar / atualizar item
  document.getElementById('admin-hist-add')?.addEventListener('click', () => {
    const ano = document.getElementById('admin-hist-ano').value.trim();
    const texto = document.getElementById('admin-hist-texto').value.trim();

    if (!ano || !texto) {
      alert('Preencha todos os campos antes de adicionar!');
      return;
    }

    const content = JSON.parse(localStorage.getItem('nossolar_sitecontent') || '{}');
    if (!content.historico) content.historico = [];

    // adiciona novo item
    content.historico.push({ ano, texto });

    localStorage.setItem('nossolar_sitecontent', JSON.stringify(content));

    // limpa campos
    document.getElementById('admin-hist-ano').value = '';
    document.getElementById('admin-hist-texto').value = '';

    renderAdminHistorico();
    alert('Item adicionado ao histórico com sucesso!');
  });


    // --- EQUIPE editor (Equipe de Profissionais) ---
  const equipeBox = document.createElement('div');
  equipeBox.className = 'admin-block';
  equipeBox.innerHTML = `
    <h3>Equipe de Profissionais</h3>
    <div id="admin-equipe-list"></div>
    <div style="margin-top:.5rem">
      <input id="admin-equipe-titulo" placeholder="Título do card principal" value="${escapeHtml(content.equipe?.titulo || '')}">
      <textarea id="admin-equipe-texto" placeholder="Texto principal do card">${escapeHtml(content.equipe?.texto || '')}</textarea>
      <input id="admin-equipe-img-url" placeholder="URL da imagem (opcional)" value="${escapeHtml(content.equipe?.imagem || '')}">
      <input id="admin-equipe-img-file" type="file" accept="image/*">
      
      <hr style="margin:1rem 0">
      <h4>Mini Card — Nossa Missão</h4>
      <input id="admin-equipe-mini-titulo" placeholder="Título do mini card" value="${escapeHtml(content.equipe?.miniTitulo || '')}">
      <textarea id="admin-equipe-mini-texto" placeholder="Texto do mini card">${escapeHtml(content.equipe?.miniTexto || '')}</textarea>

      <button id="admin-equipe-add" class="btn">Adicionar / Atualizar</button>
    </div>
  `;
  root.appendChild(equipeBox);

  // função para renderizar visualização do card no admin
  function renderAdminEquipe() {
    const equipeList = document.getElementById('admin-equipe-list');
    const content = JSON.parse(localStorage.getItem('nossolar_sitecontent') || '{}');

    if (equipeList) {
      if (content.equipe) {
        equipeList.innerHTML = `
          <p><strong>Título principal:</strong> ${escapeHtml(content.equipe.titulo || '')}</p>
          <p><strong>Texto principal:</strong> ${escapeHtml(content.equipe.texto || '')}</p>
          <p><strong>Imagem:</strong> ${
            content.equipe.imagem
              ? `<img src="${content.equipe.imagem}" style="max-width:150px; display:block; border-radius:8px;">`
              : 'Nenhuma'
          }</p>
          <p><strong>Mini Card - Título:</strong> ${escapeHtml(content.equipe.miniTitulo || 'Nossa Missão')}</p>
          <p><strong>Mini Card - Texto:</strong> ${escapeHtml(content.equipe.miniTexto || '')}</p>
          <button id="admin-equipe-delete">Excluir</button>
        `;

        // evento do botão excluir
        document.getElementById('admin-equipe-delete')?.addEventListener('click', () => {
          if (confirm('Tem certeza que deseja excluir o card da equipe?')) {
            delete content.equipe;
            localStorage.setItem('nossolar_sitecontent', JSON.stringify(content));
            renderAdminEquipe();
            alert('Card Equipe excluído com sucesso!');
          }
        });
      } else {
        equipeList.innerHTML = '<p>Nenhum card de equipe salvo.</p>';
      }
    }
  }

  renderAdminEquipe();

  // botão adicionar / atualizar
  document.getElementById('admin-equipe-add')?.addEventListener('click', async () => {
    const titulo = document.getElementById('admin-equipe-titulo').value.trim();
    const texto = document.getElementById('admin-equipe-texto').value.trim();
    const imagemUrl = document.getElementById('admin-equipe-img-url').value.trim();
    const imagemFile = document.getElementById('admin-equipe-img-file').files[0];
    const miniTitulo = document.getElementById('admin-equipe-mini-titulo').value.trim();
    const miniTexto = document.getElementById('admin-equipe-mini-texto').value.trim();

    if (!titulo || !texto) {
      alert('Preencha pelo menos o título e o texto principal antes de salvar.');
      return;
    }

    let imagem = imagemUrl;

    // caso o usuário selecione um arquivo, converte para base64 e salva
    if (imagemFile) {
      const reader = new FileReader();
      reader.onload = e => {
        imagem = e.target.result;
        salvarEquipe(titulo, texto, imagem, miniTitulo, miniTexto);
      };
      reader.readAsDataURL(imagemFile);
    } else {
      salvarEquipe(titulo, texto, imagem, miniTitulo, miniTexto);
    }
  });

  function salvarEquipe(titulo, texto, imagem, miniTitulo, miniTexto) {
    const content = JSON.parse(localStorage.getItem('nossolar_sitecontent') || '{}');
    content.equipe = { titulo, texto, imagem, miniTitulo, miniTexto };
    localStorage.setItem('nossolar_sitecontent', JSON.stringify(content));
    renderAdminEquipe();
    alert('Card Equipe salvo com sucesso!');
  }



    // --- GALERIA editor ---
    const galBox = document.createElement('div');
    galBox.className = 'admin-block';
    galBox.innerHTML = `
      <h3>Galeria: Momentos na Nossa Casa</h3>
      <div id="admin-gal-list"></div>
      <div style="margin-top:.5rem">
        <input id="admin-gal-alt" placeholder="Texto alt">
        <input id="admin-gal-file" type="file" accept="image/*" multiple>
        <button id="admin-gal-add" class="btn">Adicionar Imagens</button>
      </div>
    `;
    root.appendChild(galBox);

    // --- bind events --- //
    // Sobre
    document.getElementById('admin-save-sobre').addEventListener('click', async () => {
      const title = document.getElementById('admin-sobre-titulo').value;
      const text  = document.getElementById('admin-sobre-texto').value;
      const url   = document.getElementById('admin-sobre-img-url').value;
      const file  = document.getElementById('admin-sobre-img-file').files[0];

      if (file) {
        const dataUrl = await fileToDataUrl(file);
        content.sobre.imagem = dataUrl;
      } else {
        content.sobre.imagem = url || content.sobre.imagem || '';
      }
      content.sobre.titulo = title;
      content.sobre.texto  = text;
      save(content);
      alert('Card Sobre salvo.');
      window.location.reload();
    });

    // Meta
    document.getElementById('admin-save-meta').addEventListener('click', () => {
      content.meta.titulo = document.getElementById('admin-meta-titulo').value;
      content.meta.texto  = document.getElementById('admin-meta-texto').value;
      content.meta.valor  = document.getElementById('admin-meta-valor').value;
      content.meta.nota   = document.getElementById('admin-meta-nota').value;
      save(content);
      alert('Meta salva.');
      window.location.reload();
    });

    // Histórico: render current list + add
    function renderHistList() {
      const listRoot = document.getElementById('admin-hist-list');
      listRoot.innerHTML = '';
      content.historico.forEach((h, idx) => {
        const row = document.createElement('div');
        row.style.display = 'flex'; row.style.gap = '8px'; row.style.alignItems = 'center';
        row.innerHTML = `<strong style="width:60px">${escapeHtml(h.ano)}</strong><div style="flex:1">${escapeHtml(h.texto)}</div><button data-idx="${idx}" class="btn small admin-hist-del">Excluir</button>`;
        listRoot.appendChild(row);
      });
      listRoot.querySelectorAll('.admin-hist-del').forEach(b => b.addEventListener('click', (e) => {
        const i = Number(e.currentTarget.dataset.idx);
        if (confirm('Excluir marco histórico?')) {
          content.historico.splice(i,1);
          save(content);
          renderHistList();
          window.location.reload();
        }
      }));
    }
    renderHistList();
    document.getElementById('admin-hist-add').addEventListener('click', () => {
      const ano = document.getElementById('admin-hist-ano').value.trim();
      const txt = document.getElementById('admin-hist-texto').value.trim();
      if (!ano || !txt) { alert('Preencha ano e texto'); return; }
      content.historico.push({ ano, texto: txt });
      save(content);
      renderHistList();
      window.location.reload();
    });

    // Equipe
    document.getElementById('admin-save-equipe').addEventListener('click', async () => {
      const title = document.getElementById('admin-equipe-titulo').value;
      const text  = document.getElementById('admin-equipe-texto').value;
      const url   = document.getElementById('admin-equipe-img-url').value;
      const file  = document.getElementById('admin-equipe-img-file').files[0];
      if (file) {
        const dataUrl = await fileToDataUrl(file);
        content.equipe.imagem = dataUrl;
      } else {
        content.equipe.imagem = url || content.equipe.imagem || '';
      }
      content.equipe.titulo = title;
      content.equipe.texto = text;
      save(content);
      alert('Equipe salva.');
      window.location.reload();
    });

    // Galeria: render + add
    function renderGalList() {
      const rootGal = document.getElementById('admin-gal-list');
      rootGal.innerHTML = '';
      content.galeria.forEach((g, idx) => {
        const row = document.createElement('div');
        row.style.display='flex'; row.style.alignItems='center'; row.style.gap='8px';
        row.innerHTML = `<img src="${g.dataUrl}" style="width:80px;height:60px;object-fit:cover;border-radius:6px"><div style="flex:1">${escapeHtml(g.alt||'')}</div><button data-idx="${idx}" class="btn small admin-gal-del">Excluir</button>`;
        rootGal.appendChild(row);
      });
      rootGal.querySelectorAll('.admin-gal-del').forEach(b => b.addEventListener('click', (e) => {
        const i = Number(e.currentTarget.dataset.idx);
        if (!confirm('Remover imagem da galeria?')) return;
        content.galeria.splice(i,1);
        save(content);
        renderGalList();
        window.location.reload();
      }));
    }
    renderGalList();

    document.getElementById('admin-gal-add').addEventListener('click', async () => {
      const files = document.getElementById('admin-gal-file').files;
      const alt = document.getElementById('admin-gal-alt').value || '';
      if (!files.length) { alert('Selecione imagens'); return; }
      for (let i=0;i<files.length;i++) {
        const f = files[i];
        const dataUrl = await fileToDataUrl(f);
        content.galeria.push({ id: Date.now().toString() + '-' + i, dataUrl, alt });
      }
      save(content);
      alert('Imagens adicionadas.');
      window.location.reload();
    });

    // utility: file -> dataURL
    function fileToDataUrl(file) {
      return new Promise((res, rej) => {
        const fr = new FileReader();
        fr.onload = () => res(fr.result);
        fr.onerror = rej;
        fr.readAsDataURL(file);
      });
    }
  } // mountAdminEditor

  // mount on load if admin page has container
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    // mount editor if admin page contains #admin-sitecontent
    setTimeout(() => { mountAdminEditor(); }, 50);
  } else {
    document.addEventListener('DOMContentLoaded', mountAdminEditor);
  }

})();
