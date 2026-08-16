import React, { useState } from 'react';
import { 
  BarChart3, 
  ShieldCheck, 
  GraduationCap, 
  Cpu, 
  Gavel, 
  Settings, 
  HeartHandshake, 
  Calendar,
  CheckCircle2,
  Menu,
  X
} from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  return (
    <nav className="bg-surface-container-lowest sticky top-0 z-50 border-b border-outline-variant">
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
        <div className="flex items-center gap-3">
          <img alt="cub9 logo" className="w-10 h-10 object-contain" src="https://lh3.googleusercontent.com/aida/AP1WRLsqH_mhyVY4WJaEzAQ_IlOII7bol7OYfiLNxaurRwES6MzJWw9u5PshhA7FGC6hBZZt_ZEbEMXj5_bYbCxIzU9Vf8gbwNYO7LSgLRnzvBEHY-VybOEN2ZhRgiyiqhaxu0XrVZzl-WrubKJ3qMAprd89sCrgAJCHmv3_Y8acfx4VdyZhR9dSw3SxsxP119hgUGvwErtlKmMglwCIw_L2sxEMQViV-aboFAFNGvWfH3NfNDgU0qe4p0gIuAM" />
          <span className="text-headline-md font-black text-primary">cub9</span>
        </div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a className="text-secondary font-bold border-b-2 border-secondary text-label-md py-1" href="#solucoes">Soluções</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors text-label-md py-1" href="#metodologia">Metodologia</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors text-label-md py-1" href="#treinamentos">Treinamentos</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors text-label-md py-1" href="#contato">Contato</a>
        </div>
        
        <button className="hidden md:block bg-secondary-container text-on-secondary-container px-6 py-2.5 font-bold text-label-md rounded hover:bg-secondary transition-all active:scale-95">
          Solicitar Atendimento
        </button>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-primary p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-surface-container-lowest border-b border-outline-variant px-margin-mobile py-4 space-y-4 shadow-lg absolute w-full left-0">
          <a className="block text-secondary font-bold text-label-md" href="#solucoes" onClick={() => setIsMenuOpen(false)}>Soluções</a>
          <a className="block text-on-surface-variant text-label-md" href="#metodologia" onClick={() => setIsMenuOpen(false)}>Metodologia</a>
          <a className="block text-on-surface-variant text-label-md" href="#treinamentos" onClick={() => setIsMenuOpen(false)}>Treinamentos</a>
          <a className="block text-on-surface-variant text-label-md" href="#contato" onClick={() => setIsMenuOpen(false)}>Contato</a>
          <button className="w-full bg-secondary-container text-on-secondary-container px-6 py-3 font-bold text-label-md rounded mt-4">
            Solicitar Atendimento
          </button>
        </div>
      )}
    </nav>
  );
};

const HeroSection = () => (
  <section className="relative pattern-bg overflow-hidden pt-20 pb-32">
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div className="space-y-8 relative z-10">
        <span className="inline-block px-4 py-1.5 bg-surface-container-high text-primary font-label-sm uppercase tracking-wider rounded-full">GovTech de Alta Performance</span>
        <h1 className="text-display-lg-mobile md:text-display-lg text-primary font-bold leading-tight">Consultoria &amp; Assessoria em Inteligência Educacional para Municípios.</h1>
        <p className="text-body-lg text-on-surface-variant max-w-xl">Dados reais, automação de processos, capacitação de equipes e respaldo técnico contínuo para elevar o nível da gestão pública de ensino.</p>
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <button className="bg-secondary-container text-on-secondary-container px-8 py-4 font-bold text-body-md rounded shadow-lg hover:bg-secondary hover:text-white transition-all active:scale-95">Agendar Reunião Técnica</button>
          <button className="border-2 border-primary text-primary px-8 py-4 font-bold text-body-md rounded hover:bg-primary hover:text-white transition-all active:scale-95">Conhecer Nossas Soluções</button>
        </div>
      </div>
      <div className="relative group">
        <div className="absolute -inset-4 bg-primary/5 rounded-xl blur-2xl group-hover:bg-primary/10 transition-all"></div>
        <div className="relative glass-card rounded-xl p-4 shadow-2xl overflow-hidden border-outline-variant">
          <div className="flex items-center justify-between mb-4 px-2 border-b border-outline-variant pb-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <span className="text-label-sm text-outline">Painel Administrativo v4.0</span>
          </div>
          <img alt="Dashboard Mockup" className="w-full h-auto rounded shadow-inner" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDifXcjR0yuLK3mA0UfLu8i1gg5VFlGDyUsvt2EUOUfg7z7JaXS9XXV98oaQkI9jN6DXIDqsVtGIxbSPYDk5yR4k54i7vD233EFuBkeHHgTRzgsdJpQcUThzL0W58XPdSRCUHTBYS_i2l5wfi8hXB5yZsXkgZFkz0XM-87LTrcT12VfjOarWszPdcTD79pjOzUFDLyGixT_3s6apix4RM2orpN42ooEh6d4Ec6a38q8CRsw_8aL5-mSoF8rM-mMqT_k057v6s5Mp4I" />
        </div>
      </div>
    </div>
  </section>
);

const InstitutionalSection = () => (
  <section id="metodologia" className="py-24 bg-surface-container-lowest relative overflow-hidden">
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
      <div className="md:col-span-5">
        <div className="aspect-square bg-primary-container rounded-xl flex items-center justify-center p-12 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)', backgroundSize: '10px 10px' }}></div>
          <div className="relative z-10 text-center">
            <span className="text-display-lg font-black block leading-none">C9</span>
            <p className="font-label-md text-secondary-fixed-dim mt-2 tracking-widest uppercase">Intelligence Core</p>
          </div>
        </div>
      </div>
      <div className="md:col-span-7 space-y-6">
        <h2 className="text-headline-lg text-primary">Inovação, Capacitação e Rigor Técnico a Serviço da Gestão Pública</h2>
        <div className="space-y-4">
          <p className="text-body-lg text-on-surface-variant leading-relaxed">A CUB9 é uma organização especializada em estruturar a inteligência de dados e a segurança normativa das Secretarias Municipais de Educação. Atuamos como um braço técnico estratégico, transformando fluxos complexos em operações eficientes, transparentes e totalmente alinhadas às exigências dos órgãos de controle.</p>
          <p className="text-body-lg text-on-surface-variant leading-relaxed">Não entregamos relatórios passivos; implementamos metodologias ativas que capacitam os quadros municipais e utilizam tecnologia de ponta para garantir que cada decisão do gestor seja fundamentada em evidências sólidas e conformidade legal absoluta.</p>
        </div>
      </div>
    </div>
  </section>
);

const SolutionsMatrix = () => (
  <section id="solucoes" className="py-24 pattern-bg">
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-headline-lg text-primary">Matriz de Soluções</h2>
        <p className="text-on-surface-variant max-w-2xl mx-auto">Nossos 4 pilares de atuação cobrem do planejamento estratégico à inovação tecnológica.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-8 rounded-lg border border-outline-variant shadow-sm hover:shadow-xl transition-all relative overflow-hidden group">
          <div className="w-12 h-12 bg-surface-container flex items-center justify-center rounded mb-6 group-hover:bg-primary transition-colors">
            <BarChart3 className="text-primary group-hover:text-white" size={24} />
          </div>
          <h3 className="text-headline-md font-bold text-primary mb-3">Consultoria Estratégica &amp; Diagnóstico de Rede</h3>
          <p className="text-body-md text-on-surface-variant">Mapeamento situacional, revisão do PME e projeções estatísticas de demanda escolar.</p>
          <div className="cube-wireframe"><svg className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="0.5" viewBox="0 0 24 24"><path d="M12 2L2 7L12 12L22 7L12 2Z"></path><path d="M2 17L12 22L22 17"></path><path d="M2 12L12 17L22 12"></path></svg></div>
        </div>
        <div className="bg-white p-8 rounded-lg border border-outline-variant shadow-sm hover:shadow-xl transition-all relative overflow-hidden group">
          <div className="w-12 h-12 bg-surface-container flex items-center justify-center rounded mb-6 group-hover:bg-primary transition-colors">
            <ShieldCheck className="text-primary group-hover:text-white" size={24} />
          </div>
          <h3 className="text-headline-md font-bold text-primary mb-3">Assessoria Técnica &amp; Suporte Continuado</h3>
          <p className="text-body-md text-on-surface-variant">Habilitação e suporte em SIMEC, PAR, PDDE, Censo Escolar, FUNDEB VAAR e prestação de contas, com padronização de processos e rotinas administrativas.</p>
          <div className="cube-wireframe"><svg className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="0.5" viewBox="0 0 24 24"><path d="M12 2L2 7L12 12L22 7L12 2Z"></path><path d="M2 17L12 22L22 17"></path><path d="M2 12L12 17L22 12"></path></svg></div>
        </div>
        <div className="bg-white p-8 rounded-lg border-2 border-secondary/20 shadow-lg hover:shadow-xl transition-all relative overflow-hidden group">
          <div className="absolute top-0 right-0 bg-secondary text-white text-[10px] font-bold px-3 py-1 uppercase tracking-tighter">Novo</div>
          <div className="w-12 h-12 bg-secondary-container/20 flex items-center justify-center rounded mb-6 group-hover:bg-secondary transition-colors">
            <GraduationCap className="text-secondary group-hover:text-white" size={24} />
          </div>
          <h3 className="text-headline-md font-bold text-primary mb-3">Treinamentos &amp; Capacitação de Quadros</h3>
          <p className="text-body-md text-on-surface-variant">Formação de gestores e equipe técnica em sistemas federais, gestão de PNE, letramento digital e uso prático de IA na educação.</p>
          <div className="cube-wireframe"><svg className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="0.5" viewBox="0 0 24 24"><path d="M12 2L2 7L12 12L22 7L12 2Z"></path><path d="M2 17L12 22L22 17"></path><path d="M2 12L12 17L22 12"></path></svg></div>
        </div>
        <div className="bg-white p-8 rounded-lg border border-outline-variant shadow-sm hover:shadow-xl transition-all relative overflow-hidden group">
          <div className="w-12 h-12 bg-surface-container flex items-center justify-center rounded mb-6 group-hover:bg-primary transition-colors">
            <Cpu className="text-primary group-hover:text-white" size={24} />
          </div>
          <h3 className="text-headline-md font-bold text-primary mb-3">Inteligência Artificial &amp; Tecnologia Sob Medida</h3>
          <p className="text-body-md text-on-surface-variant">Automação de fluxos, Assistente Normativo IA, sistemas customizados e calculadoras de conformidade.</p>
          <div className="cube-wireframe"><svg className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="0.5" viewBox="0 0 24 24"><path d="M12 2L2 7L12 12L22 7L12 2Z"></path><path d="M2 17L12 22L22 17"></path><path d="M2 12L12 17L22 12"></path></svg></div>
        </div>
      </div>
    </div>
  </section>
);

const Differentials = () => (
  <section className="py-24">
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
      <h2 className="text-headline-lg text-primary text-center mb-16">Diferenciais Competitivos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="text-center space-y-4">
          <div className="text-secondary mb-4 flex justify-center">
            <Gavel size={48} />
          </div>
          <h3 className="text-headline-md text-primary font-bold">Respaldo e Segurança Normativa</h3>
          <p className="text-on-surface-variant text-body-md">Todas as ferramentas e orientações são baseadas no rigor técnico da legislação educacional vigente.</p>
        </div>
        <div className="text-center space-y-4">
          <div className="text-secondary mb-4 flex justify-center">
            <BarChart3 size={48} />
          </div>
          <h3 className="text-headline-md text-primary font-bold">Decisões Baseadas em Evidências</h3>
          <p className="text-on-surface-variant text-body-md">Substituímos o "achismo" por dados precisos que orientam investimentos e alocação de recursos.</p>
        </div>
        <div className="text-center space-y-4">
          <div className="text-secondary mb-4 flex justify-center">
            <Settings size={48} />
          </div>
          <h3 className="text-headline-md text-primary font-bold">Legado e Autonomia</h3>
          <p className="text-on-surface-variant text-body-md">Nosso foco é capacitar sua equipe para que o município mantenha a excelência de forma independente.</p>
        </div>
        <div className="text-center space-y-4">
          <div className="text-secondary mb-4 flex justify-center">
            <HeartHandshake size={48} />
          </div>
          <h3 className="text-headline-md text-primary font-bold">Acompanhamento Lado a Lado</h3>
          <p className="text-on-surface-variant text-body-md">Não somos apenas prestadores; somos parceiros estratégicos presentes no cotidiano da gestão.</p>
        </div>
      </div>
    </div>
  </section>
);

const CalculatorSection = () => {
  const [date, setDate] = useState('');
  const [result, setResult] = useState('Aguardando dados para processamento...');

  const handleCalculate = () => {
    if (!date) {
      setResult('Por favor, insira uma data válida.');
      return;
    }
    // Lógica fictícia para demonstrar a reatividade
    setResult(`Com base na data ${date}, o aluno está apto para o Ensino Fundamental I (1º Ano).`);
  };

  return (
    <section className="py-24 bg-surface-container-low relative overflow-hidden">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <span className="inline-block px-3 py-1 bg-primary/5 text-primary font-label-sm uppercase tracking-widest rounded">Tecnologia que funciona</span>
            <h2 className="text-display-lg-mobile md:text-headline-lg text-primary font-bold">Teste nossa Calculadora de etapa escolar</h2>
            <p className="text-body-lg text-on-surface-variant">Uma ferramenta prática desenvolvida para padronizar a enturmação de alunos com base na data de corte e regras do ano-base. Elimine erros manuais e garanta conformidade legal instantânea.</p>
          </div>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-on-surface-variant">
              <CheckCircle2 className="text-secondary" size={20} />
              <span className="text-body-md">Conformidade com normas nacionais e estaduais</span>
            </li>
            <li className="flex items-center gap-3 text-on-surface-variant">
              <CheckCircle2 className="text-secondary" size={20} />
              <span className="text-body-md">Eliminação de erros manuais em matrículas</span>
            </li>
          </ul>
          <div className="pt-4">
            <button className="bg-secondary-container text-on-secondary-container px-8 py-4 font-bold text-body-md rounded shadow-lg hover:bg-secondary hover:text-white transition-all active:scale-95">Acessar Simulador Completo</button>
          </div>
        </div>
        <div className="relative">
          <div className="bg-white p-8 rounded-xl shadow-xl border border-outline-variant">
            <div className="flex items-center gap-2 mb-6">
              <Calendar className="text-primary" size={28} />
              <h3 className="text-headline-md text-primary font-bold">Simulador Online <span className="text-label-sm font-normal text-outline">(Versão Demonstrativa)</span></h3>
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-label-md font-bold text-primary">Data de nascimento</label>
                <input 
                  type="text"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full p-3 rounded border border-outline-variant bg-surface focus:ring-2 focus:ring-primary outline-none" 
                  placeholder="DD/MM/AAAA" 
                />
              </div>
              <button 
                onClick={handleCalculate}
                className="w-full bg-primary-container text-white py-4 font-bold text-body-md rounded hover:bg-primary transition-all active:scale-95"
              >
                Calcular Etapa
              </button>
              <div className="p-6 border-2 border-dashed border-outline-variant rounded-lg text-center">
                <p className="text-on-surface-variant text-label-md italic">{result}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const CTAForm = () => (
  <section id="contato" className="bg-primary-container relative py-24 overflow-hidden">
    <div className="absolute inset-0 opacity-20 pointer-events-none">
      <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
    </div>
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10 flex flex-col lg:flex-row items-center gap-16">
      <div className="lg:w-1/2 text-white space-y-6">
        <h2 className="text-display-lg-mobile md:text-display-lg font-bold leading-tight">Pronto para modernizar sua rede de ensino?</h2>
        <p className="text-on-primary-container text-body-lg">Solicite uma avaliação preliminar sem custo sobre a situação do seu município no SIMEC/PAR e veja como nossa equipe técnica pode apoiar sua gestão.</p>
      </div>
      <div className="lg:w-1/2 w-full">
        <div className="bg-white p-10 rounded-xl shadow-2xl">
          <form className="grid grid-cols-1 gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-label-md font-bold text-primary">Nome Completo</label>
                <input className="w-full p-3 rounded border border-outline-variant bg-surface focus:ring-2 focus:ring-primary outline-none" placeholder="Seu nome" type="text" />
              </div>
              <div className="space-y-2">
                <label className="text-label-md font-bold text-primary">Município / Cargo</label>
                <input className="w-full p-3 rounded border border-outline-variant bg-surface focus:ring-2 focus:ring-primary outline-none" placeholder="Ex: São Paulo / Secretário" type="text" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-label-md font-bold text-primary">E-mail Corporativo ou WhatsApp</label>
              <input className="w-full p-3 rounded border border-outline-variant bg-surface focus:ring-2 focus:ring-primary outline-none" placeholder="contato@municipio.gov.br" type="text" />
            </div>
            <button className="w-full bg-secondary-container text-on-secondary-container py-5 font-bold text-headline-md rounded hover:bg-secondary hover:text-white shadow-lg active:scale-95 transition-all" type="submit">Agendar Reunião Técnica</button>
            <p className="text-center text-label-sm text-outline">Garantimos a privacidade dos seus dados conforme a LGPD.</p>
          </form>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-primary-container border-t border-white/5">
    <div className="w-full px-margin-mobile md:px-margin-desktop py-12 flex flex-col md:flex-row justify-between items-center max-w-container-max mx-auto">
      <div className="mb-8 md:mb-0">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-headline-md font-black text-on-primary-fixed">cub9</span>
          <span className="text-on-primary-fixed/40">|</span>
          <span className="text-on-primary-fixed-variant text-label-sm font-bold">Inteligência Educacional</span>
        </div>
        <p className="text-on-primary-container/80 text-label-sm">© 2024 cub9 | Inteligência Educacional. Todos os direitos reservados.</p>
      </div>
      <div className="flex flex-wrap justify-center gap-8">
        <a className="text-on-primary-container/80 hover:text-secondary-fixed transition-colors text-label-sm outline-none rounded p-1" href="#">Privacidade</a>
        <a className="text-on-primary-container/80 hover:text-secondary-fixed transition-colors text-label-sm outline-none rounded p-1" href="#">Termos de Uso</a>
        <a className="text-on-primary-container/80 hover:text-secondary-fixed transition-colors text-label-sm outline-none rounded p-1" href="#contato">Contato</a>
      </div>
    </div>
  </footer>
);

export default function LandingPage() {
  return (
    <div className="antialiased text-on-surface selection:bg-secondary-fixed">
      <Header />
      <main>
        <HeroSection />
        <InstitutionalSection />
        <SolutionsMatrix />
        <Differentials />
        <CalculatorSection />
        <CTAForm />
      </main>
      <Footer />
    </div>
  );
}
