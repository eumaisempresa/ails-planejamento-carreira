# Como copiar o novo curso para o GitHub

## Opção recomendada: upload da pasta pelo site do GitHub

O GitHub não mantém pastas vazias, por isso a forma mais segura é enviar os arquivos mantendo a estrutura indicada abaixo.

### Estrutura que deve ser criada

```text
cursos/
└── piramide-competencias-executivas/
    ├── README.md
    ├── curso.json
    ├── index.html
    ├── assets/
    │   ├── css/
    │   │   └── curso.css
    │   └── js/
    │       └── curso.js
    ├── modulos/
    │   └── modulo1.html
    └── avaliacoes/
        └── autoavaliacao.html
```

### Passo a passo

1. Baixe a pasta `cursos/piramide-competencias-executivas` desta entrega, ou baixe os arquivos individualmente pelos links apresentados pelo Manus.
2. Abra o repositório [eumaisempresa/executivo](https://github.com/eumaisempresa/executivo).
3. Entre em `cursos`.
4. Clique em **Add file → Upload files**.
5. Arraste a pasta `piramide-competencias-executivas` inteira para a área de upload. Se o GitHub não preservar a pasta, crie os arquivos individualmente usando os caminhos da estrutura acima.
6. Confira se `assets/css/curso.css` e `assets/js/curso.js` ficaram nos diretórios corretos.
7. Escreva a mensagem de commit: `Adiciona primeiro módulo da Pirâmide de Competências`.
8. Clique em **Commit changes**.

## Teste antes de catalogar

Acesse diretamente:

```text
https://eumaisempresa.github.io/executivo/cursos/piramide-competencias-executivas/index.html
```

Se o GitHub Pages publicar a partir de outra pasta ou branch, aguarde o workflow terminar e use a URL correspondente ao repositório.

Nesta primeira etapa, não altere `catalogo-cursos.json`. O curso está em desenvolvimento e deve ser revisado antes de aparecer no catálogo oficial.

## Se o upload pelo navegador não aceitar a pasta

Repita usando **Add file → Create new file** e escreva o caminho completo no campo do nome, por exemplo:

```text
cursos/piramide-competencias-executivas/curso.json
```

Cole o conteúdo do arquivo correspondente e faça o commit. Repita para cada arquivo, mantendo exatamente a mesma estrutura.
