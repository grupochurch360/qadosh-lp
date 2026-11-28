import { useState } from 'react';
import { 
  ArrowRight, 
  Check, 
  ChevronDown, 
  MessageCircle, 
  Sparkles, 
  Smartphone, 
  Globe, 
  Zap,
  TrendingUp,
  Cpu,
  Layers
} from 'lucide-react';

// Configure seu número do WhatsApp aqui (DDI + DDD + Número)
const WHATSAPP_NUMBER = "5511999999999";

const createWhatsAppLink = (message: string) => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

export default function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const plans = [
    {
      id: "pagina-de-vendas",
      title: "Página de Vendas",
      badge: "Alta Conversão",
      description: "Uma página estratégica, desenvolvida para apresentar sua oferta, despertar interesse e transformar visitantes em oportunidades de venda.",
      oldPrice: "1.999",
      price: "599",
      ctaText: "Quero minha página de vendas",
      popular: false,
      icon: Zap,
      features: [
        "Página exclusiva com design personalizado",
        "Layout responsivo para celular e computador",
        "Copywriting estratégico incluso",
        "Integração com WhatsApp",
        "Configuração básica de SEO",
        "Instalação de pixels de rastreamento"
      ],
      whatsappMsg: "Olá! Gostaria de contratar a Página de Vendas (R$ 599) para o meu negócio."
    },
    {
      id: "site-institucional",
      title: "Site Institucional",
      badge: "Mais Escolhido",
      description: "Uma presença digital completa para fortalecer sua marca, apresentar seus serviços e transmitir a credibilidade que seu negócio merece.",
      oldPrice: "2.999",
      price: "699",
      ctaText: "Quero meu site institucional",
      popular: true,
      icon: Globe,
      features: [
        "Site personalizado com até 5 páginas",
        "Layout responsivo para celular e computador",
        "Apresentação da empresa, serviços e portfólio",
        "Integração com WhatsApp",
        "Configuração básica de SEO",
        "Instalação de pixels de rastreamento"
      ],
      whatsappMsg: "Olá! Gostaria de contratar o Site Institucional (R$ 699) para a minha empresa."
    },
    {
      id: "aplicativo-mobile",
      title: "Aplicativo Mobile",
      badge: "Presença Direta",
      description: "Transforme seu site ou loja virtual em um aplicativo e leve sua marca diretamente para o celular dos seus clientes.",
      oldPrice: "4.999",
      price: "899",
      ctaText: "Quero meu aplicativo",
      popular: false,
      icon: Smartphone,
      features: [
        "Aplicativo para Android ou iOS",
        "Ícone e identidade visual da sua marca",
        "Sincronização automática com seu site ou loja",
        "Publicação na loja de aplicativos pela nossa conta",
        "Sem preocupação com taxas de publicação ou processos de envio",
        "Prévia do aplicativo em até 48 horas"
      ],
      whatsappMsg: "Olá! Gostaria de transformar meu site em um Aplicativo Mobile (R$ 899)."
    }
  ];

  const steps = [
    {
      num: "01",
      title: "Entendemos seu negócio",
      desc: "Conhecemos sua marca, seus objetivos e suas necessidades para desenvolver uma solução alinhada à sua estratégia."
    },
    {
      num: "02",
      title: "Transformamos estratégia em experiência",
      desc: "Desenvolvemos seu projeto unindo design, tecnologia e funcionalidade. Você recebe uma prévia para avaliação e aprovação."
    },
    {
      num: "03",
      title: "Colocamos seu projeto no ar",
      desc: "Cuidamos das configurações finais, dos testes e da publicação para que sua empresa esteja pronta para sua nova presença digital."
    }
  ];

  const faqs = [
    {
      q: "O pagamento é mensal?",
      a: "Não. Os valores apresentados são referentes ao desenvolvimento do projeto, sem mensalidade de desenvolvimento. Eventuais custos com serviços externos, como domínio e hospedagem, são separados."
    },
    {
      q: "Já tenho um site. Posso manter meu domínio?",
      a: "Sim. Podemos utilizar seu domínio atual e substituir seu antigo site por uma nova experiência digital."
    },
    {
      q: "Preciso contratar hospedagem?",
      a: "Seu site precisa de uma hospedagem para funcionar. Indicamos alternativas gratuitas ou pagas de acordo com as necessidades do seu projeto."
    },
    {
      q: "Preciso ter os textos e as imagens prontos?",
      a: "Você pode utilizar os materiais que já possui. Nosso plano de Página de Vendas inclui a criação da copy estratégica. Caso precise de materiais adicionais nos demais projetos, podemos incluir esse trabalho na proposta."
    },
    {
      q: "Em quanto tempo meu projeto fica pronto?",
      a: "O prazo de desenvolvimento varia conforme a complexidade do projeto e a disponibilidade dos materiais. Você recebe uma previsão de entrega antes de iniciarmos."
    },
    {
      q: "Preciso ter um site para contratar um aplicativo?",
      a: "Sim. Nosso serviço transforma um site ou loja virtual existente em um aplicativo para celular."
    },
    {
      q: "Preciso ter uma conta de desenvolvedor para publicar meu aplicativo?",
      a: "Não. Cuidamos do processo de publicação utilizando nossa própria conta de desenvolvedor, sem que você precise gerenciar as taxas de publicação."
    },
    {
      q: "Meu aplicativo precisa ser atualizado sempre que eu alterar meu site?",
      a: "Não. As alterações de conteúdo realizadas no seu site ou loja são refletidas automaticamente no aplicativo."
    }
  ];

  return (
    <div className="min-h-screen bg-black text-[#E8E8F0] selection:bg-[#842BDB] selection:text-white relative overflow-hidden">
      
      {/* REFRACTIVE LIQUID LIGHT SOURCES (Backdrop Orbs) */}
      <div className="absolute top-[-5%] left-[20%] w-[650px] h-[650px] rounded-full liquid-blob-1 pointer-events-none -z-10 animate-pulse" style={{ animationDuration: '8s' }}></div>
      <div className="absolute top-[28%] right-[5%] w-[600px] h-[600px] rounded-full liquid-blob-2 pointer-events-none -z-10"></div>
      <div className="absolute top-[48%] left-[2%] w-[550px] h-[550px] rounded-full liquid-blob-1 pointer-events-none -z-10"></div>
      <div className="absolute top-[72%] right-[15%] w-[700px] h-[700px] rounded-full liquid-blob-2 pointer-events-none -z-10"></div>
      <div className="absolute bottom-[5%] left-[25%] w-[600px] h-[600px] rounded-full liquid-blob-cyan pointer-events-none -z-10"></div>

      {/* HEADER / FLOATING LIQUID GLASS DOCK */}
      <header className="sticky top-0 z-50 liquid-glass-dock transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <img 
              src="/logo.png" 
              alt="Qadosh Agência" 
              className="h-9 sm:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          <nav className="hidden md:flex items-center gap-1.5 p-1.5 rounded-full liquid-glass-pill">
            <a href="#solucoes" className="px-4 py-1.5 rounded-full text-xs font-medium text-[#C0C3CC] hover:text-white hover:bg-white/10 transition-all">Soluções & Preços</a>
            <a href="#processo" className="px-4 py-1.5 rounded-full text-xs font-medium text-[#C0C3CC] hover:text-white hover:bg-white/10 transition-all">Como Funciona</a>
            <a href="#faq" className="px-4 py-1.5 rounded-full text-xs font-medium text-[#C0C3CC] hover:text-white hover:bg-white/10 transition-all">Dúvidas Frequentes</a>
          </nav>

          <a 
            href={createWhatsAppLink("Olá! Gostaria de conversar com a equipe da Qadosh sobre um projeto.")}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-button inline-flex items-center gap-2 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full"
          >
            <span>Comece seu projeto</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative z-10 pt-20 pb-24 md:pt-32 md:pb-36 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        {/* Liquid Glass Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full liquid-glass-pill text-xs sm:text-sm font-medium text-[#E8E8F0] mb-8">
          <span className="w-2 h-2 rounded-full bg-[#842BDB] shadow-[0_0_8px_#842BDB] animate-ping"></span>
          <Sparkles className="w-4 h-4 text-[#842BDB]" />
          <span>Design · Estratégia · Tecnologia</span>
        </div>

        {/* Headline Principal */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white max-w-5xl mx-auto leading-[1.1] mb-6">
          Criamos sites à altura do <span className="bg-gradient-to-r from-white via-[#E8E8F0] to-[#842BDB] bg-clip-text text-transparent">seu negócio.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-[#9395A1] max-w-3xl mx-auto leading-relaxed mb-10 font-normal">
          Design estratégico, tecnologia e experiência digital para posicionar sua marca, transmitir autoridade e transformar visitantes em potenciais clientes.
        </p>

        {/* Liquid Glass CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-16">
          <a
            href="#solucoes"
            className="liquid-button w-full sm:w-auto inline-flex items-center justify-center gap-3 text-white font-semibold text-base px-8 py-4 rounded-full"
          >
            <span>Comece seu projeto</span>
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href={createWhatsAppLink("Olá! Gostaria de tirar dúvidas sobre o desenvolvimento com a Qadosh.")}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass-button w-full sm:w-auto inline-flex items-center justify-center gap-2 text-[#E8E8F0] font-medium text-base px-6 py-4 rounded-full"
          >
            <MessageCircle className="w-5 h-5 text-[#842BDB]" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>

        {/* Destaque Visual / Liquid Glass Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6 text-left">
          <div className="liquid-glass p-5 rounded-[22px]">
            <div className="w-8 h-8 rounded-xl bg-[#842BDB]/15 text-[#842BDB] flex items-center justify-center mb-3">
              <Layers className="w-4 h-4" />
            </div>
            <p className="text-2xl font-bold text-white mb-1">100%</p>
            <p className="text-xs text-[#9395A1]">Design exclusivo e adaptado à sua marca</p>
          </div>
          <div className="liquid-glass p-5 rounded-[22px]">
            <div className="w-8 h-8 rounded-xl bg-[#842BDB]/15 text-[#842BDB] flex items-center justify-center mb-3">
              <Smartphone className="w-4 h-4" />
            </div>
            <p className="text-2xl font-bold text-white mb-1">Mobile First</p>
            <p className="text-xs text-[#9395A1]">Velocidade e fluidez em qualquer tela</p>
          </div>
          <div className="liquid-glass p-5 rounded-[22px]">
            <div className="w-8 h-8 rounded-xl bg-[#842BDB]/15 text-[#842BDB] flex items-center justify-center mb-3">
              <TrendingUp className="w-4 h-4" />
            </div>
            <p className="text-2xl font-bold text-white mb-1">SEO & Pixels</p>
            <p className="text-xs text-[#9395A1]">Estruturado para anúncios e busca</p>
          </div>
          <div className="liquid-glass p-5 rounded-[22px]">
            <div className="w-8 h-8 rounded-xl bg-[#842BDB]/15 text-[#842BDB] flex items-center justify-center mb-3">
              <Cpu className="w-4 h-4" />
            </div>
            <p className="text-2xl font-bold text-white mb-1">WhatsApp</p>
            <p className="text-xs text-[#9395A1]">Conversão direta com um clique</p>
          </div>
        </div>
      </section>

      {/* SEÇÃO DE PLANOS & OFERTAS */}
      <section id="solucoes" className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            O próximo nível da sua presença digital começa aqui.
          </h2>
          <p className="text-base sm:text-lg text-[#9395A1]">
            Escolha a solução ideal para o seu negócio. Design profissional, estratégia e tecnologia em cada projeto.
          </p>
        </div>

        {/* Grid de Planos Liquid Glass */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.id}
                className={`rounded-[30px] p-8 flex flex-col justify-between relative overflow-hidden ${
                  plan.popular 
                    ? 'liquid-glass-featured scale-100 md:-translate-y-2' 
                    : 'liquid-glass'
                }`}
              >
                {/* Specular Rim Sheen on top */}
                <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none"></div>

                {/* Badge de Destaque */}
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 liquid-button text-white text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full shadow-lg">
                    {plan.badge}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="p-3.5 rounded-2xl liquid-glass-pill text-[#842BDB]">
                      <Icon className="w-6 h-6" />
                    </span>
                    {!plan.popular && (
                      <span className="text-xs font-medium px-3 py-1 rounded-full liquid-glass-pill text-[#C0C3CC]">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2">{plan.title}</h3>
                  <p className="text-sm text-[#9395A1] min-h-[60px] leading-relaxed mb-6">
                    {plan.description}
                  </p>

                  {/* Preço com Ancoragem */}
                  <div className="py-5 my-2 border-y border-white/10 relative">
                    <span className="text-xs text-[#636772] uppercase tracking-wider block">
                      De <span className="line-through">R$ {plan.oldPrice}</span> por
                    </span>
                    <div className="flex items-baseline gap-1.5 mt-1">
                      <span className="text-lg font-semibold text-[#842BDB]">R$</span>
                      <span className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                        {plan.price}
                      </span>
                    </div>
                  </div>

                  {/* Lista de Recursos */}
                  <ul className="space-y-3.5 mt-6 mb-8 text-sm text-[#C0C3CC]">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#842BDB]/20 text-[#842BDB] border border-[#842BDB]/40 flex items-center justify-center mt-0.5">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </span>
                        <span className="leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Botão de Contratação */}
                <a
                  href={createWhatsAppLink(plan.whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-4 px-6 rounded-full font-semibold text-sm flex items-center justify-center gap-2 ${
                    plan.popular
                      ? 'liquid-button text-white'
                      : 'liquid-glass-button text-white'
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </div>

        {/* Nota Legal dos Planos */}
        <p className="text-xs text-[#636772] text-center max-w-3xl mx-auto mt-10 leading-relaxed italic">
          *Os valores são referentes ao desenvolvimento de cada projeto. Domínio e hospedagem não inclusos. Indicamos alternativas gratuitas de hospedagem conforme as necessidades e o volume de acessos do seu site. A publicação de aplicativos está sujeita aos prazos e à aprovação das respectivas lojas.*
        </p>
      </section>

      {/* SEÇÃO PROCESSO / COMO FUNCIONA */}
      <section id="processo" className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Da ideia ao digital. Sem complicações.
          </h2>
          <p className="text-base sm:text-lg text-[#9395A1]">
            Cuidamos de cada etapa para que você possa focar no que realmente importa: seu negócio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div 
              key={step.num}
              className="liquid-glass rounded-[28px] p-8 relative group overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
              <div className="text-4xl font-extrabold text-[#842BDB]/40 group-hover:text-[#842BDB] transition-colors mb-6 font-mono">
                {step.num}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-sm text-[#9395A1] leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SEÇÃO DE FAQ */}
      <section id="faq" className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-white/10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Dúvidas frequentes
          </h2>
          <p className="text-sm sm:text-base text-[#9395A1]">
            Respostas claras sobre prazos, funcionamento e entregáveis.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="liquid-glass rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full py-5 px-6 text-left flex items-center justify-between gap-4 font-semibold text-base sm:text-lg text-white hover:text-[#842BDB] transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#842BDB] flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-sm sm:text-base text-[#C0C3CC] leading-relaxed border-t border-white/10 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* CLOSING SECTION / FINAL CTA */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
        <div className="liquid-glass-featured rounded-[36px] p-10 sm:p-16 relative overflow-hidden">
          {/* Specular Top Line */}
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4 max-w-3xl mx-auto leading-tight">
            Sua empresa merece ser a primeira escolha.
          </h2>

          <p className="text-base sm:text-lg text-[#9395A1] max-w-2xl mx-auto mb-4 leading-relaxed">
            Construa uma presença digital que valoriza sua marca, transmite confiança e abre novas oportunidades para o seu negócio.
          </p>

          <p className="text-sm font-medium text-[#E8E8F0] mb-8">
            O próximo passo começa com uma conversa.
          </p>

          <div className="flex flex-col items-center justify-center gap-3">
            <a
              href={createWhatsAppLink("Olá! Quero dar o próximo passo e começar o projeto da minha empresa com a Qadosh.")}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-button inline-flex items-center gap-3 text-white font-semibold text-lg px-9 py-4 rounded-full"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Comece seu projeto</span>
            </a>
            <span className="text-xs text-[#9395A1] flex items-center gap-1.5">
              <span>Fale diretamente com nossa equipe pelo WhatsApp</span>
            </span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 py-12 px-4 sm:px-6 lg:px-8 border-t border-white/10 bg-black/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <img 
              src="/logo.png" 
              alt="Qadosh Agência" 
              className="h-8 w-auto object-contain"
            />
            <p className="text-xs text-[#636772] font-medium tracking-wide">
              Design. Estratégia. Tecnologia.
            </p>
          </div>

          <div className="flex items-center gap-6 text-xs text-[#9395A1]">
            <a href="#solucoes" className="hover:text-white transition-colors">Planos</a>
            <a href="#processo" className="hover:text-white transition-colors">Processo</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
            <a 
              href={createWhatsAppLink("Olá! Gostaria de falar com o suporte da Qadosh.")} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-white transition-colors"
            >
              WhatsApp
            </a>
          </div>

          <p className="text-xs text-[#636772]">
            © {new Date().getFullYear()} Qadosh Agência. Todos os direitos reservados.
          </p>
        </div>
      </footer>

      {/* BOTÃO FLUTUANTE DE WHATSAPP (Liquid Glass Pill) */}
      <a
        href={createWhatsAppLink("Olá! Vim pelo site da Qadosh e gostaria de mais informações.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full liquid-button text-white flex items-center justify-center group"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 ease-in-out text-xs font-semibold px-0 group-hover:px-2">
          Falar no WhatsApp
        </span>
      </a>
    </div>
  );
}
