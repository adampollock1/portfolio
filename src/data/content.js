// Portfolio Content - Edit this file to customize your portfolio

export const personalInfo = {
  name: "Adam",
  title: "Software Engineer",
  tagline: "Passionate about creating intuitive and engaging user experiences. Specialize in transforming ideas into beautifully crafted products.",
  email: "hello@example.com",
  location: "San Francisco, CA",
  availability: "Available for freelance",
};

export const socialLinks = {
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",
  email: "mailto:hello@example.com",
};

export const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with real-time inventory management, payment processing, and admin dashboard.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    id: 2,
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates, team features, and integrations.",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    id: 3,
    title: "AI Content Generator",
    description: "An AI-powered content generation tool that helps create blog posts, social media content, and marketing copy.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
    tags: ["Python", "OpenAI", "FastAPI", "React"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    id: 4,
    title: "Real-time Chat Application",
    description: "A modern chat application with end-to-end encryption, file sharing, and video call capabilities.",
    image: "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=800&h=600&fit=crop",
    tags: ["Socket.io", "WebRTC", "React", "Express"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
  },
];

export const experiences = [
  {
    id: 1,
    company: "Tech Innovators Inc.",
    role: "Senior Software Engineer",
    period: "Jan 2022 - Present",
    description: "Led development of microservices architecture serving 1M+ users. Mentored junior developers and established coding standards across the team.",
    technologies: ["React", "Node.js", "AWS", "Docker"],
  },
  {
    id: 2,
    company: "Digital Solutions Co.",
    role: "Full Stack Developer",
    period: "Jun 2019 - Dec 2021",
    description: "Built and maintained multiple client-facing applications. Improved application performance by 40% through optimization techniques.",
    technologies: ["Vue.js", "Python", "PostgreSQL", "Redis"],
  },
  {
    id: 3,
    company: "StartUp Labs",
    role: "Junior Developer",
    period: "Mar 2017 - May 2019",
    description: "Developed features for the company's main product. Collaborated with designers to implement responsive UI components.",
    technologies: ["JavaScript", "HTML/CSS", "PHP", "MySQL"],
  },
];

export const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Python",
  "AWS",
  "Docker",
  "PostgreSQL",
  "MongoDB",
  "Git",
];

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];
