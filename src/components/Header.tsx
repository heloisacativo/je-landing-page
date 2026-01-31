import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-jupira-echo.jpeg";

const Header = () => {
  const navLinks = [
    { name: "Início", href: "#inicio" },
    { name: "Sobre", href: "#sobre" },
    { name: "Serviços", href: "#servicos" },
    { name: "Tecnologias", href: "#tecnologias" },
    { name: "Cases", href: "#cases" },
    { name: "Contato", href: "#contato" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#inicio" className="flex items-center gap-3 shrink-0">
            <img src={logo} alt="Jupira Echo" className="h-10 md:h-12 w-auto rounded-lg" />
          </a>

          {/* Navigation - always visible */}
          <nav className="flex items-center gap-2 md:gap-6 overflow-x-auto scrollbar-hide">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs md:text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200 whitespace-nowrap px-1"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4 shrink-0">
            <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
              Fale Conosco
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary">
              Começar Agora
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
