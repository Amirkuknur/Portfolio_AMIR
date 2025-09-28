import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export const Projects = () => {
  const visibleElements = useScrollAnimation();
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with secure authentication, shopping cart, and payment gateway integration. Improved user engagement by 20% through responsive React.js UI.",
      technologies: ["Spring Boot", "React.js", "MySQL", "Spring Security", "JWT", "Stripe API"],
      highlights: ["Secure Payment Processing", "Role-based Authentication", "Responsive Design"],
      status: "completed",
      impact: "20% improved user engagement"
    },
    {
      title: "Hospital Management System",
      description: "Comprehensive healthcare solution serving 1000+ users with appointment scheduling, role-based access control, and automated billing system.",
      technologies: ["Spring Boot", "React.js", "MySQL", "JWT", "Payment Gateway"],
      highlights: ["1000+ Active Users", "Automated Notifications", "Multi-role Access"],
      status: "completed",
      impact: "Serves 1000+ healthcare users"
    },
    {
      title: "Cake Shop Management",
      description: "Order management system with admin dashboard, inventory tracking, and monthly sales reports. Features responsive Bootstrap UI and optimized database queries.",
      technologies: ["JSP", "Servlet", "MySQL", "Bootstrap", "Payment Gateway"],
      highlights: ["Admin Dashboard", "Sales Analytics", "Inventory Management"],
      status: "completed",
      impact: "Optimized query performance"
    },
    {
      title: "Microservices Architecture",
      description: "Built scalable microservices architecture with Spring Boot, improving system performance by 40% and reducing API response time by 25%.",
      technologies: ["Spring Boot", "Microservices", "REST APIs", "AWS", "Docker"],
      highlights: ["40% Performance Boost", "25% Faster APIs", "Cloud Deployment"],
      status: "ongoing",
      impact: "40% performance improvement"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-success/20 text-success border-success/30';
      case 'ongoing':
        return 'bg-warning/20 text-warning border-warning/30';
      default:
        return 'bg-muted/20 text-muted-foreground border-muted/30';
    }
  };

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Showcasing enterprise-grade applications that demonstrate my expertise in full-stack development.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8 scroll-animate" id="projects-grid">
          {projects.map((project, index) => (
            <Card key={index} className="bg-card border-border card-hover group" style={{ animationDelay: `${index * 0.1}s` }}>
              <CardHeader className="space-y-4">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <Badge className={getStatusColor(project.status)}>
                    {project.status}
                  </Badge>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-3 text-foreground">Key Highlights</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.highlights.map((highlight, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm border border-accent/20"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-3 text-foreground">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <Badge key={idx} variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="pt-4 border-t border-border">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-success">
                      ✨ {project.impact}
                    </span>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                        View Details
                      </Button>
                      <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                        Live Demo
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button 
            size="lg"
            variant="outline"
            className="border-accent text-accent hover:bg-accent hover:text-accent-foreground px-8"
          >
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};