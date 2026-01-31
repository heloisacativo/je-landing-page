import { ArrowUpRight, TrendingUp, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const Cases = () => {
  const cases = [
    {
      category: "Varejo",
      title: "Sistema de Recomendação Inteligente",
      description: "Desenvolvemos um engine de recomendação baseado em IA que analisa comportamento de compra em tempo real, aumentando significativamente as vendas cruzadas.",
      metrics: [
        { icon: TrendingUp, value: "+45%", label: "Aumento em vendas" },
        { icon: Users, value: "2M+", label: "Usuários impactados" }
      ],
      tags: ["Machine Learning", "Big Data", "APIs"]
    },
    {
      category: "Financeiro",
      title: "Automação de Análise de Crédito",
      description: "Implementamos um sistema automatizado de análise de crédito usando ML, reduzindo drasticamente o tempo de aprovação mantendo a precisão.",
      metrics: [
        { icon: Clock, value: "-80%", label: "Tempo de análise" },
        { icon: TrendingUp, value: "99.2%", label: "Precisão" }
      ],
      tags: ["IA", "Automação", "Compliance"]
    },
    {
      category: "Saúde",
      title: "Chatbot de Triagem Médica",
      description: "Criamos um assistente virtual inteligente para triagem inicial de pacientes, otimizando o fluxo de atendimento em uma rede hospitalar.",
      metrics: [
        { icon: Users, value: "50k+", label: "Atendimentos/mês" },
        { icon: Clock, value: "-60%", label: "Tempo de espera" }
      ],
      tags: ["NLP", "Chatbot", "Healthcare"]
    }
  ];

  return (
    <section id="cases" className="py-24 lg:py-32 relative">
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-[100px]" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16">
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Cases de Sucesso</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4">
              Resultados que <span className="text-gradient">falam</span>
            </h2>
          </div>
          <p className="text-muted-foreground text-lg max-w-md mt-4 lg:mt-0">
            Conheça alguns projetos que desenvolvemos e os resultados alcançados para nossos clientes.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {cases.map((caseItem, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl overflow-hidden group hover:border-primary/50 transition-all duration-300 hover:glow-border"
            >
              <div className="p-8">
                <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                  {caseItem.category}
                </span>
                <h3 className="text-xl font-semibold mt-3 mb-4 group-hover:text-primary transition-colors">
                  {caseItem.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {caseItem.description}
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {caseItem.metrics.map((metric, idx) => (
                    <div key={idx} className="bg-secondary/50 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-1">
                        <metric.icon className="w-4 h-4 text-primary" />
                        <span className="text-xl font-bold text-gradient">{metric.value}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{metric.label}</span>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {caseItem.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 text-xs bg-primary/10 text-primary rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" className="border-border hover:border-primary/50 hover:bg-secondary">
            Ver todos os cases
            <ArrowUpRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Cases;
