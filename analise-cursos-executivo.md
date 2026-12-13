# Análise dos cursos EU⁺ Executivo e arquitetura para cursos por competências

**Data da análise:** 13 de dezembro de 2026  
**Repositório analisado:** `https://github.com/eumaisempresa/executivo`  
**Referência examinada:** branch `main`, commit `cd58046`  
**Projeto de destino:** AILS⁺ Planejamento de Carreira

## 1. Decisão executiva

O repositório já contém uma base educacional valiosa, mas ainda não possui um único padrão técnico e pedagógico. Há três gerações de implementação convivendo:

1. **Liderança** é o curso mais completo em experiência, linguagem editorial, materiais, referências, progresso e acessibilidade.
2. **Governança, sucessão e carreira** é o melhor modelo pedagógico para formação executiva baseada em situações, artefatos práticos, casos numéricos, privacidade e preparação para decisões de carreira.
3. **Finanças, operação de vendas e planejamento por indicadores** formam uma família mais enxuta e reutilizável de módulos orientados a conceitos, quiz e estudo de caso calculado.

A recomendação é não copiar literalmente nenhum curso. O caminho mais sólido é criar uma **fábrica de cursos por competências** com um contrato declarativo comum. O conteúdo permanece em cursos e módulos; a biblioteca de competências, situações, evidências, diagnósticos e rubricas passa a ser reutilizável.

A arquitetura-alvo deve combinar:

- **Experiência e navegação do curso de Liderança**;
- **densidade aplicada do curso de Governança**;
- **mecânica de casos e cálculos dos cursos de negócio**;
- **motor de evidências, análise, PDI e apresentação do AILS⁺**.

Em termos de produto: o aluno não deve apenas “concluir aulas”. Ele deve compreender uma competência, reconhecer quando ela é necessária, praticá-la, produzir uma evidência, receber uma hipótese de diagnóstico, revisar a interpretação e sair com um plano de desenvolvimento.

## 2. Inventário dos cursos

| Curso/pasta | Estado observado | Módulos anunciados | Implementação observada | Valor para o AILS⁺ |
|---|---|---:|---|---|
| `cursos/lideranca/` | Canônico e publicado | 8 | Páginas HTML completas, script comum, dois instrumentos educativos, cinco materiais, certificado local | Melhor referência de experiência, comunicação e materiais |
| `cursos/governanca-carreira/` | Publicado e mais estruturado | 7 | Módulos compactos com `window.MOD`, atividades textuais, quiz, caso numérico, autoavaliação inicial/final e configuração JSON | Melhor referência pedagógica para executivos e carreira |
| `cursos/financas-estrategia/` | Preparado, fora do catálogo | 7 | Módulos com cinco questões, estudo de caso numérico e autoavaliação | Boa referência de raciocínio aplicado e cálculo |
| `cursos/operacao-vendas-b2b/` | Preparado, fora do catálogo | 7 | Mesmo padrão de quiz/caso; integração incompleta em uma página | Boa referência de competência funcional, mas precisa de normalização |
| `cursos/planejamento-indicadores/` | Incompleto | 7 nomes anunciados, 3 arquivos de módulo encontrados | Estrutura interrompida: o índice anuncia mais módulos do que existem | Deve ser tratado como backlog, não como template pronto |
| `cursos/curso-executivo-lideranca/` | Alias legado | 8 referências antigas | Redirecionamento/compatibilidade | Preservar apenas por compatibilidade; não usar como fonte canônica |

O catálogo público contém atualmente Liderança e Governança. Finanças, Operação de Vendas B2B e Planejamento por Indicadores ainda não aparecem como cursos ativos no catálogo, o que é coerente com seus diferentes níveis de acabamento.

### Indicadores estruturais observados

- Liderança: oito módulos, aproximadamente 19 horas, cinco questões por módulo, limiar de aprovação de 70%, duas autoavaliações educativas e cinco materiais de apoio.
- Governança: sete módulos, cinco questões por módulo, estudo de caso com cálculo em cada módulo, uma atividade prática textual em cada módulo e autoavaliações inicial e final.
- Finanças: sete módulos, quiz de cinco questões e estudo de caso numérico em cada módulo.
- Operação de Vendas B2B: sete módulos, quiz de cinco questões e estudo de caso numérico em cada módulo.
- Planejamento por Indicadores: sete módulos no array anunciado, mas somente três arquivos de módulo presentes no repositório analisado.

## 3. O que já funciona muito bem

### 3.1. A estrutura de aprendizagem é orientada à aplicação

Os cursos de negócio não ficam apenas em definições. Eles apresentam um conceito, mostram uma situação executiva, pedem uma decisão ou cálculo e conferem o resultado. Isso é especialmente forte em Governança, Finanças e Operação de Vendas B2B.

O padrão mais útil é:

> conceito → situação de negócio → atividade ou decisão → caso didático → feedback → conclusão do módulo.

Esse padrão deve ser mantido, mas ampliado para incluir competência explícita e evidência observável.

### 3.2. Governança já aproxima conteúdo de competência

O curso de Governança faz algo importante para a futura plataforma:

- pede artefatos práticos, e não apenas respostas de múltipla escolha;
- orienta o uso de dados fictícios e desidentificados;
- apresenta critérios de qualidade para as atividades;
- diferencia desempenho atual de potencial;
- trata sucessão como hipótese revisável, não como rótulo definitivo;
- inclui plano de 90 dias, rede de pares, prontidão para conselhos e decisão de carreira;
- mantém rascunhos no navegador e explica a política de privacidade.

Esse curso deve ser a principal referência para o desenho do módulo de competências executivas.

### 3.3. Liderança tem a melhor camada de experiência

O curso de Liderança apresenta:

- uma home editorial com visão geral, módulos, avaliações, materiais e certificado;
- progresso visível por módulo;
- navegação entre etapas;
- materiais imprimíveis e PDFs;
- feedback após cada questão;
- referências e notas de uso responsável para modelos como DISC;
- sincronização remota opcional, desligada por padrão;
- controles de exclusão e chave de recuperação preparados no Apps Script.

Essa experiência é compatível com o conceito de “Caderno Executivo” do AILS⁺. O AILS⁺ pode trazer essa sensação editorial para uma jornada mais inteligente e personalizada.

### 3.4. Há uma boa disciplina de privacidade

O repositório declara que:

- a chave Gemini fica somente nas Script Properties;
- o frontend não deve conter segredo;
- o progresso local é o padrão;
- o compartilhamento remoto é opcional;
- e-mail exige consentimento próprio;
- atividades devem ser desidentificadas;
- autoavaliações educativas não devem ser apresentadas como diagnósticos psicométricos validados.

Esses princípios devem ser herdados pelo AILS⁺. A URL pública do Apps Script pode ser conhecida pelo frontend, mas a chave Gemini, tokens e dados pessoais não devem ser expostos.

## 4. Problemas que precisam ser resolvidos antes de escalar

### 4.1. Existem três motores técnicos diferentes

O repositório mistura:

- HTML detalhado e scripts específicos em Liderança;
- módulos declarativos com `window.MOD` em Governança, Finanças, Operação e Planejamento;
- aliases legados e caminhos antigos mantidos na raiz.

Isso é compreensível durante a evolução do produto, mas aumenta o custo de manutenção. Cada novo curso tende a repetir HTML, regras de progresso, validação, certificado e autoavaliação.

**Decisão recomendada:** adotar um modelo declarativo único para cursos novos. O HTML deve ser um renderer; o conteúdo e as regras devem estar em JSON, Sheets ou objetos versionados.

### 4.2. O currículo e os arquivos nem sempre estão sincronizados

O caso mais importante é Planejamento por Indicadores: o índice anuncia sete módulos, mas somente três arquivos de módulo aparecem no repositório analisado. Esse tipo de divergência precisa ser bloqueado por teste automático antes da publicação.

Governança já possui `curso.json`, mas o arquivo contém somente identidade e estado. Ainda faltam, em formato estruturado, competências, objetivos, situações, critérios, referências e versionamento curricular.

### 4.3. O quiz mede conhecimento, mas ainda mede pouco a competência

O quiz de cinco questões é útil para verificar compreensão. Ele não prova que a pessoa consegue agir no trabalho. O estudo de caso numérico melhora a aplicação, porém ainda é limitado quando a resposta é avaliada somente por um valor final.

Para um curso orientado a competências, cada módulo deve separar:

1. **conhecimento:** o que a pessoa compreendeu;
2. **julgamento:** como decide em uma situação ambígua;
3. **execução:** o artefato ou comportamento que consegue produzir;
4. **evidência:** o que demonstra que a competência foi praticada;
5. **reflexão:** o que precisa desenvolver a seguir.

### 4.4. As autoavaliações precisam continuar sendo hipóteses

O uso de DISC e escalas de 1 a 5 é adequado como reflexão educativa, desde que o produto não transforme a pontuação em identidade fixa, seleção ou diagnóstico clínico. Para o AILS⁺, a regra deve ser explícita:

> diagnóstico de autorrelato gera hipótese; evidência contextualizada e revisão humana aumentam ou reduzem a confiança.

### 4.5. Falhas objetivas encontradas nos testes do repositório

A execução de `python3 -m unittest discover -s tests -v` encontrou 18 testes aprovados e 2 falhas:

1. `cursos/operacao-vendas-b2b/index.html` possui um link para `../`, que resolve para o diretório `cursos/`, sem `index.html` correspondente.
2. `cursos/operacao-vendas-b2b/avaliação.html` referencia `js/curso.js`, mas esse arquivo não existe dentro da pasta do curso.

Essas falhas não invalidam o valor pedagógico do conteúdo, mas demonstram que a fábrica de cursos precisa de uma validação estrutural obrigatória antes de catalogar ou publicar qualquer curso.

## 5. Arquitetura pedagógica recomendada para cada competência

A unidade central do novo sistema não deve ser apenas o módulo. Deve ser a **competência aplicada**.

### 5.1. Modelo de competência

Cada competência da biblioteca de 200 ou mais itens deve possuir, no mínimo:

```json
{
  "codigo": "COMP-ESTRATEGIA-001",
  "nome": "Pensamento estratégico",
  "categoria": "Direção",
  "definicao": "Conecta contexto, escolhas, prioridades e resultados observáveis.",
  "por_que_importa": "É necessária quando o executivo precisa escolher sob restrição e alinhar decisões.",
  "situacoes_de_uso": [
    "definição de prioridades",
    "mudança de direção",
    "alocação de recursos",
    "apresentação para conselho"
  ],
  "comportamentos_observaveis": {
    "1": "Descreve tarefas sem conectar causa, escolha e resultado.",
    "3": "Conecta prioridades a objetivos e indicadores com apoio.",
    "5": "Formula escolhas, explicita renúncias, antecipa riscos e mobiliza execução."
  },
  "armadilhas": [
    "confundir visão com lista de desejos",
    "usar muitos indicadores sem decisão associada"
  ],
  "praticas_de_desenvolvimento": [
    "escrever um memo executivo",
    "comparar três cenários",
    "revisar uma decisão com dados posteriores"
  ],
  "perguntas_de_evidencia": [
    "Qual era a situação?",
    "Qual decisão você tomou?",
    "Que alternativas foram descartadas?",
    "Qual foi o resultado observável?",
    "Quem pode confirmar ou qual documento sustenta o relato?"
  ],
  "fontes": [],
  "aviso_de_uso": "Usar como referência de desenvolvimento, não como diagnóstico psicométrico sem validação."
}
```

O nível 1–5 deve ser uma régua de comportamento observável, não uma nota de personalidade. A biblioteca pode ter mais detalhes, mas esses campos formam o contrato mínimo.

### 5.2. Modelo de diagnóstico

Os mais de 2.000 diagnósticos não devem ser exibidos todos ao mesmo tempo. Cada item deve ser classificado por:

- competência relacionada;
- nível de senioridade;
- situação de uso;
- tipo de resposta: autorrelato, cenário, conhecimento, cálculo ou evidência;
- duração estimada;
- sensibilidade e necessidade de consentimento;
- validade e fonte;
- regra de interpretação;
- versão;
- estado: rascunho, revisão, aprovado ou arquivado.

O motor seleciona um conjunto pequeno e coerente de itens para o contexto do usuário. A biblioteca é ampla; a experiência deve ser precisa.

## 6. Template único para os módulos dos novos cursos

Cada módulo novo deve seguir o mesmo roteiro, mesmo que visualmente tenha variações editoriais:

1. **Abertura executiva:** por que esta competência importa para o papel-alvo.
2. **Objetivos observáveis:** o que o aluno será capaz de fazer ao concluir.
3. **Explicação:** conceito, modelo ou ferramenta.
4. **Situações de necessidade:** quando a competência é exigida e quais sinais aparecem.
5. **Exemplos e antiexemplos:** comportamento eficaz, comportamento de risco e contexto.
6. **Prática guiada:** exercício curto, roteiro, matriz, memo, conversa ou decisão.
7. **Caso aplicado:** situação fictícia com dados suficientes e ambiguidade realista.
8. **Verificação de conhecimento:** cinco questões ou quantidade declarada.
9. **Produção de evidência:** artefato ou narrativa factual ligada à competência.
10. **Rubrica:** critérios de qualidade, sem transformar o resultado em identidade fixa.
11. **Próximo passo:** prática de 7, 30, 60 ou 90 dias.
12. **Referências e limites de uso:** fontes, hipóteses e alertas metodológicos.

A sequência de desenvolvimento fica:

> explicar → reconhecer → decidir → praticar → produzir evidência → revisar → aplicar no trabalho.

Esse é o padrão que deve alimentar tanto o catálogo de cursos quanto o planejamento de carreira.

## 7. Como os cursos devem se conectar ao AILS⁺

O repositório de cursos é uma biblioteca de aprendizagem. O AILS⁺ é uma camada de inteligência de carreira. Eles devem se integrar por identificadores estáveis, não por cópia de textos.

### 7.1. Relação conceitual

```text
Curso
  └── Módulo
       └── Competência
            ├── Situações de uso
            ├── Diagnósticos selecionados
            ├── Práticas de desenvolvimento
            ├── Perguntas de evidência
            └── Rubrica

Avaliação de carreira
  ├── Trajetória
  ├── Respostas
  ├── Evidências extraídas
  ├── Competências candidatas
  ├── Análise revisável
  ├── PDI
  └── Apresentação executiva
```

### 7.2. Mapeamento com as abas já existentes

O AILS⁺ já possui as abas operacionais `CONFIG`, `USUARIOS`, `AVALIACOES`, `TRAJETORIA`, `PERGUNTAS`, `RESPOSTAS`, `EVIDENCIAS`, `COMPETENCIAS`, `ANALISES`, `PDI`, `APRESENTACOES` e `AUDITORIA`.

A primeira versão pode preservar esse núcleo e adicionar uma camada de biblioteca em fases:

| Necessidade | Aba ou entidade recomendada | Função |
|---|---|---|
| Curso | `CURSOS` | Identidade, público, versão, duração e estado |
| Módulo | `MODULOS_CURSO` | Ordem, objetivo, conteúdo e critérios |
| Relação curso/competência | `CURSO_COMPETENCIAS` | Competências trabalhadas e peso no curso |
| Competência | `COMPETENCIAS` ou biblioteca versionada | Definição, comportamentos, situações e fonte |
| Diagnóstico | `DIAGNOSTICOS` | Metadados dos instrumentos e itens |
| Item de diagnóstico | `ITENS_DIAGNOSTICO` | Perguntas, cenários, respostas e interpretação |
| Questões de módulo | `QUESTOES_CURSO` | Quiz e gabarito versionado |
| Casos | `CASOS_CURSO` | Caso, campos, tolerâncias e resolução |
| Resultado do diagnóstico | `RESULTADOS_DIAGNOSTICO` | Pontuação e interpretação por avaliação |
| Evidência | `EVIDENCIAS` | Fato, resultado, indicador, competência, confiança e revisão |
| Desenvolvimento | `PDI` | Ações por competência e horizonte de tempo |
| Síntese | `ANALISES` e `APRESENTACOES` | Narrativa, gaps, cenários e apresentação |

Para não quebrar dados já existentes, a expansão da planilha deve ser versionada. Não se deve trocar cabeçalhos em uma aba preenchida sem migração explícita.

## 8. Papel do Gemini no sistema

O Gemini deve ficar atrás do Apps Script, com a chave nas Script Properties. A IA não deve decidir sozinha o que é verdade sobre uma carreira. Seu papel é organizar, sugerir e explicar com rastreabilidade.

### 8.1. Pipeline recomendado

1. **Normalização:** limpar texto, separar experiências, respostas e campos declarados.
2. **Extração:** localizar fatos, verbos de ação, escopo, complexidade, resultado e indicadores.
3. **Classificação:** sugerir competências candidatas com justificativa e confiança.
4. **Perguntas pendentes:** apontar o que falta para confirmar a evidência.
5. **Revisão humana:** usuário confirma, corrige ou rejeita cada evidência.
6. **Análise:** calcular forças, gaps, riscos e prontidão somente com itens revisados ou claramente marcados como hipótese.
7. **PDI:** selecionar práticas e cursos relacionados às competências prioritárias.
8. **Apresentação:** gerar uma narrativa executiva baseada no conjunto aprovado.

### 8.2. Regras de saída da IA

Toda sugestão do Gemini deve carregar:

- versão do motor e do prompt;
- origem da informação;
- trecho factual que sustenta a sugestão;
- competência candidata;
- confiança;
- pergunta de validação;
- estado de revisão;
- indicação de que é hipótese, não fato confirmado.

O frontend deve exibir a diferença entre:

- declarado pelo usuário;
- extraído pela IA;
- calculado pelo motor;
- sugerido pela IA;
- confirmado pelo usuário.

Essa separação é essencial para a confiança do sistema.

## 9. Fábrica de cursos: processo recomendado

### Fase 1 — Normalização do conteúdo

Para cada curso, fechar título, slug, `courseId`, público, módulos, carga horária, objetivos, competências, avaliações, materiais, referências e estado de publicação.

### Fase 2 — Contrato declarativo

Criar um `curso.json` completo para cada curso novo. O arquivo deve conter, no mínimo:

- identidade e versão;
- módulos e ordem;
- competências por módulo;
- objetivos;
- duração;
- tipo de prática;
- quiz;
- caso;
- critério de conclusão;
- avaliação inicial e final;
- política de dados;
- referências.

### Fase 3 — Renderer comum

Criar um único motor para:

- progresso local por `courseId`;
- quiz e feedback;
- estudo de caso;
- atividades textuais;
- autoavaliação;
- conclusão e certificado;
- links e navegação;
- validação de conteúdo.

### Fase 4 — Primeiro curso de competência

Começar com uma competência executiva transversal, por exemplo Pensamento Estratégico, Comunicação Executiva ou Decisão sob Incerteza. Não começar importando as 200 competências e 2.000 diagnósticos de uma vez.

### Fase 5 — Conexão com o AILS⁺

Depois de validar a experiência de um curso, ligar o AILS⁺ ao catálogo para recomendar módulos e práticas a partir dos gaps revisados da avaliação de carreira.

### Fase 6 — Escala controlada

Importar a biblioteca em lotes, com deduplicação, tags, origem, versão, status de revisão e testes de cobertura. Uma competência só deve entrar no catálogo ativo quando houver definição, comportamentos, situações, prática, evidência e referência suficientes.

## 10. Critérios de pronto para cada curso

Um curso só deve ser publicado como pronto quando:

- os módulos anunciados existem fisicamente e estão acessíveis;
- o catálogo, a home e o certificado usam a mesma quantidade de módulos;
- todos os links, scripts, estilos e assets locais resolvem;
- cada módulo tem objetivo observável;
- cada módulo informa a competência trabalhada;
- há ao menos uma situação em que a competência é necessária;
- há explicação, prática, verificação e evidência;
- o quiz não é a única forma de avaliação;
- o caso usa dados fictícios ou desidentificados;
- as notas de validade e limites de uso estão visíveis;
- o progresso é isolado por `courseId`;
- os testes de integridade passam;
- não há chave ou dado pessoal no frontend;
- a versão do conteúdo e da regra de conclusão está registrada.

## 11. Recomendação final para o AILS⁺

A ordem estratégica recomendada é:

1. **Usar Governança como referência de conteúdo aplicado.**
2. **Usar Liderança como referência de experiência editorial e materiais.**
3. **Usar os cursos de Finanças, Vendas e Indicadores como referência de casos calculados.**
4. **Corrigir a fragmentação técnica com um contrato declarativo comum.**
5. **Construir a biblioteca de competências antes de conectar centenas de diagnósticos.**
6. **Conectar o AILS⁺ ao curso por competências, começando pela extração e revisão de evidências.**
7. **Gerar PDI e apresentação somente depois da revisão humana das evidências.**

A tese de produto fica assim:

> O curso ensina a competência. O diagnóstico cria uma hipótese. A trajetória fornece contexto. A evidência sustenta a análise. A prática produz desenvolvimento. O AILS⁺ organiza tudo isso em uma decisão de carreira executiva.

Esse desenho permite criar cursos consistentes para competências diferentes sem perder a identidade EU⁺ Executivo e, ao mesmo tempo, transforma o AILS⁺ em uma plataforma de inteligência de desenvolvimento — não apenas em um formulário com IA.
