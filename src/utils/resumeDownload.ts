// Generate and download resume PDF
export const generateResumePDF = () => {
  // Create a comprehensive resume content
  const resumeContent = `
AMIR KUKNUR
Full Stack Java Developer

📧 amirkuknur@gmail.com  |  📱 +91 9552646893
🌐 GitHub: github.com/amirkuknur  |  💼 LinkedIn: linkedin.com/in/amirkuknur

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PROFESSIONAL SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Full Stack Java Developer with expertise in Spring Boot, REST APIs, Microservices, and React.js. 
Delivered 5+ enterprise projects including E-Commerce and Hospital Management Systems with secure 
authentication (JWT, OAuth2) and payment integrations. Skilled in cloud deployment (AWS EC2, S3, RDS), 
database optimization, and Agile Scrum practices. Adept at collaborating in cross-functional teams, 
improving backend performance by up to 40%, and deploying scalable solutions.

TECHNICAL SKILLS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Programming Languages: Java 8/11, JavaScript (ES6+)
Backend: Spring Boot, Spring MVC, Spring Data JPA, Hibernate, REST APIs, Microservices, Spring Security, JWT, OAuth2
Frontend: React.js, HTML5, CSS3, Bootstrap, JavaScript ES6+
Databases: MySQL, MongoDB, SQL Server
Cloud & DevOps: AWS (EC2, S3, RDS), Docker, Maven, Git, GitHub, Jenkins (CI/CD)
Tools & Testing: IntelliJ IDEA, Postman, JUnit, API Testing, JIRA

WORK EXPERIENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Java Developer Intern (Remote) - Cognifyz Technologies
July 2025 – Present
• Developed 10+ RESTful services in Spring Boot, reducing API response time by 25%
• Implemented role-based access and secure authentication with Spring Security & JWT
• Collaborated in Agile sprints using JIRA; contributed to code reviews and documentation
• Assisted in integrating APIs across modules in a microservices architecture

Full-Stack Java Developer Intern (Remote) - AIVariant
November 2024 – February 2025
• Built scalable REST APIs handling CRUD operations with proper error handling
• Integrated Stripe and Razorpay, ensuring 99.9% secure payment processing
• Implemented JWT & Gmail OAuth, strengthening authentication security
• Optimized DB queries with Spring Data JPA, improving performance by 40%
• Deployed apps on AWS (EC2, S3, RDS) for testing and production environments

KEY PROJECTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

E-Commerce Platform
Technologies: Spring Boot, React.js, MySQL
• Developed full-stack e-commerce platform with user authentication, shopping cart, and payment gateway integration
• Secured user data with Spring Security & JWT authentication
• Designed responsive UI with React.js, improving user engagement by 20%

Hospital Management System
Technologies: Spring Boot, React.js, MySQL
• Developed appointment scheduling system for 1000+ users
• Implemented role-based access (Admin, Doctor, Patient) with JWT
• Integrated payment gateway for billing & automated notifications

Cake Shop Management System
Technologies: JSP, Servlet, MySQL
• Developed Order management system with admin dashboard and payment gateway integration
• Implemented database connection pooling and query optimization for improved performance
• Enabled admin reports for monthly sales and inventory tracking

EDUCATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Bachelor of Computer Applications (BCA)
Shivaji University, Kolhapur — April 2024 | CGPA: 8.5/10.0
August 2021 – April 2024

CERTIFICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Full Stack Java Developer Certification
Issued by ExcelR Institute – Completed 2025
• Comprehensive training in Java, Spring Boot, React.js, RESTful API Development, and Database Management
• Developed multiple end-to-end projects demonstrating real-world applications

LANGUAGES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

English | Hindi | Marathi | Kannada
`;

  // Create and download the file
  const blob = new Blob([resumeContent], { type: 'text/plain' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Amir_Kuknur_Resume.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};