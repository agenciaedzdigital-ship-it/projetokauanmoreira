const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Abrir menu');
  menu.textContent = '☰';
}
menu.addEventListener('click', () => {
  if (nav.classList.contains('open')) return closeMenu();
  nav.classList.add('open');
  menu.setAttribute('aria-expanded', 'true');
  menu.setAttribute('aria-label', 'Fechar menu');
  menu.textContent = '×';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(item => {
    item.classList.toggle('active', item === button);
    item.setAttribute('aria-pressed', String(item === button));
  });
  document.querySelectorAll('[data-category]').forEach(card => {
    card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
  });
}));
const content = {
  car: ['ESTRATÉGIA DO PROJETO', 'Terto Veículos', 'Os anúncios destacam os modelos disponíveis, suas características e condições comerciais. O contato pelo WhatsApp facilita a consulta sobre cada veículo.'],
  solar: ['ESTRATÉGIA DO PROJETO', 'Dinâmica Solar', 'A comunicação apresenta a energia solar como alternativa para reduzir gastos com eletricidade e direciona interessados para solicitar um orçamento.'],
  retail: ['ESTRATÉGIA DO PROJETO', 'Eletro Vale', 'Os anúncios apresentam produtos e opções de compra. O atendimento separa a intenção de compra à vista e no boleto para organizar o contato com a loja.'],
  lead: ['CONVERSÃO', 'Seu lead chega ao WhatsApp. E agora?', 'Responda com rapidez e descubra qual produto ou serviço a pessoa procura. Registre a origem do contato e acompanhe quantas conversas viram vendas. Esse retorno ajuda a avaliar a qualidade dos anúncios.'],
  creative: ['CRIATIVOS', 'Como testar dois anúncios com clareza', 'Escolha uma hipótese, como destacar preço ou benefício. Mantenha público e objetivo semelhantes e compare o custo por contato e a qualidade das conversas. Dê tempo para reunir dados antes de decidir.'],
  budget: ['PLANEJAMENTO', 'O que avaliar antes de aumentar a verba', 'Confira se o custo por oportunidade está estável e se a equipe consegue atender mais contatos. Aumente a verba gradualmente e acompanhe o impacto nas vendas.']
};
const dialog = document.querySelector('#dialog');
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
  const entry = content[button.dataset.project];
  document.querySelector('#dialog-label').textContent = entry[0];
  document.querySelector('#dialog-title').textContent = entry[1];
  document.querySelector('#dialog-text').textContent = entry[2];
  dialog.showModal();
}));
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
