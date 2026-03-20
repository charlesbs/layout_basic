<!-- # Documento de Requisitos do Produto (PRD) - Interface e Acessibilidade (V2)

## 1. Visão Geral
Este documento especifica os requisitos técnicos de Interface do Usuário (UI), Experiência do Usuário (UX) e Acessibilidade para o desenvolvimento de sistemas web. Foco na expansão de componentes interativos mantendo conformidade com o padrão e-MAG e diretrizes WCAG.

## 2. Padrões de Acessibilidade e Componentes
* **[REQ-AC-01] Controle de Visão:** O sistema deve utilizar `rem` para escalonamento nativo e oferecer controles de Zoom e Alto Contraste na interface.
* **[REQ-AC-02] Navegação (Breadcrumbs):** Todo sistema com mais de dois níveis de profundidade deve exibir *breadcrumbs* (trilhas de navegação) indicando a página atual com `aria-current="page"`.
* **[REQ-AC-03] Tabelas de Dados:** Tabelas devem ser construídas com as tags `<thead>`, `<tbody>`, e utilizar `scope="col"` ou `scope="row"` nos cabeçalhos (`<th>`). O container da tabela deve ter rolagem horizontal nativa para mobile.
* **[REQ-AC-04] Acordeons:** Para preservar a acessibilidade por teclado e leitores de tela de forma nativa e sem JavaScript pesado, os acordeons devem ser implementados utilizando as tags `<details>` e `<summary>`.
* **[REQ-AC-05] Formulários:** Inputs como `radio` e `checkbox` devem estar envolvidos ou associados a `<label>` clicáveis. 
* **[REQ-AC-06] Paginação:** A paginação deve utilizar a tag `<nav>` com um `aria-label="Paginação"` e identificar a página ativa.

## 3. Design System: Sistema de Cores (Tokens)
* **Cores de Marca:** `--brand-blue` (#4DA6DF), `--brand-yellow` (#F7C025), `--brand-purple` (#6A327B), `--brand-red` (#C82B28), `--brand-green` (#2D8C3C).
* **Estruturais (Modo Claro):** `--bg-primary` (#F8F9FA), `--bg-secondary` (#FFFFFF), `--border-color` (#E0E0E0), `--text-main` (#2D2D2D).

## 4. Elementos Futuros (Backlog)
* Abas (Tabs) para divisão de contexto.
* Modais (Dialogs) nativos HTML5.
* Alertas de Feedback (Snackbars/Toasts).
* Badges de Status. -->

<!-- Atualizado em 03/03/2026 - Charles Batista da Silva-->

# 1. Visão Geral
    Este Produto de Requisitos (PRD) estabelece as diretrizes mandatórias para o desenvolvimento de interfaces de usuário (UI) e experiência do usuário (UX) em todos os sistemas web da Prefeitura de Contagem. 
    O objetivo é garantir consistência visual, alta usabilidade, conformidade com padrões de acessibilidade (e-MAG/WCAG 2.1 AA) e manutenibilidade do código CSS, através da implementação de um Design System robusto e padronizado.

# 2. Escopo
    Este documento abrange os requisitos de design, desenvolvimento front-end e acessibilidade para todas as novas aplicações web e para a evolução de sistemas existentes. Ele serve como referência técnica para equipes de desenvolvimento, designers e analistas de qualidade, normatizando a aplicação de elementos visuais, interações e padrões de codificação.

# 3. Requisitos Não Funcionais
## 3.1. Design Acessibilidade
    [REQ-AC-01] Conformidade e-MAG/WCAG 2.1 AA: Todos os sistemas devem aderir aos requisitos de acessibilidade do Modelo de Acessibilidade em Governo Eletrônico (e-MAG) e às Web Content Accessibility Guidelines (WCAG) 2.1, nível AA.
    [REQ-AC-02] Unidades de Medida Relativas: O uso de rem é obrigatório para todas as propriedades de dimensionamento (fontes, margens, paddings, bordas, etc.), assumindo 1rem = 16px como base.
    [REQ-AC-03] Foco Visível: Todos os elementos interativos devem possuir um indicador de foco visível claro e consistente, conforme a regra CSS: :focus-visible { outline: 0.1875rem solid var(--brand-purple); outline-offset: 3px; }.
    [REQ-AC-04] Navegação Semântica: Componentes de navegação como Breadcrumbs e Paginação devem utilizar a tag <nav> com aria-label apropriado e o item ativo deve ser marcado com aria-current="page".
    [REQ-AC-05] Estrutura Semântica: Tabelas devem utilizar <thead>, <tbody> e atributos scope="col"/scope="row". Formulários devem associar <label> a cada campo de entrada e seguir o padrão de classes .form-group e .form-control.
    [REQ-AC-06] Acordeons Nativos: A implementação de acordeons deve utilizar as tags HTML nativas <details> e <summary> para garantir acessibilidade e leveza.3.2. Responsividade[REQ-RNF-01] Adaptação a Dispositivos: As interfaces devem ser responsivas, adaptando-se fluidamente a diferentes tamanhos de tela (desktop, tablet, mobile) sem perda de funcionalidade ou conteúdo.
    [REQ-RNF-02] Layout Fluido: O design deve ser baseado em layouts fluidos, utilizando unidades relativas e media queries para otimização em breakpoints definidos.3.3. Performance Percebida[REQ-RNF-03] Carregamento Otimizado: Componentes e assets devem ser otimizados para garantir um carregamento rápido da interface, minimizando o tempo de espera do usuário.
    [REQ-RNF-04] Otimização de Assets: Imagens, fontes e outros recursos devem ser comprimidos e entregues de forma eficiente.3.4. Manutenibilidade CSS[REQ-RNF-05] Uso Exclusivo de Variáveis: Todos os estilos CSS devem ser definidos e aplicados exclusivamente através de variáveis CSS (tokens e variáveis semânticas), evitando valores "hardcoded".
    [REQ-RNF-06] Estrutura Modular: O CSS deve ser organizado de forma modular, facilitando a manutenção, escalabilidade e reuso de estilos.

# 4. Design System
## 4.1. Tokens de Marca[REQ-DS-01] As cores de marca devem ser definidas como variáveis CSS e utilizadas exclusivamente através delas:
    --brand-blue: #4DA6DF
    --brand-yellow: #F7C025 (uso restrito a botões primários)
    --brand-purple: #6A327B (uso para títulos e ênfase de heading)
    --brand-red: #C82B28
    --brand-green: #2D8C3C
## 4.2. Variáveis Semânticas[REQ-DS-02] As variáveis semânticas devem ser utilizadas para definir cores de fundo, texto e bordas, garantindo flexibilidade e suporte a temas:
    --bg-page (fundo principal da página)
    --bg-surface (fundo de cards, modais, containers)
    --text-main (cor principal do texto)
    --text-muted (cor para texto secundário ou de apoio)
    --border-color (cor padrão para bordas)
    --border-color-hover (cor de borda em estado de hover)
## 4.3. Estrutura de Variáveis (Exemplo)
    [REQ-DS-03] A estrutura de variáveis deve seguir o padrão de consolidado_atualizado.txt, incluindo variantes dark para cores de marca e variáveis semânticas para shadow, font-ui, font-heading, transition e focus-ring.

# 5. Tipografia
    [REQ-TIP-01] As fontes devem ser definidas por variáveis: --font-ui para texto geral e --font-heading para títulos (h1/h2/h3).
    [REQ-TIP-02] Títulos (h1/h2/h3) devem utilizar a cor var(--brand-purple).

# 6. Componentes Obrigatórios
    [REQ-COMP-01] Botões:
        Classe base: .btn
        Variações: .btn-primary (amarelo), .btn-secondary (azul), .btn-outline (contorno azul), .btn-danger (vermelho).
        Devem suportar estados hover, active, focus-visible e disabled.
    [REQ-COMP-02] Imagens:
        Classes: .img-responsive (para adaptação), .img-rounded, .img-shadow.
        Atributo alt é obrigatório para todas as imagens.
        Imagens contextuais devem ser encapsuladas em <figure> com <figcaption>.
    [REQ-COMP-03] Cards e Containers:
        Classe .card para superfícies de conteúdo, com background: var(--bg-surface), borda e sombra.
        Classe .container para centralização de conteúdo com max-width e padding lateral.
    [REQ-COMP-04] Breadcrumbs:
        Implementação conforme [REQ-AC-04].
    [REQ-COMP-05] Formulários:
        Implementação conforme [REQ-AC-05].
    [REQ-COMP-06] Acordeons:
        Implementação conforme [REQ-AC-06].
    [REQ-COMP-07] Tabelas:
        Implementação conforme [REQ-AC-05].
    Devem ser encapsuladas em .table-responsive para garantir rolagem horizontal em telas pequenas.
    [REQ-COMP-08] Paginação:
        Implementação conforme [REQ-AC-04].
# 7. Estados e Interação
    [REQ-INT-01] Foco Visível: Conforme [REQ-AC-03].
    [REQ-INT-02] Estados Padrão: Todos os elementos interativos (botões, links, campos de formulário) devem ter estados visuais claros para hover, active e disabled.

# 8. Tema Escuro
    [REQ-TEMA-01] Alternância de Tema: Os sistemas devem suportar um tema escuro, ativado pela presença do atributo data-theme="escuro" no elemento <body> ou <html>.
    [REQ-TEMA-02] Variáveis Semânticas: A transição para o tema escuro deve ser gerenciada pela redefinição das variáveis semânticas (ex: --bg-page, --text-main) dentro do seletor [data-theme="escuro"].

# 9. Critérios de Aceite / Checklist
    Para cada entrega de interface, os seguintes critérios devem ser verificados:
        Todas as medidas de espaçamento, fontes e tamanhos estão em rem.
        Todos os elementos interativos possuem :focus-visible com outline: 0.1875rem solid var(--brand-purple); outline-offset: 3px;.
        Breadcrumbs utilizam <nav aria-label="Breadcrumb"> e aria-current="page" no item ativo.
        Paginação utiliza <nav aria-label="Paginação"> e aria-current="page" no item ativo.
        Tabelas possuem <thead>, <tbody>, scope="col"/scope="row" e estão encapsuladas em .table-responsive.
        Acordeons são implementados com <details> e <summary>.
        Todos os campos de formulário possuem <label> associado e utilizam as classes .form-group e .form-control.
        Todas as cores são aplicadas via variáveis CSS (tokens de marca ou variáveis semânticas).
        O tema escuro é funcional e as cores se adaptam corretamente via data-theme="escuro".
        Botões utilizam as classes .btn e suas variações (.btn-primary, etc.).
        Imagens possuem atributo alt e, quando contextuais, estão em <figure>/<figcaption>.
        Componentes de card utilizam a classe .card.
        O layout é responsivo e se adapta a diferentes tamanhos de tela.
10. Backlog (Componentes Futuros)Os seguintes componentes estão planejados para futuras iterações do Design System:
    Abas (Tabs)
    Modais (Dialogs) nativos HTML5
    Alertas (Snackbars/Toasts)
    Badges de Status