import { useEffect, useState, type ReactNode } from 'react';
import { Home, CircleDollarSign, Gift, Wallet, ClipboardList, PlaySquare, Gamepad2, Check, X } from 'lucide-react';

const ways = [
  { title: 'Surveys', text: 'Share your opinion and earn points for every survey.', icon: ClipboardList },
  { title: 'Offers', text: 'Try apps and sign up for services to earn big rewards.', icon: Gift },
  { title: 'Videos', text: 'Watch short videos and collect points while you relax.', icon: PlaySquare },
  { title: 'Games', text: 'Reach levels in mobile games and get paid for it.', icon: Gamepad2 },
];
function Panel({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return <section className={`panel ${className}`}><h2 className="panel-title">{title}</h2><div className="panel-body">{children}</div></section>;
}
export function FlyDollar() {
  const [active, setActive] = useState('Home');
  const [modal, setModal] = useState<string | null>(null);
  const [notice, setNotice] = useState('');
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const go = (item: string) => { setActive(item); if (item === 'Home') return; if (item === 'Cash out') setModal('Cash out'); else document.getElementById('ways')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
  return <div className="fly-app">
    <div className="top-bar"><div className="site-width flex items-center justify-between gap-3"><span>Welcome, guest! Earn cash from home.</span><div className="whitespace-nowrap"><button onClick={() => document.getElementById('username')?.focus()}>Log in</button><span className="mx-2">|</span><button onClick={() => { setNotice(''); setModal('Create a free account'); }}>Register</button></div></div></div>
    <div className="site-width">
      <header className="site-header"><a href="#" className="brand" aria-label="FlyDollar home" onClick={() => setActive('Home')}><svg viewBox="0 0 70 44" aria-hidden="true"><path d="M3 5h34a17 17 0 0 1 0 34H3M3 14h24M3 29h24M16 5v9M16 29v10" fill="none" stroke="currentColor" strokeWidth="3"/><path d="M24 12h13a10 10 0 0 1 0 20H24Z" fill="none" stroke="var(--gold)" strokeWidth="3"/></svg><span>Fly<span className="gold">Dollar</span></span></a>
        <nav aria-label="Main navigation" className="main-nav">{[{ title: 'Home', icon: Home }, { title: 'Earn', icon: CircleDollarSign }, { title: 'Offers', icon: Gift }, { title: 'Cash out', icon: Wallet }].map(({ title, icon: Icon }) => <button key={title} className={`nav-button ${active === title ? 'selected' : ''}`} aria-pressed={active === title} onClick={() => go(title)}><Icon size={19}/><span>{title}</span></button>)}</nav>
      </header>
      <section className="balance" aria-label="Your balance"><span>YOUR BALANCE</span><strong>$0.00</strong></section>
      <main>
        <section className="welcome-panel"><Panel title="Login" className="login-panel"><form onSubmit={(e) => { e.preventDefault(); setNotice('This is a front-end demo. No account was signed in.'); }}><label htmlFor="username">Username</label><input id="username" name="username" autoComplete="username" required/><label htmlFor="password">Password</label><input id="password" name="password" type="password" autoComplete="current-password" required/><button className="gold-button w-full" type="submit">Log In</button><p className="new-here">New here? <button type="button" onClick={() => { setNotice(''); setModal('Create a free account'); }}>Create a free account</button></p>{notice && !modal && <p className="form-notice" role="status">{notice}</p>}</form></Panel>
          <div className="welcome-copy"><h1>Welcome to <span className="gold">FlyDollar</span></h1><p>Get paid for the stuff you already do online. Answer surveys, try apps, watch videos and play games, then turn your points into real cash.</p><ul>{['100% free to join', 'Low minimum cash out: [MIN AMOUNT]', 'Works on phone, tablet and computer'].map(text => <li key={text}><Check size={18}/>{text}</li>)}</ul><button className="outline-button" onClick={() => go('Earn')}>See ways to earn »</button></div>
        </section>
        <div className="news"><strong>NEWS:</strong> [YOUR LATEST ANNOUNCEMENT GOES HERE]</div>
        <div className="content-grid"><div className="left-column">
          <Panel title="How it works"><div className="steps">{[{ title: 'Sign up', text: 'Make a free account in under a minute.' }, { title: 'Complete tasks', text: 'Pick surveys, offers or games you like.' }, { title: 'Cash out', text: 'Turn your points into money or gift cards.' }].map((step, i) => <div className="step" key={step.title}><span className="step-number">{i + 1}</span><h3>{step.title}</h3><p>{step.text}</p></div>)}</div></Panel>
          <div id="ways"><Panel title="Ways to earn"><div className="ways-grid">{ways.map(({ title, text, icon: Icon }) => <button className={`way-card ${title === 'Games' ? 'games-card' : ''}`} key={title} onClick={() => { setNotice(''); setModal(title); }}><span className="way-icon"><Icon size={20}/></span><span><h3>{title}</h3><p>{text}</p></span></button>)}</div></Panel></div>
          <Panel title="Frequently asked questions"><div className="faq"><div><h3>Is FlyDollar free?</h3><p>Yes. Joining and earning cost nothing.</p></div><div><h3>How long does a cash out take?</h3><p>[YOUR PAYOUT TIME, e.g. within 24 hours]</p></div><div><h3>Who can join?</h3><p>[YOUR AGE AND COUNTRY RULES]</p></div></div></Panel>
        </div><aside className="right-column"><Panel title="Cash out options"><ul className="payout-options"><li>[PAYOUT METHOD 1]</li><li>[PAYOUT METHOD 2]</li><li>[GIFT CARDS]</li></ul><p className="small">Minimum cash out: [MIN AMOUNT]</p></Panel><Panel title="Site stats"><dl className="stats">{['Members', 'Total paid out', 'Online now'].map(label => <div key={label}><dt>{label}</dt><dd>[TOTAL]</dd></div>)}</dl></Panel><section className="help panel"><h3>Need help?</h3><p>Our support team answers questions about tasks and payouts.</p><button className="outline-button" onClick={() => { setNotice(''); setModal('Contact support'); }}>Contact support</button></section></aside></div>
      </main>
      <footer><p>© 2026 FlyDollar. All rights reserved.</p><div>{['Terms', 'Privacy', 'FAQ', 'Contact'].map((title, i) => <span key={title}>{i > 0 && <span className="footer-divider">|</span>}<button onClick={() => { setNotice(''); setModal(title); }}>{title}</button></span>)}</div></footer>
      {ready && <span className="sr-only" data-testid="demo-ready">Demo ready</span>}
    </div>
    {modal && <div className="modal-backdrop" onClick={() => setModal(null)}><section className="modal panel" role="dialog" aria-modal="true" aria-label={modal} onClick={e => e.stopPropagation()} onKeyDown={e => { if(e.key === 'Escape') setModal(null); }}><h2 className="panel-title flex items-center justify-between">{modal}<button aria-label="Close dialog" onClick={() => setModal(null)} autoFocus><X size={22}/></button></h2><div className="panel-body">{modal === 'Create a free account' ? <form onSubmit={e => { e.preventDefault(); setNotice('Demo only: no account was created or information saved.'); }}><label htmlFor="demo-email">Email</label><input id="demo-email" type="email" required/><label htmlFor="demo-name">Username</label><input id="demo-name" required/><button className="gold-button w-full">Preview registration</button></form> : <><p>{modal === 'Cash out' ? 'Your demo balance is $0.00. Real payouts are not connected.' : modal === 'Contact support' || modal === 'Contact' ? 'This front-end demo does not send support messages.' : modal === 'Terms' || modal === 'Privacy' ? 'Add your approved policy here before launching a live service.' : modal === 'FAQ' ? 'Joining is free. Payout timing and eligibility rules will be provided by the site owner.' : `Explore ${modal.toLowerCase()} on FlyDollar. Task providers are not connected in this demo.`}</p><p className="demo-note">Front-end demonstration only. No real accounts, earnings, or payments.</p></>}{notice && <p role="status" className="form-notice">{notice}</p>}</div></section></div>}
  </div>;
}
