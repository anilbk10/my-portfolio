import { Certificates } from "@/components/Certificates";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Award,
  Briefcase,
  Code2,
  ExternalLink,
  Facebook,
  FileText,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Music,
  Network,
  Phone,
  Route,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

// Premium cream design: ivory, espresso and antique gold; Playfair Display over Inter

const nav = ["About", "Experience", "Skills", "Projects", "Contact"];

const socials = [
  {
    label: "GitHub",
    handle: "anilbk10",
    href: "https://github.com/anilbk10",
    icon: Github,
  },
  {
    label: "LinkedIn",
    handle: "anilbk1",
    href: "https://www.linkedin.com/in/anilbk1",
    icon: Linkedin,
  },
  {
    label: "Facebook",
    handle: "anil.bk.0",
    href: "https://www.facebook.com/anil.bk.0",
    icon: Facebook,
  },
  {
    label: "Instagram",
    handle: "@anilbk100",
    href: "https://www.instagram.com/anilbk100/",
    icon: Instagram,
  },
];

const education = [
  {
    years: "2007 - 2020",
    title: "Schooling",
    place: "Sarada Secondary School, Arghakhanchi",
  },
  {
    years: "2020 - 2022",
    title: "+2 (Computer Science)",
    place: "Siddhartha Secondary School, Butwal",
    href: "https://www.sebs.edu.np/",
  },
  {
    years: "2023 - Present",
    title: "B.E in Computer Engineering",
    place: "Pulchowk Campus, Lalitpur, IOE",
    href: "https://pcampus.edu.np",
    focus: ["Web Development", "Machine Learning", "Cloud Computing"],
  },
];

const skills = [
  {
    group: "Programming Languages",
    items: ["JavaScript", "TypeScript", "Python", "C++", "Java", "C"],
    wide: true,
  },
  { group: "MERN Stack", items: ["MongoDB", "Express.js", "React", "Node.js"] },
  {
    group: "Frontend",
    items: ["React", "HTML/CSS", "Bootstrap", "Tailwind CSS"],
  },
  {
    group: "Backend and Tools",
    items: ["Nest.js", "Node.js", "Express.js", "MongoDB", "Flask"],
    wide: true,
  },
];

const strengths = [
  {
    title: "Problem-Solving Skills",
    text: "Strong ability to analyze and solve complex technical challenges",
  },
  {
    title: "Team-Oriented and Collaborative",
    text: "Effective collaborator who works well in team environments",
  },
  {
    title: "Good Communication Skills",
    text: "Clear communicator who can explain technical concepts effectively",
  },
  {
    title: "Quick Learner",
    text: "Passionate about learning new technologies and frameworks",
  },
];

const projects = [
  {
    title: "Hotel Booking Web App",
    description:
      "A full stack project using the MVC framework. Web application designed to streamline the process of listing and reviewing hotels. Users can explore various hotel listings, leave reviews, and interact with other users.",
    tech: ["Node.js", "Express.js", "MongoDB", "Passport.js"],
    link: "https://hotelhub-86n8.onrender.com/listings",
    github: "https://github.com/anilbk10/HotelHub-",
    image: "/images/projects/hotelhub.webp",
    imageAlt: "Hotel listings with photos and prices per night",
  },
  {
    title: "Nepal Forms Assistant",
    description:
      "A Chrome extension that automates the filling of Nepali government forms by utilizing stored user data. Leverages JavaScript, HTML/CSS, and Bootstrap for the frontend, with Flask backend supporting form detection and bilingual support.",
    tech: ["JavaScript", "Chrome API", "Flask", "Bootstrap"],
    github: "https://github.com/anilbk10/ease_form",
    image: "/images/projects/nepal-forms.webp",
    imageAlt: "Nepal Forms Assistant banner with a helper robot and a form",
  },
  {
    title: "AWS Solutions Architect Practice Exam",
    description:
      "A React-based quiz application designed to help users practice for the AWS Certified Solutions Architect – Associate exam. Features AWS Solutions Architect–style practice questions with a clean, earthy theme for a comfortable learning experience. Perfect for self-study and exam revision.",
    tech: ["React", "Vite", "JavaScript"],
    link: "https://anilbk10.github.io/Solutions-Architect-Practice-Exam/",
    github: "https://github.com/anilbk10/Solutions-Architect-Practice-Exam",
    image: "/images/projects/aws-practice-exam.webp",
    imageAlt: "Practice exam showing a question with multiple-choice answers",
  },
  {
    title: "IMS System",
    description:
      "Inventory Management System built with modern technologies. A comprehensive solution for managing inventory operations efficiently with a user-friendly interface.",
    tech: ["MERN Stack", "React", "Node.js", "MongoDB"],
    profile: "https://github.com/anilbk10",
  },
];

const otherProjects = [
  {
    name: "BST visualizer",
    icon: Network,
    href: "https://github.com/anilbk10/BST_-Visualizer",
  },
  { name: "Path Finder", icon: Route, href: "https://github.com/anilbk10" },
  { name: "Music Player", icon: Music, href: "https://github.com/anilbk10" },
];

const textLink =
  "underline decoration-gold-soft underline-offset-4 hover:text-accent transition-colors";
const ext = { target: "_blank", rel: "noopener noreferrer" };

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-4xl md:text-5xl font-semibold text-primary text-balance">
      {children}
      <span
        aria-hidden="true"
        className="mt-4 flex items-center gap-2 text-gold-soft"
      >
        <span className="h-px w-16 bg-current" />
        <span className="size-2 rotate-45 border border-current" />
      </span>
    </h2>
  );
}

/** Name of the section currently in view, for the highlight in the navigation. */
function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const seen = new IntersectionObserver(
      entries =>
        entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    // Every section is watched, so the highlight clears over the ones the menu does not list
    document.querySelectorAll("main > section").forEach(el => seen.observe(el));
    return () => seen.disconnect();
  }, []);
  return active;
}

function Navigation() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  return (
    <header className="sticky top-3 z-50 px-3 sm:px-6">
      <nav
        aria-label="Main"
        className="relative mx-auto flex h-14 max-w-4xl items-center justify-between rounded-full border border-border bg-card pr-2 pl-6 shadow-lg shadow-primary/10"
      >
        <a
          href="#top"
          className="font-display text-2xl font-semibold text-primary"
          aria-label="Anil BK, back to top"
        >
          Anil <span className="text-accent italic">BK</span>
        </a>
        <ul className="hidden items-center md:flex">
          {nav.map(n => (
            <li key={n}>
              <a
                href={`#${n.toLowerCase()}`}
                aria-current={
                  active === n.toLowerCase() ? "location" : undefined
                }
                className="block rounded-full px-4 py-2 text-sm font-medium transition-colors hover:text-accent aria-[current]:bg-primary aria-[current]:text-primary-foreground"
              >
                {n}
              </a>
            </li>
          ))}
        </ul>
        <button
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-11 place-items-center rounded-full text-primary md:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
        <ul
          id="mobile-menu"
          hidden={!open}
          className="absolute inset-x-0 top-full mt-2 rounded-3xl border border-border bg-card p-3 shadow-xl shadow-primary/15 md:hidden"
        >
          {nav.map(n => (
            <li key={n}>
              <a
                href={`#${n.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 text-lg font-medium active:bg-secondary"
              >
                {n}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function Badge(props: {
  icon: typeof Award;
  title: string;
  text: string;
  className: string;
  dark?: boolean;
}) {
  const Icon = props.icon;
  return (
    <div
      className={`hero-badge absolute flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 shadow-lg ${props.className}`}
    >
      <span
        className={`grid size-7 place-items-center rounded-full ${props.dark ? "bg-primary text-primary-foreground" : "bg-accent/15 text-accent"}`}
      >
        <Icon className="size-3.5" />
      </span>
      <div>
        <p className="text-xs leading-tight font-semibold text-primary">
          {props.title}
        </p>
        <p className="text-[11px] text-muted-foreground">{props.text}</p>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-grain">
      <div className="pointer-events-none absolute -top-32 -left-32 size-[32rem] rounded-full bg-gold-soft/25 blur-3xl" />
      <div className="pointer-events-none absolute right-0 -bottom-40 size-[36rem] rounded-full bg-secondary blur-3xl" />

      <div className="container relative grid items-center gap-14 pt-28 pb-20 md:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <h1 className="font-display text-6xl leading-[0.95] font-semibold text-primary md:text-7xl lg:text-8xl">
            <span className="mb-3 block font-sans text-lg leading-normal font-normal text-muted-foreground">
              Hello, I'm
            </span>
            Anil <span className="text-accent italic">BK</span>
          </h1>
          <p className="mt-5 font-display text-xl text-primary/80 md:text-2xl">
            Fourth Year Computer Engineering Student
          </p>
          <p className="mt-2 text-muted-foreground">
            at{" "}
            <a href="https://pcampus.edu.np" {...ext} className={textLink}>
              Pulchowk Campus, IOE
            </a>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            Project Manager at{" "}
            <a href="https://www.locus.com.np" {...ext} className={textLink}>
              LOCUS 2027
            </a>
          </p>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-foreground/75">
            I focus on designing and developing efficient, scalable, and
            user-centric software solutions using modern technologies, with an
            emphasis on functionality, performance, and clean user experience.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              asChild
              className="h-12 rounded-full bg-primary px-7 font-semibold text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90"
            >
              <a href="#projects">
                View My Projects <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 rounded-full border-primary/30 bg-transparent px-7 text-primary hover:bg-primary/5 hover:text-primary"
            >
              <a href="#contact">Get In Touch</a>
            </Button>
            <Button
              asChild
              variant="ghost"
              className="h-12 rounded-full px-4 text-primary hover:bg-primary/5 hover:text-primary"
            >
              <a href="/anil-bk-resume.pdf" target="_blank" rel="noopener">
                <FileText className="size-4" /> Résumé
              </a>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
            <SocialIcons />
            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="size-4" /> Lalitpur, Nepal
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[22rem] md:max-w-[26rem]">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-5 translate-y-5 rounded-3xl border-2 border-gold-soft"
          />
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-secondary shadow-2xl ring-8 shadow-primary/25 ring-card">
            <img
              src="/images/anil-bk-640.webp"
              srcSet="/images/anil-bk-640.webp 640w, /images/anil-bk-999.webp 999w"
              sizes="(min-width: 768px) 416px, 352px"
              alt="Anil BK, Computer Engineering student at Pulchowk Campus, IOE"
              width={999}
              height={1250}
              fetchPriority="high"
              className="size-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/25 via-transparent to-transparent" />
          </div>
          <Badge
            icon={Award}
            title="AWS Certified"
            text="Solutions Architect"
            className="bottom-16 -left-3 md:-left-6 lg:-left-12"
          />
          <Badge
            icon={Code2}
            title="Full Stack"
            text="MERN · Cloud · ML"
            dark
            className="top-16 -right-3 md:-right-6 lg:-right-8"
          />
        </div>
      </div>
    </section>
  );
}

function SocialIcons({
  className = "",
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  const item = `grid size-11 place-items-center rounded-full border transition-colors ${
    dark
      ? "border-primary-foreground/25 hover:border-gold-soft hover:text-gold-soft"
      : "border-border text-primary hover:border-accent hover:text-accent"
  }`;
  return (
    <ul className={`flex flex-wrap gap-2.5 ${className}`}>
      {socials.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label={label}
            className={item}
          >
            <Icon className="size-5" />
          </a>
        </li>
      ))}
      <li>
        <a href="mailto:abk33916@gmail.com" aria-label="Email" className={item}>
          <Mail className="size-5" />
        </a>
      </li>
    </ul>
  );
}

function About() {
  return (
    <section id="about" className="bg-secondary/40 py-20 lg:py-28">
      <div className="container">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <Heading>About Me</Heading>
          <p className="font-display text-2xl leading-relaxed text-primary md:text-[1.75rem]">
            I’m a Fourth Year Computer Engineering student at{" "}
            <a href="https://pcampus.edu.np" {...ext} className={textLink}>
              Pulchowk Campus, IOE
            </a>
            , and Project Manager at{" "}
            <a href="https://www.locus.com.np" {...ext} className={textLink}>
              LOCUS 2027
            </a>
            . I'm passionate about developing efficient and user-centric
            software solutions. My interests include modern web development,
            machine learning, and cloud computing, with a focus on building
            scalable, reliable, and visually refined applications.
          </p>
        </div>

        <h3 className="mt-20 font-display text-3xl font-semibold text-primary">
          Education
        </h3>
        <ol className="timeline mt-10">
          {education.map(e => (
            <li key={e.title}>
              <p className="font-display text-xl text-accent">{e.years}</p>
              <h4 className="mt-1 text-lg font-semibold text-primary">
                {e.title}
              </h4>
              <p className="mt-1 text-foreground/80">
                {e.href ? (
                  <a href={e.href} {...ext} className={textLink}>
                    {e.place}
                  </a>
                ) : (
                  e.place
                )}
              </p>
              {e.focus && (
                <ul
                  className="mt-4 flex flex-wrap gap-2"
                  aria-label="Focus areas"
                >
                  {e.focus.map(f => (
                    <li
                      key={f}
                      className="rounded-full border border-gold-soft bg-card px-3 py-1 text-sm"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="py-20 lg:py-28">
      <div className="container">
        <Heading>Leadership and Experience</Heading>
        <div className="reveal relative mt-12 grid overflow-hidden rounded-[2rem] bg-primary text-primary-foreground md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="lattice relative grid min-h-64 place-items-center p-10">
            <div className="arch grid aspect-[3/4] w-52 place-content-center border border-gold-soft bg-primary text-center">
              <p className="font-display text-4xl font-semibold">LOCUS</p>
              <p className="font-display text-3xl text-gold-soft italic lining-nums">
                2027
              </p>
            </div>
          </div>
          <div className="p-8 md:p-12 md:pl-4 lg:py-16">
            <h3 className="font-display text-3xl font-semibold lg:text-4xl">
              Project Manager
            </h3>
            <a
              href="https://www.locus.com.np"
              {...ext}
              className="mt-2 inline-flex items-center gap-1.5 font-semibold text-gold-soft underline-offset-4 hover:underline"
            >
              LOCUS · Pulchowk Campus, IOE <ExternalLink className="size-4" />
            </a>
            <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-primary-foreground/85">
              LOCUS is the annual technology festival run by students of
              Pulchowk Campus, IOE. As Project Manager for LOCUS 2027, I help
              plan and coordinate the festival's projects and teams, keeping
              work on schedule from planning through to the event.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {[
                "Project Management",
                "Team Coordination",
                "Event Planning",
                "Leadership",
              ].map(t => (
                <li
                  key={t}
                  className="rounded-full border border-primary-foreground/25 px-3.5 py-1.5 text-sm"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="bg-secondary/40 py-20 lg:py-28">
      <div className="container">
        <Heading>Skills and Technologies</Heading>
        <div className="mt-12 grid gap-5 md:grid-cols-5">
          {skills.map(s => (
            <div
              key={s.group}
              className={`reveal rounded-3xl border border-border bg-card p-7 transition-shadow hover:shadow-lg ${s.wide ? "md:col-span-3" : "md:col-span-2"}`}
            >
              <h3 className="text-muted-foreground">{s.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-display text-2xl text-primary lg:text-[1.75rem]">
                {s.items.map(i => (
                  <li key={i} className="transition-colors hover:text-accent">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h3 className="mt-16 font-display text-3xl font-semibold text-primary">
          Attributes and Soft Skills
        </h3>
        <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map(s => (
            <li key={s.title} className="border-t border-gold-soft py-5">
              <p className="font-semibold text-primary">{s.title}</p>
              <p className="mt-1.5 text-[0.9375rem] text-foreground/75">
                {s.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-20 lg:py-28">
      <div className="container">
        <Heading>Featured Projects</Heading>
        <ol className="stack mt-12">
          {projects.map((p, i) => (
            <li key={p.title} style={{ "--i": i } as React.CSSProperties}>
              <article
                className={`grid overflow-hidden rounded-[2rem] border border-border bg-card shadow-xl shadow-primary/10 lg:h-[28rem] ${i % 2 ? "lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]" : "lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]"}`}
              >
                <div
                  className={`relative aspect-[16/10] overflow-hidden bg-secondary lg:aspect-auto ${i % 2 ? "lg:order-2" : ""}`}
                >
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.imageAlt}
                      width={800}
                      height={500}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 size-full object-cover object-top"
                    />
                  ) : (
                    <div className="lattice absolute inset-0 grid place-items-center">
                      <span className="arch grid h-44 w-32 place-items-center border border-gold-soft bg-card">
                        <Briefcase className="size-12 text-accent" />
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex flex-col p-7 lg:p-10">
                  <h3 className="font-display text-2xl leading-tight font-semibold text-primary lg:text-3xl">
                    {p.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-foreground/80">
                    {p.description}
                  </p>
                  <ul
                    className="mt-5 flex flex-wrap gap-2"
                    aria-label="Tech stack"
                  >
                    {p.tech.map(t => (
                      <li
                        key={t}
                        className="rounded-full bg-secondary px-3 py-1 text-sm text-primary"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-3 pt-7">
                    {p.link && (
                      <Button
                        asChild
                        className="h-11 rounded-full bg-primary px-6 text-primary-foreground hover:bg-primary/90"
                      >
                        <a
                          href={p.link}
                          {...ext}
                          aria-label={`View ${p.title}`}
                        >
                          View <ExternalLink className="size-4" />
                        </a>
                      </Button>
                    )}
                    <Button
                      asChild
                      variant="outline"
                      className="h-11 rounded-full border-primary/30 bg-transparent px-6 text-primary hover:bg-primary/5 hover:text-primary"
                    >
                      <a
                        href={p.github ?? p.profile}
                        {...ext}
                        aria-label={
                          p.github
                            ? `${p.title} on GitHub`
                            : "My GitHub profile"
                        }
                      >
                        {p.github ? "GitHub" : "My GitHub"}{" "}
                        <Github className="size-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>

        <h3 className="mt-16 font-display text-3xl font-semibold text-primary">
          Other Projects
        </h3>
        <ul className="mt-6 grid gap-5 sm:grid-cols-3">
          {otherProjects.map(({ name, icon: Icon, href }) => (
            <li key={name}>
              <a
                href={href}
                {...ext}
                className="group flex items-center gap-4 rounded-3xl border border-border bg-card p-5 transition-shadow hover:shadow-lg"
              >
                <span className="grid h-16 w-12 flex-none place-items-center rounded-t-full rounded-b-lg border border-gold-soft bg-secondary text-accent">
                  <Icon className="size-5" />
                </span>
                <span>
                  <span className="block font-semibold text-primary group-hover:text-accent">
                    {name}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {href.endsWith("anilbk10")
                      ? "Check my GitHub for more details"
                      : "See it on GitHub"}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="container">
        <div className="relative overflow-hidden rounded-[2rem] border border-gold-soft bg-card">
          <div
            aria-hidden="true"
            className="lattice h-20 border-b border-gold-soft"
          />
          <div className="px-6 py-12 text-center md:px-12 lg:py-16">
            <h2 className="font-display text-4xl font-semibold text-primary md:text-6xl">
              Get In Touch
            </h2>
            <p className="mx-auto mt-5 max-w-[54ch] text-lg text-foreground/80">
              I'm always interested in hearing about new opportunities and
              exciting projects. Feel free to reach out through any of these
              channels!
            </p>
            <a
              href="mailto:abk33916@gmail.com"
              className="mt-8 inline-block font-display text-[clamp(1.5rem,5.5vw,3.5rem)] leading-tight break-all text-accent lining-nums underline decoration-gold-soft decoration-1 underline-offset-8 hover:text-primary"
            >
              abk33916@gmail.com
            </a>
            <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-foreground/85">
              <a
                href="tel:+9779867525552"
                className="inline-flex min-h-11 items-center gap-2 hover:text-accent"
              >
                <Phone className="size-4 text-accent" /> 9867525552
              </a>
              <span className="inline-flex min-h-11 items-center gap-2">
                <MapPin className="size-4 text-accent" /> Pulchowk, Lalitpur,
                Nepal
              </span>
            </div>
          </div>
          <ul className="grid border-t border-border sm:grid-cols-2 lg:grid-cols-4">
            {socials.map(({ label, handle, href, icon: Icon }) => (
              <li
                key={label}
                className="border-border max-lg:border-b lg:not-last:border-r"
              >
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="flex items-center gap-4 px-7 py-6 transition-colors hover:bg-secondary/60"
                >
                  <Icon className="size-6 text-accent" />
                  <span>
                    <span className="block font-semibold text-primary">
                      {label}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {handle}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="-mt-14">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <section id="certificates" className="bg-secondary/40 py-20 lg:py-28">
          <div className="container">
            <Heading>Certifications and Achievements</Heading>
            <div className="mt-12">
              <Certificates />
            </div>
          </div>
        </section>
        <Contact />
      </main>

      <footer className="bg-primary py-10 text-primary-foreground">
        <div className="container flex flex-wrap items-center justify-between gap-6 max-sm:justify-center max-sm:text-center">
          <div>
            <p>© 2026 Anil BK. All rights reserved.</p>
            <p className="mt-1 text-sm opacity-80">
              Designed with care | Built with React and TailwindCSS
            </p>
          </div>
          <SocialIcons dark className="max-sm:justify-center" />
        </div>
      </footer>
    </div>
  );
}
