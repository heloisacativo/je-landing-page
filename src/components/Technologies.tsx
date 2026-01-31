import { Cloud, Database, Lock, Zap, Code2, Layers } from "lucide-react";

const Technologies = () => {
  const techCategories = [
    {
      icon: Brain,
      title: "Inteligência Artificial",
      techs: ["TensorFlow", "PyTorch", "OpenAI", "Hugging Face", "LangChain"]
    },
    {
      icon: Cloud,
      title: "Cloud Computing",
      techs: ["AWS", "Google Cloud", "Azure", "Vercel", "Railway"]
    },
    {
      icon: Database,
      title: "Big Data & Analytics",
      techs: ["Apache Spark", "Snowflake", "PostgreSQL", "MongoDB", "Redis"]
    },
    {
      icon: Code2,
      title: "Desenvolvimento",
      techs: ["Python", "TypeScript", "React", "Node.js", "FastAPI"]
    },
    {
      icon: Layers,
      title: "APIs & Integrações",
      techs: ["REST", "GraphQL", "gRPC", "Webhooks", "OAuth 2.0"]
    },
    {
      icon: Lock,
      title: "Segurança",
      techs: ["LGPD", "SOC 2", "Encryption", "WAF", "Zero Trust"]
    }
  ];

  return (
    <section id="tecnologias" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Tecnologias</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Stack <span className="text-gradient">moderno</span> e escalável
          </h2>
          <p className="text-muted-foreground text-lg">
            Utilizamos as tecnologias mais avançadas do mercado para construir soluções 
            robustas, seguras e preparadas para o futuro.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techCategories.map((category, index) => (
            <div
              key={index}
              className="glass-card p-6 rounded-2xl hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <category.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.techs.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 text-xs font-medium bg-secondary rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Floating tech indicators */}
        <div className="flex justify-center gap-8 mt-16">
          {[
            { icon: Zap, label: "Alta Performance" },
            { icon: Lock, label: "Segurança" },
            { icon: Cloud, label: "Cloud Native" }
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-2 text-muted-foreground">
              <item.icon className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Icon component for the tech categories
const Brain = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/>
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/>
  </svg>
);

export default Technologies;
