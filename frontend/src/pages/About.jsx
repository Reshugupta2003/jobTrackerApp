import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { motion, useReducedMotion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  JobSearchIcon,
  ChromeIcon,
  File02Icon,
  GithubIcon,
  Linkedin01Icon,
} from "@hugeicons/core-free-icons";

/* ---------------------------------------------------------------
   Colour system = the four application statuses of the product:
   Applied (blue) · Interview (amber) · Offer (green) · Rejected (coral)
   --------------------------------------------------------------- */
const C = {
  ink: "#0c1224",
  blue: "#5aa9ff",
  amber: "#ffb547",
  green: "#3ddc97",
  coral: "#ff6b6b",
};
const STATUS_COLORS = [C.blue, C.amber, C.green, C.coral];

// Replace with your project repository link when it is public.
const REPO_URL = "https://github.com/Reshugupta2003";

// Example applications for the hero animation (fictional companies).
const SAMPLE = [
  { company: "Nimbus Labs", role: "Frontend Developer", status: "Applied", color: C.blue },
  { company: "Orbit Systems", role: "MERN Developer", status: "Interview", color: C.amber },
  { company: "Kite Software", role: "Software Engineer", status: "Offer", color: C.green },
  { company: "Fieldstone", role: "Backend Developer", status: "Rejected", color: C.coral },
];
const CHAOS = [
  { x: -30, y: 6, rotate: -8 },
  { x: 36, y: 54, rotate: 6 },
  { x: -18, y: 130, rotate: -4 },
  { x: 30, y: 200, rotate: 9 },
];

const PROBLEMS = [
  {
    color: C.blue,
    question: "How many jobs did we apply to today?",
    cost: "With no daily count, our goal of 10 a day was only a guess.",
    answer: "A daily count that fills up as you apply.",
  },
  {
    color: C.amber,
    question: "Where did we already apply?",
    cost: "Company names slipped away, and so did the links to the job posts.",
    answer: "Every company, role and job link saved in one list.",
  },
  {
    color: C.coral,
    question: "What happened after we applied?",
    cost: "Interview calls, offers and rejections had nowhere to live.",
    answer: "One status per application: applied, interview, offer or rejected.",
  },
];

const STORY = [
  {
    color: C.blue,
    title: "The plan",
    text: "We are two friends and full-stack developers, looking for our first developer roles. The plan was simple: apply to 10 companies every single day.",
  },
  {
    color: C.coral,
    title: "The mess",
    text: "Soon we could not say how many applications we had sent, which companies they went to, or who had called us for an interview, made an offer or rejected us. There was no record of any of it.",
  },
  {
    color: C.amber,
    title: "The idea",
    text: "What if applying and tracking were the same click? An extension that notices when you press Apply, fills in the details and saves them, and a dashboard where everything lives.",
    flow: ["Click Apply", "Form fills itself", "Edit if needed", "Saved to your dashboard"],
  },
  {
    color: C.green,
    title: "The build",
    text: "We decided to build it ourselves, the way a real product team would: feature branches, pull requests and a structured MERN codebase. An AI resume analyzer is part of it too.",
  },
  {
    color: "#ffffff",
    title: "What is next",
    text: "Finish it, polish it, and put it in the hands of other job seekers who are tired of applying in the dark.",
  },
];

// Photos go in public/team/. Set github / linkedin to a URL, or null to hide.
// IMPORTANT: copy your own links from your current file into this array.
const TEAM = [
  {
    name: "Reshu Gupta",
    role: "Full-Stack Developer",
    photo: "/team/reshu.jpeg",
    github: "https://github.com/Reshugupta2003",
    linkedin: "https://www.linkedin.com/in/reshu-gupta-423030290/",
    color: C.amber,
  },
  { name: "Harish Parley", role: "Full-Stack Developer", photo: "/team/harish.jpeg", github: "https://github.com/harishparley", linkedin: "https://www.linkedin.com/in/harishparley/", color: C.blue },
  
];

// status: "In development" | "Planned"
const PRODUCTS = [
  { icon: JobSearchIcon, color: C.blue, title: "Job tracker dashboard", status: "In development", text: "Every application in one place: company, role, date, link, status and notes." },
  { icon: ChromeIcon, color: C.amber, title: "Chrome extension", status: "Planned", text: "Saves an application the moment you click Apply, with the details already filled in." },
  { icon: File02Icon, color: C.green, title: "AI resume analyzer", status: "In development", text: "Honest feedback on your resume before you send it out." },
];

/* ------------------------------ helpers ------------------------------ */

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffb547]";

function Reveal({ children, delay = 0, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function StatusBar() {
  return (
    <div className="flex h-1.5 w-full" aria-hidden="true">
      {STATUS_COLORS.map((color) => (
        <span key={color} className="flex-1" style={{ backgroundColor: color }} />
      ))}
    </div>
  );
}

function Pill({ color, children, dark = false }) {
  return (
    <span
      className="inline-block rounded-full px-3 py-1 text-xs font-semibold"
      style={{ backgroundColor: `${color}26`, color: dark ? color : C.ink }}
    >
      {children}
    </span>
  );
}

/* Hero visual: the mess turns into a tracked list. */
function ChaosToOrder() {
  const reduce = useReducedMotion();
  const [ordered, setOrdered] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setOrdered(true), reduce ? 0 : 1800);
    return () => clearTimeout(timer);
  }, [reduce]);

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="relative h-93">
        {SAMPLE.map((job, i) => (
          <motion.div
            key={job.company}
            className="absolute inset-x-0 top-0 flex h-19 items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#141c3a] px-5 shadow-xl shadow-black/30"
            animate={ordered ? { x: 0, y: i * 98, rotate: 0 } : CHAOS[i]}
            transition={
              reduce
                ? { duration: 0 }
                : { type: "spring", stiffness: 90, damping: 14, delay: ordered ? i * 0.09 : 0 }
            }
            style={{ borderLeft: `4px solid ${ordered ? job.color : "#59627f"}` }}
          >
            <div className="min-w-0">
              <p className="truncate font-semibold text-white">{job.company}</p>
              <p className="truncate text-sm text-slate-400">{job.role}</p>
            </div>
            <span
              className="shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-500"
              style={{
                backgroundColor: ordered ? `${job.color}26` : "#ffffff14",
                color: ordered ? job.color : "#94a3b8",
              }}
            >
              {ordered ? job.status : "Status?"}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-sm text-slate-400" aria-live="polite">
          {ordered ? "Example: every application accounted for." : "Example: where did these go?"}
        </p>
        <button
          type="button"
          aria-pressed={ordered}
          onClick={() => setOrdered((value) => !value)}
          className={`rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-white/10 ${focusRing}`}
        >
          {ordered ? "Show the mess" : "Organise it"}
        </button>
      </div>
    </div>
  );
}

function TeamCard({ person }) {
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const initials = person.name.split(" ").map((part) => part[0]).join("").slice(0, 2);

  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="group relative aspect-10/11 overflow-hidden rounded-3xl bg-[#0c1224] shadow-lg transition-shadow duration-300 hover:shadow-2xl"
      style={{ borderTop: `4px solid ${person.color}` }}
    >
      {person.photo && !failed ? (
        <img
          src={person.photo}
          alt={`Photo of ${person.name}`}
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center text-8xl font-bold text-white/80"
        >
          {initials}
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#0c1224] via-[#0c1224]/80 to-transparent p-6 pt-28 text-white sm:p-8 sm:pt-32">
        <h3 className="text-2xl font-bold">{person.name}</h3>
        <p className="mt-1 text-slate-300">{person.role}</p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <Pill color={person.color} dark>
            MERN stack
          </Pill>
          <div className="flex items-center gap-4">
            {person.github && (
              <a href={person.github} target="_blank" rel="noopener noreferrer" aria-label={`${person.name} on GitHub`} className={`text-slate-300 transition-colors hover:text-white ${focusRing}`}>
                <HugeiconsIcon icon={GithubIcon} size={24} />
              </a>
            )}
            {person.linkedin && (
              <a href={person.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${person.name} on LinkedIn`} className={`text-slate-300 transition-colors hover:text-white ${focusRing}`}>
                <HugeiconsIcon icon={Linkedin01Icon} size={24} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* -------------------------------- page -------------------------------- */

// The sidebar (Header) and Footer come from App.jsx through <Outlet />.
function About() {
  const reduce = useReducedMotion();
  const isLoggedIn = useSelector((state) => state.auth.status);
  const lift = reduce ? undefined : { y: -6 };
  const spring = { type: "spring", stiffness: 300, damping: 22 };

  return (
    <div className="text-[#0c1224]">
      {/* ========== HERO ========== */}
      <section
        className="relative overflow-hidden bg-[#0c1224] text-white"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 lg:grid-cols-[1.1fr_1fr] lg:py-28">
          <div>
            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="text-4xl font-extrabold leading-[1.1] tracking-tight text-balance sm:text-5xl lg:text-6xl"
            >
              We applied to 10 jobs a day and lost track of every one.
            </motion.h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
              className="mt-6 max-w-xl text-lg/8 text-slate-300"
            >
              So two friends built the tracker we needed: a dashboard and a
              Chrome extension that record every application, where it went
              and what happened next.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
              className="mt-9 flex flex-wrap gap-4"
            >
              {!isLoggedIn && (
                <Link
                  to="/signup"
                  className={`rounded-lg bg-[#ffb547] px-6 py-3 font-semibold text-[#0c1224] transition duration-200 hover:-translate-y-0.5 hover:bg-[#ffc56e] ${focusRing}`}
                >
                  Start tracking
                </Link>
              )}
              <a
                href="#story"
                className={`rounded-lg border border-white/25 px-6 py-3 font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-white/10 ${focusRing}`}
              >
                Read our story
              </a>
            </motion.div>
          </div>

          <ChaosToOrder />
        </div>
        <StatusBar />
      </section>

      {/* ========== PROBLEM ========== */}
      <section className="bg-[#f4f6fb] px-6 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-balance sm:text-4xl lg:text-5xl">
              Applying was easy. Remembering was not.
            </h2>
            <p className="mt-5 max-w-2xl text-lg/8 text-slate-600">
              When you apply to ten companies a day, the days blur together.
              Without a record, you are job hunting blind. These are the three
              questions we could never answer.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {PROBLEMS.map((item, index) => (
              <Reveal key={item.question} delay={index * 0.1}>
                <motion.div
                  whileHover={lift}
                  transition={spring}
                  className="flex h-full flex-col rounded-2xl bg-white p-8 shadow-sm transition-shadow duration-300 hover:shadow-xl"
                  style={{ borderTop: `5px solid ${item.color}` }}
                >
                  <h3 className="text-2xl font-bold leading-snug">{item.question}</h3>
                  <p className="mt-4 leading-7 text-slate-600">{item.cost}</p>

                  <div className="mt-auto pt-8">
                    <div className="border-t border-slate-200 pt-5">
                      <p className="text-sm font-semibold" style={{ color: item.color === C.amber ? "#b7791f" : C.ink }}>
                        How jobTracker answers
                      </p>
                      <p className="mt-2 leading-7 font-medium">{item.answer}</p>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== STORY ========== */}
      <section id="story" className="bg-[#0c1224] px-6 py-20 text-white lg:py-28">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-24">
              <h2 className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl lg:text-5xl">
                Our story
              </h2>
              <p className="mt-5 text-lg/8 text-slate-300">
                jobTracker did not start as a product idea. It started as our
                own problem, and we could not find a tool that fixed it.
              </p>
            </div>
          </Reveal>

          <ol className="ml-2 border-l border-white/15">
            {STORY.map((step) => (
              <li key={step.title} className="relative pb-14 pl-10 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-2.25 size-4 rounded-full ring-4 ring-[#0c1224]"
                  style={{ backgroundColor: step.color }}
                />
                <Reveal>
                  <h3 className="text-2xl font-bold" style={{ color: step.color }}>
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-lg/8 text-slate-300">{step.text}</p>

                  {step.flow && (
                    <>
                      <div className="mt-6 flex flex-wrap items-center gap-2">
                        {step.flow.map((label, i) => (
                          <span key={label} className="flex items-center gap-2">
                            <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm font-medium">
                              {label}
                            </span>
                            {i < step.flow.length - 1 && (
                              <span aria-hidden="true" className="text-slate-500">
                                +
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                      <p className="mt-3 text-sm text-slate-400">The extension is still in planning.</p>
                    </>
                  )}
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ========== TEAM ========== */}
      <section className="bg-[#f4f6fb] px-6 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-balance sm:text-4xl lg:text-5xl">
              The two people behind it
            </h2>
            <p className="mt-5 max-w-2xl text-lg/8 text-slate-600">
              We met this problem the same way: applying every day and losing
              track. Now we are fixing it together, branch by branch.
            </p>
          </Reveal>

<div className="mx-auto mt-14 grid max-w-3xl gap-8 md:grid-cols-2">
              {TEAM.map((person, index) => (
              <Reveal key={person.name} delay={index * 0.12}>
                <TeamCard person={person} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== WHAT WE ARE BUILDING ========== */}
      <section className="bg-white px-6 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-balance sm:text-4xl lg:text-5xl">
              What we are building
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {PRODUCTS.map((product, index) => (
              <Reveal key={product.title} delay={index * 0.1}>
                <motion.div
                  whileHover={lift}
                  transition={spring}
                  className="h-full rounded-2xl border border-slate-200 p-8 transition-shadow duration-300 hover:shadow-xl"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className="flex size-14 items-center justify-center rounded-2xl text-[#0c1224]"
                      style={{ backgroundColor: product.color }}
                    >
                      <HugeiconsIcon icon={product.icon} size={28} />
                    </div>
                    <Pill color={product.color}>{product.status}</Pill>
                  </div>
                  <h3 className="mt-7 text-xl font-bold">{product.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{product.text}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CLOSING CALL TO ACTION ========== */}
      <section className="bg-[#0c1224] text-white">
        <StatusBar />
        <div className="mx-auto max-w-3xl px-6 py-20 text-center lg:py-28">
          <Reveal>
            <h2 className="text-3xl font-extrabold tracking-tight text-balance sm:text-5xl">
              Stop job hunting blind.
            </h2>
            <p className="mt-5 text-lg/8 text-slate-300">
              Let every application leave a trail you can follow.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              {!isLoggedIn && (
                <Link
                  to="/signup"
                  className={`rounded-lg bg-[#ffb547] px-6 py-3 font-semibold text-[#0c1224] transition duration-200 hover:-translate-y-0.5 hover:bg-[#ffc56e] ${focusRing}`}
                >
                  Start tracking
                </Link>
              )}
              <Link
                to="/feedback"
                className={`rounded-lg border border-white/25 px-6 py-3 font-semibold transition duration-200 hover:-translate-y-0.5 hover:bg-white/10 ${focusRing}`}
              >
                Send feedback
              </Link>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`rounded-lg border border-white/25 px-6 py-3 font-semibold transition duration-200 hover:-translate-y-0.5 hover:bg-white/10 ${focusRing}`}
              >
                View on GitHub
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default About;