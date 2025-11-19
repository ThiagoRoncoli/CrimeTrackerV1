import Link from "next/link"
import Image from "next/image"

export default function SecurityPrivacyPage() {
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

          <h1 className="text-3xl md:text-4xl font-extrabold mt-6 mb-6">Segurança e Privacidade no CrimeTracker</h1>
          <p className="text-slate-300 mb-6">
            No CrimeTracker, sua segurança não é apenas o nosso objetivo – é o nosso compromisso. Entendemos que relatar
            ocorrências e compartilhar informações sobre seu bairro exige total confiança. Por isso, implementamos políticas
            e tecnologias rigorosas para garantir que você e seus dados estejam sempre protegidos.
          </p>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">1. Anonimato e Proteção de Dados</h2>
            <p className="text-slate-300 font-semibold mb-2">Seu Relato, Seu Controle.</p>
            <p className="text-slate-300 mb-2">Valorizamos o anonimato como a base da colaboração comunitária.</p>
            <ul className="list-disc list-inside text-slate-300 space-y-2">
              <li>
                <strong>Relatos Anônimos:</strong> Você sempre tem a opção de registrar ocorrências e alertas de forma
                totalmente anônima. Nenhuma informação pessoal será vinculada à denúncia no feed público ou nos grupos
                de bairro.
              </li>
              <li>
                <strong>Dados Criptografados:</strong> Todas as informações transmitidas no CrimeTracker, desde o momento do
                login até o envio de um alerta, são protegidas por criptografia de ponta a ponta (SSL/TLS), garantindo que
                apenas os servidores e o aplicativo possam acessar o conteúdo.
              </li>
            </ul>
          </section>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">2. Geolocalização Inteligente e Segura</h2>
            <p className="text-slate-300 font-semibold mb-2">Usamos a Localização para Proteger Você, Não para Rastrear.</p>
            <p className="text-slate-300 mb-2">O uso de localização é essencial para a nossa funcionalidade de mapa interativo, mas é tratado com extrema cautela:</p>
            <ul className="list-disc list-inside text-slate-300 space-y-2">
              <li>
                <strong>Localização Aproximada:</strong> Ao relatar uma ocorrência, o CrimeTracker registra apenas a
                localização aproximada (o ponto da ocorrência), e não a sua localização exata em tempo real.
              </li>
              <li>
                <strong>Aviso de Área de Risco:</strong> A localização em segundo plano só é utilizada, mediante sua
                permissão explícita, para notificá-lo quando você se aproximar de uma "Zona de Alerta" previamente
                registrada pela comunidade. Essa funcionalidade é opcional e pode ser desativada a qualquer momento nas
                configurações.
              </li>
            </ul>
          </section>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">3. Grupos de Bairro e Comunicação</h2>
            <p className="text-slate-300 font-semibold mb-2">A Comunidade É Feita de Vizinhos, Não de Estranhos.</p>
            <ul className="list-disc list-inside text-slate-300 space-y-2">
              <li>
                <strong>Acesso Restrito ao Bairro:</strong> A participação nos grupos é geralmente limitada aos usuários que
                residem ou têm forte vínculo com a área, garantindo que as informações circulem apenas entre vizinhos.
              </li>
              <li>
                <strong>Moderação e Denúncia:</strong> Mantemos ferramentas robustas de moderação e denúncia para remover
                qualquer conteúdo que viole nossas diretrizes de uso, como spam, assédio ou informações falsas.
              </li>
            </ul>
          </section>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">4. Transparência e Uso de Dados</h2>
            <p className="text-slate-300 mb-2">Nunca Compartilharemos Seus Dados Pessoais para Fins Comerciais.</p>
            <ul className="list-disc list-inside text-slate-300 space-y-2">
              <li>
                <strong>Foco Comunitário:</strong> Os dados coletados (tipo de crime, incidência, localização) são usados
                exclusivamente para aprimorar o aplicativo, fortalecer a rede de alertas da comunidade e gerar estatísticas
                de segurança para os próprios usuários.
              </li>
              <li>
                <strong>Sem Venda de Dados:</strong> O CrimeTracker não vende nem compartilha seus dados de contato, nome ou
                endereço residencial com terceiros ou anunciantes.
              </li>
            </ul>
          </section>

          <p className="text-slate-300 mt-6">
            Sua tranquilidade é a nossa prioridade. Ao usar o CrimeTracker, você está escolhendo uma plataforma dedicada
            à proteção mútua e à responsabilidade no uso da informação.
          </p>

          

          <div className="mt-8 flex justify-end items-center">
            <span className="text-xs text-slate-500">© 2025 CrimeTracker</span>
          </div>
        </div>
      </div>
    </div>
  )
}
