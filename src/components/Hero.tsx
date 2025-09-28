import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { generateResumePDF } from '@/utils/resumeDownload';
import profileImage from '@/assets/profile.jpg';

export const Hero = () => {
  const visibleElements = useScrollAnimation();
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-gradient-hero opacity-5"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-success/20 rounded-full blur-xl animate-rotate"></div>
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8 animate-fade-in-up scroll-animate" id="hero-content">
            <div className="space-y-4">
              <p className="text-accent font-medium tracking-wide uppercase text-sm">
                Full Stack Java Developer
              </p>
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                Hi, I'm{' '}
                <span className="gradient-text">Amir Kuknur</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
                I craft scalable enterprise solutions with <span className="text-accent font-semibold">Spring Boot</span>, 
                <span className="text-primary font-semibold"> React.js</span>, and 
                <span className="text-warning font-semibold"> Cloud Technologies</span>. 
                Passionate about building secure, high-performance applications that make a difference.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg"
                onClick={() => scrollToSection('projects')}
                className="bg-primary hover:bg-primary/90 text-primary-foreground glow-effect px-8 py-6 text-lg hover:scale-105 transition-transform"
              >
                View My Work
              </Button>
              <Button 
                size="lg"
                variant="outline" 
                onClick={() => scrollToSection('contact')}
                className="border-accent text-accent hover:bg-accent hover:text-accent-foreground px-8 py-6 text-lg hover:scale-105 transition-transform"
              >
                Let's Connect
              </Button>
              <Button 
                size="lg"
                onClick={generateResumePDF}
                className="bg-success hover:bg-success/90 text-success-foreground px-8 py-6 text-lg hover:scale-105 transition-transform animate-shimmer"
              >
                📄 Download Resume
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border animate-slide-up">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">5+</div>
                <div className="text-sm text-muted-foreground">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">2+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-success">40%</div>
                <div className="text-sm text-muted-foreground">Performance Boost</div>
              </div>
            </div>
          </div>
          
          {/* Profile Image */}
          <div className="relative flex justify-center lg:justify-end animate-scale-in">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-primary rounded-2xl blur-2xl opacity-30 animate-pulse-slow"></div>
              <div className="relative bg-card rounded-2xl p-8 shadow-card">
                <img 
                  src={profileImage}
                  alt="Amir Kuknur - Full Stack Java Developer"
                  className="w-80 h-80 object-cover rounded-xl shadow-lg"
                />
                <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-semibold animate-bounce-slow">
                  Available for work
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};