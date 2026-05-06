// Pre-built Scaler Academy Clone templates

export const SCALER_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Scaler Academy | Tech Career Transformation</title>
  <link rel="stylesheet" href="styles.css"/>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet"/>
</head>
<body>

  <!-- NAVBAR -->
  <header class="navbar" id="navbar">
    <div class="nav-container">
      <div class="logo">Scaler<span>.</span></div>
      <nav class="nav-links">
        <a href="#">Curriculum</a>
        <a href="#">Reviews</a>
        <a href="#">Teaching</a>
        <a href="#">Masterclasses</a>
      </nav>
      <div class="nav-cta">
        <a href="#" class="btn-login">Login</a>
        <a href="#" class="btn-primary">Explore Programs</a>
      </div>
      <button class="hamburger" id="hamburger">&#9776;</button>
    </div>
  </header>

  <!-- HERO SECTION -->
  <section class="hero">
    <div class="hero-content">
      <div class="hero-badge">&#127881; Trusted by 1L+ Engineers</div>
      <h1 class="hero-title">A tech prep program<br/><span class="highlight">that truly works.</span></h1>
      <p class="hero-sub">Land your dream job at top product companies like Google, Amazon, Microsoft and more. Structured learning, real mentors, guaranteed outcomes.</p>
      <div class="hero-buttons">
        <a href="#" class="btn-primary large">Explore Curriculum</a>
        <a href="#" class="btn-outline large">Attend Free Masterclass &#8594;</a>
      </div>
      <div class="hero-trust">
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/200px-Google_2015_logo.svg.png" alt="Google" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/200px-Amazon_logo.svg.png" alt="Amazon" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/200px-Microsoft_logo.svg.png" alt="Microsoft" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/200px-Netflix_2015_logo.svg.png" alt="Netflix" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Linkedin_icon.svg/48px-Linkedin_icon.svg.png" alt="LinkedIn" />
      </div>
    </div>
    <div class="hero-image">
      <div class="hero-card">
        <div class="card-avatar">&#128104;&#8205;&#128187;</div>
        <div class="card-info">
          <strong>Rahul Sharma</strong>
          <span>SDE-2 @ Google</span>
          <span class="card-hike">&#8593; 180% hike</span>
        </div>
      </div>
      <div class="hero-card" style="margin-top: 1rem; margin-left: 3rem;">
        <div class="card-avatar">&#128105;&#8205;&#128187;</div>
        <div class="card-info">
          <strong>Priya Mehta</strong>
          <span>Backend Eng @ Amazon</span>
          <span class="card-hike">&#8593; 150% hike</span>
        </div>
      </div>
    </div>
  </section>

  <!-- STATS BANNER -->
  <section class="stats-banner">
    <div class="stat-item">
      <h2>900<span>+</span></h2>
      <p>Placement Partners</p>
    </div>
    <div class="divider"></div>
    <div class="stat-item">
      <h2>126<span>%</span></h2>
      <p>Average Salary Hike</p>
    </div>
    <div class="divider"></div>
    <div class="stat-item">
      <h2>1.7 CR</h2>
      <p>Highest CTC Offered</p>
    </div>
    <div class="divider"></div>
    <div class="stat-item">
      <h2>1L<span>+</span></h2>
      <p>Alumni Placed</p>
    </div>
  </section>

  <!-- MENTORS SECTION -->
  <section class="mentors-section">
    <div class="section-header">
      <h2>Learn from the <span class="highlight">best in the industry</span></h2>
      <p>Our mentors are senior engineers and leaders from the world's top companies</p>
    </div>
    <div class="mentors-grid">
      <div class="mentor-card">
        <div class="mentor-avatar">AG</div>
        <h4>Anand Gupta</h4>
        <p>Staff Engineer</p>
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/100px-Google_2015_logo.svg.png" alt="Google"/>
      </div>
      <div class="mentor-card">
        <div class="mentor-avatar">SR</div>
        <h4>Sneha Reddy</h4>
        <p>Senior SDE</p>
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/100px-Amazon_logo.svg.png" alt="Amazon"/>
      </div>
      <div class="mentor-card">
        <div class="mentor-avatar">VK</div>
        <h4>Vikram Kumar</h4>
        <p>Principal Engineer</p>
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/100px-Microsoft_logo.svg.png" alt="Microsoft"/>
      </div>
      <div class="mentor-card">
        <div class="mentor-avatar">NJ</div>
        <h4>Neha Jain</h4>
        <p>Engineering Manager</p>
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/100px-Netflix_2015_logo.svg.png" alt="Netflix"/>
      </div>
    </div>
  </section>

  <!-- FOOTER -->
  <footer class="footer">
    <div class="footer-container">
      <div class="footer-brand">
        <div class="logo white">Scaler<span>.</span></div>
        <p>Transforming tech careers since 2019. Join 1L+ engineers who found their dream jobs.</p>
      </div>
      <div class="footer-col">
        <h5>Programs</h5>
        <a href="#">Scaler Academy</a>
        <a href="#">Scaler DSML</a>
        <a href="#">Scaler School of Tech</a>
      </div>
      <div class="footer-col">
        <h5>Resources</h5>
        <a href="#">Blog</a>
        <a href="#">Interview Prep</a>
        <a href="#">Free Masterclasses</a>
      </div>
      <div class="footer-col">
        <h5>Company</h5>
        <a href="#">About Us</a>
        <a href="#">Careers</a>
        <a href="#">Contact</a>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; 2025 Scaler Academy. All rights reserved.</p>
    </div>
  </footer>

  <script src="script.js"></script>
</body>
</html>`;

export const SCALER_CSS = `
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg-dark: #0b0f1a;
  --blue: #2a73cc;
  --blue-light: #e1ebfa;
  --white: #ffffff;
  --gray: #6b7280;
  --card-bg: #141927;
  --border: rgba(255,255,255,0.08);
}

body {
  font-family: 'Inter', system-ui, sans-serif;
  background: var(--bg-dark);
  color: var(--white);
  line-height: 1.6;
}

/* --- NAVBAR --- */
.navbar {
  position: sticky; top: 0; z-index: 100;
  background: rgba(11,15,26,0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}
.nav-container {
  max-width: 1200px; margin: 0 auto;
  display: flex; align-items: center;
  padding: 1rem 2rem; gap: 2rem;
}
.logo { font-size: 1.6rem; font-weight: 800; color: var(--white); }
.logo span { color: var(--blue); }
.nav-links { display: flex; gap: 1.8rem; margin-left: auto; }
.nav-links a { color: #9ca3af; text-decoration: none; font-size: 0.9rem; font-weight: 500; transition: color 0.2s; }
.nav-links a:hover { color: var(--white); }
.nav-cta { display: flex; align-items: center; gap: 1rem; }
.btn-login { color: var(--white); text-decoration: none; font-size: 0.9rem; font-weight: 500; }
.btn-primary {
  background: var(--blue); color: var(--white);
  padding: 0.6rem 1.3rem; border-radius: 8px;
  text-decoration: none; font-size: 0.9rem; font-weight: 600;
  transition: background 0.2s, transform 0.1s;
}
.btn-primary:hover { background: #1e5fa8; transform: translateY(-1px); }
.btn-primary.large { padding: 0.85rem 1.8rem; font-size: 1rem; }
.btn-outline {
  border: 1.5px solid rgba(255,255,255,0.3); color: var(--white);
  padding: 0.85rem 1.8rem; border-radius: 8px;
  text-decoration: none; font-size: 1rem; font-weight: 600;
  transition: border-color 0.2s, background 0.2s;
}
.btn-outline:hover { border-color: var(--blue); background: rgba(42,115,204,0.1); }
.hamburger { display: none; background: none; border: none; color: var(--white); font-size: 1.5rem; cursor: pointer; margin-left: auto; }

/* --- HERO --- */
.hero {
  max-width: 1200px; margin: 0 auto;
  display: flex; align-items: center; justify-content: space-between;
  padding: 6rem 2rem 4rem; gap: 4rem;
}
.hero-content { flex: 1; }
.hero-badge {
  display: inline-block;
  background: rgba(42,115,204,0.15); border: 1px solid rgba(42,115,204,0.4);
  color: var(--blue-light); padding: 0.4rem 1rem; border-radius: 50px;
  font-size: 0.85rem; font-weight: 500; margin-bottom: 1.5rem;
}
.hero-title { font-size: 3.4rem; font-weight: 900; line-height: 1.15; margin-bottom: 1.2rem; }
.highlight { color: var(--blue); }
.hero-sub { font-size: 1.1rem; color: #9ca3af; max-width: 520px; margin-bottom: 2rem; }
.hero-buttons { display: flex; gap: 1rem; flex-wrap: wrap; margin-bottom: 2.5rem; }
.hero-trust { display: flex; align-items: center; gap: 1.5rem; flex-wrap: wrap; }
.hero-trust img { height: 22px; opacity: 0.6; filter: brightness(10); transition: opacity 0.2s; }
.hero-trust img:hover { opacity: 1; }
.hero-image { flex: 0 0 auto; display: flex; flex-direction: column; }
.hero-card {
  background: var(--card-bg); border: 1px solid var(--border);
  border-radius: 16px; padding: 1.2rem 1.5rem;
  display: flex; align-items: center; gap: 1rem;
  min-width: 240px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.4);
  animation: floatCard 3s ease-in-out infinite alternate;
}
.hero-card:nth-child(2) { animation-delay: 1.5s; }
@keyframes floatCard { from { transform: translateY(0); } to { transform: translateY(-10px); } }
.card-avatar { font-size: 2.5rem; }
.card-info { display: flex; flex-direction: column; font-size: 0.85rem; color: #9ca3af; }
.card-info strong { color: var(--white); font-size: 1rem; margin-bottom: 2px; }
.card-hike { color: #22c55e; font-weight: 700; margin-top: 4px; }

/* --- STATS --- */
.stats-banner {
  background: var(--card-bg); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);
  display: flex; justify-content: center; align-items: center;
  gap: 0; padding: 3rem 2rem;
}
.stat-item { text-align: center; padding: 0 4rem; }
.stat-item h2 { font-size: 2.8rem; font-weight: 900; color: var(--white); }
.stat-item h2 span { color: var(--blue); }
.stat-item p { color: #9ca3af; font-size: 0.95rem; margin-top: 0.3rem; }
.divider { width: 1px; height: 60px; background: var(--border); }

/* --- MENTORS --- */
.mentors-section { max-width: 1200px; margin: 0 auto; padding: 5rem 2rem; }
.section-header { text-align: center; margin-bottom: 3rem; }
.section-header h2 { font-size: 2.4rem; font-weight: 800; margin-bottom: 0.8rem; }
.section-header p { color: #9ca3af; font-size: 1rem; }
.mentors-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; }
.mentor-card {
  background: var(--card-bg); border: 1px solid var(--border);
  border-radius: 16px; padding: 2rem 1.5rem; text-align: center;
  transition: transform 0.25s, border-color 0.25s;
}
.mentor-card:hover { transform: translateY(-6px); border-color: rgba(42,115,204,0.5); }
.mentor-avatar {
  width: 64px; height: 64px; border-radius: 50%;
  background: linear-gradient(135deg, var(--blue), #1e5fa8);
  color: var(--white); font-weight: 700; font-size: 1.2rem;
  display: flex; align-items: center; justify-content: center;
  margin: 0 auto 1rem;
}
.mentor-card h4 { font-size: 1.05rem; font-weight: 700; margin-bottom: 0.3rem; }
.mentor-card p { color: #9ca3af; font-size: 0.85rem; margin-bottom: 1rem; }
.mentor-card img { height: 20px; opacity: 0.7; filter: brightness(10); }

/* --- FOOTER --- */
.footer { background: #070b14; border-top: 1px solid var(--border); padding: 4rem 2rem 0; }
.footer-container { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 3rem; padding-bottom: 3rem; }
.footer-brand p { color: #6b7280; font-size: 0.9rem; margin-top: 1rem; max-width: 280px; }
.footer-col h5 { font-size: 0.9rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #9ca3af; margin-bottom: 1rem; }
.footer-col a { display: block; color: #6b7280; text-decoration: none; font-size: 0.9rem; margin-bottom: 0.6rem; transition: color 0.2s; }
.footer-col a:hover { color: var(--white); }
.footer-bottom { border-top: 1px solid var(--border); padding: 1.5rem 0; text-align: center; max-width: 1200px; margin: 0 auto; }
.footer-bottom p { color: #6b7280; font-size: 0.85rem; }

/* --- RESPONSIVE --- */
@media (max-width: 900px) {
  .nav-links, .nav-cta { display: none; }
  .hamburger { display: block; }
  .hero { flex-direction: column; padding: 3rem 1.5rem 2rem; }
  .hero-title { font-size: 2.2rem; }
  .hero-image { display: none; }
  .stats-banner { flex-wrap: wrap; gap: 2rem; }
  .stat-item { padding: 0 1.5rem; }
  .divider { display: none; }
  .mentors-grid { grid-template-columns: repeat(2, 1fr); }
  .footer-container { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 500px) {
  .hero-title { font-size: 1.8rem; }
  .mentors-grid { grid-template-columns: 1fr; }
  .footer-container { grid-template-columns: 1fr; }
}`;

export const SCALER_JS = `
// Sticky Navbar shadow on scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.style.boxShadow = '0 4px 24px rgba(0,0,0,0.5)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

// Hamburger menu toggle
const hamburger = document.getElementById('hamburger');
hamburger.addEventListener('click', () => {
  const navLinks = document.querySelector('.nav-links');
  const navCta = document.querySelector('.nav-cta');
  if (navLinks.style.display === 'flex') {
    navLinks.style.display = 'none';
    navCta.style.display = 'none';
  } else {
    navLinks.style.display = 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '65px';
    navLinks.style.left = '0';
    navLinks.style.right = '0';
    navLinks.style.background = 'rgba(11,15,26,0.98)';
    navLinks.style.padding = '1rem 2rem';
    navLinks.style.gap = '1rem';
    navCta.style.display = 'flex';
    navCta.style.position = 'absolute';
    navCta.style.top = '200px';
    navCta.style.left = '0';
    navCta.style.right = '0';
    navCta.style.background = 'rgba(11,15,26,0.98)';
    navCta.style.padding = '1rem 2rem';
    navCta.style.justifyContent = 'center';
  }
});

// Animate stat counters
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const step = Math.ceil(target / 80);
  const interval = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(interval); }
    el.textContent = current + suffix;
  }, 20);
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(document.querySelector('.stat-item:nth-child(1) h2'), 900, '+');
      animateCounter(document.querySelector('.stat-item:nth-child(3) h2'), 126, '%');
      observer.disconnect();
    }
  });
}, { threshold: 0.3 });

const statsBanner = document.querySelector('.stats-banner');
if (statsBanner) observer.observe(statsBanner);

console.log('Scaler Academy Clone loaded successfully!');
`;
