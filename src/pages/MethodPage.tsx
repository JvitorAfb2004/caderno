import { DataPanel } from '../components/DataPanel';
import { Icon } from '../components/Icon';

const strategies = [
  {
    name: 'Prática de recuperação',
    what: 'Fechar o material e tentar lembrar. É o esforço de puxar a informação que fortalece a memória — não o ato de reler.',
    here: 'As perguntas no fim de cada lição e a pergunta que abre cada revisão.',
  },
  {
    name: 'Prática espaçada',
    what: 'Estudar em sessões separadas por dias, em vez de tudo de uma vez. O intervalo é o que transforma memória de curto prazo em memória durável.',
    here: 'Ao marcar uma lição, o app agenda a volta para o dia seguinte. Acertando, o intervalo cresce.',
  },
  {
    name: 'Elaboração',
    what: 'Perguntar “por que isso é assim?” e ligar o assunto novo ao que você já sabe. Explicar com suas palavras vale mais que reconhecer.',
    here: 'A seção “Conecta com” e o campo de anotações.',
  },
  {
    name: 'Exemplos concretos',
    what: 'Uma ideia abstrata fica mais fácil quando aparece em uma situação real. Dois exemplos diferentes ensinam mais que um só.',
    here: '“Na prática” e “Um caso real” em toda lição.',
  },
  {
    name: 'Contraste com não-exemplos',
    what: 'Ver algo parecido que não é o conceito afia a fronteira entre as ideias. É o que evita generalizar demais.',
    here: 'A seção “O que não é”.',
  },
  {
    name: 'Codificação dupla',
    what: 'Combinar palavra e imagem. Um desenho ou esquema seu cria uma segunda trilha de memória para o mesmo conteúdo.',
    here: 'Use as anotações para rabiscar setas e mapas. Escrever à mão também ajuda.',
  },
];

export function MethodPage() {
  return (
    <div className="method-page">
      <header className="page-head">
        <p className="eyebrow">O método</p>
        <h1>Ler uma vez não basta.</h1>
        <p className="lede">
          Este caderno foi escrito para uma leitura só, sem consultar outra fonte. Mas entender na
          hora não é o mesmo que lembrar depois. A estrutura abaixo junta as duas coisas.
        </p>
      </header>

      <section className="method-section">
        <h2>Por que cada lição é assim</h2>
        <p>
          A ordem não é decorativa. Cada bloco existe para resolver um jeito específico de não
          entender.
        </p>
        <ol className="structure-list">
          <li>
            <strong>Abertura com uma cena</strong>
            <span>Você sente o fenômeno antes de receber um nome. Definição no começo desliga a cabeça.</span>
          </li>
          <li>
            <strong>A ideia central</strong>
            <span>O mecanismo em linguagem comum, e só então o termo técnico.</span>
          </li>
          <li>
            <strong>Analogia — com limite</strong>
            <span>Toda comparação empresta uma estrutura e erra em algum ponto. O limite está escrito.</span>
          </li>
          <li>
            <strong>Exemplo e não-exemplo</strong>
            <span>Um caso que é, outro que parece mas não é. A comparação define a borda do conceito.</span>
          </li>
          <li>
            <strong>Erro comum</strong>
            <span>O engano que quase todo iniciante comete, dito em voz alta antes de acontecer.</span>
          </li>
          <li>
            <strong>Caso real e conexões</strong>
            <span>O conceito encosta no mundo e em outros temas da lista.</span>
          </li>
          <li>
            <strong>Duas perguntas</strong>
            <span>Recuperação ativa. Responder de cabeça é o passo que fixa; abrir a resposta não.</span>
          </li>
        </ol>
      </section>

      <section className="method-section">
        <h2>Seis técnicas com evidência</h2>
        <p>
          Estas são as estratégias mais sustentadas pela pesquisa sobre aprendizagem. Estão
          embutidas no app, mas também funcionam no papel.
        </p>
        <div className="strategy-grid">
          {strategies.map((strategy, index) => (
            <article className="strategy-card" key={strategy.name}>
              <span className="strategy-num">{String(index + 1).padStart(2, '0')}</span>
              <h3>{strategy.name}</h3>
              <p>{strategy.what}</p>
              <p className="strategy-here">
                <Icon name="target" size={15} /> {strategy.here}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="method-section">
        <h2>A rotina de 20 minutos</h2>
        <ol className="routine">
          <li>
            <span>2 min</span>
            <div>
              <strong>Antes de ler, adivinhe.</strong>
              <p>Leia só o título e a abertura. Tente explicar o que você acha que vem aí. Errar agora prepara a memória.</p>
            </div>
          </li>
          <li>
            <span>10 min</span>
            <div>
              <strong>Leia inteiro, sem parar.</strong>
              <p>Não faça resumo durante a leitura. Só marque mentalmente os pontos em que travou.</p>
            </div>
          </li>
          <li>
            <span>3 min</span>
            <div>
              <strong>Feche e reconstrua.</strong>
              <p>Sem olhar, escreva ou fale em voz alta o que ficou. O buraco que aparecer é o que você precisa revisar.</p>
            </div>
          </li>
          <li>
            <span>2 min</span>
            <div>
              <strong>Responda as perguntas.</strong>
              <p>De cabeça primeiro. Depois confira. A correção logo após o esforço é o que separa lembrar de achar que sabe.</p>
            </div>
          </li>
          <li>
            <span>3 min</span>
            <div>
              <strong>Anote com suas palavras.</strong>
              <p>Uma frase sua vale mais que um trecho copiado. Se não conseguir escrever, ainda não entendeu.</p>
            </div>
          </li>
        </ol>
        <p className="method-tip">
          Volte no dia seguinte, por 3 minutos, antes de abrir a resposta. Esse retorno é o que faz a
          lição durar semanas em vez de horas.
        </p>
      </section>

      <section className="method-section">
        <h2>O que costuma dar errado</h2>
        <ul className="myth-list">
          <li>
            <strong>Reler e grifar.</strong> Cria sensação de domínio sem exigir memória. É a forma
            mais confortável de não aprender.
          </li>
          <li>
            <strong>Resumir copiando.</strong> Copiar do texto para o caderno mantém o cérebro no
            modo reconhecimento. Resuma de cabeça, depois confira.
          </li>
          <li>
            <strong>Estudar tudo de uma vez.</strong> Funciona para a prova de amanhã e falha na
            semana seguinte. Quatro sessões curtas vencem uma longa.
          </li>
          <li>
            <strong>Confundir fluência com entendimento.</strong> Achar o texto fácil não prova que
            você conseguiria explicá-lo. Só a tentativa de lembrar prova.
          </li>
        </ul>
      </section>

      <section className="method-section">
        <h2>Perguntas rápidas</h2>
        <div className="faq">
          <details>
            <summary>Preciso seguir a ordem das matérias?</summary>
            <p>
              Não. Intercalar assuntos diferentes até ajuda a discriminar o que é específico de cada
              um. A ordem existe para quem não quer decidir.
            </p>
          </details>
          <details>
            <summary>Quanto tempo por dia?</summary>
            <p>
              Uma lição e as revisões do dia. Vinte minutos bem feitos rendem mais que duas horas de
              leitura passiva no domingo.
            </p>
          </details>
          <details>
            <summary>E se eu esquecer tudo na revisão?</summary>
            <p>
              Marque “não lembrei”. O intervalo volta para um dia. Isso é informação, não fracasso:
              o app está ajustando o ritmo ao seu.
            </p>
          </details>
          <details>
            <summary>Onde fica meu progresso?</summary>
            <p>
              No armazenamento local do navegador. Não há conta nem servidor. Limpar os dados do
              site apaga o progresso — exporte um backup antes.
            </p>
          </details>
        </div>
      </section>

      <section className="sources">
        <h2>De onde vem o método</h2>
        <p className="muted small">
          As técnicas acima vêm de revisões da literatura sobre aprendizagem, não de opinião. Os
          textos completos:
        </p>
        <ul>
          <li>
            <a href="https://journals.sagepub.com/doi/10.1177/1529100612453266" target="_blank" rel="noreferrer">
              Dunlosky et al. (2013) — Improving Students’ Learning With Effective Learning Techniques
            </a>
          </li>
          <li>
            <a href="https://www.learningscientists.org/blog/2016/6/23-1" target="_blank" rel="noreferrer">
              The Learning Scientists — Six Strategies for Effective Learning
            </a>
          </li>
          <li>
            <a href="https://www.frontiersin.org/journals/education/articles/10.3389/feduc.2021.581216/full" target="_blank" rel="noreferrer">
              Donoghue &amp; Hattie (2021) — A Meta-Analysis of Ten Learning Techniques
            </a>
          </li>
        </ul>
        <p className="muted small">
          Ressalva honesta: boa parte desses estudos mede retenção de fatos, não compreensão
          profunda. Por isso o caderno pede que você aplique a ideia em exemplo, não-exemplo e
          pergunta própria — transferência se treina aplicando.
        </p>
      </section>

      <DataPanel />
    </div>
  );
}
