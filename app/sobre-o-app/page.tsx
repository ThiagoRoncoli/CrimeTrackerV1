import Link from "next/link"
import Image from "next/image"

export default function SobreOAppPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 py-24">
      <div className="container">
        <div className="relative max-w-4xl mx-auto bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl p-10">
          <Link
            href="/"
            aria-label="Voltar para a página inicial"
            title="Voltar"
            className="absolute top-4 left-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white transition"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </Link>

          <h1 className="text-3xl md:text-4xl font-extrabold mt-6 mb-6">Nossa Missão: Transformar Informação em Segurança</h1>

          <p className="text-slate-300 mb-4">
            O CrimeTracker nasceu de uma necessidade simples, mas vital: unir vizinhos para proteger o que é mais
            importante. Nossa missão é clara: fornecer aos moradores as ferramentas e as informações de que precisam para se
            manterem seguros e para transformar a vigilância passiva em ação comunitária proativa.
          </p>

          <p className="text-slate-300 mb-6">
            Acreditamos que a segurança começa com a informação compartilhada. Ao contrário de soluções que dependem apenas
            de autoridades externas, o CrimeTracker empodera você, o morador, a ser o primeiro elo na cadeia de prevenção.
          </p>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">O Que É o CrimeTracker?</h2>
            <p className="text-slate-300 mb-2">O CrimeTracker é mais do que um mapa de crimes ou um chat de vizinhos; é uma rede de segurança comunitária de última geração.</p>
            <ul className="list-disc list-inside text-slate-300 space-y-2">
              <li>
                <strong>Relato Simplificado:</strong> Qualquer pessoa pode registrar ocorrências, avisos ou atividades suspeitas de forma rápida e, se desejar, anônima.
              </li>
              <li>
                <strong>Acompanhamento em Tempo Real:</strong> As informações são imediatamente disponibilizadas no feed para consulta, mantendo toda a comunidade atenta ao que realmente está acontecendo no bairro.
              </li>
              <li>
                <strong>Grupos de Bairro:</strong> Criamos espaços restritos e privados onde vizinhos da mesma região podem conversar, compartilhar atualizações e construir laços de cooperação.
              </li>
            </ul>
          </section>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">A Evolução do Mapa de Segurança</h2>
            <p className="text-slate-300 mb-2">Estamos construindo a próxima geração da vigilância colaborativa.</p>
            <p className="text-slate-300 mb-2">Nossa visão é evoluir para um mapa interativo dinâmico, muito parecido com a navegação do Waze, mas focado exclusivamente em segurança. Este mapa irá:</p>
            <ul className="list-disc list-inside text-slate-300 space-y-2">
              <li><strong>Visualizar Zonas de Alerta:</strong> Mostrar onde ocorreram crimes recentes e indicar visualmente áreas de maior risco.</li>
              <li><strong>Alertas Inteligentes:</strong> Notificar você quando estiver se aproximando de uma área considerada perigosa pela comunidade.</li>
              <li><strong>Detalhes Imediatos:</strong> Permitir que, com apenas um toque, você acesse o histórico e os detalhes da ocorrência naquele ponto.</li>
            </ul>
          </section>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Nossa Visão</h2>
            <p className="text-slate-300 mb-2">Nós imaginamos um futuro onde cada bairro no mundo esteja equipado com uma ferramenta de colaboração que diminua a oportunidade para o crime e aumente a confiança entre vizinhos.</p>
            <p className="text-slate-300">O CrimeTracker não é apenas um aplicativo — é o seu parceiro na construção de um ambiente mais seguro, unindo a praticidade da tecnologia com a força insubstituível da cooperação entre vizinhos.</p>
          </section>

          <div className="mt-8 flex justify-end items-center">
            <span className="text-xs text-slate-500">© 2025 CrimeTracker</span>
          </div>
        </div>
      </div>
    </div>
  )
}
