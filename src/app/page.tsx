import Image from "next/image";
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  CloudCog,
  Code2,
  Database,
  Download,
  ExternalLink,
  FileText,
  GitFork,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";
import AnimatedAvatar from "@/components/AnimatedAvatar";
import ContactForm from "@/components/ContactForm";
import ProjectPreview from "@/components/ProjectPreview";
import SiteHeader from "@/components/SiteHeader";

const skillGroups = [
  {
    number: "01",
    label: "Interface",
    title: "Frontend",
    icon: Code2,
    skills: [
      "React.js",
      "Next.js",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "React Native",
    ],
  },
  {
    number: "02",
    label: "Systems",
    title: "Backend & APIs",
    icon: Database,
    skills: ["Node.js", "Express.js", "Laravel", "REST APIs", "PHP"],
  },
  {
    number: "03",
    label: "Foundation",
    title: "Languages & Data",
    icon: Sparkles,
    skills: [
      "JavaScript",
      "TypeScript",
      "Java",
      "Python",
      "MySQL",
      "MongoDB",
    ],
  },
  {
    number: "04",
    label: "Delivery",
    title: "Cloud, DevOps & Tools",
    icon: CloudCog,
    skills: [
      "AWS",
      "Docker",
      "Kubernetes",
      "Linux",
      "CI/CD",
      "Git & GitHub",
      "Firebase",
    ],
  },
] as const;

type Project = {
  number: string;
  title: string;
  type: string;
  description: string;
  tags: readonly string[] | string[];
  accent: string;
  url: string;
  liveUrl?: string;
  preview?: string;
  previewVideo?: string;
  previewSlides?: string[];
};

const projects: Project[] = [
  {
    number: "01",
    title: "Avondora Travels",
    type: "Travel platform · Laravel",
    description:
      "A luxury Sri Lanka and Maldives travel website covering multi-day journeys, day tours, destinations, and booking forms, with an admin CMS for content management.",
    tags: ["Laravel", "PHP", "Blade", "JavaScript"],
    accent: "violet",
    url: "https://github.com/ameshanethmini/AVONDORA-Travels-website-",
    liveUrl: "https://www.avondora.com/",
    preview: "/projects/avondora.svg",
  },
  {
    number: "02",
    title: "Dermas Website",
    type: "Frontend platform · Next.js",
    description:
      "A modern dermatology website built with Next.js, TypeScript, and Tailwind CSS, focused on a clean interface and a smooth patient-facing experience.",
    tags: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
    accent: "blue",
    url: "https://github.com/ameshanethmini/Dermas_WebSite",
    preview: "/projects/dermas-website.svg",
  },
  {
    number: "03",
    title: "Manufacturing Management App",
    type: "Mobile app · Node.js API",
    description:
      "A production workflow app with a React Native (Expo) mobile UI and a Node.js / Express API backend for job tracking across cutting, washing, QC, packing, and warehouse stages.",
    tags: ["React Native", "Expo", "Node.js", "Express.js"],
    accent: "cyan",
    url: "https://github.com/ameshanethmini/amesha_manufacturing_app",
    preview: "/projects/manufacturing-dashboard.png",
  },
  {
    number: "04",
    title: "Driving Management System",
    type: "Web application · Java",
    description:
      "A driving management application combining a web frontend with Java-based application logic to support structured driving-related workflows.",
    tags: ["Java", "HTML & CSS", "JavaScript"],
    accent: "violet",
    url: "https://github.com/ameshanethmini/driving_management_system",
    preview: "/projects/driving.svg",
    previewSlides: [
      "/projects/driving-home.png",
      "/projects/driving-appointment.png",
      "/projects/driving-contact.png",
    ],
  },
  {
    number: "05",
    title: "Dermas System",
    type: "Business system · Laravel",
    description:
      "A Laravel backend and operations system for managing dermatology services, content, and day-to-day business workflows alongside the public website.",
    tags: ["Laravel", "PHP", "Blade"],
    accent: "blue",
    url: "https://github.com/ameshanethmini/Dermas_System",
    preview: "/projects/dermas-system.svg",
  },
  {
    number: "06",
    title: "Cosmetics E-Commerce",
    type: "Commerce platform · Laravel",
    description:
      "A full cosmetics store with product and category management, order processing, payments, and shipping workflows built on Laravel, Blade, and MySQL.",
    tags: ["Laravel", "Blade", "MySQL"],
    accent: "cyan",
    url: "https://github.com/ameshanethmini/Cosmetics-shop",
    liveUrl: "https://cosmeticshop.lk/",
    preview: "/projects/cosmetics.svg",
  },
  {
    number: "07",
    title: "Online Payment Fraud Detection",
    type: "Campus group project · AI/ML",
    description:
      "A machine learning project that detects fraudulent online transactions using under-sampling and model comparison across Decision Tree, Random Forest, SVM, MLP, Logistic Regression, and XGBoost.",
    tags: ["Python", "Jupyter", "Machine Learning"],
    accent: "violet",
    url: "https://github.com/ameshanethmini/AIML-Y2S1-Online-payment-fraud-detection",
    preview: "/projects/fraud-detection.svg",
    previewSlides: [
      "/projects/fraud-roc.png",
      "/projects/fraud-report.png",
      "/projects/fraud-metrics.png",
    ],
  },
  {
    number: "08",
    title: "Hayaku Japan Taxi",
    type: "Booking platform · Laravel",
    description:
      "A luxury airport and city taxi booking platform for Japan, with journey flows and an admin dashboard for managing bookings.",
    tags: ["Laravel", "PHP", "Blade", "JavaScript"],
    accent: "blue",
    url: "https://github.com/ameshanethmini/Japan-Taxi",
    liveUrl: "https://ginzataxi.com",
    preview: "/projects/japan-taxi.svg",
  },
  {
    number: "09",
    title: "PetHeed Animal Clinic",
    type: "Clinic system · Laravel",
    description:
      "A veterinary clinic management system with patient records, a doctor dashboard, POS billing, treatment scheduling, and financial reporting.",
    tags: ["Laravel", "PHP", "Blade"],
    accent: "cyan",
    url: "https://github.com/ameshanethmini/PetHeed-Animal-Clinic---Management-System",
    preview: "/projects/petheed.svg",
  },
];

const certifications = [
  {
    year: "2026",
    title: "Docker Training Course for the Absolute Beginner",
    issuer: "KodeKloud",
    file: "/certificates/docker-beginner.pdf",
  },
  {
    year: "2026",
    title: "AWS Basics",
    issuer: "KodeKloud",
    file: "/certificates/aws-basics.pdf",
  },
  {
    year: "2025",
    title: "ReactJS Master Course",
    issuer: "EpicLearn Education",
  },
];

export default function Home() {
  return (
    <div className="site-shell">
      <SiteHeader />

      <main id="main">
        <section className="hero section" id="home">
          <div className="hero-glow" />
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" />
              Open to internships
            </div>
            <h1>
              <span className="hero-name">Amesha Rajapaksha</span>
              Building thoughtful
              <br />
              digital <span className="hero-accent">experiences.</span>
            </h1>
            <p className="hero-lead">
              I&apos;m <strong>Amesha Rajapaksha</strong>, an Information
              Technology undergraduate at SLIIT and Web Developer at E Media
              Solution. I build responsive web applications and keep growing
              across software development, DevOps, cloud, and machine learning.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                View my work <ArrowRight size={18} />
              </a>
              <a
                className="button button-secondary"
                href="/Amesha-Rajapaksha-CV.pdf"
                download="Amesha-Rajapaksha-CV.pdf"
              >
                <Download size={18} /> Download CV
              </a>
              <a className="button button-secondary" href="#contact">
                Get in touch
              </a>
            </div>
            <div className="hero-socials" aria-label="Professional profiles">
              <a
                href="https://github.com/ameshanethmini"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitFork size={15} /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/amesha-rajapaksha-33aa36304/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <BriefcaseBusiness size={15} /> LinkedIn
              </a>
              <a href="mailto:ameshanethmini25@gmail.com">
                <Mail size={15} /> Email
              </a>
              <a href="tel:+94742157574">
                <Phone size={15} /> +94 74 215 7574
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one" aria-hidden="true" />
            <div className="orbit orbit-two" aria-hidden="true" />
            <div className="hero-portrait">
              <div className="portrait-ring" aria-hidden="true" />
              <Image
                src="/main.jpeg"
                alt="Portrait of Amesha Rajapaksha"
                fill
                sizes="(max-width: 700px) 300px, 390px"
                quality={88}
                priority
              />
              <div className="portrait-shade" aria-hidden="true" />
            </div>
            <div className="floating-chip chip-react" aria-hidden="true">
              <Code2 size={18} /> React.js
            </div>
            <div className="floating-chip chip-craft" aria-hidden="true">
              <Sparkles size={18} /> Laravel &amp; Next.js
            </div>
          </div>
        </section>

        <section className="section about-grid" id="about">
          <div>
            <p className="section-kicker">01 — About me</p>
            <h2>
              Curious by nature.
              <br />
              Driven by impact.
            </h2>
            <AnimatedAvatar />
          </div>
          <div className="about-copy">
            <p className="lead-copy">
              I&apos;m a BSc (Hons) Information Technology undergraduate at
              SLIIT, with a strong interest in software development, DevOps,
              cloud computing, and AI/ML.
            </p>
            <p>
              Alongside my studies, I work as a Web Developer at E Media
              Solution (Pvt) Ltd. I design and deliver frontend and backend
              features, integrate APIs and databases, and support applications
              through testing, optimisation, and deployment.
            </p>
            <p>
              I enjoy turning requirements into clear, reliable digital
              products, and I&apos;m looking to contribute to real-world teams
              through internships and collaborative engineering work.
            </p>
            <div className="mini-details">
              <span>
                <Code2 size={16} /> Full stack web development
              </span>
              <span>
                <GraduationCap size={16} /> SLIIT undergraduate
              </span>
              <span>
                <MapPin size={16} /> Maho, Sri Lanka
              </span>
            </div>
          </div>
          <div className="life-gallery">
            <figure className="life-shot life-shot-wide">
              <Image
                src="/photos/team-workshop.png"
                alt="Amesha collaborating with teammates around laptops in a professional workspace"
                fill
                sizes="(max-width: 700px) 100vw, (max-width: 1000px) 100vw, 42vw"
                quality={85}
              />
              <figcaption>Collaborating on product work with the team</figcaption>
            </figure>
            <figure className="life-shot life-shot-portrait">
              <Image
                src="/photos/portrait-full.png"
                alt="Amesha Rajapaksha in professional attire"
                fill
                sizes="(max-width: 700px) 100vw, (max-width: 1000px) 40vw, 24vw"
                quality={88}
              />
            </figure>
            <figure className="life-shot">
              <Image
                src="/photos/team-project.png"
                alt="Amesha with collaborators celebrating a project milestone"
                fill
                sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 34vw"
                quality={85}
              />
              <figcaption>A project milestone with collaborators</figcaption>
            </figure>
          </div>
        </section>

        <section className="skills-section section" id="skills">
          <div className="section-heading">
            <div>
              <p className="section-kicker">02 — Capabilities</p>
              <h2>Skills &amp; technologies</h2>
            </div>
            <p>
              The languages, frameworks, and tools I use to design, build, and
              ship web applications.
            </p>
          </div>
          <div className="capability-grid">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <article className="capability-card" key={group.title}>
                  <div className="capability-title">
                    <span>
                      <Icon size={21} />
                    </span>
                    <div>
                      <p>
                        {group.number} / {group.label}
                      </p>
                      <h3>{group.title}</h3>
                    </div>
                  </div>
                  <div className="skill-pills">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="timeline-section section" id="experience">
          <div className="section-heading">
            <div>
              <p className="section-kicker">03 — Journey</p>
              <h2>Experience &amp; education</h2>
            </div>
          </div>
          <div className="timeline">
            <article className="timeline-item">
              <div className="timeline-icon">
                <BriefcaseBusiness size={20} />
              </div>
              <div className="timeline-content">
                <div className="timeline-topline">
                  <p className="timeline-type">Professional experience</p>
                  <span className="timeline-badge">Current</span>
                </div>
                <div className="timeline-date">2024 — Present</div>
                <h3>Web Developer</h3>
                <h4>
                  <BriefcaseBusiness size={15} /> E Media Solution (Pvt) Ltd
                </h4>
                <p className="timeline-description">
                  Building and maintaining responsive websites and web
                  applications, working across frontend, backend, and the full
                  delivery cycle.
                </p>
                <ul className="timeline-list">
                  <li>
                    Developed and maintained websites and web applications using
                    modern languages, frameworks, and web technologies.
                  </li>
                  <li>
                    Collaborated with clients and teammates to analyse
                    requirements and deliver tailored software solutions.
                  </li>
                  <li>
                    Designed and implemented frontend and backend functionality,
                    including databases, APIs, and third-party integrations.
                  </li>
                  <li>
                    Supported testing, debugging, performance optimisation, and
                    deployment across the software lifecycle.
                  </li>
                </ul>
                <div className="timeline-tags">
                  <span>Web Development</span>
                  <span>Full Stack</span>
                  <span>Client Delivery</span>
                </div>
              </div>
            </article>
            <article className="timeline-item">
              <div className="timeline-icon">
                <GraduationCap size={20} />
              </div>
              <div className="timeline-content">
                <div className="timeline-topline">
                  <p className="timeline-type">Education</p>
                  <span className="timeline-badge timeline-badge-muted">
                    In progress
                  </span>
                </div>
                <div className="timeline-date">2024 — Present</div>
                <h3>BSc (Hons) in Information Technology</h3>
                <h4>
                  <GraduationCap size={15} /> Sri Lanka Institute of Information
                  Technology (SLIIT)
                </h4>
                <p className="timeline-description">
                  Building a practical foundation in software development,
                  problem-solving, and the systems behind dependable digital
                  products.
                </p>
                <div className="timeline-tags">
                  <span>Information Technology</span>
                  <span>Software Development</span>
                  <span>Problem Solving</span>
                </div>
              </div>
            </article>
            <article className="timeline-item">
              <div className="timeline-icon">
                <Award size={20} />
              </div>
              <div className="timeline-content">
                <div className="timeline-topline">
                  <p className="timeline-type">Education</p>
                  <span className="timeline-badge timeline-badge-muted">
                    Completed
                  </span>
                </div>
                <div className="timeline-date">2023</div>
                <h3>G.C.E. Advanced Level</h3>
                <h4>
                  <GraduationCap size={15} /> Vijayaba Central College, Maho
                </h4>
                <p className="timeline-description">
                  Technology stream, with a district rank of 167.
                </p>
                <div className="timeline-tags">
                  <span>Technology Stream</span>
                  <span>District Rank 167</span>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="projects-section section" id="projects">
          <div className="section-heading">
            <div>
              <p className="section-kicker">04 — Selected work</p>
              <h2>Projects</h2>
            </div>
            <p>
              Client, academic, and independent work spanning travel, healthcare,
              commerce, Java, MERN, and machine learning.
            </p>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article
                className={`project-card ${project.accent}`}
                key={project.title}
              >
                <div className="project-art">
                  <ProjectPreview
                    title={project.title}
                    preview={project.preview}
                    previewVideo={project.previewVideo}
                    previewSlides={project.previewSlides}
                  />
                  <div className="project-art-overlay" aria-hidden="true" />
                  <span>{project.number}</span>
                  <strong>{project.title}</strong>
                  <em>{project.tags[0]}</em>
                </div>
                <div className="project-body">
                  <p className="project-type">{project.type}</p>
                  <h3>
                    <a href={project.url} target="_blank" rel="noopener noreferrer">
                      {project.title}
                    </a>
                  </h3>
                  <p>{project.description}</p>
                  <div className="project-footer">
                    <div>
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      {project.liveUrl ? (
                        <a
                          className="project-live"
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live demo
                        </a>
                      ) : null}
                      <a
                        className="project-repository"
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        <GitFork size={17} aria-hidden="true" />
                        <ExternalLink size={15} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="certs-section section" id="certifications">
          <div className="section-heading">
            <div>
              <p className="section-kicker">05 — Credentials</p>
              <h2>Certifications</h2>
            </div>
            <p>
              Focused coursework in React, cloud fundamentals, and container
              workflows.
            </p>
          </div>
          <div className="cert-grid">
            {certifications.map((cert) => (
              <article className="cert-card" key={cert.title}>
                {"file" in cert && cert.file ? (
                  <div className="cert-preview">
                    <object
                      data={`${cert.file}#toolbar=0&navpanes=0&scrollbar=0`}
                      type="application/pdf"
                      aria-label={`${cert.title} certificate preview`}
                    >
                      <div className="cert-preview-fallback">
                        <Award size={28} />
                      </div>
                    </object>
                  </div>
                ) : (
                  <div className="cert-preview cert-preview-empty">
                    <Award size={28} />
                  </div>
                )}
                <div className="cert-body">
                  <p className="cert-year">{cert.year}</p>
                  <h3>{cert.title}</h3>
                  <p>{cert.issuer}</p>
                  {"file" in cert && cert.file ? (
                    <a
                      className="cert-link"
                      href={cert.file}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FileText size={15} /> View certificate
                    </a>
                  ) : (
                    <p className="cert-note">Certificate available on request</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="services-section section" id="services">
          <div className="section-heading">
            <div>
              <p className="section-kicker">06 — How I can contribute</p>
              <h2>What I bring</h2>
            </div>
          </div>
          <div className="service-grid">
            <article>
              <span>
                <Code2 size={24} />
              </span>
              <p>01</p>
              <h3>Frontend Development</h3>
              <p>
                I can build maintainable interfaces with React.js, Next.js, and
                Tailwind CSS, and work from existing designs or product needs.
              </p>
            </article>
            <article>
              <span>
                <Layers3 size={24} />
              </span>
              <p>02</p>
              <h3>Full Stack Delivery</h3>
              <p>
                I work across Laravel, Node.js, APIs, and databases — from
                requirements through implementation, testing, and deployment.
              </p>
            </article>
            <article>
              <span>
                <Users size={24} />
              </span>
              <p>03</p>
              <h3>Team Collaboration</h3>
              <p>
                I am used to working with clients and teammates, clarifying
                requirements, and shipping useful features in a live product
                environment.
              </p>
            </article>
            <article>
              <span>
                <Wrench size={24} />
              </span>
              <p>04</p>
              <h3>Learning Cloud &amp; DevOps</h3>
              <p>
                I am building practical skills in AWS, Docker, Linux, and CI/CD
                so I can support more of the delivery pipeline over time.
              </p>
            </article>
          </div>
        </section>

        <section className="contact-section section" id="contact">
          <div className="contact-inner">
            <p className="section-kicker">07 — Start a conversation</p>
            <h2>
              Have an idea worth
              <br />
              building together?
            </h2>
            <p>
              I&apos;m open to internships and meaningful web projects. Based in
              Maho, Sri Lanka, with a one-month notice period. I speak Sinhala
              and English.
            </p>
            <div className="contact-actions">
              <a
                className="button button-light"
                href="mailto:ameshanethmini25@gmail.com"
              >
                <Mail size={18} /> ameshanethmini25@gmail.com
              </a>
              <a className="button button-ghost" href="tel:+94742157574">
                <Phone size={18} /> +94 74 215 7574
              </a>
              <a
                className="button button-ghost"
                href="/Amesha-Rajapaksha-CV.pdf"
                download="Amesha-Rajapaksha-CV.pdf"
              >
                <Download size={18} /> Download CV
              </a>
            </div>
          </div>
          <ContactForm />
        </section>
      </main>

      <footer>
        <a className="brand" href="#home">
          AR<span>.</span>
        </a>
        <p>© 2026 Amesha Rajapaksha</p>
        <div className="footer-links">
          <a href="mailto:ameshanethmini25@gmail.com">Email</a>
          <a href="tel:+94742157574">Phone</a>
          <a
            href="https://github.com/ameshanethmini"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/amesha-rajapaksha-33aa36304/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
