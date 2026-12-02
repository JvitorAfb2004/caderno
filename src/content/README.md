# Especificação do conteúdo

Cada arquivo `.json` desta pasta é carregado automaticamente. Arquivos começando com `_` são ignorados.

## Estrutura do arquivo

```json
{
  "category": { "number": "01", "slug": "psicologia", "title": "...", "subtitle": "..." },
  "topics": [ /* tópicos em ordem */ ]
}
```

Todos os tópicos de uma mesma categoria usam o mesmo `category.slug` e `number`, mesmo quando divididos em dois arquivos (`-a` e `-b`). O app junta as partes e ordena por `order`.

## Estrutura do tópico

| campo | conteúdo | tamanho |
|---|---|---|
| `order` | inteiro, posição na categoria | 1..N |
| `slug` | kebab-case, único no app | — |
| `title` | nome do tópico, como aparece na lista | — |
| `summary` | uma frase que entrega a ideia principal | 12–20 palavras |
| `opening` | cena concreta em 2ª pessoa que cria a pergunta | 40–70 palavras |
| `idea` | a explicação. 3 parágrafos separados por `\n\n`. **Primeiro o mecanismo, depois o nome técnico.** | 150–220 palavras |
| `analogy` | comparação com algo que qualquer pessoa já viveu | 40–70 palavras |
| `analogyLimit` | onde a analogia deixa de valer | 25–45 palavras |
| `example` | caso concreto que mostra o conceito funcionando | 60–100 palavras |
| `counterExample` | algo parecido que **não** é o conceito, e por quê | 45–80 palavras |
| `commonMistake` | o erro que quase todo iniciante comete | 40–70 palavras |
| `realCase` | caso real e documentado, sem números inventados | 50–90 palavras |
| `connections` | como o tema liga com 2–3 outros tópicos da lista | 35–60 palavras |
| `glossary` | 2–4 termos, definição em uma frase simples | — |
| `check` | 2 perguntas de fixação com resposta | — |

Total por tópico: **550–750 palavras**.

## Método didático (obrigatório)

1. **Exemplo antes de definição.** O leitor precisa sentir o fenômeno antes de receber o nome. Nunca abra com uma definição de dicionário.
2. **Um conceito por parágrafo.** Frases curtas. Sem subordinadas empilhadas.
3. **Toda analogia tem limite declarado.** Diga onde ela para de funcionar.
4. **Sempre inclua um não-exemplo.** É o que separa o conceito de algo parecido.
5. **Nada de jargão sem tradução imediata.** "Externalidade — o custo que alguém paga sem ter escolhido."
6. **Sem enrolação.** Nada de "é importante ressaltar", "em suma", "nos dias de hoje".
7. **Não invente.** Sem estatísticas, datas, porcentagens, nomes de estudos ou manchetes que você não tenha certeza. Casos reais devem ser fatos amplamente documentados; se não houver um caso seguro, descreva "um caso típico" sem apresentá-lo como notícia.
8. **Português do Brasil**, tratamento por "você", tom de conversa séria. Sem emojis.

## Formatação

- Strings com parágrafos: `\n\n` entre eles. Sem markdown (`#`, `**`, `-`).
- Use `—` para apartes e `"` aspas normais.
- `glossary[].definition` e `check[].answer` podem ter 1–3 frases.
- JSON válido, UTF-8, sem comentários. Vírgula final quebra o build.
