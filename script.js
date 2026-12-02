// =====================================================
//  ALL WEBSITE CONTENT — edit this object to update the site
//  Projects marked "example: true" are samples: replace them
//  with your own work before sharing the site.
// =====================================================
const defaultData = {
  name: "Pavan Krishnan J J",
  shortName: "pavan",
  status: "Open to AI/ML internships",
  roles: ["Aspiring AI Engineer", "Machine Learning Enthusiast", "Python Developer", "CSE @ Amal Jyothi"],
  tagline: "I'm a Computer Science student building with machine learning, Python and the web — turning data and models into tools people can actually use.",
  about: "I'm pursuing a B.Tech in Computer Science and Engineering at Amal Jyothi College of Engineering (2025–2029). " +
         "I'm focused on becoming an AI engineer: learning how models work under the hood, building small end-to-end projects, " +
         "and shipping them as real web apps. I'm currently looking for an internship where I can learn from experienced engineers.",
  interests: ["Machine Learning", "Deep Learning", "NLP", "LLM Apps", "Computer Vision", "Data Structures"],
  email: "your.email@example.com",
  github: "https://github.com/your-username",
  linkedin: "https://linkedin.com/in/your-username",
  stack: [
    {
      group: "Languages", icon: "⌨",
      items: [{ name: "Python", level: 80 }, { name: "JavaScript", level: 75 }, { name: "C", level: 65 }, { name: "SQL", level: 55 }]
    },
    {
      group: "AI / ML", icon: "🧠",
      items: [{ name: "NumPy & Pandas", level: 70 }, { name: "scikit-learn", level: 60 }, { name: "PyTorch", level: 40 }, { name: "Prompt engineering & LLM APIs", level: 55 }]
    },
    {
      group: "Web & Tools", icon: "⚙",
      items: [{ name: "HTML & CSS", level: 85 }, { name: "Git & GitHub", level: 65 }, { name: "Vercel", level: 60 }, { name: "Jupyter", level: 70 }]
    }
  ],
  projects: [
    {
      title: "Railway Ticket Management System",
      desc: "Booking, cancellation and waitlist management built on core data structures, deployed as a web app.",
      tags: ["JavaScript", "Data Structures", "Vercel"],
      category: "Systems",
      status: "In progress",
      metric: "queues · linked lists · hashing",
      link: "#"
    },
    {
      title: "Mood-Based Music Sorter",
      desc: "Classifies songs in a music library by genre and emotion so playlists can be sorted automatically.",
      tags: ["Python", "scikit-learn", "Audio features"],
      category: "ML",
      status: "In progress",
      metric: "multi-label classification",
      link: "#"
    },
    {
      title: "Study Notes Q&A Bot",
      desc: "Upload lecture notes and ask questions — retrieves the relevant passages and answers with an LLM.",
      tags: ["Python", "LLM API", "Embeddings"],
      category: "NLP",
      status: "Planned",
      metric: "retrieval-augmented generation",
      link: "#",
      example: true
    },
    {
      title: "Handwritten Digit Recognizer",
      desc: "A small CNN trained on MNIST with a web canvas where you draw a digit and see the prediction live.",
      tags: ["PyTorch", "CNN", "JavaScript"],
      category: "Vision",
      status: "Planned",
      metric: "target: >98% test accuracy",
      link: "#",
      example: true
    },
    {
      title: "Tunes – Music Player UI",
      desc: "A dark streaming-style interface with search, mood filters, likes and a working player bar.",
      tags: ["JavaScript", "CSS"],
      category: "Web",
      status: "Completed",
      metric: "vanilla JS · no frameworks",
      link: "#"
    }
  ],
  journey: [
    { years: "2025 – 2029", title: "B.Tech, Computer Science & Engineering", place: "Amal Jyothi College of Engineering" },
    { years: "2026", title: "Started the AI/ML learning path", place: "Python for data, ML fundamentals, first models" },
    { years: "Next", title: "AI/ML Internship", place: "Looking for my first industry role — let's talk!" }
  ]
};

// =====================================================
//  Load saved data or use default
// =====================================================
let data;
try {
  data = JSON.parse(localStorage.getItem("aiPortfolioData")) || structuredClone(defaultData);
} catch (err) {
  data = structuredClone(defaultData);
}

function saveData() {
  try { localStorage.setItem("aiPortfolioData", JSON.stringify(data)); } catch (err) {}
}

const $ = function (id) { return document.getElementById(id); };

// =====================================================
//  Render functions
// =====================================================
function renderHero() {
  $("logo").innerHTML = "&lt;" + data.shortName + " <span>/</span>&gt;";
  $("hero-name").textContent = data.name;
  $("tagline").textContent = data.tagline;
  $("status-text").textContent = data.status;
  $("github-btn").href = data.github;
  document.title = data.name + " — AI Engineer";

  const models = data.projects.filter(function (p) { return p.category !== "Web" && p.category !== "Systems"; }).length;
  const tools = data.stack.reduce(function (sum, g) { return sum + g.items.length; }, 0);
  $("stats").innerHTML =
    stat(data.projects.length, "Projects") +
    stat(models, "AI/ML builds") +
    stat(tools, "Tools") +
    stat(2029, "Graduating");
}

function stat(n, label) {
  return '<div class="stat"><strong class="count" data-target="' + n + '">0</strong><span>' + label + '</span></div>';
}

function renderAbout() {
  $("about-text").textContent = data.about;
  $("interests").innerHTML = data.interests.map(function (item, i) {
    return '<span class="chip" style="--i:' + i + '">' + item + '</span>';
  }).join("");

  // Python-style code block built from the data
  const skills = data.stack[0].items.map(function (s) { return '<span class="s">"' + s.name + '"</span>'; }).join(", ");
  const lines = [
    '<span class="k">class</span> <span class="f">Engineer</span>:',
    '    name     = <span class="s">"' + data.name + '"</span>',
    '    role     = <span class="s">"AI Engineer in training"</span>',
    '    college  = <span class="s">"Amal Jyothi College of Engineering"</span>',
    '    grad     = <span class="n">2029</span>',
    '    langs    = [' + skills + ']',
    '    focus    = <span class="s">"' + data.interests.slice(0, 3).join(", ") + '"</span>',
    ' ',
    '    <span class="k">def</span> <span class="f">next_step</span>(self):',
    '        <span class="k">return</span> <span class="s">"AI/ML internship"</span>  <span class="c"># 👋 hiring?</span>',
    ' ',
    '<span class="c">&gt;&gt;&gt; Engineer().next_step()</span>',
    '<span class="s">\'AI/ML internship\'</span>'
  ];
  // Each line is its own span so they can type in one by one
  $("terminal-code").innerHTML = lines.map(function (line, i) {
    return '<span class="line" style="--i:' + i + '">' + line + '</span>';
  }).join("");
}

function renderStack() {
  $("stack-grid").innerHTML = data.stack.map(function (g, gi) {
    const items = g.items.map(function (s) {
      return '<div class="skill"><div class="skill-top">' + s.name + '<em>' + s.level + '%</em></div>' +
             '<div class="bar"><div class="fill" data-width="' + s.level + '%"></div></div></div>';
    }).join("");
    return '<div class="stack-card reveal-item" style="--i:' + gi + '"><h3><span>' + g.icon + '</span>' + g.group + '</h3>' + items + '</div>';
  }).join("");
}

let activeFilter = "All";

function renderFilters() {
  const cats = ["All"];
  data.projects.forEach(function (p) {
    if (!cats.includes(p.category)) cats.push(p.category);
  });
  $("filters").innerHTML = cats.map(function (c) {
    return '<button class="filter' + (c === activeFilter ? " active" : "") + '" data-cat="' + c + '">' + c + '</button>';
  }).join("");
}

function renderProjects() {
  const list = data.projects.filter(function (p) {
    return activeFilter === "All" || p.category === activeFilter;
  });

  $("projects-grid").innerHTML = list.map(function (p, i) {
    let cls = "";
    if (p.status === "Completed") cls = "done";
    else if (p.status === "In progress") cls = "wip";
    const tags = p.tags.map(function (t) { return '<span class="chip">' + t + '</span>'; }).join("");
    return '<div class="project reveal-item" style="--i:' + i + '">' +
      '<div class="project-head"><span>' + String(i + 1).padStart(2, "0") + ' · ' + p.category + '</span>' +
      '<span class="status ' + cls + '">' + p.status + '</span></div>' +
      '<h3>' + p.title + '</h3><p>' + p.desc + '</p>' +
      (p.metric ? '<div class="metric">▸ ' + p.metric + '</div>' : '') +
      '<div class="tags">' + tags + '</div>' +
      '<a href="' + p.link + '" target="_blank">view project ↗</a></div>';
  }).join("");

  // Mouse-follow glow on project cards
  document.querySelectorAll(".project").forEach(function (card) {
    card.addEventListener("mousemove", function (e) {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--x", (e.clientX - r.left) + "px");
      card.style.setProperty("--y", (e.clientY - r.top) + "px");
    });
  });
}

function renderJourney() {
  $("timeline").innerHTML = '<div class="timeline-fill" id="timeline-fill"></div>' +
    data.journey.map(function (j) {
      return '<div class="t-item"><span class="years">' + j.years + '</span><h3>' + j.title + '</h3><p>' + j.place + '</p></div>';
    }).join("");
}

function renderContact() {
  $("contact-links").innerHTML =
    '<a href="mailto:' + data.email + '">→ ' + data.email + '</a>' +
    '<a href="' + data.github + '" target="_blank">→ github</a>' +
    '<a href="' + data.linkedin + '" target="_blank">→ linkedin</a>';
  $("footer").textContent = "© " + new Date().getFullYear() + " " + data.name + " · designed & built from scratch";
}

function renderAll() {
  renderHero();
  renderAbout();
  renderStack();
  renderFilters();
  renderProjects();
  renderJourney();
  renderContact();
  document.querySelectorAll(".section").forEach(function (s) { observer.observe(s); });
}

// =====================================================
//  Neural network animation (hero background)
// =====================================================
const canvas = $("network");
const ctx = canvas.getContext("2d");
let nodes = [];
const mouse = { x: -999, y: -999 };

function resizeCanvas() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
  const count = Math.min(90, Math.floor(canvas.width * canvas.height / 14000));
  nodes = [];
  for (let i = 0; i < count; i++) {
    nodes.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.8 + 0.8
    });
  }
}

function drawNetwork() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  nodes.forEach(function (n) {
    n.x += n.vx;
    n.y += n.vy;
    if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
    if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
  });

  // Lines between nearby nodes ("connections")
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 130) {
        ctx.strokeStyle = "rgba(139, 92, 246, " + (1 - dist / 130) * 0.35 + ")";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(nodes[j].x, nodes[j].y);
        ctx.stroke();
      }
    }
  }

  // Nodes — brighter near the mouse
  nodes.forEach(function (n) {
    const md = Math.hypot(n.x - mouse.x, n.y - mouse.y);
    const near = md < 160;
    if (near) {
      ctx.strokeStyle = "rgba(34, 211, 238, " + (1 - md / 160) * 0.6 + ")";
      ctx.beginPath();
      ctx.moveTo(n.x, n.y);
      ctx.lineTo(mouse.x, mouse.y);
      ctx.stroke();
    }
    ctx.fillStyle = near ? "#22d3ee" : "rgba(200, 205, 255, 0.55)";
    ctx.beginPath();
    ctx.arc(n.x, n.y, near ? n.r + 1 : n.r, 0, Math.PI * 2);
    ctx.fill();
  });

  requestAnimationFrame(drawNetwork);
}

canvas.parentElement.addEventListener("mousemove", function (e) {
  const r = canvas.getBoundingClientRect();
  mouse.x = e.clientX - r.left;
  mouse.y = e.clientY - r.top;
});
canvas.parentElement.addEventListener("mouseleave", function () {
  mouse.x = mouse.y = -999;
});
window.addEventListener("resize", resizeCanvas);

// =====================================================
//  Typing effect
// =====================================================
let roleIndex = 0, charIndex = 0, deleting = false;

function typeEffect() {
  const word = data.roles[roleIndex];
  charIndex += deleting ? -1 : 1;
  $("typed").textContent = word.substring(0, charIndex);

  if (!deleting && charIndex === word.length) {
    deleting = true;
    setTimeout(typeEffect, 1500);
    return;
  }
  if (deleting && charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % data.roles.length;
  }
  setTimeout(typeEffect, deleting ? 40 : 80);
}

// =====================================================
//  Scroll effects
// =====================================================
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("show");
    entry.target.querySelectorAll(".fill").forEach(function (bar) {
      bar.style.width = bar.dataset.width;
    });
  });
}, { threshold: 0.12 });

function animateCounters() {
  document.querySelectorAll(".count").forEach(function (el) {
    const target = Number(el.dataset.target);
    const start = target > 1000 ? target - 30 : 0;   // the year counts up quickly
    let value = start;
    const timer = setInterval(function () {
      value++;
      el.textContent = value;
      if (value >= target) clearInterval(timer);
    }, target > 1000 ? 30 : 140);
    if (target === 0) { el.textContent = 0; clearInterval(timer); }
  });
}

window.addEventListener("scroll", function () {
  $("navbar").classList.toggle("scrolled", window.scrollY > 30);
  $("top-btn").style.display = window.scrollY > 500 ? "block" : "none";

  let current = "home";
  document.querySelectorAll("section").forEach(function (sec) {
    if (window.scrollY >= sec.offsetTop - 140) current = sec.id;
  });
  document.querySelectorAll("nav a").forEach(function (a) {
    a.classList.toggle("active", a.getAttribute("href") === "#" + current);
  });
});

// =====================================================
//  Buttons & events
// =====================================================
$("top-btn").addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
$("menu-btn").addEventListener("click", function () { $("nav-links").classList.toggle("open"); });
document.querySelectorAll("nav a").forEach(function (a) {
  a.addEventListener("click", function () { $("nav-links").classList.remove("open"); });
});

$("filters").addEventListener("click", function (e) {
  if (!e.target.dataset.cat) return;
  activeFilter = e.target.dataset.cat;
  renderFilters();
  renderProjects();
});

$("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = $("c-name").value.trim();
  const email = $("c-email").value.trim();
  const msg = $("c-message").value.trim();
  const status = $("form-status");

  if (!name || !email || !msg) {
    status.textContent = "✗ Please fill in all fields.";
    status.style.color = "#f87171";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    status.textContent = "✗ Please enter a valid email.";
    status.style.color = "#f87171";
  } else {
    // No backend: open the visitor's email app with the message filled in
    const subject = encodeURIComponent("Portfolio enquiry from " + name);
    const body = encodeURIComponent(msg + "\n\n— " + name + " (" + email + ")");
    window.location.href = "mailto:" + data.email + "?subject=" + subject + "&body=" + body;
    status.textContent = "→ Opening your email app… If nothing opens, write to " + data.email;
    status.style.color = "#34d399";
  }
});

function showToast(text) {
  $("toast").textContent = text;
  $("toast").classList.add("show");
  setTimeout(function () { $("toast").classList.remove("show"); }, 2200);
}

// =====================================================
//  Edit panel — hidden from visitors; open the site with #edit to show it
// =====================================================
function toggleEditButton() {
  $("edit-btn").style.display = location.hash === "#edit" ? "" : "none";
}
toggleEditButton();
window.addEventListener("hashchange", toggleEditButton);

$("edit-btn").addEventListener("click", function () {
  $("e-name").value = data.name;
  $("e-tagline").value = data.tagline;
  $("e-about").value = data.about;
  $("e-email").value = data.email;
  $("e-github").value = data.github;
  $("e-linkedin").value = data.linkedin;
  $("overlay").classList.add("open");
});

$("close-btn").addEventListener("click", function () { $("overlay").classList.remove("open"); });

$("save-btn").addEventListener("click", function () {
  data.name = $("e-name").value.trim() || data.name;
  data.shortName = data.name.split(" ")[0].toLowerCase();
  data.tagline = $("e-tagline").value.trim();
  data.about = $("e-about").value.trim();
  data.email = $("e-email").value.trim();
  data.github = $("e-github").value.trim();
  data.linkedin = $("e-linkedin").value.trim();

  const title = $("p-title").value.trim();
  if (title) {
    data.projects.unshift({
      title: title,
      desc: $("p-desc").value.trim(),
      tags: $("p-tags").value.split(",").map(function (t) { return t.trim(); }).filter(Boolean),
      category: $("p-cat").value.trim() || "ML",
      status: "In progress",
      metric: "",
      link: $("p-link").value.trim() || "#"
    });
    ["p-title", "p-desc", "p-tags", "p-cat", "p-link"].forEach(function (id) { $(id).value = ""; });
  }

  saveData();
  renderAll();
  animateCounters();
  $("overlay").classList.remove("open");
  showToast("✓ saved");
});

$("reset-btn").addEventListener("click", function () {
  data = structuredClone(defaultData);
  saveData();
  renderAll();
  animateCounters();
  $("overlay").classList.remove("open");
  showToast("↺ reset to defaults");
});

// =====================================================
//  SCROLL EFFECTS
// =====================================================
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function clamp(v, min, max) { return Math.min(max, Math.max(min, v)); }

// --- 1. Split section headings into words (they appear one by one) ---
function splitHeadings() {
  document.querySelectorAll(".section h2, .process-title").forEach(function (h) {
    h.innerHTML = h.textContent.trim().split(" ").map(function (w, i) {
      return '<span class="word" style="--w:' + i + '">' + w + '</span>';
    }).join(" ");
  });
}

// --- 2. Marquee text bands ---
function buildMarquee() {
  const words1 = ["Machine Learning", "Python", "Deep Learning", "NLP", "Computer Vision"];
  const words2 = ["Data", "Train", "Evaluate", "Deploy", "Repeat"];
  function row(words) {
    let html = "";
    for (let k = 0; k < 4; k++) {            // repeat so the row is long enough
      words.forEach(function (w) { html += "<span>" + w + "</span><span class='star'>✦</span>"; });
    }
    return html;
  }
  $("marquee-1").innerHTML = row(words1);
  $("marquee-2").innerHTML = row(words2);
}

// --- 3. Process steps + training curves ---
const steps = [
  { title: "Collect & clean data", text: "Gather a dataset, handle missing values, normalise features and split into train/validation/test." },
  { title: "Train the model", text: "Pick a model, choose a loss function and optimise it — watch the loss go down epoch by epoch." },
  { title: "Evaluate honestly", text: "Measure accuracy on unseen data, check for overfitting and look at the errors the model makes." },
  { title: "Deploy & iterate", text: "Wrap the model in an API or web app, ship it, collect feedback and improve the next version." }
];

const EPOCHS = 50;
const lossAt = function (e) { return 2.3 * Math.exp(-e / 9) + 0.08 + 0.04 * Math.sin(e * 1.7) * Math.exp(-e / 25); };
const accAt  = function (e) { return 0.97 - 0.87 * Math.exp(-e / 8); };

// convert epoch/value to SVG coordinates
const chartX = function (e) { return 30 + (e / EPOCHS) * 360; };
const lossY  = function (v) { return 200 - (v / 2.4) * 180; };
const accY   = function (v) { return 200 - v * 180; };

let lossLen = 0, accLen = 0;

function buildProcess() {
  $("steps").innerHTML = steps.map(function (s, i) {
    return '<div class="step" data-step="' + i + '"><span class="step-num">0' + (i + 1) + '</span>' +
           '<div><h3>' + s.title + '</h3><p>' + s.text + '</p></div></div>';
  }).join("");

  let lossD = "", accD = "";
  for (let e = 0; e <= EPOCHS; e++) {
    lossD += (e === 0 ? "M" : "L") + chartX(e).toFixed(1) + " " + lossY(lossAt(e)).toFixed(1) + " ";
    accD  += (e === 0 ? "M" : "L") + chartX(e).toFixed(1) + " " + accY(accAt(e)).toFixed(1) + " ";
  }
  $("loss-path").setAttribute("d", lossD);
  $("acc-path").setAttribute("d", accD);

  // Hide the lines at the start: dash as long as the line, shifted fully
  lossLen = $("loss-path").getTotalLength();
  accLen = $("acc-path").getTotalLength();
  $("loss-path").style.strokeDasharray = lossLen;
  $("acc-path").style.strokeDasharray = accLen;
}

function updateProcess() {
  const section = $("process");
  const rect = section.getBoundingClientRect();
  const total = section.offsetHeight - window.innerHeight;
  const p = clamp(-rect.top / total, 0, 1);        // 0 → 1 while pinned

  // Draw the curves
  $("loss-path").style.strokeDashoffset = lossLen * (1 - p);
  $("acc-path").style.strokeDashoffset = accLen * (1 - p);

  const lossPoint = $("loss-path").getPointAtLength(lossLen * p);
  const accPoint = $("acc-path").getPointAtLength(accLen * p);
  $("loss-dot").setAttribute("cx", lossPoint.x);
  $("loss-dot").setAttribute("cy", lossPoint.y);
  $("acc-dot").setAttribute("cx", accPoint.x);
  $("acc-dot").setAttribute("cy", accPoint.y);

  // Numbers
  const epoch = Math.round(p * EPOCHS);
  $("epoch").textContent = "epoch " + epoch + "/" + EPOCHS;
  $("loss-val").textContent = lossAt(epoch).toFixed(3);
  $("acc-val").textContent = (accAt(epoch) * 100).toFixed(1) + "%";
  $("process-fill").style.width = (p * 100) + "%";

  // Which step is active
  const active = Math.min(steps.length - 1, Math.floor(p * steps.length));
  document.querySelectorAll(".step").forEach(function (el, i) {
    el.classList.toggle("active", i === active);
    el.classList.toggle("done", i < active);
  });
}

// --- 4. Side dots ---
const sectionNames = { home: "home", about: "about", stack: "stack", process: "process", projects: "projects", journey: "journey", contact: "contact" };

function buildDots() {
  $("side-dots").innerHTML = Object.keys(sectionNames).map(function (id) {
    return '<button data-target="' + id + '" data-name="' + sectionNames[id] + '"></button>';
  }).join("");
  $("side-dots").addEventListener("click", function (e) {
    const id = e.target.dataset.target;
    if (id) $(id).scrollIntoView({ behavior: "smooth" });
  });
}

// Glow colour for each section
const glowColors = {
  home: "rgba(139, 92, 246, 0.16)",
  about: "rgba(34, 211, 238, 0.12)",
  stack: "rgba(52, 211, 153, 0.11)",
  process: "rgba(244, 114, 182, 0.12)",
  projects: "rgba(139, 92, 246, 0.16)",
  journey: "rgba(34, 211, 238, 0.12)",
  contact: "rgba(251, 191, 36, 0.10)"
};

// --- 5. Main scroll loop (runs every frame, smooth) ---
let lastScroll = window.scrollY;
let skew = 0;
let currentSection = "";

function scrollLoop() {
  const y = window.scrollY;
  const vh = window.innerHeight;
  const maxScroll = document.documentElement.scrollHeight - vh;

  // Progress bar
  $("scroll-progress").style.transform = "scaleX(" + (y / maxScroll) + ")";

  if (!reduceMotion) {
    // Hero parallax: text moves slower and fades, network zooms out
    const h = clamp(y / vh, 0, 1);
    $("hero-content").style.transform = "translateY(" + (h * 160) + "px)";
    $("hero-content").style.opacity = 1 - h * 1.3;
    $("network").style.transform = "scale(" + (1 + h * 0.25) + ")";
    $("network").style.opacity = 1 - h;

    // Marquee: moves with scroll, leans with scroll speed
    const speed = y - lastScroll;
    skew += (clamp(speed * 0.4, -12, 12) - skew) * 0.1;   // smooth easing
    $("marquee-1").style.transform = "translateX(" + (-y * 0.35) + "px) skewX(" + (-skew) + "deg)";
    $("marquee-2").style.transform = "translateX(" + (y * 0.35 - 1500) + "px) skewX(" + (-skew) + "deg)";
  }
  lastScroll = y;

  // Pinned training section
  updateProcess();

  // Timeline line grows as you scroll past it
  const tl = $("timeline");
  const tlRect = tl.getBoundingClientRect();
  const tp = clamp((vh * 0.65 - tlRect.top) / tlRect.height, 0, 1);
  const fill = $("timeline-fill");
  if (fill) fill.style.height = (tp * 100) + "%";
  document.querySelectorAll(".t-item").forEach(function (item) {
    item.classList.toggle("lit", item.getBoundingClientRect().top < vh * 0.65);
  });

  // Current section → side dots + glow colour
  let current = "home";
  Object.keys(sectionNames).forEach(function (id) {
    if ($(id).getBoundingClientRect().top < vh * 0.4) current = id;
  });
  if (current !== currentSection) {
    currentSection = current;
    document.querySelectorAll(".side-dots button").forEach(function (b) {
      b.classList.toggle("active", b.dataset.target === current);
    });
    $("ambient").style.setProperty("--glow", glowColors[current]);
  }

  requestAnimationFrame(scrollLoop);
}

// =====================================================
//  Start
// =====================================================
resizeCanvas();
drawNetwork();
renderAll();
splitHeadings();
buildMarquee();
buildProcess();
buildDots();
observer.observe($("process"));
typeEffect();
animateCounters();
scrollLoop();
