import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Code2, Lightbulb, MessageCircle, MousePointer2, Sparkles, Target, Users } from 'lucide-react';
import Avatar from '../components/Avatar';
import Reveal from '../components/Reveal';
import SelectionModal from '../components/SelectionModal';

const skills = [
  { n: '01', icon: Lightbulb, title: 'Creative thinking', desc: 'Turning a simple observation into an experience people remember.', tags: ['Concept development', 'Storytelling', 'Problem solving'] },
  { n: '02', icon: BrainCircuit, title: 'AI & innovation', desc: 'Experimenting with AI, LLMs and computer vision to make ideas useful.', tags: ['LLM integration', 'Computer vision', 'AI workflows'] },
  { n: '03', icon: Code2, title: 'Building experiences', desc: 'Bringing concepts to life through thoughtful interfaces and working products.', tags: ['React', 'JavaScript', 'Python', 'Node.js'] },
  { n: '04', icon: Target, title: 'Product thinking', desc: 'Connecting user needs, business goals and execution into one clear direction.', tags: ['BRD / SRS', 'User stories', 'Product planning'] },
  { n: '05', icon: Users, title: 'People & ownership', desc: 'Communicating clearly, taking initiative and moving teams towards a shared goal.', tags: ['Leadership', 'Collaboration', 'Presentations'] },
];

function Header() {
  return <header className="site-header"><a href="#top" className="brand-mark"><span className="brand-symbol">Y.</span><span>YASH NAYAK <i> / CREATIVE PICK</i></span></a><a className="header-link" href="#about">EXPLORE THE EXPERIENCE <ArrowUpRight size={14}/></a></header>;
}

export default function Home() {
  const [revealed, setRevealed] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const finalRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const progress = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  useEffect(() => {
    const node = finalRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setModalOpen(true);
    }, { threshold: 0.55 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [revealed]);

  const celebrateYes = () => {
    setModalOpen(false); setCelebrate(true);
    const end = Date.now() + 1800;
    const colors = ['#1677ff', '#20c5ff', '#ffffff'];
    (function frame() {
      confetti({ particleCount: 5, angle: 60, spread: 60, origin: { x: 0, y: 0.65 }, colors });
      confetti({ particleCount: 5, angle: 120, spread: 60, origin: { x: 1, y: 0.65 }, colors });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  };

  return <div id="top" className="home-page">
    <motion.div className="scroll-progress" style={{ width: progress }}/><Header/>
    <main>
      <section className="hero-section">
        <div className="hero-grid"/>
        <div className="hero-glow"/>
        <div className="hero-content">
          <motion.div className="eyebrow" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}><span className="live-dot"/> AN OPEN CREATIVE PROPOSAL <span className="eyebrow-line"/></motion.div>
          <motion.p className="hero-kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>TO THE PEOPLE WHO MAKE IDEAS MATTER AT JIO CREATIVE LABS</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.55 }}>WE HAVE A<br/><span className="outline-text">CREATIVE PICK.</span></motion.h1>
          <motion.div className="hero-bottom" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.05 }}>
            <div><span className="hero-name-label">THE NAME I'D LIKE YOU TO REMEMBER</span><div className="hero-name">YASH NAYAK<span>.</span></div></div>
            <button className="reveal-button" onClick={() => { setRevealed(true); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); }}>REVEAL THE CANDIDATE <ArrowRight size={17}/></button>
          </motion.div>
          <div className="hero-bottom-note"><span>01 / AN INTRODUCTION</span><span>SCROLL TO DISCOVER <ArrowDown size={13}/></span></div>
        </div>
        <div className="hero-side-note">CREATIVITY IS A WAY OF THINKING — NOT JUST A WAY OF MAKING.</div>
      </section>

      <section id="about" className="intro-section section-pad">
        <div className="section-index"><span>01</span> / THE PERSON BEHIND THE PIXELS</div>
        <div className="intro-layout">
          <div className="intro-copy"><Reveal><p className="eyebrow">HELLO, I'M YASH</p><h2>I THINK IN<br/><span className="blue-text">POSSIBILITIES.</span></h2><p className="body-copy">I'm a creative-minded technologist who enjoys connecting ideas, people and technology. I like asking <em>“what if?”</em> — then building something real around the answer.</p><div className="role-tags"><span>CREATIVE TECHNOLOGIST</span><span>AI EXPLORER</span><span>DEVELOPER</span></div></Reveal></div>
          <Reveal className="avatar-wrap" delay={0.15}><Avatar/><div className="avatar-side-label">FIG. 01 — THE HUMAN BEHIND THE IDEAS</div></Reveal>
        </div>
        <div className="intro-bottom"><span>CURIOUS BY NATURE. BUILDER BY CHOICE.</span><span>BASED IN INDIA · OPEN TO BIG IDEAS</span></div>
      </section>

      <section className="manifesto-section section-pad">
        <div className="section-index"><span>02</span> / HOW I SEE THE WORLD</div>
        <Reveal><p className="manifesto-small">I DON'T JUST BUILD THINGS.</p><h2>I BUILD <span className="blue-text">EXPERIENCES</span><br/>PEOPLE REMEMBER<span className="blue-text">.</span></h2><div className="manifesto-foot"><span>IDEAS DESERVE MORE THAN A PRESENTATION.</span><span>THEY DESERVE TO EXIST.</span></div></Reveal>
      </section>

      <section className="skills-section section-pad">
        <div className="section-index"><span>03</span> / THE CREATIVE TOOLKIT</div>
        <div className="skills-heading"><Reveal><h2>MORE THAN<br/><span className="blue-text">A SKILL SET.</span></h2></Reveal><Reveal delay={0.15}><p className="body-copy">A mix of creative curiosity, technical execution and the ability to bring people along for the journey.</p></Reveal></div>
        <div className="skills-list">{skills.map((skill) => { const Icon = skill.icon; return <Reveal key={skill.n}><article className="skill-row"><span className="skill-number">{skill.n}</span><div className="skill-icon"><Icon size={22}/></div><div className="skill-main"><h3>{skill.title}</h3><p>{skill.desc}</p><div className="skill-tags">{skill.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div><ArrowUpRight className="skill-arrow" size={20}/></article></Reveal>; })}</div>
      </section>

      <section className="project-section section-pad">
        <div className="section-index"><span>04</span> / IDEAS, MADE REAL</div>
        <div className="project-card"><div className="project-visual"><div className="project-orb orb-a"/><div className="project-orb orb-b"/><div className="project-ui"><div className="project-ui-top"><span>STYLEBUDDY AI</span><span>YOUR PERSONAL AI STYLIST</span></div><div className="project-ui-center"><span>STYLE</span><strong>WITHOUT<br/>THE GUESSWORK.</strong><span className="project-ui-pill">AI-POWERED WARDROBE INTELLIGENCE ↗</span></div><div className="project-ui-bottom"><span>01 — COMPUTER VISION</span><span>02 — LLM INTEGRATION</span><span>03 — SMART RECOMMENDATIONS</span></div></div></div><div className="project-info"><p className="eyebrow">FEATURED PROJECT / 001</p><h2>STYLEBUDDY<br/><span className="blue-text">AI.</span></h2><p className="body-copy">An AI-powered fashion stylist that understands a wardrobe, recommends outfits and helps people discover what works together.</p><div className="project-tags"><span>COMPUTER VISION</span><span>LLMs</span><span>REACT</span><span>AI RECOMMENDATIONS</span></div><div className="project-note"><Sparkles size={16}/> FROM AN IDEA TO A WORKING EXPERIENCE.</div></div></div>
      </section>

      <section className="values-section section-pad">
        <div className="section-index"><span>05</span> / WHAT I BRING TO THE ROOM</div>
        <div className="values-grid"><Reveal><span className="value-num">01</span><h3>Curiosity<br/>over comfort.</h3><p>I enjoy exploring unfamiliar problems and finding a fresh angle.</p></Reveal><Reveal delay={0.1}><span className="value-num">02</span><h3>Ideas with<br/>execution.</h3><p>I care about the journey from a bold thought to a working outcome.</p></Reveal><Reveal delay={0.2}><span className="value-num">03</span><h3>People make<br/>the process.</h3><p>I value collaboration, communication and learning from different perspectives.</p></Reveal></div>
      </section>

      <section ref={finalRef} className="final-section section-pad">
        <div className="final-glow"/><div className="section-index"><span>06</span> / THE QUESTION</div>
        <Reveal><p className="eyebrow">THIS IS WHERE YOU COME IN</p><h2>LET'S MAKE<br/><span className="blue-text">SOMETHING</span><br/>UNEXPECTED.</h2><p className="body-copy">I have shared how I think, what I build and what I could bring to the team. Now, I'd love to hear your answer.</p><button className="button button-primary final-button" onClick={() => setModalOpen(true)}>ASK THE BIG QUESTION <ArrowRight size={17}/></button></Reveal>
        <div className="final-bottom"><span>YASH NAYAK · CREATIVE INTERN APPLICATION</span><span>END OF PRESENTATION / BEGINNING OF POSSIBILITY</span></div>
      </section>
    </main>
    <footer className="site-footer"><span>© 2026 YASH NAYAK</span><span>MADE WITH CURIOSITY <span className="blue-text">&</span> A LITTLE COURAGE.</span><a href="#top">BACK TO TOP ↑</a></footer>

    <SelectionModal open={modalOpen && !celebrate} onYes={celebrateYes} onNo={() => { window.location.href = '/convince'; }} onClose={() => setModalOpen(false)}/>
    {celebrate && <div className="celebrate-screen"><div className="eyebrow centered">DECISION RECEIVED</div><Sparkles size={34}/><h2>GREAT<br/><span className="blue-text">CHOICE.</span></h2><p>Let's create something extraordinary together.</p><button className="button button-primary" onClick={() => setCelebrate(false)}>BACK TO THE EXPERIENCE <ArrowRight size={16}/></button></div>}
  </div>;
}
