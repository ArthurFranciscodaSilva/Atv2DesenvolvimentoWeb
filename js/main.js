document.addEventListener('DOMContentLoaded', () => {
  // Carregar Projetos
  const listaProjetos = document.getElementById('lista-projetos');
  const projetos = JSON.parse(localStorage.getItem('projetos') || '[]');
  projetos.forEach(p => {
    const div = document.createElement('div');
    div.innerHTML = `<h3>${p.titulo}</h3><p>${p.descricao}</p>`;
    listaProjetos?.appendChild(div);
  });

  // Carregar Conquistas
  const listaConquistas = document.getElementById('lista-conquistas');
  const conquistas = JSON.parse(localStorage.getItem('conquistas') || '[]');
  conquistas.forEach(c => {
    const div = document.createElement('div');
    div.innerHTML = `<p>${c.descricao}</p>`;
    listaConquistas?.appendChild(div);
  });

  // Carregar Equipe
  const listaEquipe = document.getElementById('lista-equipe');
  const equipe = JSON.parse(localStorage.getItem('equipe') || '[]');
  equipe.forEach(m => {
    const div = document.createElement('div');
    div.innerHTML = `<strong>${m.nome}</strong> - ${m.cargo}<p>${m.descricao}</p>`;
    listaEquipe?.appendChild(div);
  });

  // Carregar Campanhas
  const listaCampanhas = document.getElementById('lista-campanhas');
  const campanhas = JSON.parse(localStorage.getItem('campanhas') || '[]');
  campanhas.forEach(c => {
    const div = document.createElement('div');
    div.innerHTML = `<strong>${c.titulo}</strong><p>${c.descricao}</p>`;
    listaCampanhas?.appendChild(div);
  });
});
