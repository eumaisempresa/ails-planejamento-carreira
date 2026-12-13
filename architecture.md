# Arquitetura AILS⁺ — cursos orientados a competências

## Direção aprovada

O AILS⁺ combina uma experiência editorial de Caderno Executivo com um motor de evidências, diagnóstico revisável, desenvolvimento e síntese executiva. A biblioteca de cursos do EU⁺ Executivo é uma fonte de aprendizagem aplicada; o AILS⁺ é a camada de inteligência de carreira que conecta trajetória, evidências, competências, práticas, PDI e apresentação.

## Padrões de referência

- **Experiência:** Curso Executivo de Liderança.
- **Pedagogia aplicada:** Liderança Executiva: governança, sucessão e carreira.
- **Casos quantitativos:** Finanças e Estratégia, Operação de Vendas B2B e Planejamento por Indicadores.
- **Persistência e inteligência:** Google Sheets + Apps Script + Gemini protegido em Script Properties.

## Modelo de domínio

```text
Curso → Módulo → Competência → Situação → Prática → Evidência → Rubrica

Avaliação de carreira → Trajetória → Respostas → Evidências → Análise revisável → PDI → Apresentação
```

## Contrato mínimo de um curso

Cada curso novo deve ser declarativo e versionado, com `courseId`, `slug`, título, público, duração, módulos, competências por módulo, objetivos observáveis, situações de uso, prática, quiz, caso, critérios de conclusão, avaliações, referências, política de dados e estado de publicação.

Cada competência deve ter código estável, definição, importância, situações em que é necessária, comportamentos observáveis por nível, armadilhas, práticas de desenvolvimento, perguntas de evidência, fontes e limites de uso.

## Stack preservada

- Frontend: React 19, Vite, Tailwind 4, shadcn/ui e Wouter.
- Backend: Google Apps Script.
- Persistência: Google Sheets, usando as abas já provisionadas pelo AILS⁺.
- IA: Gemini chamado somente pelo Apps Script; a chave nunca vai para o frontend.
- Publicação: GitHub Pages e publicação Manus existente.

## Dados e integração

O núcleo existente permanece: `CONFIG`, `USUARIOS`, `AVALIACOES`, `TRAJETORIA`, `PERGUNTAS`, `RESPOSTAS`, `EVIDENCIAS`, `COMPETENCIAS`, `ANALISES`, `PDI`, `APRESENTACOES` e `AUDITORIA`.

A expansão da biblioteca deve usar entidades versionadas para `CURSOS`, `MODULOS_CURSO`, `CURSO_COMPETENCIAS`, `DIAGNOSTICOS`, `ITENS_DIAGNOSTICO`, `QUESTOES_CURSO` e `CASOS_CURSO`, sem alterar cabeçalhos de abas preenchidas sem migração explícita.

## Pipeline de inteligência

1. Normalizar entradas declaradas.
2. Extrair fatos, verbos de ação, escopo, complexidade, resultado e indicadores.
3. Sugerir competências candidatas com justificativa e confiança.
4. Gerar perguntas pendentes.
5. Permitir revisão humana de cada evidência.
6. Calcular forças, gaps, riscos e prontidão somente com rastreabilidade.
7. Gerar práticas de desenvolvimento e PDI.
8. Gerar apresentação executiva a partir dos itens aprovados.

## Princípios de design e interação

O visual continua sendo editorial, sofisticado e sóbrio: papel quente, grafite, terracota para orientação e tipografia com hierarquia de caderno executivo. A interação deve colocar evidência antes de interpretação, separar declarado de sugerido pela IA e sempre deixar claro o que precisa de revisão.

## Não objetivos desta fase

Não importar ainda toda a biblioteca de 200 competências e 2.000 diagnósticos; não transformar autorrelato em diagnóstico psicométrico; não emitir julgamento automático de carreira; não expor Gemini ou dados sensíveis no navegador.
