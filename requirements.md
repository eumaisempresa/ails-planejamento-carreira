# Requisitos AILS⁺ — cursos por competências

## Objetivo

Permitir que o EU⁺ Executivo crie cursos consistentes baseados em competências, explicando cada competência, mostrando situações em que ela é necessária, orientando seu desenvolvimento e verificando sua aplicação por meio de testes, casos e evidências.

## Requisitos funcionais

1. Cada curso deve possuir identidade estável, versão, público, duração, módulos e estado de publicação.
2. Cada módulo deve declarar objetivos observáveis, competências trabalhadas, situações de uso, explicação, prática, teste de conhecimento, caso aplicado, critério de conclusão e referências.
3. Cada competência deve possuir definição, comportamentos observáveis por nível, situações, armadilhas, práticas de desenvolvimento e perguntas de evidência.
4. O sistema deve distinguir teste de conhecimento, julgamento em cenário, execução prática, autoavaliação e evidência contextualizada.
5. O progresso deve ser isolado por `courseId` e funcionar localmente como padrão.
6. As bibliotecas de competências e diagnósticos devem ser versionadas, classificadas e reutilizáveis entre cursos e avaliações.
7. O AILS⁺ deve conectar cursos, competências, trajetória, respostas, evidências, análise revisável, PDI e apresentação.
8. Toda sugestão da IA deve registrar origem, versão do motor/prompt, confiança, justificativa e estado de revisão.
9. O usuário deve poder confirmar, corrigir ou rejeitar uma evidência sugerida pela IA.
10. A apresentação executiva deve ser gerada somente com dados declarados ou evidências aprovadas, mantendo hipóteses identificadas.

## Requisitos de segurança e privacidade

- A chave Gemini fica somente nas Script Properties do Apps Script.
- O frontend pode conhecer apenas endpoints e configurações públicas necessárias.
- Atividades de cursos devem orientar o uso de dados fictícios ou desidentificados.
- E-mail e sincronização remota exigem consentimento específico.
- Autorrelatos e modelos educativos não devem ser apresentados como diagnósticos clínicos ou psicométricos validados.
- A auditoria deve registrar operações, versões e erros sem duplicar segredos.

## Requisitos de qualidade curricular

- O número de módulos anunciado deve coincidir com os arquivos e o catálogo.
- Links, scripts, estilos e assets locais devem resolver antes da publicação.
- Cada curso deve ter uma pasta canônica e um `courseId` persistente.
- Cada módulo deve possuir pelo menos uma atividade aplicada; o quiz não pode ser a única evidência de aprendizagem.
- Casos devem declarar dados fictícios, gabarito ou rubrica e tolerâncias quando houver cálculo.
- Toda avaliação deve informar objetivo, limites de interpretação e versão.

## Critérios de aceite do primeiro curso por competências

- Um curso declarativo completo renderizado por um template comum.
- Pelo menos uma competência transversal com definição, níveis, situações, prática e evidência.
- Fluxo funcionando de baseline → conteúdo → prática → teste → evidência → revisão → plano de desenvolvimento.
- Resultado persistido no Apps Script sem expor a chave Gemini.
- Testes estruturais e TypeScript/build passando.
- Apresentação executiva gerada com rastreabilidade e revisão humana.
