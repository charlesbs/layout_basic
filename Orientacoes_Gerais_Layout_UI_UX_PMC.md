ORIENTAÇÕES GERAIS — PLAYBOOK OPERACIONAL (UI/UX e Acessibilidade)

# 1. Escopo
    Este playbook define o processo operacional para uso e evolução do layout padrão nos sistemas. Ele referencia o consolidado_atualizado.txt como fonte normativa de UI/UX, componentes e acessibilidade.

# 2. Governança (mínimo obrigatório)
    Novo componente:

    Criar proposta (nome, objetivo, estados, HTML semântico, classes, acessibilidade).
    Validar aderência a tokens/variáveis e checklist e-MAG/WCAG.
    Submeter para revisão em equipe antes de adoção.


# 3. Alteração de componente existente:

    Descrever problema + impacto + proposta objetiva (com exemplo).
    Revisar em equipe.
    Atualizar o consolidado e documentar a mudança.


# 4. Documentação:

    Sempre documentar as alterações realizadas (data, autor, motivação, impacto).


# 5. Regras práticas (checklist curta de entrega)
  
    Use apenas tokens/variáveis do consolidado (sem inventar cores).
    Tudo em rem.
    Todo interativo tem :focus-visible com outline: 0.1875rem e outline-offset: 3px.
    Breadcrumbs/paginação com nav + aria-label e item atual com aria-current="page".
    Tabela sempre com .table-responsive + thead/tbody + scope.
    Acordeon sempre com <details>/<summary>.
    Form sempre com <label> associado e padrão .form-group/.form-control.

# 6. PRD e especificações de layout
    Qualquer necessidade de layout específico deve constar no PRD do projeto.
    Em desenvolvimento usando vibe code, indicar explicitamente ao modelo de LLM que os arquivos .md da pasta /prompts_md são vinculativos ao desenvolvimento.

# 7. Pontos a aperfeiçoar (alinhados ao consolidado)
    Navegação (breadcrumbs)
    Tabelas (responsividade/semântica)
    Listas
    Botões (variantes/estados)
    Imagens (alt/figure/figcaption)
    Paginação (listas longas)
    Acordeons (details/summary)
    Formulários (labels/aria)

# 8. Alteração do conteúdo dos arquivos
    Recomenda-se formente que as alterações dos arquivos seja realizada utilizando agentes de IA para manter a consistência e a coerência.