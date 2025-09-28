import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const Experience = () => {
  const experiences = [
    {
      title: "Java Developer Intern",
      company: "Cognifyz Technologies",
      period: "July 2025 – Present",
      type: "Remote",
      description: "Leading REST API development and microservices architecture implementation.",
      achievements: [
        "Developed 10+ RESTful services in Spring Boot",
        "Reduced API response time by 25%", 
        "Implemented secure authentication with Spring Security & JWT",
        "Collaborated in Agile sprints using JIRA",
        "Contributed to code reviews and technical documentation"
      ],
      technologies: ["Spring Boot", "REST APIs", "Spring Security", "JWT", "Microservices", "JIRA"],
      status: "current"
    },
    {
      title: "Full-Stack Java Developer Intern",
      company: "AIVariant",
      period: "Nov 2024 – Feb 2025",
      type: "Remote", 
      description: "Built scalable full-stack applications with secure payment processing and cloud deployment.",
      achievements: [
        "Built scalable REST APIs with proper error handling",
        "Integrated Stripe and Razorpay with 99.9% secure processing",
        "Implemented JWT & Gmail OAuth authentication",
        "Optimized database queries improving performance by 40%",
        "Deployed applications on AWS (EC2, S3, RDS)"
      ],
      technologies: ["Spring Boot", "React.js", "AWS", "Stripe", "Razorpay", "OAuth", "MySQL"],
      status: "completed"
    }
  ];

  const getStatusBadge = (status: string) => {
    if (status === 'current') {
      return <Badge className="bg-success/20 text-success border-success/30">Current</Badge>;
    }
    return <Badge className="bg-muted/20 text-muted-foreground border-muted/30">Completed</Badge>;
  };

  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Professional journey showcasing growth in enterprise-level development and modern technologies.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="bg-card border-border card-hover">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <CardTitle className="text-xl font-semibold text-foreground mb-2">
                      {exp.title}
                    </CardTitle>
                    <div className="flex items-center gap-3 text-accent font-medium">
                      <span>{exp.company}</span>
                      <span className="text-muted-foreground">•</span>
                      <span className="text-muted-foreground">{exp.type}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    {getStatusBadge(exp.status)}
                    <p className="text-sm text-muted-foreground mt-2">{exp.period}</p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-3 text-foreground">Key Achievements</h4>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                        <span className="text-accent mt-1.5">•</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-3 text-foreground">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, idx) => (
                      <Badge key={idx} variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Education Section */}
        <div className="max-w-4xl mx-auto mt-16">
          <h3 className="text-3xl font-bold text-center mb-8">
            <span className="gradient-text">Education</span>
          </h3>
          <Card className="bg-card border-border card-hover">
            <CardContent className="p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="text-xl font-semibold text-foreground mb-2">
                    Bachelor of Computer Applications (BCA)
                  </h4>
                  <p className="text-accent font-medium">Shivaji University, Kolhapur</p>
                </div>
                <div className="text-right">
                  <Badge className="bg-success/20 text-success border-success/30 mb-2">
                    8.5 CGPA
                  </Badge>
                  <p className="text-sm text-muted-foreground">August 2021 – April 2024</p>
                </div>
              </div>
              <p className="text-muted-foreground">
                Graduated with distinction, gaining strong foundation in computer science fundamentals, 
                programming languages, and software development methodologies.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};