export const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/amirkuknur",
      icon: "🐱"
    },
    {
      name: "LinkedIn", 
      href: "https://linkedin.com/in/amirkuknur",
      icon: "💼"
    },
    {
      name: "Email",
      href: "mailto:amirkuknur@gmail.com",
      icon: "📧"
    }
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold gradient-text mb-2">Amir Kuknur</h3>
            <p className="text-muted-foreground">
              Full Stack Java Developer crafting scalable solutions
            </p>
          </div>
          
          <div className="flex items-center gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
                aria-label={link.name}
              >
                <span className="text-lg">{link.icon}</span>
                <span className="hidden sm:inline">{link.name}</span>
              </a>
            ))}
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-sm">
            © {currentYear} Amir Kuknur. Built with React.js, TypeScript, and Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
};