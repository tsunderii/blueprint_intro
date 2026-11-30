import { useEffect, useState } from "react";
import "./app.css";
import { DoneorySticker, IntroHero } from "./IntroHero.jsx";
import { RecentlyPlayed } from "./RecentlyPlayed.jsx";
import { supabase } from "./src/supabase.js";

const fallbackProjects = [
  {
    title: "matcha rag guide",
    url: "https://github.com/tsunderii/matcha-ordering-rag-guide",
    description:
      "matcha menus are intimidating. i turned menus + other matcha resources into a small rag system where beginners can ask what they should actually order.",
    tags: ["rag", "python", "llms"],
  },
  {
    title: "zenfocus",
    url: "https://zenfocusv4.netlify.app/",
    description:
      "a pomodoro timer for people who don't really like pomodoro timers. built through tech4good as an experiment in making productivity tools respond more flexibly to how people actually study.",
    tags: ["hci", "tech4good", "product design"],
  },
  {
    title: "mediator",
    url: "https://github.com/tsunderii/mediator-jc",
    description:
      "an ai slack teammate that uncovers conflicting expectations and helps people work through them without making decisions on their behalf.",
    tags: ["multi-agent ai", "fastapi", "slack"],
  },
  {
    title: "contract review",
    url: "https://github.com/Break-Through-Tech/Accenture-1F-contract-review-challenge",
    description:
      "an applied ai project with accenture exploring how clause detection and risk scoring can help people identify what actually needs their attention.",
    tags: ["applied ai", "data science", "accenture"],
  },
  {
    title: "census income classification",
    url: "https://github.com/tsunderii/census-income-classification",
    description:
      "an exploration of what demographic and employment data can (and can't) tell us about income. i compared traditional machine learning models with a neural network while examining the limitations of predicting smt so inherently human.",
    tags: ["python", "scikit-learn", "keras"],
  },
];

function App() {
  const creativity = [
    {
      title: "baskin day media team '25–26",
      url: "https://drive.google.com/drive/folders/1UdIr8QdMYz7Fr93AX_N0_bXuKAr-nPYp?usp=drive_link",
      description: "a little archive of things i've made for ucsc's engineering community, from the official baskin day icon and stickers to social posts and recap videos.",
    },
    {
      title: "big appletunities",
      url: "https://www.instagram.com/bigappletunities/reels/",
      description: "my first real excuse to learn video editing. 40+ short-form videos later, i've made everything from dancing apples to painfully relatable school reels.",
    },
  ];

  const community = [
    {
      title: "tech4good · explorables competition",
      description: "what if reading a research paper felt more like playing with an idea? i'm helping run a competition at tech4good where students reimagine academic papers as interactive learning experiences.",
    },
    {
      title: "chatgpt student lab",
      description: "a chance to explore what ai could look like for students, with students. i collaborated with peers across the u.s. + canada, tested new experiences, hosted a campus event, and brought student perspectives back to the openai team.",
    },
    {
      title: "capcut · student ambassador",
      description: "my excuse to talk to strangers on campus. connecting with student creators, organizing outreach, and helping people discover new ways to bring their ideas to life through video.",
    },
  ];

  const [projects, setProjects] = useState(fallbackProjects);

  useEffect(() => {
    if (!supabase) return;

    const controller = new AbortController();

    async function loadProjects() {
      const { data, error } = await supabase
        .from("portfolio_projects")
        .select("title, url, description, tags")
        .order("sort_order")
        .order("url")
        .abortSignal(controller.signal);

      if (controller.signal.aborted) return;
      if (error) {
        console.warn("Could not load portfolio projects from Supabase.", error.message);
        return;
      }

      setProjects(data);
    }

    void loadProjects();
    return () => controller.abort();
  }, []);

  return (
    <div className="app">
      <nav className="navbar" aria-label="Main navigation">
        <a href="#about" className="logo"><span aria-hidden="true">✧</span>about me</a>

        <div className="nav-links">
          <a href="#about">about</a>
          <a href="#projects">projects</a>
          <a href="#contact">contact</a>
        </div>
      </nav>

      <main>
        <IntroHero />

        <div className="profile-grid grid grid-cols-1 min-[641px]:grid-cols-2">
          <section className="section">
            <h2>a little about me</h2>

            <p>
              a collection of my interests &amp; experiences. i enjoy working on things
              that challenge how i think, introduce me to interesting people, and
              leave me with something new to take into whatever i do next.
            </p>
            <p>
              i like to lifemaxx! when im not stuck at the library or cafe, i go to
              concerts, cook, video edit, play badminton, read manga, &amp; grind gatcha games
            </p>
          </section>

          <section className="section" aria-labelledby="current-work-title">
            <h2 id="current-work-title">currently, i'm…</h2>
            <ul className="current-work">
              <li>making academic research more accessible through interactive web experiences @ ucsc tech4good</li>
              <li>leading product design &amp; development for nonprofits @ develop for good</li>
              <li>exploring applied ml, risk assessment &amp; model evaluation @ break through tech × accenture</li>
              <li>building software for social impact @ ucsc blueprint</li>
            </ul>
            <p className="current-work-more">&amp; a handful of side quests.</p>
          </section>
        </div>

        <section className="section" id="projects">
          <header className="work-intro">
            <DoneorySticker className="doneory-sticker-projects" />
            <p className="work-intro-title"><mark>some highlights:</mark></p>
            <p>it tends to fall somewhere between creativity, coding, &amp; community ↓</p>
          </header>
          <h2>code</h2>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.url}>
                <h3>
                  <a href={project.url}>
                    {project.title} <span className="project-link-arrow" aria-hidden="true">↗</span>
                  </a>
                </h3>
                <p>{project.description}</p>

                <div className="tags">
                  {project.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="profile-grid work-highlights">
          <section className="section creativity" aria-labelledby="creativity-title">
            <h2 id="creativity-title"><em>creativity</em></h2>
            <div className="portfolio-entries">
              {creativity.map((entry) => (
                <article key={entry.title}>
                  <h3>
                    <a href={entry.url}>
                      {entry.title} <span className="project-link-arrow" aria-hidden="true">↗</span>
                    </a>
                  </h3>
                  <p>{entry.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="section community" aria-labelledby="community-title">
            <h2 id="community-title"><em>community</em></h2>
            <div className="portfolio-entries">
              {community.map((entry) => (
                <article key={entry.title}>
                  <h3>{entry.title}</h3>
                  <p>{entry.description}</p>
                </article>
              ))}
            </div>
          </section>
        </div>

        {import.meta.env.VITE_STATIC_HOST !== "true" && <RecentlyPlayed />}

        <section className="section contact" id="contact">
          <DoneorySticker className="doneory-sticker-contact" />
          <div>
            <h2>let's connect!</h2>

            <p>
              feel free to stalk me on github &amp; linkedin
            </p>
          </div>

          <div className="social-links">
            <a href="https://github.com/tsunderii">github ↗</a>
            <a
              href="https://open.spotify.com/user/ldkqlurdeiqdkjoqa3y2ifeqt?si=f34ada56a1ec4fb5"
              target="_blank"
              rel="noopener noreferrer"
            >
              spotify ↗
            </a>
            <a
              href="https://www.linkedin.com/in/jasminchann/"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin ↗
            </a>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026</p>
      </footer>
    </div>
  );
}

export default App;
