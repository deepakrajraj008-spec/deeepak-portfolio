"use client";
// Drop this file in app/page.tsx. Put profile.jpg in /public.
// Install: npm i lucide-react   (Tailwind CSS must already be set up)
import { useEffect, useRef, useState } from "react";
import {
  Github, Linkedin, Mail, Phone, MapPin, ArrowUp, Download, ExternalLink,
  Send, Briefcase, GraduationCap, Code2, Rocket, Layers, Terminal, Sun, Moon,
} from "lucide-react";

// ---------- EDIT YOUR DETAILS HERE ----------
const ME = {
  name: "Deepak Kumar",
  initials: "DK",
  role: "Aspiring Full Stack Developer",
  location: "Lucknow, Uttar Pradesh, India",
  email: "deepakrajraj008@gmail.com",
  phone: "+91 91429 64916",
  github: "https://github.com/deepakrajraj008-spec",
  linkedin: "https://www.linkedin.com/in/deepak-kumar-a86022392",
  cv: "/Deepak_Kumar_CV.pdf",
};

const skills: Record<string, string[]> = {
  Frontend: ["HTML5", "CSS3", "JavaScript"],
  Backend: ["Python", "Flask", "OpenCV"],
  Languages: ["Python", "JavaScript", "C (learning)"],
  Tools: ["Git", "GitHub", "GitHub Pages", "Render"],
};

const projects = [
  { t: "AI Face Attendance", shot: "/projects/face-attendance.jpg", c: "Full Stack", d: "AI-powered attendance web app that detects and recognises faces in real time to automate daily attendance logging.", tags: ["Python", "Flask", "OpenCV"], gh: "https://github.com/deepakrajraj008-spec/automated-face-attandance-pro", live: "https://automated-face-attandance-pro.onrender.com/" },
  { t: "ID Card Generator", shot: "/projects/id-card.jpg", c: "Frontend", d: "Generates an ID card from entered details, right in the browser.", tags: ["HTML", "CSS", "JavaScript"], gh: "https://github.com/deepakrajraj008-spec/ID-Card-Generator", live: "https://deepakrajraj008-spec.github.io/ID-Card-Generator/" },
  { t: "Bakery Website", shot: "/projects/bakery.jpg", c: "Frontend", d: "Responsive bakery website built with HTML, CSS and JavaScript.", tags: ["HTML", "CSS", "JavaScript"], gh: "https://github.com/deepakrajraj008-spec/Bakery-Website", live: "https://deeepak-portfolio-bws7.vercel.app" },
  { t: "Calculator", shot: "/projects/calculator.jpg", c: "Frontend", d: "Calculator web app built with HTML, CSS and JavaScript.", tags: ["HTML", "CSS", "JavaScript"], gh: "https://github.com/deepakrajraj008-spec/CALCULATOR", live: "https://deepakrajraj008-spec.github.io/CALCULATOR/" },
  { t: "Games", shot: "/projects/games.jpg", c: "Frontend", d: "Browser games built with HTML, CSS and JavaScript.", tags: ["HTML", "CSS", "JavaScript"], gh: "https://github.com/deepakrajraj008-spec/Games", live: "https://deepakrajraj008-spec.github.io/Games/" },
  { t: "Image Resizer", shot: "/projects/Resizer.jpeg", c: "Frontend", d: "Resizes and downloads images directly in the browser.", tags: ["HTML", "CSS", "JavaScript"], gh: "https://github.com/deepakrajraj008-spec/Image-Resizer", live: "https://image-resizer-chi-two.vercel.app/" },
  { t: "Data Visualizer", shot: "/projects/data-visualizer.jpg", c: "Full Stack", d: "Student marks dashboard that turns academic data into clear, interactive charts.", tags: ["Flask", "SQLite", "JavaScript"], gh: "https://github.com/deepakrajraj008-spec/Data-Visualizer", live: "https://data-visualizer-teal.vercel.app" },
  { t: "NoteFlix", shot: "/projects/noteflix.png", c: "Full Stack", d: "A student resource library for organizing and sharing study files.", tags: ["React", "Firebase", "Vercel"], gh: "https://github.com/deepakrajraj008-spec/noteflix", live: "https://noteflix-delta.vercel.app" },
  { t: "Crop Price Forecasting", c: "Frontend", d: "Predictive crop price interface that helps users explore mandi price information for different crops and states.", tags: ["HTML", "JavaScript", "API"], gh: "https://github.com/deepakrajraj008-spec/Crop-Price-Forcasting", live: "https://crop-price-forcasting.vercel.app" },
  { t: "Smart PDF Maker", c: "Full Stack", d: "Web tool for creating and managing PDF documents with a lightweight Python and Flask backend.", tags: ["Python", "Flask", "HTML", "JavaScript"], gh: "https://github.com/deepakrajraj008-spec/smart-pdf-maker-", live: "https://smart-pdf-maker.onrender.com/" },
  { t: "Video Clipper", shot: "/projects/video-clipper.svg", c: "Backend", d: "FFmpeg-based tool that cuts long videos into 9:16, 1:1 or custom clips and adds headings and thumbnails.", tags: ["Python", "FFmpeg", "Shell"], gh: "https://github.com/deepakrajraj008-spec/VIDEO-CLIPPER", live: "https://video-clipper-3qfd.onrender.com/" },
];

const timeline = {
  Experience: [
    { t: "Web Designing Workshop", o: "Hands-on training", d: "Completed", b: ["Built a calculator, an ID card generator, games and a bakery website using HTML, CSS and JavaScript."] },
  ],
  Education: [
    { t: "B.Tech in Computer Science (Pursuing)", o: "SR Institute of Management and Technology, affiliated to AKTU, Lucknow", d: "2nd Year", b: ["Interested in web development and programming."] },
    { t: "Intermediate (Class 12)", o: "S.M. Inter College, Hajipur, Vaishali, Bihar. Board: BSEB", d: "80%", b: [] },
    { t: "Matriculation (Class 10)", o: "S.A. International Public School, Silao, Nalanda, Bihar. Board: CBSE", d: "82%", b: [] },
  ],
};
const tIcon = { Experience: Briefcase, Education: GraduationCap };

const roles = ["Aspiring Full Stack Developer", "B.Tech CSE Student", "Web & Python Learner"];

const nav = ["About", "Skills", "Projects", "Experience", "Education", "Contact"];
const idFor = (n: string) => (n === "Certs" ? "certifications" : n.toLowerCase());
const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const card = "rounded-2xl border border-[#E5E7EB] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg";

// Card image: your own screenshot (add `shot: "/projects/name.png"` to a project) or an automatic screenshot of the live demo.
const autoShot = (u: string) => `https://image.thum.io/get/width/800/crop/500/${u}`;
function ProjectImage({ p }: { p: (typeof projects)[number] }) {
  const [failed, setFailed] = useState(false);
  const src = (p as { shot?: string }).shot || (p.live ? autoShot(p.live) : "");
  const Icon = p.c === "Full Stack" ? Layers : p.c === "Backend" ? Terminal : Code2;
  return (
    <div className="relative grid h-40 place-items-center overflow-hidden bg-gradient-to-br from-accent-soft to-emerald-50 text-accent">
      <Icon size={40} />
      {src && !failed && (
        <img src={src} alt={`${p.t} screenshot`} loading="lazy" onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover object-top transition duration-500 hover:scale-105" />
      )}
    </div>
  );
}

function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.1 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`transition-all duration-700 ease-out ${on ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>{children}</div>;
}
const Pill = ({ children }: { children: React.ReactNode }) => (
  <span className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-sm text-gray-700">{children}</span>
);
const Section = ({ id, title, sub, children, alt }: { id: string; title: string; sub: string; children: React.ReactNode; alt?: boolean }) => (
  <section id={id} className={`border-t border-gray-100 py-20 ${alt ? "bg-alt/60" : ""}`}>
    <div className="mx-auto max-w-6xl px-5">
      <Reveal><h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">{title}</h2>
      <p className="mb-10 mt-2 text-gray-500">{sub}</p>
      {children}
      </Reveal>
    </div>
  </section>
);
const Tabs = ({ items, value, set }: { items: string[]; value: string; set: (v: string) => void }) => (
  <div className="mb-8 flex flex-wrap gap-2">
    {items.map((i) => (
      <button key={i} onClick={() => set(i)} className={`rounded-full px-5 py-2 text-sm font-medium transition ${value === i ? "bg-accent text-white" : "border border-[#E5E7EB] bg-white text-gray-600 hover:border-accent"}`}>{i}</button>
    ))}
  </div>
);
const Available = ({ text }: { text: string }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-sm font-medium text-emerald-700">
    <span className="h-2 w-2 rounded-full bg-[#10B981]" />{text}
  </span>
);

export default function Portfolio() {
  const [cat, setCat] = useState("Backend");
  const [filter, setFilter] = useState("All");
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("top");
  const [typed, setTyped] = useState("");
  const [theme, setTheme] = useState("light");
  const [color, setColor] = useState("emerald");
  useEffect(() => {
    const root = document.documentElement;
    setTheme(root.dataset.theme === "dark" ? "dark" : "light");
    setColor(root.dataset.color || "emerald");
  }, []);
  const applyTheme = (next: "light" | "dark") => {
    document.documentElement.dataset.theme = next;
    localStorage.setItem("portfolio-theme", next);
    setTheme(next);
  };
  const applyColor = (next: string) => {
    document.documentElement.dataset.color = next;
    localStorage.setItem("portfolio-color", next);
    setColor(next);
  };
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      setProgress((h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100);
      let cur = "top";
      for (const n of nav) { const el = document.getElementById(idFor(n)); if (el && el.getBoundingClientRect().top < 140) cur = idFor(n); }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    let i = 0, j = 0, del = false;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const w = roles[i];
      j += del ? -1 : 1;
      setTyped(w.slice(0, j));
      let wait = del ? 40 : 80;
      if (!del && j === w.length) { del = true; wait = 1400; }
      else if (del && j === 0) { del = false; i = (i + 1) % roles.length; wait = 300; }
      t = setTimeout(tick, wait);
    };
    tick();
    return () => clearTimeout(t);
  }, []);
  const shown = projects.filter((p) => filter === "All" || p.c === filter);
  const socials = [
    { n: "GitHub", h: ME.github, I: Github }, { n: "LinkedIn", h: ME.linkedin, I: Linkedin },
    { n: "Email", h: `mailto:${ME.email}`, I: Mail }, { n: "Call", h: `tel:${ME.phone.replace(/\s/g, "")}`, I: Phone },
  ];

  return (
    <main className="min-h-screen text-gray-900">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-[#E5E7EB] bg-page/90 backdrop-blur">
        <div className="absolute bottom-0 left-0 h-0.5 bg-accent transition-[width] duration-100" style={{ width: `${progress}%` }} />
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <button onClick={() => go("top")} className="flex items-center gap-3 font-semibold">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-sm text-white">{ME.initials}</span>{ME.name}
          </button>
          <div className="hidden gap-7 text-sm text-gray-600 lg:flex">
            {nav.map((n) => <button key={n} onClick={() => go(idFor(n))} className={`transition hover:text-accent ${active === idFor(n) ? "font-semibold text-accent" : ""}`}>{n}</button>)}
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-1 rounded-full border border-[#E5E7EB] bg-white p-1 sm:flex" aria-label="Choose accent color" role="group">
              {[
                ["emerald", "bg-emerald-600"],
                ["blue", "bg-blue-600"],
                ["violet", "bg-violet-600"],
                ["rose", "bg-rose-600"],
              ].map(([name, classes]) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => applyColor(name)}
                  aria-label={`${name} accent`}
                  aria-pressed={color === name}
                  className={`h-5 w-5 rounded-full ${classes} transition ${color === name ? "ring-2 ring-accent ring-offset-2" : "opacity-70 hover:opacity-100"}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => applyTheme(theme === "dark" ? "light" : "dark")}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="grid h-9 w-9 place-items-center rounded-full border border-[#E5E7EB] bg-white text-gray-600 transition hover:border-accent hover:text-accent"
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button onClick={() => go("contact")} className="rounded-lg bg-accent px-5 py-2 text-sm font-medium text-white transition hover:bg-accent-dark hover:shadow-md">Hire Me</button>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden px-5 pb-20 pt-16 text-center">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 animate-blob rounded-full bg-accent/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 top-40 h-72 w-72 animate-blob rounded-full bg-emerald-300/30 blur-3xl [animation-delay:-6s]" />
        <div className="relative">
        <div className="relative mx-auto mb-8 h-52 w-52 sm:h-60 sm:w-60">
          <img src="/profile.jpg" alt={ME.name} className="h-full w-full rounded-full border-4 border-white object-cover object-top shadow-xl ring-2 ring-accent/30" />
          {[["Python", "-left-14 top-4"], ["Flask", "-right-12 top-10"], ["OpenCV", "-left-16 bottom-10"], ["JavaScript", "-right-10 bottom-2"]].map(([n, pos], i) => (
            <span key={n} style={{ animationDelay: `${i * 0.6}s` }} className={`animate-float absolute ${pos} hidden rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-medium text-accent shadow-md sm:block`}>{n}</span>
          ))}
        </div>
        <Available text="Available for opportunities" />
        <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl">Hi, I&apos;m <span className="bg-gradient-to-r from-accent to-accent2 bg-clip-text text-transparent">{ME.name}</span></h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-gray-500"><span className="font-semibold text-accent">{typed}<span className="animate-pulse">|</span></span> building practical web apps with HTML, CSS, JavaScript, Python and Flask.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button onClick={() => go("projects")} className="rounded-lg bg-accent px-6 py-3 font-medium text-white hover:bg-accent-dark">View My Work</button>
          <a href={ME.cv} download className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] px-6 py-3 font-medium hover:border-accent"><Download size={18} />Download CV</a>
        </div>
      </div>
      </section>

      {/* About */}
      <Section id="about" title="About Me" sub="A little about who I am and what I build.">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl bg-slate-900 text-sm shadow-lg">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3 text-xs text-slate-400">
              <i className="h-3 w-3 rounded-full bg-red-400" /><i className="h-3 w-3 rounded-full bg-yellow-400" /><i className="h-3 w-3 rounded-full bg-green-400" /><span className="ml-2">developer.ts</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono leading-7 text-slate-200">{`const developer = {
  name: "${ME.name}",
  role: "${ME.role}",
  stack: ["HTML", "CSS", "JavaScript", "Python"],
  location: "${ME.location}",
  studying: "B.Tech CSE, AKTU",
  available: true,
};`}</pre>
          </div>
          <div>
            <p className="leading-7 text-gray-600">I&apos;m a second-year B.Tech student at SR Institute of Management and Technology (AKTU), Lucknow. I enjoy building web pages with HTML, CSS and JavaScript, and I&apos;m learning Python and C. Right now I&apos;m building an AI face attendance system with Python, Flask and OpenCV.</p>
            <div className="my-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[["12", "Projects"], ["11", "Live demos"], ["2nd", "Year B.Tech"], ["4", "Languages"]].map(([n, l]) => (
                <div key={l} className={`${card} p-4 text-center`}><div className="text-2xl font-bold text-accent">{n}</div><div className="text-xs text-gray-500">{l}</div></div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">{["HTML", "CSS", "JavaScript", "Python", "Flask", "OpenCV"].map((t) => <Pill key={t}>{t}</Pill>)}</div>
          </div>
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" title="My Skills" sub="Technologies I use to build and ship." alt>
        <Tabs items={Object.keys(skills)} value={cat} set={setCat} />
        <div className="flex flex-wrap gap-3">
          {skills[cat].map((s) => <span key={s} className={`${card} px-5 py-3 text-sm font-medium`}>{s}</span>)}
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" title="Projects Showcase" sub="Things I have built and deployed.">
        <Tabs items={["All", "Full Stack", "Backend", "Frontend"]} value={filter} set={setFilter} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <article key={p.t} className={`${card} flex flex-col overflow-hidden`}>
              <ProjectImage p={p} />
              <div className="flex flex-1 flex-col gap-3 p-5">
                <h3 className="text-lg font-semibold">{p.t}</h3>
                <p className="text-sm text-gray-500">{p.d}</p>
                <div className="flex flex-wrap gap-2">{p.tags.map((t) => <Pill key={t}>{t}</Pill>)}</div>
                <div className="mt-auto flex gap-5 pt-2 text-sm font-medium text-accent">
                  <a href={p.gh} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5"><Github size={16} />GitHub</a>
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5"><ExternalLink size={16} />Live Demo</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Experience, Certs, Education */}
      {(Object.keys(timeline) as (keyof typeof timeline)[]).map((k, i) => {
        const Icon = tIcon[k];
        return (
          <Section key={k} id={k.toLowerCase()} title={k} sub={k === "Experience" ? "Hands-on training and workshops." : "My academic background."} alt={i % 2 === 0}>
            <div className="grid gap-4">
              {timeline[k].map((e) => (
                <div key={e.t} className={`${card} flex gap-4 p-6`}>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent"><Icon size={22} /></span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-semibold">{e.t}</h3>
                      <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">{e.d}</span>
                    </div>
                    <p className="text-sm text-gray-500">{e.o}</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-600">{e.b.map((b) => <li key={b}>{b}</li>)}</ul>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        );
      })}

      {/* Contact */}
      <Section id="contact" title="Get In Touch" sub="Open to new roles, freelance work and collaborations.">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="grid gap-4">
            {[[Mail, "Email", ME.email], [Phone, "Phone", ME.phone], [MapPin, "Location", ME.location]].map(([I, l, v]) => {
              const Ic = I as typeof Mail;
              return (
                <div key={l as string} className={`${card} flex items-center gap-4 p-5`}>
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent"><Ic size={20} /></span>
                  <div><div className="text-xs text-gray-500">{l as string}</div><div className="font-medium">{v as string}</div></div>
                </div>
              );
            })}
          </div>
          <div>
            <div className="mb-5 grid grid-cols-2 gap-3">
              {socials.map(({ n, h, I }) => (
                <a key={n} href={h} target="_blank" rel="noreferrer" className={`${card} flex items-center justify-center gap-2 py-3 text-sm font-medium hover:border-accent hover:text-accent`}><I size={18} />{n}</a>
              ))}
            </div>
            <div className={`${card} border-l-4 border-l-accent p-6`}>
              <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wide text-emerald-600"><span className="h-2 w-2 rounded-full bg-[#10B981]" />AVAILABLE FOR WORK</div>
              <p className="mb-4 text-sm text-gray-500">Prefer a direct message? Reach out by email and I will reply quickly.</p>
              <a href={`mailto:${ME.email}`} className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent py-3 font-medium text-white hover:bg-accent-dark"><Send size={18} />Send an Email</a>
            </div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-[#E5E7EB] bg-alt/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
          <div>
            <div className="mb-3 flex items-center gap-3 font-semibold"><span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-sm text-white">{ME.initials}</span>{ME.name}</div>
            <p className="mb-4 max-w-xs text-sm text-gray-500">{ME.role} building practical, well-made web apps.</p>
            <Available text="Open to Opportunities" />
          </div>
          <div>
            <h4 className="mb-3 font-semibold">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2 text-sm text-gray-500">{nav.map((n) => <button key={n} onClick={() => go(idFor(n))} className="text-left hover:text-accent">{n}</button>)}</div>
          </div>
          <div>
            <h4 className="mb-3 font-semibold">Connect</h4>
            <div className="flex gap-3">{socials.map(({ n, h, I }) => <a key={n} href={h} aria-label={n} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-lg border border-[#E5E7EB] bg-white hover:text-accent"><I size={18} /></a>)}</div>
          </div>
        </div>
        <div className="border-t border-[#E5E7EB]">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 text-sm text-gray-500">
            <span>© 2026 {ME.name}. All rights reserved.</span>
            <button onClick={() => go("top")} className="inline-flex items-center gap-1.5 hover:text-accent"><ArrowUp size={16} />Back to top</button>
          </div>
        </div>
      </footer>
    </main>
  );
}
