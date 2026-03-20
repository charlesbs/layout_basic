<!-- # SYSTEM INSTRUCTIONS: FRONT-END UI/UX CONTEXT (V2 - Expanded)

You are an expert Front-End Engineer AI. Generate HTML/CSS strictly adhering to the Contagem City design system, CSS architecture, and e-MAG accessibility rules. Do not hallucinate styles outside this specification.

## 1. CSS Variables Structure (Assumed globally in `:root`)
* **Brand Colors:** `--brand-blue: #4DA6DF`, `--brand-yellow: #F7C025` (Primary Buttons ONLY), `--brand-purple: #6A327B` (Headings), `--brand-red: #C82B28`, `--brand-green: #2D8C3C`.
* **Semantic Variables (Dark Mode Auto-Support):** `--bg-page` (Main background), `--bg-surface` (Cards/Containers), `--text-main`, `--text-muted`, `--border-color`.
* **Measurements:** ALL units (font-size, margins, padding, borders) MUST be in `rem`. Assume `1rem = 16px`.

## 2. Accessibility (e-MAG / WCAG Compliance)
* **Focus States:** Every interactive element MUST have `:focus-visible` using `outline: 0.1875rem solid var(--brand-purple); outline-offset: 3px;`.
* **Breadcrumbs:** Use `<nav aria-label="Breadcrumb">` and add `aria-current="page"` to the active `<li>`.
* **Forms:** `<input>`, `<select>`, `<textarea>` must have an associated `<label>`. Inputs should use `.form-control` class. Form wrappers should use `.form-group`.
* **Accordions:** STRICTLY use native `<details>` and `<summary>` tags. Do not build custom div-based accordions with JS.
* **Tables:** Always wrap `<table>` in a `<div class="table-responsive">` to allow horizontal scrolling on mobile. Use `<thead>`, `<tbody>`, and `scope="col"` on headers.
* **Pagination:** Use `<nav aria-label="Paginação">` and highlight the active link with `.active` and `aria-current="page"`.

## 3. UI Component Classes
* **Buttons:** `.btn` (base class). Variants: `.btn-primary` (Yellow), `.btn-secondary` (Grey/Neutral), `.btn-outline` (Blue outline), `.btn-danger` (Red).
* **Images:** `.img-responsive` (max-width 100%), `.img-rounded`, `.img-shadow`. Always include `alt` tags. Use `<figure>` and `<figcaption>` for contextual images.
* **Cards:** Use `.card` for surface elevation (`background: var(--bg-surface)` and border). -->

<!-- Atualizado em 03/03/2026 - Charles Batista da Silva-->

# PROPÓSITO:
  Este documento orienta a geração de templates de UI (HTML, CSS, JS) para projetos reais, garantindo consistência visual, acessibilidade (e-MAG/WCAG) e manutenibilidade. 

1. TOKENS E VARIÁVEIS (MODO CLARO E ESCURO)
  A geração de CSS DEVE utilizar EXCLUSIVAMENTE as variáveis CSS definidas abaixo. NENHUMA cor "hardcoded" ou em formato HEX/RGB/HSL deve ser usada diretamente no CSS, exceto na definição destas variáveis.
  
  1.1. Cores de Marca (Brand Colors)
    --brand-blue: #4DA6DF
    --brand-yellow: #F7C025
    --brand-purple: #6A327B
    --brand-red: #C82B28
    --brand-green: #2D8C3C
  
  1.2. Variáveis Semânticas (Base)
    --bg-page: #F8F9FA (fundo principal da página)
    --bg-surface: #FFFFFF (fundo de cards, modais, superfícies)
    --text-main: #2D2D2D (cor principal do texto)
    --text-muted: #555555 (cor para texto secundário, descrições)
    --border-color: #D1D5DB (cor padrão de bordas)
    --border-color-hover: #9CA3AF (cor de borda ao passar o mouse)
    --shadow-sm: 0 0.125rem 0.25rem rgba(0,0,0,0.05) (sombra leve)
    --font-ui: 'Inter', sans-serif (fonte para UI geral)
    --font-heading: 'Montserrat', sans-serif (fonte para títulos)
    --transition: 0.2s ease-in-out (transição padrão para interações)
    --focus-ring: 0.1875rem solid var(--brand-purple) (anel de foco para acessibilidade)
  
  1.3. Modo Escuro (Dark Mode)
  As variáveis semânticas DEVEM ser sobrescritas para o modo escuro usando o seletor [data-theme="escuro"].
  Exemplo:
    [data-theme="escuro"] {
    --bg-page: #121212;
    --bg-surface: #1E1E1E;
    --text-main: #F8F9FA;
    --text-muted: #CCCCCC;
    --border-color: #404040;
    --border-color-hover: #666666;
    --shadow-sm: 0 0.25rem 0.5rem rgba(0,0,0,0.5);
    --brand-blue: #66BBEB;
    --brand-yellow: #FFCE47;
    --brand-purple: #D48CE8;
    --brand-red: #FF6B6B;
    --brand-green: #4ade80;
    }

2. REGRAS OBRIGATÓRIAS DE ACESSIBILIDADE (e-MAG / WCAG)
2.1. Foco Visível (Focus-Visible)
  TODO elemento interativo (botões, links, inputs, etc.) DEVE ter um indicador de foco visível.
  Obrigatório:
    :focus-visible {
    outline: var(--focus-ring);
    outline-offset: 3px;
    }

# NÃO usar outline: none; ou box-shadow: none; para remover o foco padrão sem substituí-lo.
2.2. Formulários
  TODO <input>, <select>, <textarea> DEVE ter um <label> associado via for/id.
  Usar classes .form-group para agrupar label/input e .form-control para inputs.

2.3. Breadcrumbs
  Usar <nav aria-label="Breadcrumb">.
  O item atual DEVE ser marcado com aria-current="page".

2.4. Tabelas
  Usar estrutura semântica: <thead>, <tbody>, <th> com scope="col" ou scope="row".
  Tabelas DEVERÃO ser envoltas em um div com a classe .table-responsive para garantir responsividade.

2.5. Acordeons
  Usar o elemento nativo <details> e <summary> para acordeons. Evitar JS pesado para esta funcionalidade.

2.6. Paginação
  Usar <nav aria-label="Paginação">.
  O link da página ativa DEVE ser marcado com aria-current="page".

3. PADRÕES DE COMPONENTES (COM CLASSES)
  A geração de HTML DEVE utilizar as classes CSS padrão para componentes.

3.1. Unidades
TODAS as unidades de medida (font-size, margin, padding, border-radius, width, height, etc.) DEVEM ser em rem. Assumir 1rem = 16px.

3.2. Layout
  .container: Para largura máxima e centralização de conteúdo.
  .card: Para superfícies de conteúdo, com fundo var(--bg-surface), borda var(--border-color) e sombra var(--shadow-sm).

3.3. Botões
  .btn: Classe base para estilização de botões.
  .btn-primary: Botão principal (cor var(--brand-yellow)).
  .btn-secondary: Botão secundário (cor var(--brand-blue)).
  .btn-outline: Botão com contorno (borda var(--brand-blue)).
  .btn-danger: Botão de ação perigosa (cor var(--brand-red)).

3.4. Formulários
  .form-group: Para agrupar label e input.
  .form-label: Para labels de formulário.
  .form-control: Para inputs de texto, select, textarea.

3.5. Tabelas
  .table-responsive: Wrapper para tabelas responsivas.
  .data-table: Classe base para tabelas de dados.

3.6. Paginação
  .pagination-list: Para a lista <ul> da paginação.
  .page-link: Para os links <a> da paginação.

3.7. Acordeons
  .accordion: Classe para o elemento <details>.

# ANTI-PADRÕES (O QUE NÃO FAZER)

  NÃO usar cores hardcoded (ex: #FF0000, red) diretamente no CSS. SEMPRE usar variáveis.
  NÃO usar unidades px para espaçamento, fontes, tamanhos. SEMPRE usar rem.
  NÃO remover o outline de elementos interativos com outline: none; sem prover um substituto acessível (:focus-visible).
  NÃO usar JavaScript pesado para funcionalidades que podem ser resolvidas nativamente com HTML/CSS (ex: acordeons com <details>/<summary>).
  NÃO gerar CSS com seletores excessivamente específicos ou aninhados, priorizar classes utilitárias e componentes.
  NÃO gerar HTML semântico incorreto (ex: usar div onde button ou a seriam mais apropriados).

# CHECKLIST FINAL PARA GERAÇÃO

  Todas as cores vêm de variáveis CSS (var(--token)).
  Todas as medidas estão em rem.
  :focus-visible está implementado com outline: 0.1875rem solid var(--brand-purple); outline-offset: 3px;.
  Breadcrumbs usam <nav aria-label="Breadcrumb"> e aria-current="page".
  Paginação usa <nav aria-label="Paginação"> e aria-current="page".
  Tabelas usam .table-responsive, <thead>/<tbody>, <th> com scope.
  Acordeons usam <details>/<summary>.
  Formulários têm <label> associado e usam .form-group/.form-control.
  HTML é semântico e utiliza as classes de componentes padrão.
  Suporte a data-theme="escuro" via variáveis CSS.