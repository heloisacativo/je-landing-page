import { Brain, Cpu, Workflow, Globe, BarChart3, Link2 } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Brain,
      title: "Inteligência Artificial",
      description: "Soluções customizadas de IA para automação de processos, análise preditiva e sistemas inteligentes que transformam dados em decisões.",
      features: ["Chatbots & Assistentes", "Processamento de linguagem", "Visão computacional"]
    },
    {
      icon: Cpu,
      title: "Machine Learning",
      description: "Modelos de aprendizado de máquina que evoluem com seu negócio, identificando padrões e otimizando operações automaticamente.",
      features: ["Modelos preditivos", "Classificação de dados", "Sistemas de recomendação"]
    },
    {
      icon: Workflow,
      title: "Automação de Processos",
      description: "Automatize tarefas repetitivas e libere sua equipe para atividades estratégicas com RPA e workflows inteligentes.",
      features: ["RPA inteligente", "Workflows automatizados", "Integração de sistemas"]
    },
    {
      icon: Globe,
      title: "Desenvolvimento Web & Backend",
      description: "Aplicações web modernas, APIs robustas e arquiteturas escaláveis construídas com as melhores práticas do mercado.",
      features: ["APIs RESTful", "Microsserviços", "Cloud native"]
    },
    {
      icon: BarChart3,
      title: "Análise de Dados",
      description: "Transforme volumes massivos de dados em insights acionáveis com dashboards, relatórios e análises avançadas.",
      features: ["Business Intelligence", "Data pipelines", "Visualização de dados"]
    },
    {
      icon: Link2,
      title: "Integração de Sistemas",
      description: "Conecte plataformas, elimine silos de informação e crie um ecossistema digital unificado e eficiente.",
      features: ["APIs & Webhooks", "ETL & ELT", "Middleware"]
    }
  ];

  return (
    <section id="servicos" className="py-24 lg:py-32 relative">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-glow-secondary/10 rounded-full blur-[120px]" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Serviços</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Soluções que <span className="text-gradient">impulsionam</span> seu negócio
          </h2>
          <p className="text-muted-foreground text-lg">
            Oferecemos um portfólio completo de serviços em tecnologia e inteligência artificial, 
            adaptados às necessidades específicas de cada cliente.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="glass-card p-8 rounded-2xl hover:border-primary/50 transition-all duration-300 group hover:glow-border"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-glow-secondary/10 flex items-center justify-center mb-6 group-hover:from-primary/30 group-hover:to-glow-secondary/20 transition-all">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
