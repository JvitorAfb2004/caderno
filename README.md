# Caderno

Eu fiz esse caderno pra estudar nos tempos livres. Queria um lugar só meu, com o assunto já explicado do zero, em vez de abrir dez abas e no fim não entender nada.

São 128 lições em 7 matérias: psicologia, economia, geopolítica, política, língua e literatura, ciência e tecnologia. Cada uma foi escrita pra ser lida de uma vez, em uns 4 minutos. A ordem é quase sempre a mesma: uma cena do dia a dia, a ideia por trás dela, uma comparação com algo fácil de imaginar, um exemplo, um caso parecido que não é a mesma coisa, o erro que muita gente comete e duas perguntas no fim pra ver se pegou mesmo.

Não coloquei número, data ou pesquisa inventada. Quando o assunto pedia um caso real, usei só coisas conhecidas. A página "Como estudar" mostra as técnicas que usei pra montar as lições e os links das fontes.

## O que tem no app

- busca em todo o conteúdo, inclusive digitando sem acento (Ctrl K)
- marcar lição como estudada e acompanhar o progresso por matéria
- anotações em cada lição, salvas no próprio navegador
- revisão espaçada: a lição volta no dia seguinte e depois em intervalos maiores
- instalação como app no celular e no computador (PWA)
- exportar e importar o progresso em JSON

Tudo fica no localStorage do navegador. Não tem login, servidor nem banco de dados. Se você limpar os dados do site, o progresso vai junto, então vale exportar de vez em quando.

## Rodando

Precisa de Node 22 ou mais novo.

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`.

| comando | o que faz |
| --- | --- |
| `npm run dev` | sobe o servidor local |
| `npm run build` | confere o TypeScript e gera a versão de produção |
| `npm run preview` | serve a versão de produção |
| `npm test` | roda os testes de busca, datas, revisão e armazenamento |
| `npm run check:content` | valida os arquivos de conteúdo |
| `npm run typecheck` | roda só a checagem de tipos |

## Publicando no Cloudflare Pages

Sobe o repositório no GitHub e conecta ele no Cloudflare Pages (Workers & Pages > Create > Pages > Connect to Git). Configura assim:

- Framework preset: Vite
- Build command: `npm run build`
- Build output directory: `dist`
- Variável de ambiente: `NODE_VERSION=22` (ou deixa o `.nvmrc` cuidar disso)

O app usa rotas com `#`, então não precisa de `_redirects` nem de fallback de SPA. O arquivo `public/_headers` já cuida do cache dos assets e dos cabeçalhos de segurança, e o Cloudflare copia ele pro build.

Se preferir publicar sem Git, dá pra rodar `npm run build` e enviar a pasta `dist` em Direct Upload.

## Como o conteúdo está organizado

Cada matéria tem um ou dois arquivos JSON em `src/content`. O app junta as partes e ordena pelo campo `order`. O formato completo está em [`src/content/README.md`](src/content/README.md), e o arquivo `_modelo.json` serve de exemplo.

Se quiser adicionar um assunto novo, copia a estrutura de um tópico que já existe, muda o `order`, escolhe um `slug` sem acento e roda `npm run check:content` pra ver se está tudo certo.

## Sobre o método

As técnicas de estudo que estão dentro do app vêm de pesquisa sobre aprendizagem, não de achismo. As principais fontes estão linkadas na página "Como estudar":

- Dunlosky e outros autores, 2013, sobre técnicas de estudo eficazes
- The Learning Scientists, sobre as seis estratégias
- Donoghue e Hattie, 2021, uma meta-análise sobre o assunto

A leitura é leve de propósito, mas a ideia não é só passar o olho. O app pede que você tente lembrar antes de reler. É isso que faz o conteúdo ficar.

Se quiser usar pra estudar também, fica à vontade.
