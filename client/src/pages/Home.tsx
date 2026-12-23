import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Github, Linkedin, Mail, ExternalLink, Award, BookOpen, Code2, Briefcase, X, ArrowRight, MapPin, Users, Facebook, Instagram, Menu, FileText } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

/**
 * Design: Premium cream
 * - Warm ivory surfaces, espresso ink (#2f2622), antique-gold accent (#9a6b2f)
 * - Playfair Display headings over Inter body text
 * - Hero portrait in an arched frame with floating badges
 */

const openDialog = (el: HTMLDialogElement | null) => {
  if (el && !el.open) el.showModal();
};

function VerifyLink({ href, code, children }: { href: string; code?: string; children: string }) {
  return (
    <div className="mt-4">
      <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-accent font-semibold hover:underline underline-offset-4">
        {children} <ExternalLink className="w-4 h-4" />
      </a>
      {code && <p className="text-sm text-muted-foreground mt-1 break-all">Validation number: {code}</p>}
    </div>
  );
}

export default function Home() {
  const [selectedCertificate, setSelectedCertificate] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  // Certificate cards open a modal: make them keyboard- and screen-reader-operable too.
  const openCertificate = (id: string, label: string) => ({
    role: "button" as const,
    tabIndex: 0,
    "aria-label": `View ${label} certificate`,
    onClick: () => setSelectedCertificate(id),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setSelectedCertificate(id);
      }
    },
  });

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const projects = [
    {
      title: "Hotel Booking Web App",
      description: "A full stack project using the MVC framework. Web application designed to streamline the process of listing and reviewing hotels. Users can explore various hotel listings, leave reviews, and interact with other users.",
      tech: ["Node.js", "Express.js", "MongoDB", "Passport.js"],
      link: "https://hotelhub-86n8.onrender.com/listings",
      github: "https://github.com/anilbk10/HotelHub-",
      icon: Briefcase,
      image: "/images/projects/hotelhub.webp",
      imageAlt: "Hotel listings with photos and prices per night",
    },
    {
      title: "Nepal Forms Assistant",
      description: "A Chrome extension that automates the filling of Nepali government forms by utilizing stored user data. Leverages JavaScript, HTML/CSS, and Bootstrap for the frontend, with Flask backend supporting form detection and bilingual support.",
      tech: ["JavaScript", "Chrome API", "Flask", "Bootstrap"],
      link: "https://github.com/anilbk10/ease_form",
      github: "https://github.com/anilbk10/ease_form",
      icon: Code2,
      image: "/images/projects/nepal-forms.webp",
      imageAlt: "Nepal Forms Assistant banner with a helper robot and a form",
      imagePosition: "object-center",
    },
        {
      title: "AWS Solutions Architect Practice Exam",
      description: "A React-based quiz application designed to help users practice for the AWS Certified Solutions Architect – Associate exam. Features AWS Solutions Architect–style practice questions with a clean, earthy theme for a comfortable learning experience. Perfect for self-study and exam revision.",
      tech: ["React", "Vite", "JavaScript"],
      link: "https://anilbk10.github.io/Solutions-Architect-Practice-Exam/",
      github: "https://github.com/anilbk10/Solutions-Architect-Practice-Exam",
      icon: Award,
      image: "/images/projects/aws-practice-exam.webp",
      imageAlt: "Practice exam showing a question with multiple-choice answers",
    },
    {
      title: "IMS System",
      description: "Inventory Management System built with modern technologies. A comprehensive solution for managing inventory operations efficiently with a user-friendly interface.",
      tech: ["MERN Stack", "React", "Node.js", "MongoDB"],
      github: "https://github.com/anilbk10",
      icon: Briefcase,
    },

  ];

  const otherProjects = [
    { name: "BST visualizer", icon: "🌳" },
    { name: "Path Finder", icon: "🗺️" },
    { name: "Music Player", icon: "🎵" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="text-2xl font-semibold font-display text-primary">Anil <span className="italic text-accent">BK</span></div>
          <div className="hidden md:flex gap-8">
            <button onClick={() => scrollToSection("about")} className="text-sm font-medium hover:text-accent transition-colors">About</button>
            <button onClick={() => scrollToSection("experience")} className="text-sm font-medium hover:text-accent transition-colors">Experience</button>
            <button onClick={() => scrollToSection("skills")} className="text-sm font-medium hover:text-accent transition-colors">Skills</button>
            <button onClick={() => scrollToSection("projects")} className="text-sm font-medium hover:text-accent transition-colors">Projects</button>
            <button onClick={() => scrollToSection("contact")} className="text-sm font-medium hover:text-accent transition-colors">Contact</button>
          </div>
          <button
            onClick={() => setMenuOpen(open => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="md:hidden -my-1.5 -mr-2.5 p-2.5 text-primary hover:text-accent transition-colors"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        <div id="mobile-menu" hidden={!menuOpen} className="md:hidden absolute inset-x-0 top-full bg-background border-y border-border shadow-lg">
          <div className="container flex flex-col py-2">
            {["About", "Experience", "Skills", "Projects", "Contact"].map(name => (
              <button
                key={name}
                onClick={() => scrollToSection(name.toLowerCase())}
                className="py-3 text-left font-medium hover:text-accent transition-colors"
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main>
      {/* Hero Section */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-grain">
        {/* Soft warm glows */}
        <div className="pointer-events-none absolute -top-32 -left-32 w-[32rem] h-[32rem] rounded-full bg-gold-soft/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 right-0 w-[36rem] h-[36rem] rounded-full bg-secondary blur-3xl" />

        <div className="container relative z-10 grid md:grid-cols-[1.1fr_0.9fr] gap-14 lg:gap-20 items-center py-16">
          <div className="space-y-7">
            <div>
              <p className="text-lg text-muted-foreground mb-2">Hello, I'm</p>
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-display font-semibold text-primary leading-[0.95]">
                Anil <span className="italic text-accent">BK</span>
              </h1>
              <p className="text-xl md:text-2xl font-display text-primary/80 mt-5">
                Fourth Year Computer Engineering Student
              </p>
              <p className="text-base text-muted-foreground mt-2">
                at <a href="http://pcampus.edu.np" target="_blank" rel="noopener" className="underline decoration-gold-soft underline-offset-4 hover:text-accent transition-colors">Pulchowk Campus, IOE</a>
                <span aria-hidden="true" className="mx-2 text-muted-foreground">·</span>
                Project Manager at <a href="https://www.locus.com.np" target="_blank" rel="noopener" className="underline decoration-gold-soft underline-offset-4 hover:text-accent transition-colors">LOCUS 2027</a>
              </p>
            </div>

            <p className="text-lg text-foreground/75 max-w-lg leading-relaxed">
              I focus on designing and developing efficient, scalable, and user-centric software solutions using modern technologies, with an emphasis on functionality, performance, and clean user experience.
            </p>

            <div className="flex gap-4 flex-wrap pt-1">
              <Button
                onClick={() => scrollToSection("projects")}
                className="h-12 px-7 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-lg shadow-primary/20"
              >
                View My Projects <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                onClick={() => scrollToSection("contact")}
                variant="outline"
                className="h-12 px-7 rounded-full border-primary/30 bg-transparent text-primary hover:bg-primary/5"
              >
                Get In Touch
              </Button>
              <Button asChild variant="ghost" className="h-12 px-4 rounded-full text-primary hover:bg-primary/5 hover:text-primary">
                <a href="/anil-bk-resume.pdf" target="_blank" rel="noopener">
                  <FileText className="w-4 h-4" /> Résumé
                </a>
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <a href="https://github.com/anilbk10" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-2.5 rounded-full border border-border text-primary hover:text-accent hover:border-accent transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/anilbk1" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2.5 rounded-full border border-border text-primary hover:text-accent hover:border-accent transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:abk33916@gmail.com" aria-label="Email" className="p-2.5 rounded-full border border-border text-primary hover:text-accent hover:border-accent transition-colors">
                <Mail className="w-5 h-5" />
              </a>
              <a href="https://www.facebook.com/anil.bk.0" target="_blank" rel="noopener noreferrer me" aria-label="Facebook" className="p-2.5 rounded-full border border-border text-primary hover:text-accent hover:border-accent transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/anilbk100/" target="_blank" rel="noopener noreferrer me" aria-label="Instagram" className="p-2.5 rounded-full border border-border text-primary hover:text-accent hover:border-accent transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <span className="flex items-center gap-1.5 text-sm text-muted-foreground ml-1">
                <MapPin className="w-4 h-4" /> Lalitpur, Nepal
              </span>
            </div>
          </div>

          {/* Portrait (no entrance fade: it is the largest element, so it must paint immediately) */}
          <div className="relative mx-auto w-full max-w-[22rem] md:max-w-[26rem]">
            {/* Offset gold frame */}
            <div className="absolute inset-0 translate-x-5 translate-y-5 rounded-3xl border-2 border-gold-soft" />
            <div className="relative aspect-square overflow-hidden rounded-3xl bg-secondary shadow-2xl shadow-primary/25 ring-8 ring-card">
              <img
                src="/images/anil-bk-640.jpg"
                srcSet="/images/anil-bk-640.jpg 640w, /images/anil-bk.jpg 999w"
                sizes="(min-width: 768px) 416px, 352px"
                alt="Anil BK, Computer Engineering student at Pulchowk Campus, IOE"
                width={640}
                height={801}
                fetchPriority="high"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/25 via-transparent to-transparent" />
            </div>

            {/* Floating badges */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="absolute -left-6 md:-left-12 bottom-16 flex items-center gap-2 rounded-xl bg-card/95 backdrop-blur px-3 py-2 shadow-lg border border-border"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/15 text-accent">
                <Award className="w-3.5 h-3.5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-primary leading-tight">AWS Certified</p>
                <p className="text-[10px] text-muted-foreground">Solutions Architect</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute -right-4 md:-right-8 top-16 flex items-center gap-2 rounded-xl bg-card/95 backdrop-blur px-3 py-2 shadow-lg border border-border"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Code2 className="w-3.5 h-3.5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-primary leading-tight">Full Stack</p>
                <p className="text-[10px] text-muted-foreground">MERN · Cloud · ML</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-secondary/30">
        <div className="container">
          <div className="max-w-4xl">
            <h2 className="text-4xl font-bold font-display text-primary mb-8">About Me</h2>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold font-display text-primary mb-3">Background</h3>
                  <p className="text-foreground/80 leading-relaxed">
                  I’m a Fourth Year Computer Engineering student at <a href="http://pcampus.edu.np" target="_blank" rel="noopener" className="underline decoration-gold-soft underline-offset-4 hover:text-accent transition-colors">Pulchowk Campus, IOE</a>, and Project Manager at <a href="https://www.locus.com.np" target="_blank" rel="noopener" className="underline decoration-gold-soft underline-offset-4 hover:text-accent transition-colors">LOCUS 2027</a>. I'm passionate about developing efficient and user-centric software solutions. My interests include modern web development, machine learning, and cloud computing, with a focus on building scalable, reliable, and visually refined applications.                  
                  </p>
                </div>

                {/* <div>
                  <h3 className="text-xl font-semibold font-display text-primary mb-3">My Approach</h3>
                  <p className="text-foreground/80 leading-relaxed">
                    I focus on creating simple, efficient, and user-friendly solutions. I use modern tools like the MERN stack to build applications that solve real problems while maintaining clean, maintainable code.
                  </p>
                </div> */}
              </div>

              <div className="space-y-6">
                <div className="bg-card rounded-lg p-6 border border-border">
                  <h3 className="text-lg font-semibold font-display text-primary mb-4">Education Timeline</h3>
                  <div className="space-y-4">
                    <div className="border-l-4 border-accent pl-4">
                      <p className="font-semibold text-foreground">Bachelor's in Computer Engineering</p>
                      <p className="text-accent text-sm"><a href="http://pcampus.edu.np" target="_blank" rel="noopener" className="hover:underline underline-offset-4 decoration-gold-soft">Pulchowk Campus, Lalitpur</a> • 2023 - Present</p>
                    </div>
                    <div className="border-l-4 border-primary pl-4">
                      <p className="font-semibold text-foreground">+2 (Computer Science)</p>
                      <p className="text-muted-foreground text-sm"><a href="https://www.sebs.edu.np/" target="_blank" rel="noopener" className="hover:underline underline-offset-4 decoration-gold-soft">Siddhartha Secondary School, Butwal</a> • 2020 - 2022</p>
                    </div>
                    <div className="border-l-4 border-primary/50 pl-4">
                      <p className="font-semibold text-foreground">Schooling</p>
                      <p className="text-muted-foreground text-sm">Sarada Secondary School, Arghakhanchi • 2007 - 2020</p>
                    </div>
                  </div>
                </div>

                {/* <div className="bg-card rounded-lg p-6 border border-border">
                  <h3 className="text-lg font-semibold font-display text-primary mb-4">Contact Info</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-accent" />
                      <a href="mailto:abk33916@gmail.com" className="text-foreground hover:text-accent transition-colors">abk33916@gmail.com</a>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-accent">📱</span>
                      <span className="text-foreground">9867525552</span>
                    </div>
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience / Leadership Section */}
      <section id="experience" className="py-20">
        <div className="container">
          <h2 className="text-4xl font-bold font-display text-primary mb-12">Leadership &amp; Experience</h2>

          <Card className="border border-border bg-card p-8 hover:shadow-lg transition-shadow">
            <div className="flex flex-col md:flex-row md:items-start gap-6">
              <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <Users className="w-7 h-7" />
              </span>
              <div className="flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-2xl font-semibold font-display text-primary">Project Manager</h3>
                  <span className="text-sm font-medium text-muted-foreground">LOCUS 2027</span>
                </div>
                <a href="https://www.locus.com.np" target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-accent font-semibold mt-1 hover:underline underline-offset-4">
                  LOCUS · Pulchowk Campus, IOE <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <p className="text-foreground/80 leading-relaxed mt-4 max-w-3xl">
                  LOCUS is the annual technology festival run by students of Pulchowk Campus, IOE. As Project Manager for LOCUS 2027, I help plan and coordinate the festival's projects and teams, keeping work on schedule from planning through to the event.
                </p>
                <div className="flex flex-wrap gap-2 mt-5">
                  {["Project Management", "Team Coordination", "Event Planning", "Leadership"].map((t) => (
                    <span key={t} className="px-3 py-1 bg-secondary text-primary rounded-full text-xs font-medium">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-20">
        <div className="container">
          <h2 className="text-4xl font-bold font-display text-primary mb-12">Education Details</h2>
          
          <Card className="border-2 border-primary/20 p-8 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4">
              <BookOpen className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="text-2xl font-semibold font-display text-primary">B.E in Computer Engineering</h3>
                <a href="http://pcampus.edu.np" target="_blank" rel="noopener" className="inline-block text-accent font-semibold mt-1 hover:underline underline-offset-4">Pulchowk Campus, Lalitpur, IOE</a>
                <p className="text-muted-foreground mt-2">2023 - Currently Pursuing</p>
                
                <div className="mt-6">
                  <p className="font-semibold text-primary mb-3">Focus Areas</p>
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-accent rounded-full"></span>
                      <span className="text-foreground/80">Web Development</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-accent rounded-full"></span>
                      <span className="text-foreground/80">Machine Learning</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-accent rounded-full"></span>
                      <span className="text-foreground/80">Cloud Computing</span>
                    </div>
                    {/* <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-accent rounded-full"></span>
                      <span className="text-foreground/80">Problem Solving</span>
                    </div> */}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-secondary/30">
        <div className="container">
          <h2 className="text-4xl font-bold font-display text-primary mb-12">Skills & Technologies</h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold font-display text-primary mb-6">Technology Stack</h3>
              <div className="space-y-6">
                     <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-foreground">Programming Languages</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium">JavaScript</span>
                    <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium">TypeScript</span>
                    <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium">Python</span>
                    <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium">C++</span>
                    <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium">Java</span>
                    <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium">C</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-foreground">MERN Stack</span>

                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium">MongoDB</span>
                    <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium">Express.js</span>
                    <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium">React</span>
                    <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium">Node.js</span>
                    

                  </div>
                </div>

           
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-foreground">Frontend</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium">React</span>
                    <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium">HTML/CSS</span>
                    <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium">Bootstrap</span>
                    <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium">Tailwind CSS</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-foreground">Backend & Tools</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium">Nest.js</span>
                    <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium">Node.js</span>
                    <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium">Express.js</span>
                    <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium">MongoDB</span>
                    <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium">Flask</span>
                    
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold font-display text-primary mb-6">Attributes & Soft Skills</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-card rounded-lg border border-border hover:shadow-md transition-shadow">
                  <span className="text-accent text-2xl">→</span>
                  <div>
                    <p className="font-semibold text-foreground">Problem-Solving Skills</p>
                    <p className="text-sm text-muted-foreground mt-1">Strong ability to analyze and solve complex technical challenges</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-card rounded-lg border border-border hover:shadow-md transition-shadow">
                  <span className="text-accent text-2xl">→</span>
                  <div>
                    <p className="font-semibold text-foreground">Team-Oriented & Collaborative</p>
                    <p className="text-sm text-muted-foreground mt-1">Effective collaborator who works well in team environments</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-card rounded-lg border border-border hover:shadow-md transition-shadow">
                  <span className="text-accent text-2xl">→</span>
                  <div>
                    <p className="font-semibold text-foreground">Good Communication Skills</p>
                    <p className="text-sm text-muted-foreground mt-1">Clear communicator who can explain technical concepts effectively</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-card rounded-lg border border-border hover:shadow-md transition-shadow">
                  <span className="text-accent text-2xl">→</span>
                  <div>
                    <p className="font-semibold text-foreground">Quick Learner</p>
                    <p className="text-sm text-muted-foreground mt-1">Passionate about learning new technologies and frameworks</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="container">
          <h2 className="text-4xl font-bold font-display text-primary mb-12">Featured Projects</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {projects.map((project, index) => {
              const IconComponent = project.icon;
              return (
                <Card key={index} className="border-2 border-primary/20 overflow-hidden hover:shadow-xl transition-shadow group flex flex-col pt-0">
                  <div className="h-48 bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center overflow-hidden">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        width={800}
                        height={500}
                        loading="lazy"
                        decoding="async"
                        className={`w-full h-full object-cover ${project.imagePosition ?? "object-top"} group-hover:scale-105 transition-transform`}
                      />
                    ) : (
                      <IconComponent className="w-16 h-16 text-accent/50 group-hover:scale-110 transition-transform" />
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-semibold font-display text-primary mb-2">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 flex-1">
                      {project.description}
                    </p>
                    <div className="mb-4">
                      <p className="text-xs font-semibold text-accent mb-2">TECH STACK</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech, i) => (
                          <span key={i} className="px-2 py-1 bg-secondary text-primary rounded text-xs">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {project.link && (
                        <Button asChild variant="outline" className="flex-1 border-accent text-accent hover:bg-accent/5">
                          <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title}`}>
                            View <ExternalLink className="w-4 h-4 ml-2" />
                          </a>
                        </Button>
                      )}
                      <Button asChild variant="outline" className="flex-1 border-primary text-primary hover:bg-primary/5">
                        <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={project.link ? `${project.title} on GitHub` : "My GitHub profile"}>
                          {project.link ? "GitHub" : "My GitHub"} <Github className="w-4 h-4 ml-2" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Other Projects */}
          <div>
            <h3 className="text-2xl font-semibold font-display text-primary mb-6">Other Projects</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {otherProjects.map((proj, index) => (
                <Card key={index} className="border-2 border-primary/20 p-6 hover:shadow-lg transition-shadow text-center">
                  <div className="text-5xl mb-4">{proj.icon}</div>
                  <h4 className="font-semibold text-primary">{proj.name}</h4>
                  <p className="text-sm text-muted-foreground mt-2">Check my GitHub for more details</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container">
          <h2 className="text-4xl font-bold font-display text-primary mb-12">Certifications & Achievements</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* AWS Certified Solutions Architect */}
            <Card 
              {...openCertificate('aws', 'AWS Certified Solutions Architect')}
              className="border-2 border-accent p-6 bg-card hover:shadow-lg transition-shadow overflow-hidden cursor-pointer hover:scale-105 transition-transform"
            >
              <div className="flex flex-col h-full gap-4">
                <img loading="lazy" decoding="async" width={640} height={360} src="/images/thumbs/aws.jpg" alt="AWS Certified Solutions Architect Certificate" className="w-full h-40 object-cover rounded-lg" />
                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-2">
                    <Award className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold font-display text-primary">AWS Certified Solutions Architect – Associate</h3>
                      <p className="text-accent font-semibold text-sm mt-0.5">Amazon Web Services (AWS)</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-xs mb-3">Issued: July 19, 2025</p>
                  <p className="text-foreground text-sm leading-relaxed">This industry-standard certification validates technical expertise in designing and deploying scalable, highly available, and fault-tolerant systems on the AWS platform. It demonstrates a deep understanding of cloud security, networking, and storage best practices.</p>
                </div>
              </div>
            </Card>
                       {/* Delta Full Stack Web Development */}
            <Card 
              {...openCertificate('delta', 'Delta Full Stack Web Development')}
              className="border-2 border-primary/20 p-6 bg-card hover:shadow-lg transition-shadow overflow-hidden cursor-pointer hover:scale-105 transition-transform"
            >
              <div className="flex flex-col h-full gap-4">
                <img loading="lazy" decoding="async" width={640} height={360} src="/images/thumbs/delta.jpg" alt="Delta Full Stack Web Development Certificate" className="w-full h-40 object-cover rounded-lg" />
                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-2">
                    <Briefcase className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold font-display text-primary">Delta (Full Stack Web Development)</h3>
                      <p className="text-primary font-semibold text-sm mt-0.5">Apna College</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-xs mb-3">Comprehensive Program</p>
                  <p className="text-foreground text-sm leading-relaxed">A comprehensive Full Stack Web Development program covering both front-end and back-end technologies. The curriculum focused on building end-to-end web applications using the MERN stack (MongoDB, Express.js, React, and Node.js) and modern web standards like HTML5 and CSS3.</p>
                </div>
              </div>
            </Card>
         

            {/* Samsung Coding & Programming */}
            <Card 
              {...openCertificate('samsung', 'Samsung Innovation Campus')}
              className="border-2 border-accent p-6 bg-card hover:shadow-lg transition-shadow overflow-hidden cursor-pointer hover:scale-105 transition-transform"
            >
              <div className="flex flex-col h-full gap-4">
                <img loading="lazy" decoding="async" width={640} height={360} src="/images/thumbs/sic.jpg" alt="Samsung Innovation Campus Certificate" className="w-full h-40 object-cover rounded-lg" />
                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-2">
                    <Code2 className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold font-display text-primary">Coding & Programming</h3>
                      <p className="text-accent font-semibold text-sm mt-0.5">Samsung Innovation Campus</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-xs mb-3">Issued: June 26, 2025</p>
                  <p className="text-foreground text-sm leading-relaxed">Completed an intensive six-month technical program focused on core coding and programming disciplines. This collaboration between Samsung and the Institute of Engineering (Pulchowk Campus) emphasizes practical problem-solving and software development skills.</p>
                </div>
              </div>
            </Card>

   

               {/* Supervised Machine Learning */}
            <Card 
              {...openCertificate('ml', 'Supervised Machine Learning')}
              className="border-2 border-primary/20 p-6 bg-card hover:shadow-lg transition-shadow overflow-hidden cursor-pointer hover:scale-105 transition-transform"
            >
              <div className="flex flex-col h-full gap-4">
                <img loading="lazy" decoding="async" width={640} height={360} src="/images/thumbs/supervised.jpg" alt="Supervised Machine Learning Certificate" className="w-full h-40 object-cover rounded-lg" />
                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-2">
                    <Award className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold font-display text-primary">Supervised Machine Learning: Regression and Classification</h3>
                      <p className="text-primary font-semibold text-sm mt-0.5">DeepLearning.AI & Stanford University (via Coursera)</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-xs mb-3">Issued: May 22, 2025</p>
                  <p className="text-foreground text-sm leading-relaxed">Authorized by Stanford University and led by Andrew Ng, this course covers the foundational concepts of Machine Learning. Gained hands-on experience building machine learning models using Python, specifically focusing on supervised learning techniques like linear regression and logistic classification.</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container max-w-2xl">
          <h2 className="text-4xl font-bold font-display text-primary mb-8">Get In Touch</h2>
          
          <p className="text-lg text-foreground/80 mb-12">
            I'm always interested in hearing about new opportunities and exciting projects. Feel free to reach out through any of these channels!
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12">
            <a 
              href="mailto:abk33916@gmail.com"
              className="group p-6 bg-card border-2 border-primary/20 rounded-lg hover:border-accent hover:shadow-lg transition-all"
            >
              <Mail className="w-8 h-8 text-accent mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-primary mb-1">Email</h3>
              <p className="text-sm text-muted-foreground break-all">abk33916@gmail.com</p>
            </a>

            <a 
              href="https://www.linkedin.com/in/anilbk1"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 bg-card border-2 border-primary/20 rounded-lg hover:border-accent hover:shadow-lg transition-all"
            >
              <Linkedin className="w-8 h-8 text-accent mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-primary mb-1">LinkedIn</h3>
              <p className="text-sm text-muted-foreground">anilbk1</p>
            </a>

            <a 
              href="https://github.com/anilbk10"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 bg-card border-2 border-primary/20 rounded-lg hover:border-accent hover:shadow-lg transition-all"
            >
              <Github className="w-8 h-8 text-accent mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-primary mb-1">GitHub</h3>
              <p className="text-sm text-muted-foreground">anilbk10</p>
            </a>
            <a 
              href="https://www.facebook.com/anil.bk.0"
              target="_blank"
              rel="noopener noreferrer me"
              className="group p-6 bg-card border-2 border-primary/20 rounded-lg hover:border-accent hover:shadow-lg transition-all"
            >
              <Facebook className="w-8 h-8 text-accent mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-primary mb-1">Facebook</h3>
              <p className="text-sm text-muted-foreground">anil.bk.0</p>
            </a>
            <a 
              href="https://www.instagram.com/anilbk100/"
              target="_blank"
              rel="noopener noreferrer me"
              className="group p-6 bg-card border-2 border-primary/20 rounded-lg hover:border-accent hover:shadow-lg transition-all"
            >
              <Instagram className="w-8 h-8 text-accent mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-primary mb-1">Instagram</h3>
              <p className="text-sm text-muted-foreground">@anilbk100</p>
            </a>
          </div>

          <div className="bg-secondary/50 rounded-lg p-8 border border-border">
            <h3 className="text-xl font-semibold font-display text-primary mb-4">Quick Contact</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border">
                <span className="text-2xl">📱</span>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-semibold text-foreground">9867525552</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border">
                <span className="text-2xl">📍</span>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-semibold text-foreground">Pulchowk, Lalitpur, Nepal</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-8">
        <div className="container text-center">
          <p className="mb-2">© 2026 Anil BK. All rights reserved.</p>
          <p className="text-sm opacity-80">Designed with care | Built with React & TailwindCSS</p>
          <div className="mt-4 flex justify-center gap-4">
            <a href="https://github.com/anilbk10" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:opacity-80 transition-opacity">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/anilbk1" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:opacity-80 transition-opacity">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="mailto:abk33916@gmail.com" aria-label="Email" className="hover:opacity-80 transition-opacity">
              <Mail className="w-5 h-5" />
            </a>
            <a href="https://www.facebook.com/anil.bk.0" target="_blank" rel="noopener noreferrer me" aria-label="Facebook" className="hover:opacity-80 transition-opacity">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="https://www.instagram.com/anilbk100/" target="_blank" rel="noopener noreferrer me" aria-label="Instagram" className="hover:opacity-80 transition-opacity">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Certificate Modal */}
      {selectedCertificate && (
        // Native dialog: Esc, focus trapping and returning focus to the card come from the browser
        <dialog
          ref={openDialog}
          aria-label="Certificate"
          className="fixed inset-0 m-0 h-full w-full max-h-none max-w-none bg-black/80 text-foreground z-50 flex items-center justify-center p-4"
          onClose={() => setSelectedCertificate(null)}
          onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        >
          <div className="bg-card rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto relative">
            <button
              onClick={(e) => e.currentTarget.closest("dialog")?.close()}
              aria-label="Close"
              className="absolute top-4 right-4 p-2 hover:bg-secondary rounded-lg z-10 bg-card"
            >
              <X className="w-6 h-6 text-primary" />
            </button>
            
            {selectedCertificate === 'aws' && (
              <div className="p-6">
                <img loading="lazy" decoding="async" src="/images/aws.jpeg" alt="AWS Certificate" className="w-full h-auto rounded-lg mb-6" />
                <h2 className="text-3xl font-bold font-display text-primary mb-3">AWS Certified Solutions Architect – Associate</h2>
                <p className="text-lg text-accent font-semibold mb-4">Amazon Web Services (AWS)</p>
                <p className="text-muted-foreground mb-4">Issued: July 19, 2025</p>
                <p className="text-foreground text-lg leading-relaxed">
                  This industry-standard certification validates technical expertise in designing and deploying scalable, highly available, and fault-tolerant systems on the AWS platform. It demonstrates a deep understanding of cloud security, networking, and storage best practices.
                </p>
                <VerifyLink href="https://aws.amazon.com/verification" code="ce605591920b4bd5a770123a72bb092d">Verify with AWS</VerifyLink>
              </div>
            )}

            {selectedCertificate === 'ml' && (
              <div className="p-6">
                <img loading="lazy" decoding="async" src="/images/supervised.jpg" alt="Machine Learning Certificate" className="w-full h-auto rounded-lg mb-6" />
                <h2 className="text-3xl font-bold font-display text-primary mb-3">Supervised Machine Learning: Regression and Classification</h2>
                <p className="text-lg text-accent font-semibold mb-4">DeepLearning.AI & Stanford University (via Coursera)</p>
                <p className="text-muted-foreground mb-4">Issued: May 22, 2025</p>
                <p className="text-foreground text-lg leading-relaxed">
                  Authorized by Stanford University and led by Andrew Ng, this course covers the foundational concepts of Machine Learning. Gained hands-on experience building machine learning models using Python, specifically focusing on supervised learning techniques like linear regression and logistic classification.
                </p>
                <VerifyLink href="https://coursera.org/verify/LFEXKJGQ1VGU">Verify on Coursera</VerifyLink>
              </div>
            )}

            {selectedCertificate === 'samsung' && (
              <div className="p-6">
                <img loading="lazy" decoding="async" src="/images/sic.jpeg" alt="Samsung Certificate" className="w-full h-auto rounded-lg mb-6" />
                <h2 className="text-3xl font-bold font-display text-primary mb-3">Coding & Programming</h2>
                <p className="text-lg text-accent font-semibold mb-4">Samsung Innovation Campus</p>
                <p className="text-muted-foreground mb-4">Issued: June 26, 2025</p>
                <p className="text-foreground text-lg leading-relaxed">
                  Completed an intensive six-month technical program focused on core coding and programming disciplines. This collaboration between Samsung and the Institute of Engineering (Pulchowk Campus) emphasizes practical problem-solving and software development skills.
                </p>
              </div>
            )}

            {selectedCertificate === 'delta' && (
              <div className="p-6">
                <img loading="lazy" decoding="async" src="/images/delta.jpg" alt="Delta Certificate" className="w-full h-auto rounded-lg mb-6" />
                <h2 className="text-3xl font-bold font-display text-primary mb-3">Delta (Full Stack Web Development)</h2>
                <p className="text-lg text-accent font-semibold mb-4">Apna College</p>
                <p className="text-foreground text-lg leading-relaxed">
                  A comprehensive Full Stack Web Development program covering both front-end and back-end technologies. The curriculum focused on building end-to-end web applications using the MERN stack (MongoDB, Express.js, React, and Node.js) and modern web standards like HTML5 and CSS3.
                </p>
              </div>
            )}
          </div>
        </dialog>
      )}
    </div>
  );
}
