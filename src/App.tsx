import { useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { ArrowDown, ArrowUpRight, AudioWaveform, Check, Menu, Plus, ShoppingBag, X, MoveUpRight, LockKeyhole, Mail } from 'lucide-react';

const products = [
  { id: '01', name: 'SONARA ONE', type: 'Wireless over-ear', price: '$349', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=90', tone: 'Graphite', note: 'For the long way home' },
  { id: '02', name: 'SONARA AIR', type: 'True wireless', price: '$219', image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=1200&q=90', tone: 'Cloud', note: 'Freedom, in its purest form' },
  { id: '03', name: 'SONARA STUDIO', type: 'Reference headphones', price: '$429', image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1200&q=90', tone: 'Stone', note: 'Nothing between you and the sound' },
];
const reveal: Variants = { hidden: { opacity: 0, y: 34 }, show: { opacity: 1, y: 0, transition: { duration: .8, ease: [0.22, 1, 0.36, 1] } } };

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bag, setBag] = useState(0);
  const [notice, setNotice] = useState('');
  const [page, setPage] = useState<'home' | 'signin'>('home');
  const notify = (message: string) => { setNotice(message); window.setTimeout(() => setNotice(''), 2600); };
  const addToBag = (name: string) => { setBag((count) => count + 1); notify(name + ' added to your bag'); };
  const closeMenu = () => setMenuOpen(false);

  if (page === 'signin') return (
    <main className="auth-page">
      <div className="auth-art">
        <div className="auth-art-top"><button className="auth-back" onClick={() => setPage('home')}>← BACK TO SONARA</button><span>SONARA / PRIVATE LISTENING</span></div>
        <div className="auth-orbit auth-orbit-one"/><div className="auth-orbit auth-orbit-two"/><div className="auth-orbit auth-orbit-three"/>
        <div className="auth-art-center"><AudioWaveform size={38} strokeWidth={1}/><span>FIND YOUR<br/><i>FREQUENCY.</i></span></div>
        <div className="auth-art-caption"><span>DESIGNED FOR THE MOMENT</span><span>EST. 2026 — SONARA AUDIO</span></div>
      </div>
      <section className="auth-panel">
        <div className="auth-panel-top"><a className="wordmark" href="#top" onClick={(e)=>{e.preventDefault();setPage('home')}}>sonara<span>®</span></a><span>MEMBER ACCESS / 01</span></div>
        <div className="auth-form-wrap">
          <div className="auth-kicker"><span className="eyebrow-line"/> YOUR SPACE, YOUR SOUND</div>
          <h1>Welcome<br/><em>back.</em></h1>
          <p className="auth-intro">Your listening experience, right where you left it.</p>
          <form className="auth-form" onSubmit={(e)=>{e.preventDefault();notify('Sign-in is a visual prototype.');}}>
            <label htmlFor="auth-email">EMAIL ADDRESS</label>
            <div className="auth-input"><Mail size={16}/><input id="auth-email" type="email" placeholder="name@example.com" required/></div>
            <label htmlFor="auth-password">PASSWORD</label>
            <div className="auth-input"><LockKeyhole size={16}/><input id="auth-password" type="password" placeholder="Enter your password" required/></div>
            <div className="auth-options"><label className="remember"><input type="checkbox"/> Remember me</label><a href="#reset" onClick={(e)=>{e.preventDefault();notify('Password recovery is not connected.');}}>Forgot password?</a></div>
            <button className="auth-submit" type="submit">SIGN IN <ArrowUpRight size={16}/></button>
          </form>
          <div className="auth-divider"><span/> OR <span/></div>
          <p className="auth-create">New to Sonara? <button onClick={()=>notify('Account creation is not connected yet.')}>Create an account <ArrowUpRight size={13}/></button></p>
        </div>
        <div className="auth-panel-bottom"><span>© 2026 SONARA AUDIO</span><span>LISTEN CLOSER.</span></div>
      </section>
      <AnimatePresence>{notice && <motion.div className="toast" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:12}}><Check size={16}/>{notice}</motion.div>}</AnimatePresence>
    </main>
  );

  return (
    <main>
      <div className="announcement"><span>AN OBJECT FOR EVERY FREQUENCY</span><span className="announcement-right">COMPLIMENTARY SHIPPING ON ORDERS OVER $150 <ArrowUpRight size={12}/></span></div>
      <header className="header">
        <a className="wordmark" href="#top" aria-label="Sonara home">sonara<span>®</span></a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#collection" onClick={closeMenu}>Collection</a><a href="#philosophy" onClick={closeMenu}>Point of view</a><a href="#craft" onClick={closeMenu}>The details</a><a href="#journal" onClick={closeMenu}>Journal</a>
        </nav>
        <div className="header-actions">
          <button className="signin-link" onClick={()=>{setPage('signin');window.scrollTo(0,0)}}>Sign in <ArrowUpRight size={14}/></button>
          <a className="shop-link" href="#collection">Discover <ArrowUpRight size={14}/></a>
          <button className="bag-button" aria-label={'Shopping bag, ' + bag + ' items'}><ShoppingBag size={17}/><span>{bag.toString().padStart(2,'0')}</span></button>
          <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> A STUDY IN SOUND <span className="eyebrow-index">VOL. 01 / 2026</span></div>
          <h1>Find your<br/><em>own frequency.</em></h1>
          <p className="hero-description">The world has a volume. You have a choice. Meet a more considered way to listen — shaped around the moments that are yours.</p>
          <div className="hero-cta-row"><a href="#collection" className="button button-dark">Explore the collection <ArrowUpRight size={16}/></a><span className="hero-note">LESS DISTRACTION.<br/>MORE CONNECTION.</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-wrap"><img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1600&q=92" alt="Sculptural over-ear headphones in a minimal studio"/></div>
          <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
          <div className="hero-product-tag"><span>OBJECT NO. 001</span><strong>Sound, made personal.</strong><a href="#collection">MEET SONARA ONE <ArrowUpRight size={12}/></a></div>
          <div className="hero-vertical">A DIFFERENT KIND OF LISTENING / 2026</div><div className="hero-stamp"><AudioWaveform size={22}/><span>PURE<br/>FORM</span></div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO TUNE IN <ArrowDown size={13}/></span><div className="hero-progress"><i/></div><span>01 — 04</span></div>
      </section>

      <section className="manifesto" id="philosophy"><div className="section-kicker"><span>01 / THE POINT OF VIEW</span><span>AN INVITATION TO LISTEN CLOSER</span></div><div className="manifesto-content"><p>Not everything<br/>deserves your<br/><em>attention.</em></p><div className="manifesto-aside"><div className="tiny-wave"><AudioWaveform size={34}/></div><p>We make objects that help you find the signal in the noise. Thoughtful by nature. Precise by design. Personal by sound.</p><a href="#craft" className="text-link">WHAT WE BELIEVE <ArrowUpRight size={14}/></a></div></div><div className="manifesto-foot"><span>DESIGNED WITH INTENTION</span><span>01 / 03</span></div></section>

      <section className="collection" id="collection"><div className="collection-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> THE OBJECTS / 2026</div><h2>Three forms.<br/><em>One feeling.</em></h2></div><p>Different ways to disappear<br/>into the sound you love.</p></div>
        <div className="product-grid">{products.map((product,i)=><motion.article className="product-card" key={product.id} initial="hidden" whileInView="show" viewport={{once:true,amount:.2}} variants={reveal} transition={{delay:i*.12}}><div className="product-image"><img src={product.image} alt={product.name}/><span className="product-number">{product.id} / 03</span><button className="quick-add" onClick={()=>addToBag(product.name)} aria-label={'Add '+product.name+' to bag'}><Plus size={19}/></button><span className="product-tone">{product.tone}</span></div><div className="product-info"><div><h3>{product.name}</h3><span>{product.type}</span><small>{product.note}</small></div><strong>{product.price}</strong></div></motion.article>)}</div><a className="collection-link" href="#craft">EXPLORE THE SONARA STANDARD <ArrowUpRight size={15}/></a>
      </section>

      <section className="interlude"><div className="interlude-top"><span>02 / THE SPACE BETWEEN</span><span>50° 04' N — 14° 25' E</span></div><div className="interlude-art"><div className="sound-ring ring-a"/><div className="sound-ring ring-b"/><div className="sound-ring ring-c"/><div className="sound-core"><AudioWaveform size={42} strokeWidth={1}/><span>LISTEN<br/>INWARD</span></div></div><div className="interlude-copy"><span className="eyebrow light"><span className="eyebrow-line"/> A MOMENT OF YOUR OWN</span><h2>Find the quiet<br/>inside the <em>noise.</em></h2><p>Not silence. Something better. The detail in a familiar song. The texture of a voice. The breath before the first note.</p></div><div className="interlude-bottom"><span>SONARA / SOUND AS A STATE OF MIND</span><span>02 — 04</span></div></section>

      <section className="feature" id="craft"><div className="feature-image"><img src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1500&q=90" alt="Close-up of carefully considered headphone design"/><span className="image-caption">FORM FOLLOWS FEELING / 001</span><span className="image-index">THE DETAILS MATTER</span></div><div className="feature-copy"><div className="eyebrow"><span className="eyebrow-line"/> THE SONARA STANDARD</div><h2>Nothing here<br/>is <em>accidental.</em></h2><p>From the first touch to the final note, every curve, material and component earns its place. A quieter design language, with nothing lost in translation.</p><div className="feature-points"><div><span>01</span><strong>Acoustic intention</strong><small>Balanced sound, shaped around the detail.</small></div><div><span>02</span><strong>Considered comfort</strong><small>Lightweight forms for longer listening.</small></div><div><span>03</span><strong>Lasting objects</strong><small>Less trend. More timeless design.</small></div></div><a href="#collection" className="button button-outline">Find your sound <ArrowUpRight size={16}/></a></div></section>

      <section className="numbers"><div className="numbers-intro"><span className="eyebrow"><span className="eyebrow-line"/> THE SMALL THINGS</span><h2>Good sound<br/>is a <em>feeling.</em></h2></div><div className="number-grid"><div><strong>01</strong><span>INTENTION<br/>OVER EXCESS</span></div><div><strong>02</strong><span>COMFORT<br/>WITHOUT COMPROMISE</span></div><div><strong>03</strong><span>DETAIL<br/>IN EVERY NOTE</span></div></div></section>

      <section className="quote-section" id="journal"><div className="quote-top"><span>03 / A NOTE TO SELF</span><span>THE SONARA JOURNAL</span></div><div className="quote-mark">“</div><p>Make room for<br/><em>what moves you.</em></p><div className="quote-bottom"><span>SONARA / A DIFFERENT KIND OF LISTENING</span><span>EST. 2026</span></div></section>

      <section className="newsletter"><div><span className="eyebrow"><span className="eyebrow-line"/> THE FREQUENCY LETTER</span><h2>A little more<br/><em>signal.</em></h2></div><div className="newsletter-form"><p>Notes on sound, design and the art of tuning out. Sent occasionally, and only when it is worth your time.</p><form onSubmit={(e)=>{e.preventDefault();notify('You are on the list. Stay tuned.')}}><input type="email" placeholder="Your email address" aria-label="Your email address" required/><button type="submit" aria-label="Subscribe"><ArrowUpRight/></button></form><small>NO SPAM. JUST GOOD SIGNAL.</small></div></section>

      <footer className="footer"><div className="footer-top"><a className="footer-logo" href="#top">sonara<span>®</span></a><span className="footer-thought">LISTEN CLOSER.</span><a className="back-top" href="#top">BACK TO TOP <MoveUpRight size={14}/></a></div><div className="footer-main"><div><span className="footer-label">AUDIO, RECONSIDERED.</span><p>For the ones who<br/>listen differently.</p></div><div className="footer-links"><div><span className="footer-label">EXPLORE</span><a href="#collection">Collection</a><a href="#philosophy">Point of view</a><a href="#craft">The details</a></div><div><span className="footer-label">FOLLOW ALONG</span><a href="#top">Instagram <ArrowUpRight size={12}/></a><a href="#top">Pinterest <ArrowUpRight size={12}/></a><a href="#top">Get in touch <ArrowUpRight size={12}/></a></div></div></div><div className="footer-bottom"><span>© 2026 SONARA AUDIO. ALL RIGHTS RESERVED.</span><span>DESIGNED TO FEEL DIFFERENT. <b>VORNEX</b></span><span>PRIVACY&nbsp;&nbsp;&nbsp; TERMS</span></div></footer>
      <AnimatePresence>{notice&&<motion.div className="toast" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:12}}><Check size={16}/>{notice}</motion.div>}</AnimatePresence>
    </main>
  );
}
export default App;
