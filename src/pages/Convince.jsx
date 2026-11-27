import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowLeft, ArrowRight, BrainCircuit, Code2, Lightbulb, Rocket, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';

const reasons = [
  { icon: Lightbulb, n: '01', title: 'I THINK DIFFERENTLY.', text: 'I look beyond the obvious, question assumptions and enjoy turning everyday observations into fresh ideas.' },
  { icon: BrainCircuit, n: '02', title: 'I BUILD WITH AI.', text: 'I have hands-on experience working with AI, LLMs and computer vision — not just talking about what they can do.' },
  { icon: Code2, n: '03', title: 'I CONNECT CREATIVITY & TECHNOLOGY.', text: 'I can move between a creative concept, a product requirement and the technical execution needed to bring it to life.' },
  { icon: Users, n: '04', title: 'I TAKE OWNERSHIP.', text: 'I value clear communication, collaboration and following an idea through from planning to delivery.' },
  { icon: Rocket, n: '05', title: "I'M HERE TO EXPERIMENT.", text: 'I want to learn fast, contribute openly and push ideas further with a team that believes in creative possibilities.' },
];

export default function Convince() {
  const select = () => {
    confetti({ particleCount: 180, spread: 100, origin: { y: 0.65 }, colors: ['#1677ff', '#20c5ff', '#ffffff'] });
    document.getElementById('final-message')?.classList.add('selected-state');
  };
  return <div className="convince-page">
    <header className="site-header"><Link to="/" className="brand-mark"><span className="brand-symbol">Y.</span><span>YASH NAYAK <i> / THE CASE FOR ME</i></span></Link><Link className="header-link" to="/"><ArrowLeft size={14}/> BACK TO PORTFOLIO</Link></header>
    <section className="convince-hero"><div className="hero-grid"/><motion.div className="convince-hero-content" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}><div className="eyebrow"><span className="live-dot"/> ONE MORE THING</div><p className="hero-kicker">I RESPECT THE NO. BUT I'D LOVE TO SHARE A LITTLE MORE.</p><h1>WAIT.<br/><span className="outline-text">BEFORE YOU GO.</span></h1><div className="convince-hero-bottom"><h2>GIVE ME<br/><span className="blue-text">30 SECONDS.</span></h2><span className="scroll-cue">FIVE REASONS. ONE POSSIBILITY. <ArrowRight size={15}/></span></div></motion.div></section>
    <section className="reasons-section section-pad"><div className="section-index"><span>01</span> / THE CASE FOR YASH</div><div className="reasons-heading"><h2>HERE'S WHY<br/><span className="blue-text">I'M YOUR PICK.</span></h2><p className="body-copy">Not five claims. Five ways I hope to contribute.</p></div><div className="reasons-list">{reasons.map((reason, i) => { const Icon = reason.icon; return <Reveal key={reason.n} delay={i * 0.06}><article className="reason-row"><span className="reason-num">{reason.n}</span><div className="reason-icon"><Icon size={23}/></div><div><h3>{reason.title}</h3><p>{reason.text}</p></div><span className="reason-star">✳</span></article></Reveal>; })}</div></section>
    <section id="final-message" className="convince-final section-pad"><div className="final-glow"/><div className="eyebrow centered">THE LAST WORD</div><h2>YOU DON'T NEED<br/>ANOTHER INTERN<br/>WHO JUST <span className="blue-text">COMPLETES</span><br/>TASKS.</h2><p className="convince-last-line">YOU NEED SOMEONE WHO BRINGS IDEAS TO LIFE.</p><button className="button button-primary reconsider-button" onClick={select}>RECONSIDER. SELECT YASH. <ArrowRight size={17}/></button><p className="selection-thanks">Thank you for taking the time to explore my work.</p><Link to="/" className="back-link"><ArrowLeft size={15}/> RETURN TO THE EXPERIENCE</Link></section>
    <footer className="site-footer"><span>© 2026 YASH NAYAK</span><span>THE NEXT CREATIVE PICK</span><Link to="/">BACK TO PORTFOLIO ↑</Link></footer>
  </div>;
}
