import Image from "next/image"
import Link from "next/link"
import { MapPin, Bell, Users, Shield, Eye, Lock, Menu, X, ChevronDown, Radio, Plus } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-50 selection:bg-red-500/30">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur supports-[backdrop-filter]:bg-slate-950/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Image
              src="/logo-white.png"
              alt="CrimeTracker Logo"
              width={180}
              height={40}
              className="h-8 w-auto object-contain"
              priority
            />
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <Link href="/seguranca-privacidade" className="hover:text-white transition-colors">
              Segurança & Privacidade
            </Link>
            <Link href="/sobre-o-app" className="hover:text-white transition-colors">
              Sobre o App
            </Link>
            <Link href="#mapa" className="hover:text-white transition-colors">
              Mapa
            </Link>
            <Link href="#faq" className="hover:text-white transition-colors">
              FAQ
            </Link>
            <a href="#" className="inline-block">
              <Image src="/disponivel-google-play-badge.png" alt="Disponível no Google Play" width={120} height={40} className="object-contain" />
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 md:py-32 bg-slate-950">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950 opacity-50"></div>
          
          <div className="container relative z-10 flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-semibold text-red-400 backdrop-blur-sm">
                <span className="flex h-2 w-2 rounded-full bg-red-500 mr-2 animate-pulse"></span>
                Novo Lançamento
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight lg:text-6xl text-white">
                Sua <span className="bg-gradient-to-r from-red-500 to-orange-500" style={{ backgroundImage: 'linear-gradient(90deg,#ef4444,#fb923c)', WebkitBackgroundClip: 'text', color: 'transparent' }}>segurança</span> começa aqui.<br />
                <span className="text-white">
                  Mapa de ocorrências em tempo real
                </span>
              </h1>
              <p className="text-xl text-slate-400 max-w-[600px] mx-auto lg:mx-0">
                O CrimeTracker conecta moradores para relatar ocorrências, acompanhar alertas e tornar o bairro mais
                seguro com tecnologia de ponta.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                    <Button
                      size="lg"
                      className="bg-green-600 hover:bg-green-700 text-white h-14 px-8 text-lg gap-2 shadow-[0_0_28px_rgba(22,163,74,0.45)] transition-all hover:shadow-[0_0_40px_rgba(22,163,74,0.6)] transform pulse-grow"
                    >
                      <a href="#" className="inline-block">
                        <Image src="/disponivel-google-play-badge.png" alt="Disponível no Google Play" width={140} height={40} className="object-contain" />
                      </a>
                    </Button>
              </div>
              {/* Estatísticas rápidas (padrão: fundo escuro, números grandes, glow no primeiro) */}
              <div className="mt-6 flex flex-col sm:flex-row items-stretch gap-6 justify-center lg:justify-start w-full max-w-4xl">
                {/* Card 1 - Usuários (glow vermelho) */}
                <div className="relative w-full sm:w-1/3 group">
                  <div className="absolute -left-8 -top-6 w-48 h-36 bg-red-600 rounded-2xl opacity-0 group-hover:opacity-30 blur-3xl pointer-events-none transition-opacity duration-300"></div>
                  <div className="relative p-6 rounded-xl bg-slate-900 border border-transparent hover:shadow-[0_30px_80px_rgba(220,38,38,0.45)] transition-shadow duration-300">
                    <div className="text-4xl md:text-5xl font-extrabold text-red-500 drop-shadow-[0_10px_40px_rgba(220,38,38,0.6)] [text-shadow:0_0_24px_rgba(220,38,38,0.6)]">2.5K+</div>
                    <div className="text-sm text-slate-400 mt-2">Usuários Ativos</div>
                  </div>
                </div>

                {/* Card 2 - Alertas (laranja) */}
                <div className="relative w-full sm:w-1/3 group">
                  <div className="absolute -left-8 -top-6 w-48 h-36 bg-orange-500 rounded-2xl opacity-0 group-hover:opacity-30 blur-3xl pointer-events-none transition-opacity duration-300"></div>
                  <div className="relative p-6 rounded-xl bg-slate-900 border border-transparent hover:shadow-[0_30px_80px_rgba(249,115,22,0.45)] transition-shadow duration-300">
                    <div className="text-4xl md:text-5xl font-extrabold text-orange-400 drop-shadow-[0_10px_40px_rgba(249,115,22,0.6)] [text-shadow:0_0_24px_rgba(249,115,22,0.6)]">350+</div>
                    <div className="text-sm text-slate-400 mt-2">Alertas Hoje</div>
                  </div>
                </div>

                {/* Card 3 - Segurança (verde) */}
                <div className="relative w-full sm:w-1/3 group">
                  <div className="absolute -left-8 -top-6 w-48 h-36 bg-emerald-400 rounded-2xl opacity-0 group-hover:opacity-30 blur-3xl pointer-events-none transition-opacity duration-300"></div>
                  <div className="relative p-6 rounded-xl bg-slate-900 border border-transparent hover:shadow-[0_30px_80px_rgba(16,185,129,0.45)] transition-shadow duration-300">
                    <div className="text-4xl md:text-5xl font-extrabold text-emerald-400 drop-shadow-[0_10px_40px_rgba(16,185,129,0.6)] [text-shadow:0_0_24px_rgba(16,185,129,0.6)]">98%</div>
                    <div className="text-sm text-slate-400 mt-2">Segurança</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-1 relative flex justify-center">
              <div className="relative w-[300px] h-[600px] bg-slate-900 rounded-[3rem] border-8 border-slate-700 shadow-2xl overflow-hidden ring-1 ring-slate-700">
                {/* Mockup Screen */}
                <div className="absolute inset-0 bg-slate-950 flex flex-col">
                  {/* Mockup Header */}
                  <div className="h-14 bg-slate-900/80 backdrop-blur border-b border-slate-800 flex items-center justify-between px-4 pt-4 z-20">
                    <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center">
                       <Shield className="w-4 h-4 text-white" />
                    </div>
                    <div className="font-bold text-sm text-white">CrimeTracker</div>
                    <Bell className="w-5 h-5 text-slate-400" />
                  </div>
                  
                  {/* Mockup Map */}
                  <div className="flex-1 bg-slate-950 relative overflow-hidden">
                    {/* Dark Map Grid Background */}
                    <div className="absolute inset-0 opacity-30" 
                         style={{
                           backgroundImage: 'linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)',
                           backgroundSize: '40px 40px'
                         }}>
                    </div>
                    
                    {/* Map Roads (Simulated) */}
                    <svg className="absolute inset-0 w-full h-full opacity-60 pointer-events-none" stroke="currentColor">
                       <path d="M-10 100 Q 150 150 350 100" strokeWidth="25" className="text-slate-800" fill="none" />
                       <path d="M100 -10 L 100 700" strokeWidth="20" className="text-slate-800" fill="none" />
                       <path d="M-10 400 L 400 350" strokeWidth="18" className="text-slate-800" fill="none" />
                       <path d="M200 -10 L 250 700" strokeWidth="15" className="text-slate-800" fill="none" />
                       <path d="M-10 250 L 400 200" strokeWidth="15" className="text-slate-800" fill="none" />
                       {/* Lighter highlights for streets */}
                       <path d="M-10 100 Q 150 150 350 100" strokeWidth="2" className="text-slate-600" fill="none" />
                       <path d="M100 -10 L 100 700" strokeWidth="2" className="text-slate-600" fill="none" />
                       <path d="M-10 400 L 400 350" strokeWidth="2" className="text-slate-600" fill="none" />
                    </svg>

                    {/* Radar Scan Effect */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-500/5 to-transparent animate-scanline pointer-events-none"></div>

                    {/* Map Pins */}
                    <div className="absolute top-1/4 left-1/4 transform -translate-x-1/2 -translate-y-1/2">
                      <div className="relative">
                        <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-75"></div>
                        <div className="relative w-8 h-8 bg-red-600 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.6)] border border-red-400">
                          <Shield className="w-4 h-4 text-white" />
                        </div>
                      </div>
                    </div>
                    
                    <div className="absolute top-1/2 right-1/3 transform -translate-x-1/2 -translate-y-1/2">
                      <div className="relative">
                         <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center shadow-lg border border-slate-600">
                           <Eye className="w-4 h-4 text-slate-300" />
                         </div>
                      </div>
                    </div>

                    {/* Alert Card */}
                    <div className="absolute bottom-20 left-4 right-4 bg-slate-900/90 backdrop-blur p-3 rounded-xl shadow-lg border border-red-500/50">
                      <div className="flex items-start gap-3">
                        <div className="bg-red-500/20 p-2 rounded-full">
                          <Shield className="w-4 h-4 text-red-500" />
                        </div>
                        <div>
                          <h4 className="font-bold text-sm text-white">Atividade Suspeita</h4>
                          <p className="text-xs text-slate-400">Há 2 min • Rua das Flores</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Mockup Nav */}
                  <div className="h-16 bg-slate-900 border-t border-slate-800 grid grid-cols-5 items-center z-20 relative">
                    <div className="flex flex-col items-center gap-1 text-slate-400 hover:text-white transition-colors cursor-pointer">
                      <MapPin className="w-5 h-5" />
                      <span className="text-[10px] font-medium">Mapa</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 text-slate-500 hover:text-white transition-colors cursor-pointer">
                      <Users className="w-5 h-5" />
                      <span className="text-[10px]">Comunidade</span>
                    </div>
                    
                    {/* Espaço central para o botão flutuante */}
                    <div className="relative flex items-center justify-center">
                      <div className="absolute -top-12">
                        <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.5)] border-[6px] border-slate-900 cursor-pointer hover:scale-105 transition-transform">
                          <Plus className="w-8 h-8 text-white" strokeWidth={3} />
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-center gap-1 text-slate-500 hover:text-white transition-colors cursor-pointer">
                      <Bell className="w-5 h-5" />
                      <span className="text-[10px]">Alertas</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 text-slate-500 hover:text-white transition-colors cursor-pointer">
                      <Menu className="w-5 h-5" />
                      <span className="text-[10px]">Menu</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-20 bg-slate-900">
          <div className="container">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1 order-2 md:order-1">
                <div className="relative w-full max-w-md mx-auto aspect-square flex items-center justify-center bg-slate-800/50 rounded-full p-12 border border-slate-700">
                  <div className="absolute inset-0 rounded-full border border-slate-700 animate-[spin_10s_linear_infinite]"></div>
                  <Image
                    src="/logo-icon.png"
                    alt="CrimeTracker Icon"
                    width={300}
                    height={300}
                    className="w-full h-full object-contain opacity-90"
                  />
                </div>
              </div>
              <div className="flex-1 order-1 md:order-2 space-y-6">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-white">Sobre o CrimeTracker</h2>
                <p className="text-lg text-slate-400 leading-relaxed">
                  O CrimeTracker é um aplicativo criado para ajudar moradores a se manterem informados sobre a segurança
                  do bairro. Ele permite que qualquer pessoa registre ocorrências, envie alertas sobre situações suspeitas
                  e acompanhe o que está acontecendo ao redor em tempo real.
                </p>
                <p className="text-lg text-slate-400 leading-relaxed">
                  A comunidade se fortalece trocando informações e mantendo todos mais preparados. Juntos, transformamos
                  dados em proteção.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <div id="seguranca-privacidade" />
        <section id="funcionalidades" className="py-20 bg-slate-950">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4 text-white">Funcionalidades Principais</h2>
              <p className="text-slate-400">
                Ferramentas completas para monitoramento e comunicação eficiente entre vizinhos.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <FeatureCard
                icon={<Shield className="w-6 h-6" />}
                title="Relato de ocorrências"
                description="Registrar crimes ou situações suspeitas com descrição, tipo e localização aproximada."
              />
              <FeatureCard
                icon={<Users className="w-6 h-6" />}
                title="Feed comunitário"
                description="Publicações de alertas e avisos em um mural organizado, como uma rede social do bairro."
              />
              <FeatureCard
                icon={<Lock className="w-6 h-6" />}
                title="Grupos de bairro"
                description="Espaços privados onde vizinhos conversam e compartilham atualizações importantes."
              />
              <FeatureCard
                icon={<MapPin className="w-6 h-6" />}
                title="Mapa interativo"
                description="Pontos de incidente, áreas de maior risco, zonas de alerta e detalhes ao toque."
              />
              <FeatureCard
                icon={<Bell className="w-6 h-6" />}
                title="Notificações inteligentes"
                description="Alertas automáticos ao se aproximar de regiões com alta incidência de denúncias."
              />
              <FeatureCard
                icon={<Eye className="w-6 h-6" />}
                title="Denúncias anônimas"
                description="Garantia de privacidade no envio de ocorrências. Sua identidade sempre protegida."
              />
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="como-funciona" className="py-20 bg-slate-950">
          <div className="container">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-center mb-16 text-white">Como Funciona</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                "Baixe o app",
                "Crie sua conta",
                "Entre nos grupos do seu bairro",
                "Veja o mapa e o feed em tempo real",
                "Envie alertas quando necessário",
                "Ajude sua comunidade",
              ].map((step, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-lg hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-700">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-lg shadow-red-900/20">
                      {index + 1}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1 text-white">{step}</h3>
                    <p className="text-sm text-slate-400">
                      Passo simples e rápido para começar a usar o CrimeTracker.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-black text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
          <div className="container relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Por que usar o <span className="text-red-500">CrimeTracker</span>?
                </h2>
                <ul className="space-y-6">
                  <BenefitItem text="Conecta vizinhos em uma rede de proteção" />
                  <BenefitItem text="Aumenta a sensação de segurança local" />
                  <BenefitItem text="Facilita ações preventivas com dados reais" />
                  <BenefitItem text="Sistema de avisos instantâneos em tempo real" />
                  <BenefitItem text="Mapa inteligente que mostra onde ter cuidado" />
                </ul>
              </div>
              <div className="relative h-[400px] flex items-center justify-center">
                <div className="relative z-10 text-center p-8">
                  <div className="relative inline-block">
                    <Shield className="w-36 h-36 md:w-48 md:h-48 mx-auto mb-8 text-red-500" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold mb-3">Comunidade Protegida</h3>
                  <p className="text-slate-400 text-base md:text-lg">Junte-se a milhares de usuários ativos.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Highlight Section */}
        <section id="mapa" className="py-20 bg-slate-950 relative overflow-hidden">
          <div className="container relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4 text-white">Mapa Interativo em Tempo Real</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">
                Visualize ocorrências, áreas de risco e alertas da comunidade em um mapa dinâmico e fácil de usar.
              </p>
            </div>
            <div className="relative w-full md:max-w-5xl md:mx-auto aspect-[4/3] md:aspect-video bg-slate-900 rounded-xl shadow-2xl overflow-hidden border border-slate-800 group px-4 sm:px-6">
              {/* Simulated Map Interface */}
              <div className="absolute inset-0 bg-[#0f172a] flex items-center justify-center overflow-hidden">
                {/* Grid Lines */}
                <div className="absolute inset-0" 
                     style={{
                       backgroundImage: 'linear-gradient(#1e293b 1px, transparent 1px), linear-gradient(90deg, #1e293b 1px, transparent 1px)',
                       backgroundSize: '50px 50px'
                     }}>
                </div>
                
                {/* Map Roads/Paths (Abstract) */}
                <svg className="absolute inset-0 w-full h-full opacity-20" stroke="currentColor">
                   <path d="M0 300 Q 400 400 800 200 T 1200 300" strokeWidth="4" className="text-slate-500" fill="none" />
                   <path d="M300 0 L 300 800" strokeWidth="4" className="text-slate-500" fill="none" />
                   <path d="M800 0 L 800 800" strokeWidth="4" className="text-slate-500" fill="none" />
                   <circle cx="550" cy="300" r="100" strokeWidth="2" className="text-slate-600" fill="none" strokeDasharray="10 5" />
                </svg>

               

                {/* Map Elements */}
                <div className="absolute top-1/3 left-1/3">
                  <div className="group/pin relative">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-600 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.5)] cursor-pointer hover:scale-110 transition-transform z-20 relative border-2 border-white/10">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                      {/* Tooltip */}
                      <div className="absolute top-full sm:left-1/2 left-4 sm:-translate-x-1/2 mt-4 w-44 sm:w-56 max-w-[85vw] bg-slate-900/90 backdrop-blur border border-slate-700 p-4 rounded-lg shadow-2xl opacity-100 transition-opacity z-30">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-red-500 uppercase tracking-wider">Alerta Crítico</span>
                        <span className="text-[10px] text-slate-400">Agora</span>
                      </div>
                      <p className="font-bold text-white text-sm">Assalto à mão armada</p>
                      <p className="text-xs text-slate-400 mt-1">Av. Paulista, 1578</p>
                    </div>
                    {/* Pulse Ring */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 sm:w-32 sm:h-32 border border-red-500/50 rounded-full animate-pulse-ring z-10"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 sm:w-32 sm:h-32 bg-red-500/20 rounded-full animate-ping z-10"></div>
                  </div>
                </div>

                <div className="absolute bottom-1/3 right-1/4">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-orange-500 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform border-2 border-white/10">
                    <Eye className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                </div>

                <div className="absolute top-1/4 right-1/3">
                  <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center shadow-lg border border-slate-600">
                    <Users className="w-4 h-4 text-slate-300" />
                  </div>
                </div>

                {/* UI Overlay */}
                <div className="absolute top-6 left-6 bg-slate-900/90 backdrop-blur p-4 rounded-xl shadow-lg border border-slate-800">
                  <div className="flex items-center gap-3 text-sm font-medium text-slate-200 mb-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <span>Alta Periculosidade</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm font-medium text-slate-200">
                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                    <span>Atividade Suspeita</span>
                  </div>
                </div>
                
                <div className="absolute bottom-6 right-6 bg-slate-900/90 backdrop-blur px-4 py-2 rounded-full shadow-lg border border-slate-800 flex items-center gap-2">
                   <Radio className="w-4 h-4 text-green-500 animate-pulse" />
                   <span className="text-xs font-mono text-green-500">SISTEMA ONLINE • MONITORANDO</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-20 bg-slate-900">
          <div className="container max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-center mb-12 text-white">Perguntas Frequentes</h2>
            <Accordion type="single" collapsible className="w-full space-y-4">
              <AccordionItem value="item-1" className="border border-slate-800 rounded-lg bg-slate-950 px-4">
                <AccordionTrigger className="text-white hover:text-red-400 hover:no-underline">As denúncias são anônimas?</AccordionTrigger>
                <AccordionContent className="text-slate-400">
                  Sim, o CrimeTracker prioriza sua segurança. Você pode optar por realizar denúncias de forma totalmente
                  anônima, sem que seu nome ou perfil seja exibido para outros usuários.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2" className="border border-slate-800 rounded-lg bg-slate-950 px-4">
                <AccordionTrigger className="text-white hover:text-red-400 hover:no-underline">Como o mapa identifica áreas de risco?</AccordionTrigger>
                <AccordionContent className="text-slate-400">
                  O mapa utiliza os dados reportados pelos próprios usuários para criar mapas de calor e identificar
                  regiões com maior incidência de ocorrências recentes.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3" className="border border-slate-800 rounded-lg bg-slate-950 px-4">
                <AccordionTrigger className="text-white hover:text-red-400 hover:no-underline">O app é gratuito?</AccordionTrigger>
                <AccordionContent className="text-slate-400">
                  Sim, o CrimeTracker é gratuito para baixar e usar. Nossa missão é democratizar o acesso à informação
                  de segurança.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4" className="border border-slate-800 rounded-lg bg-slate-950 px-4">
                <AccordionTrigger className="text-white hover:text-red-400 hover:no-underline">Como os grupos de bairro funcionam?</AccordionTrigger>
                <AccordionContent className="text-slate-400">
                  Os grupos são baseados em localização. Ao confirmar seu endereço, você ganha acesso ao grupo exclusivo
                  da sua vizinhança para trocar informações relevantes.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-5" className="border border-slate-800 rounded-lg bg-slate-950 px-4">
                <AccordionTrigger className="text-white hover:text-red-400 hover:no-underline">As ocorrências são verificadas?</AccordionTrigger>
                <AccordionContent className="text-slate-400">
                  Utilizamos um sistema de reputação da comunidade e moderação para verificar a veracidade das
                  informações. Usuários com histórico positivo têm maior relevância.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-24 bg-slate-950 border-t border-slate-900">
          <div className="container text-center space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
              Participe da segurança do seu bairro.
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Baixe o CrimeTracker e faça parte de uma comunidade mais unida e preparada.
            </p>
            <div className="flex justify-center pt-4">
              <a href="#" className="inline-block">
                <Image src="/disponivel-google-play-badge.png" alt="Disponível no Google Play" width={160} height={40} className="object-contain" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black text-slate-400 py-12 border-t border-slate-900">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <Image
                src="/logo-white.png"
                alt="CrimeTracker Logo"
                width={180}
                height={40}
                className="h-8 w-auto object-contain mb-4"
              />
              <p className="text-sm max-w-xs text-slate-500">
                Conectando comunidades para um futuro mais seguro através da tecnologia e colaboração.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Privacidade
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Termos de Uso
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Cookies
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Contato</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Suporte
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-slate-600">© 2025 CrimeTracker. Todos os direitos reservados.</p>
            <div className="flex gap-4">
              {/* Social Icons */}
              <div className="w-8 h-8 bg-slate-900 rounded-full flex items-center justify-center hover:bg-slate-800 cursor-pointer transition-colors border border-slate-800">
                <span className="sr-only">Instagram</span>
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.63c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153A4.902 4.902 0 015.468 2.37c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.048 1.055-.058 1.37-.058 4.041v.08c0 2.597-.01 2.917-.058 3.96-.045.976-.207 1.505-.344 1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="w-8 h-8 bg-slate-900 rounded-full flex items-center justify-center hover:bg-slate-800 cursor-pointer transition-colors border border-slate-800">
                <span className="sr-only">Twitter</span>
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <Card className="bg-slate-900 border-slate-800 shadow-lg hover:shadow-2xl hover:shadow-red-900/10 transition-all duration-300 hover:-translate-y-1 group">
      <CardHeader>
        <div className="w-12 h-12 bg-slate-800 text-white rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-600 transition-colors duration-300">{icon}</div>
        <CardTitle className="text-xl text-white">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-slate-400">{description}</p>
      </CardContent>
    </Card>
  )
}

function BenefitItem({ text }: { text: string }) {
  return (
    <li className="flex items-center gap-3">
      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-600 flex items-center justify-center">
        <svg
          className="w-4 h-4 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <span className="text-lg">{text}</span>
    </li>
  )
}
