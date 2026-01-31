import { Linkedin, Instagram, Github, Twitter } from "lucide-react";
import logo from "@/assets/logo-jupira-echo.jpeg";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = {
    empresa: [
      { name: "Sobre nós", href: "#sobre" },
      { name: "Serviços", href: "#servicos" },
      { name: "Cases", href: "#cases" },
      { name: "Contato", href: "#contato" }
    ],
    servicos: [
      { name: "Inteligência Artificial", href: "#servicos" },
      { name: "Machine Learning", href: "#servicos" },
      { name: "Automação", href: "#servicos" },
      { name: "Desenvolvimento Web", href: "#servicos" }
    ],
    legal: [
      { name: "Política de Privacidade", href: "#" },
      { name: "Termos de Uso", href: "#" },
      { name: "LGPD", href: "#" }
    ]
  };

  const socialLinks = [
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Twitter, href: "#", label: "Twitter" }
  ];

  return (
    <footer className="border-t border-border/50 bg-card/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="py-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <img src={logo} alt="Jupira Echo" className="h-14 w-auto rounded-lg mb-4" />
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
              De ideias a resultados — com inovação e propósito. 
              Transformamos negócios através de soluções inteligentes em IA e tecnologia.
            </p>
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-secondary/80 transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Empresa */}
          <div>
            <h4 className="font-semibold mb-4">Empresa</h4>
            <ul className="space-y-3">
              {links.empresa.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Serviços */}
          <div>
            <h4 className="font-semibold mb-4">Serviços</h4>
            <ul className="space-y-3">
              {links.servicos.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-3">
              {links.legal.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Jupira Echo. Todos os direitos reservados.
          </p>
          <p className="text-sm text-muted-foreground">
            Feito com 💙 no Brasil
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
