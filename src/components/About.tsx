import { Target, Eye, Heart, Shield } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Missão",
      description: "Transformar negócios através de soluções tecnológicas inovadoras, tornando a inteligência artificial acessível e impactante para empresas de todos os portes."
    },
    {
      icon: Eye,
      title: "Visão",
      description: "Ser referência em soluções de IA na América Latina, reconhecida pela excelência técnica, inovação constante e compromisso com resultados."
    },
    {
      icon: Heart,
      title: "Valores",
      description: "Inovação responsável, ética no uso de dados, transparência nas relações e foco absoluto no sucesso dos nossos clientes."
    },
    {
      icon: Shield,
      title: "Compromisso",
      description: "Uso responsável e ético da IA, garantindo segurança, privacidade e conformidade em todas as soluções desenvolvidas."
    }
  ];

  return (
    <section id="sobre" className="py-24 lg:py-32 relative">
      <div className="absolute top-0 left-0 w-72 h-72 bg-primary/10 rounded-full blur-[100px]" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Sobre nós</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
              Inovação com <span className="text-gradient">propósito</span> e responsabilidade
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              A Jupira Echo nasceu da visão de democratizar o acesso à inteligência artificial 
              e automação para empresas que buscam evolução constante. Com uma equipe multidisciplinar 
              de especialistas, desenvolvemos soluções que combinam tecnologia de ponta com 
              profundo entendimento de negócios.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Acreditamos que a tecnologia deve servir às pessoas e potencializar resultados, 
              sempre com ética, transparência e foco no impacto positivo.
            </p>
          </div>

          {/* Right - Values Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {values.map((item, index) => (
              <div
                key={index}
                className="glass-card p-6 rounded-2xl hover:border-primary/50 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
