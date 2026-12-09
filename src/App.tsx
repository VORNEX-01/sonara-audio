import { useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { ArrowDown, ArrowUpRight, AudioWaveform, Check, Menu, Plus, ShoppingBag, X } from 'lucide-react';

const products = [
  { id: '01', name: 'SONARA ONE', type: 'Wireless over-ear', price: '$349', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=88', tone: 'Graphite' },
  { id: '02', name: 'SONARA AIR', type: 'True wireless', price: '$219', image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=1000&q=88', tone: 'Cloud' },
  { id: '03', name: 'SONARA STUDIO', type: 'Reference headphones', price: '$429', image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1000&q=88', tone: 'Stone' },
];

const fadeUp: Variants = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: .7, ease: [0.22, 1, 0.36, 1] as const } } };

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bag, setBag] = useState(0);
  const [notice, setNotice] = useState('');

  const addToBag = (name: string) => {
    setBag((n) => n + 1);
    setNotice(name + ' added to your bag');
    window.setTimeout(() => setNotice(''), 2600);
  };

  return (
    <main>
      <div className="announcement"><span>THE SOUND OF YOUR OWN WORLD</span><span className="announcement-right">COMPLIMENTARY SHIPPING ON ORDERS OVER $150 <ArrowUpRight size={12}/></span></div>
      <header className="header">
        <a className="wordmark" href="#top" aria-label="Sonara home">sonara<span>Â®</span></a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#collection" onClick={() => setMenuOpen(false)}>Collection</a>
          <a href="#philosophy" onClick={() => setMenuOpen(false)}>Our philosophy</a>
          <a href="#craft" onClick={() => setMenuOpen(false)}>The craft</a>
        </nav>
        <div className="header-actions">
          <a className="shop-link" href="#collection">Shop all <ArrowUpRight size={14}/></a>
          <button className="bag-button" aria-label="Shopping bag"><ShoppingBag size={18}/><span>{bag.toString().padStart(2, '0')}</span></button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> SOUND, WITHOUT LIMITS <span className="eyebrow-index">01 â€” 03</span></div>
          <h1>Find your<br/><em>frequency.</em></h1>
          <p className="hero-description">A quieter kind of statement. Precision-engineered audio for the moments that move you.</p>
          <div className="hero-cta-row"><a href="#collection" className="button button-dark">Explore the collection <ArrowUpRight size={16}/></a><span className="hero-note">DESIGNED TO DISAPPEAR.<br/>BUILT TO BE FELT.</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-wrap"><img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1500&q=92" alt="Sculptural premium over-ear headphones" /></div>
          <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
          <div className="hero-product-tag"><span>01 / SONARA ONE</span><strong>Hear what matters.</strong><a href="#collection">DISCOVER <ArrowUpRight size={12}/></a></div>
          <div className="hero-vertical">ENGINEERED FOR THE EVERYDAY / 2026</div>
          <div className="hero-stamp"><AudioWaveform size={24}/><span>PURE<br/>FORM</span></div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE <ArrowDown size={13}/></span><div className="hero-progress"><i/></div><span>01 / 04</span></div>
      </section>

      <section className="manifesto" id="philosophy">
        <div className="section-kicker"><span>01 â€” THE PHILOSOPHY</span><span>LESS NOISE. MORE YOU.</span></div>
        <div className="manifesto-content"><p>In a world that never<br/>stops <em>talking,</em> choose<br/>what you <span className="underlined">listen to.</span></p><div className="manifesto-aside"><div className="tiny-wave"><AudioWaveform size={32}/></div><p>We believe great sound isn't about turning everything up. It's about making space for the things worth hearing.</p><a href="#craft" className="text-link">THE SONARA APPROACH <ArrowUpRight size={14}/></a></div></div>
        <div className="manifesto-foot"><span>DESIGNED WITH INTENTION</span><span>01 / 03</span></div>
      </section>

      <section className="collection" id="collection">
        <div className="collection-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> THE LINEUP / 2026</div><h2>Made for<br/><em>your moment.</em></h2></div><p>Three expressions of one belief:<br/>sound should feel as good as it sounds.</p></div>
        <div className="product-grid">
          {products.map((product, i) => <motion.article className="product-card" key={product.id} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }} variants={fadeUp} transition={{ delay: i * .12 }}>
            <div className="product-image"><img src={product.image} alt={product.name}/><span className="product-number">{product.id} / 03</span><button className="quick-add" onClick={() => addToBag(product.name)} aria-label={'Add ' + product.name + ' to bag'}><Plus size={19}/></button><span className="product-tone">{product.tone}</span></div>
            <div className="product-info"><div><h3>{product.name}</h3><span>{product.type}</span></div><strong>{product.price}</strong></div>
          </motion.article>)}
        </div>
        <a className="collection-link" href="#craft">EXPLORE THE SONARA STANDARD <ArrowUpRight size={15}/></a>
      </section>

      <section className="feature" id="craft">
        <div className="feature-image"><img src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1400&q=90" alt="Close-up of carefully crafted headphones"/><span className="image-caption">FORM FOLLOWS FEELING / 001</span></div>
        <div className="feature-copy"><div className="eyebrow"><span className="eyebrow-line"/> THE SONARA STANDARD</div><h2>Every detail<br/>has a <em>reason.</em></h2><p>From the first touch to the final note, every curve, material and component is considered. Nothing added without purpose. Nothing left to chance.</p><div className="feature-points"><div><span>01</span><strong>Acoustic precision</strong><small>Balanced by design. Felt in every frequency.</small></div><div><span>02</span><strong>Considered comfort</strong><small>Lightweight forms made for longer listening.</small></div><div><span>03</span><strong>Timeless objects</strong><small>Less trend. More lasting design.</small></div></div><a href="#collection" className="button button-outline">Find your sound <ArrowUpRight size={16}/></a></div>
      </section>

      <section className="quote-section"><div className="quote-mark">â€œ</div><p>Make room for<br/><em>what moves you.</em></p><div className="quote-bottom"><span>SONARA / A DIFFERENT KIND OF LISTENING</span><span>EST. 2026</span></div></section>

      <section className="newsletter"><div><span className="eyebrow"><span className="eyebrow-line"/> THE FREQUENCY LETTER</span><h2>A little more<br/><em>signal.</em></h2></div><div className="newsletter-form"><p>Notes on sound, design and the art of tuning out. Only when it's worth your time.</p><form onSubmit={(e) => { e.preventDefault(); setNotice('Youâ€™re on the list. Stay tuned.'); }}><input type="email" placeholder="Your email address" aria-label="Your email address" required/><button type="submit" aria-label="Subscribe"><ArrowUpRight/></button></form><small>NO SPAM. JUST GOOD SIGNAL.</small></div></section>

      <footer className="footer"><div className="footer-top"><a className="footer-logo" href="#top">sonara<span>Â®</span></a><span className="footer-thought">LISTEN CLOSER.</span><a className="back-top" href="#top">BACK TO TOP <ArrowUpRight size={14}/></a></div><div className="footer-main"><div><span className="footer-label">AUDIO, RECONSIDERED.</span><p>For the ones who<br/>listen differently.</p></div><div className="footer-links"><div><span className="footer-label">EXPLORE</span><a href="#collection">Collection</a><a href="#philosophy">Our philosophy</a><a href="#craft">The craft</a></div><div><span className="footer-label">FOLLOW ALONG</span><a href="#top">Instagram <ArrowUpRight size={12}/></a><a href="#top">Pinterest <ArrowUpRight size={12}/></a><a href="#top">Contact <ArrowUpRight size={12}/></a></div></div></div><div className="footer-bottom"><span>Â© 2026 SONARA AUDIO. ALL RIGHTS RESERVED.</span><span>DESIGNED TO FEEL DIFFERENT. <b>VORNEXÂ®</b></span><span>PRIVACY&nbsp;&nbsp;&nbsp; TERMS</span></div></footer>
      <AnimatePresence>{notice && <motion.div className="toast" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}><Check size={16}/>{notice}</motion.div>}</AnimatePresence>
    </main>
  );
}

export default App;

