import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export const Skills = () => {
  const visibleElements = useScrollAnimation();
  const skillCategories = [
    {
      title: "Backend Development",
      icon: "⚙️",
      skills: [
        { name: "Java 8/11", level: 95, color: "bg-primary" },
        { name: "Spring Boot", level: 90, color: "bg-success" },
        { name: "Spring Security", level: 85, color: "bg-success" },
        { name: "REST APIs", level: 90, color: "bg-primary" },
        { name: "Microservices", level: 80, color: "bg-accent" },
        { name: "Hibernate/JPA", level: 85, color: "bg-success" }
      ]
    },
    {
      title: "Frontend Development",
      icon: "🎨",
      skills: [
        { name: "React.js", level: 85, color: "bg-accent" },
        { name: "JavaScript ES6+", level: 90, color: "bg-warning" },
        { name: "HTML5/CSS3", level: 90, color: "bg-warning" },
        { name: "Bootstrap", level: 80, color: "bg-primary" },
        { name: "Responsive Design", level: 85, color: "bg-accent" }
      ]
    },
    {
      title: "Database & Cloud",
      icon: "☁️",
      skills: [
        { name: "MySQL", level: 90, color: "bg-primary" },
        { name: "MongoDB", level: 80, color: "bg-success" },
        { name: "AWS (EC2, S3, RDS)", level: 85, color: "bg-accent" },
        { name: "Docker", level: 75, color: "bg-accent" },
        { name: "SQL Server", level: 80, color: "bg-primary" }
      ]
    },
    {
      title: "DevOps & Tools",
      icon: "🛠️",
      skills: [
        { name: "Git/GitHub", level: 90, color: "bg-warning" },
        { name: "Maven", level: 85, color: "bg-primary" },
        { name: "IntelliJ IDEA", level: 95, color: "bg-success" },
        { name: "Postman", level: 90, color: "bg-accent" },
        { name: "JIRA", level: 80, color: "bg-primary" },
        { name: "JUnit Testing", level: 80, color: "bg-success" }
      ]
    }
  ];

  const certifications = [
    {
      title: "Full Stack Java Developer",
      issuer: "ExcelR Institute",
      year: "2025",
      description: "Comprehensive training in Java, Spring Boot, React.js, and Database Management"
    },
    {
      title: "AWS Solutions",
      issuer: "Cloud Experience",
      year: "2024", 
      description: "Hands-on experience with EC2, S3, RDS deployment"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Proficient in modern technologies with hands-on experience in enterprise-grade development.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8 mb-16 scroll-animate" id="skills-grid">
          {skillCategories.map((category, index) => (
            <Card key={index} className="bg-card border-border card-hover group" style={{ animationDelay: `${index * 0.1}s` }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-foreground group-hover:text-primary transition-colors">
                  <span className="text-2xl group-hover:scale-110 transition-transform">{category.icon}</span>
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {category.skills.map((skill, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-foreground">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <Progress 
                      value={skill.level} 
                      className="h-2"
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Certifications */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-8">
            <span className="gradient-text">Certifications</span>
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="bg-card border-border card-hover">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-semibold text-lg text-foreground mb-1">{cert.title}</h4>
                      <p className="text-accent font-medium">{cert.issuer}</p>
                    </div>
                    <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-medium">
                      {cert.year}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm">{cert.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};