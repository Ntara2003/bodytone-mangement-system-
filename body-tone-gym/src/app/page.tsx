import Link from 'next/link';

const features = [
  { number: '01', title: 'Memberships', text: 'Choose a plan that fits your training routine and keep your membership details in one place.' },
  { number: '02', title: 'Payment status', text: 'Your current payment determines whether your membership is active for gym access.' },
  { number: '03', title: 'Secure entry', text: 'A compatible fingerprint terminal checks your registered ID against your membership status.' },
];

export default function Home() {
  return (
    <main className="site-home">
      <header className="site-nav">
        <Link href="/" className="brand">BODY <span>TONE</span><small>FITNESS CLUB · EST. 2024</small></Link>
        <nav><a href="#experience">The experience</a><a href="#access">Smart access</a><Link className="nav-login" href="/login">Staff portal ↗</Link></nav>
      </header>

      <section className="hero" id="experience">
        <div className="hero-copy">
          <div className="eyebrow"><i /> TRAIN WITH PURPOSE</div>
          <h1>Built for your<br />next <em>stronger</em> self.</h1>
          <p>A welcoming place to move, grow and feel good. Find your rhythm with coaching, quality equipment and a community that keeps you going.</p>
          <div className="hero-actions"><Link href="/login" className="btn">Explore membership <span>↗</span></Link><a href="#access" className="text-link">How smart access works <span>↓</span></a></div>
          <div className="hero-meta"><span><b>01</b> YOUR PACE</span><span><b>02</b> YOUR PEOPLE</span><span><b>03</b> YOUR PROGRESS</span></div>
        </div>
        <div className="hero-art" aria-label="Body Tone Gym training floor">
          <div className="art-glow"/><div className="art-frame"><div className="art-top"><span>BODY TONE / 2024</span><span>TRAINING FLOOR</span></div><div className="art-grid"/><div className="art-circle"/><div className="art-word">MOVE<br/>BETTER<span>.</span></div><div className="art-caption">STRENGTH IS BUILT<br/>ONE SESSION AT A TIME.</div><div className="art-bottom"><span>01 — 03</span><span>EST. IN YOURSELF</span></div></div>
          <div className="floating-stamp"><span>STRONGER</span><b>+</b><span>TOGETHER</span></div>
        </div>
        <div className="scroll-mark">SCROLL TO EXPLORE <span>↓</span></div>
      </section>

      <section className="intro-strip"><span>GOOD ENERGY. REAL PROGRESS.</span><span>YOUR NEXT CHAPTER STARTS HERE <b>✳</b></span></section>

      <section className="access-section" id="access">
        <div className="section-heading"><div><div className="eyebrow"><i /> MEMBERSHIP, MADE SIMPLE</div><h2>Ready when<br/>you <em>are.</em></h2></div><p>From your first visit to your daily training, we make the essentials easy. Your membership and payment status work together to keep check-in clear.</p></div>
        <div className="feature-grid">{features.map((feature) => <article className="feature-card" key={feature.number}><span>{feature.number}</span><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div>
        <div className="access-callout"><div className="finger-icon" aria-hidden="true">◎</div><div><div className="eyebrow">CONNECTED CHECK-IN</div><h3>One quick scan. A clear answer.</h3><p>At a supported gym terminal, your fingerprint is matched on the device. The system checks that your membership is current and paid before it grants access.</p></div><Link href="/login" className="text-link">Member enquiries <span>↗</span></Link></div>
        <p className="privacy-note">Fingerprint matching happens on the gym terminal. This website does not collect or store fingerprint images.</p>
      </section>

      <footer className="site-footer"><Link href="/" className="brand">BODY <span>TONE</span><small>FITNESS CLUB · EST. 2024</small></Link><span>SHOW UP FOR YOURSELF.</span><span>© 2026 BODY TONE GYM</span></footer>
    </main>
  );
}
