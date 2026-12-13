# Da Execução à Estratégia: a Pirâmide de Competências Executivas

Primeiro módulo funcional do novo curso da trilha EU⁺ Executivo.

## Conteúdo desta entrega

- `curso.json`: identidade e estrutura declarativa do curso.
- `index.html`: página inicial, progresso e acesso às atividades.
- `modulos/modulo1.html`: conteúdo, prática, quiz e caso aplicado do primeiro módulo.
- `avaliacoes/autoavaliacao.html`: autoavaliação inicial das nove competências.
- `assets/js/curso.js`: progresso local, quiz, caso e prática.
- `assets/css/curso.css`: identidade visual do curso.

## Como testar

Na raiz do repositório executivo, execute:

```bash
python3 -m http.server 8000
```

Depois abra:

```text
http://localhost:8000/cursos/piramide-competencias-executivas/index.html
```

As respostas são salvas apenas no navegador nesta primeira versão. Não inclua nomes de clientes, valores reais, documentos internos ou informações confidenciais.

## Como publicar no GitHub

Copie a pasta inteira `piramide-competencias-executivas` para:

```text
cursos/piramide-competencias-executivas/
```

Depois, adicione a entrada do curso em `catalogo-cursos.json` somente quando a revisão autorizar sua publicação. Nesta etapa o curso está em desenvolvimento e não deve ser apresentado como concluído.
