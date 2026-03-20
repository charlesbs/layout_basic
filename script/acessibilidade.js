// document.addEventListener('DOMContentLoaded', () => {
//     const htmlElement = document.documentElement;
//     let zoomLevel = 100;
//     const ZOOM_STEP = 10;
//     const ZOOM_MAX = 150;
//     const ZOOM_MIN = 90;
  
//     // Gerenciamento de Zoom
//     function aplicarZoom(novoZoom) {
//       zoomLevel = novoZoom;
//       htmlElement.style.fontSize = `${zoomLevel}%`;
//       localStorage.setItem('pref-zoom', zoomLevel);
//     }
  
//     document.getElementById('btn-zoom-in')?.addEventListener('click', () => {
//       if (zoomLevel < ZOOM_MAX) aplicarZoom(zoomLevel + ZOOM_STEP);
//     });
  
//     document.getElementById('btn-zoom-out')?.addEventListener('click', () => {
//       if (zoomLevel > ZOOM_MIN) aplicarZoom(zoomLevel - ZOOM_STEP);
//     });
  
//     document.getElementById('btn-zoom-normal')?.addEventListener('click', () => {
//       aplicarZoom(100);
//     });
  
//     // Gerenciamento de Tema (Alto Contraste)
//     const btnContraste = document.getElementById('btn-alto-contraste');
  
//     function alternarContraste() {
//       const isEscuro = htmlElement.getAttribute('data-theme') === 'escuro';
//       if (isEscuro) {
//         htmlElement.removeAttribute('data-theme');
//         localStorage.setItem('pref-tema', 'claro');
//       } else {
//         htmlElement.setAttribute('data-theme', 'escuro');
//         localStorage.setItem('pref-tema', 'escuro');
//       }
//     }
  
//     btnContraste?.addEventListener('click', alternarContraste);
  
//     // Inicialização e recuperação de preferências salvas
//     const zoomSalvo = localStorage.getItem('pref-zoom');
//     if (zoomSalvo) aplicarZoom(parseInt(zoomSalvo));
  
//     const temaSalvo = localStorage.getItem('pref-tema');
//     if (temaSalvo === 'escuro') htmlElement.setAttribute('data-theme', 'escuro');
// });

// Atualizado em 03/03/2026 - Charles Batista da Silva

// Tema claro/escuro com persistência (localStorage).
(function(){
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;

  const KEY = 'theme';
  const root = document.body;

  const saved = localStorage.getItem(KEY);
  if (saved === 'escuro') {
    root.setAttribute('data-theme', 'escuro');
  }

  btn.addEventListener('click', function(){
    const isDark = root.getAttribute('data-theme') === 'escuro';
    if (isDark) {
      root.removeAttribute('data-theme');
      localStorage.setItem(KEY, '');
      return;
    }
    root.setAttribute('data-theme', 'escuro');
    localStorage.setItem(KEY, 'escuro');
  });
})();

// Melhoria progressiva: ordenação simples em tabela (opcional) via th[data-sort].
(function(){
  const tables = document.querySelectorAll('table[data-sortable]');
  if (!tables.length) return;

  function getCellText(row, index){
    const cell = row.children[index];
    return cell ? cell.textContent.trim() : '';
  }

  function isNumeric(value){
    return value !== '' && !Number.isNaN(Number(value));
  }

  tables.forEach((table) => {
    const thead = table.querySelector('thead');
    const tbody = table.querySelector('tbody');
    if (!thead || !tbody) return;

    const headers = thead.querySelectorAll('th[data-sort]');
    headers.forEach((th) => {
      th.addEventListener('click', () => {
        const colIndex = Array.prototype.indexOf.call(th.parentElement.children, th);
        const rows = Array.from(tbody.querySelectorAll('tr'));

        const nextOrder = th.getAttribute('data-order') === 'asc' ? 'desc' : 'asc';

        // Limpa estado dos demais headers (não é obrigatório, mas melhora previsibilidade)
        headers.forEach((h) => h.removeAttribute('data-order'));
        th.setAttribute('data-order', nextOrder);

        rows.sort((a, b) => {
          const aVal = getCellText(a, colIndex);
          const bVal = getCellText(b, colIndex);

          if (isNumeric(aVal) && isNumeric(bVal)) {
            const diff = Number(aVal) - Number(bVal);
            return nextOrder === 'asc' ? diff : -diff;
          }

          const cmp = aVal.localeCompare(bVal, 'pt-BR', { sensitivity: 'base' });
          return nextOrder === 'asc' ? cmp : -cmp;
        });

        rows.forEach((r) => tbody.appendChild(r));
      });
    });
  });
})();

// Melhoria progressiva: paginação (mantém aria-current="page" no item clicado).
(function(){
  const links = document.querySelectorAll('.pagination-list .page-link');
  if (!links.length) return;

  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      // Exemplo local; em produção, a navegação real pode recarregar página.
      e.preventDefault();

      links.forEach((l) => l.removeAttribute('aria-current'));
      link.setAttribute('aria-current', 'page');
    });
  });
})();