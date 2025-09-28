import { Card, CardContent } from '@/components/ui/card';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export const About = () => {
  const visibleElements = useScrollAnimation();
  const highlights = [
    {
      icon: "🎓",
      title: "Education",
      description: "BCA from Shivaji University with 8.5 CGPA",
    },
    {
      icon: "🚀",
      title: "Innovation",
      description: "Built 5+ enterprise-grade applications",
    },
    {
      icon: "⚡",
      title: "Performance",
      description: "Improved system performance by 40%",
    },
    {
      icon: "🌐",
      title: "Full Stack",
      description: "End-to-end development expertise",
    },
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto scroll-animate" id="about-content">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Passionate developer who transforms complex business requirements into elegant, scalable solutions.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-foreground">
                My Journey
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                As a <span className="text-primary font-semibold">Full Stack Java Developer</span>, I specialize in building robust, scalable applications using modern technologies. My experience spans from developing secure authentication systems to optimizing database performance and deploying cloud-native solutions.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Currently working at <span className="text-accent font-semibold">Cognifyz Technologies</span>, where I've contributed to reducing API response times by 25% and implementing secure role-based access controls. My passion lies in creating efficient, user-centric solutions that solve real-world problems.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm">Spring Boot Expert</span>
                <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm">React.js</span>
                <span className="px-3 py-1 bg-success/20 text-success rounded-full text-sm">AWS Certified</span>
                <span className="px-3 py-1 bg-warning/20 text-warning rounded-full text-sm">Microservices</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 animate-slide-up">
              {highlights.map((item, index) => (
                <Card key={index} className="bg-card border-border card-hover group">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">{item.icon}</div>
                    <h4 className="font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};