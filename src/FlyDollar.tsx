import { useEffect, useState, type ReactNode } from 'react';
import { Home, CircleDollarSign, Gift, Wallet, ClipboardList, PlaySquare, Gamepad2, Check, X, BadgeCheck, Star, ChartNoAxesCombined, CirclePlay, Lightbulb, ChevronDown, ArrowUpRight, History } from 'lucide-react';
import logoUrl from './assets/flydollar-logo.jpeg';

const ways = [
  { title: 'Surveys', text: 'Share your opinion and earn points for every survey.', icon: ClipboardList },
  { title: 'Offers', text: 'Try apps and sign up for services to earn big rewards.', icon: Gift },
  { title: 'Videos', text: 'Watch short videos and collect points while you relax.', icon: PlaySquare },
  { title: 'Games', text: 'Reach levels in mobile games and get paid for it.', icon: Gamepad2 },
];
function Panel({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return <section className={`panel ${className}`}><h2 className="panel-title">{title}</h2><div className="panel-body">{children}</div></section>;
}
const hubTabs = ['All Actions', 'Completed Tasks', 'Earnings', 'History'];
export function FlyDollar({ tab, onTabChange }: { tab?: string; onTabChange?: (tab: string) => void } = {}) {
  const [localTab, setLocalTab] = useState('All Actions');
  const selectedTab = tab && hubTabs.includes(tab) ? tab : localTab;
  const selectTab = (value: string) => { setLocalTab(value); onTabChange?.(value); };
  const [active, setActive] = useState('Home');
  const [modal, setModal] = useState<string | null>(null);
  const [notice, setNotice] = useState('');
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const go = (item: string) => { setActive(item); if (item === 'Home') return; if (item === 'Cash out') setModal('Cash out'); else document.getElementById('ways')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
  return <div className="fly-app">
    <div className="site-width hub-shell">
      <header className="site-header"><a href="#" className="brand" aria-label="FlyDollar home" onClick={e => { e.preventDefault(); setActive('Home'); selectTab('All Actions'); }}><img src={logoUrl} alt="FlyDollar" width={828} height={180} fetchPriority="high" /></a>
        <nav aria-label="Main navigation" className="main-nav">{['Home', 'Send', 'Cards', 'Help'].map(title => <button key={title} className={`hub-nav ${active === title ? 'selected' : ''}`} aria-pressed={active === title} onClick={() => { setActive(title); if(title === 'Home') selectTab('All Actions'); else { setNotice(''); setModal(title === 'Send' ? 'Cash out' : title === 'Help' ? 'Contact support' : 'Cards'); } }}>{title}</button>)}</nav>
        <div className="header-account"><button className="balance-chip" aria-label="View balance" onClick={() => { setNotice(''); setModal('Cash out'); }}>$0.00 <ChevronDown size={14}/></button><button className="profile-chip" onClick={() => { setNotice(''); setModal('Login'); }}><span className="avatar">D</span><span>demo</span></button></div>
      </header>
      <main>
        <div className="hub-tabs" role="tablist" aria-label="Dashboard sections">{hubTabs.map(title => <button key={title} role="tab" id={`tab-${title.replaceAll(' ', '-')}`} aria-selected={selectedTab === title} aria-controls="hub-content" className={selectedTab === title ? 'selected' : ''} onClick={() => selectTab(title)}>{title}</button>)}</div>
        <section id="hub-content" role="tabpanel" aria-labelledby={`tab-${selectedTab.replaceAll(' ', '-')}`} className="hub-content">
          {selectedTab === 'All Actions' ? <>
            <div className="action-grid">{[{ title: 'Fun Quiz', icon: BadgeCheck, detail: 'A little knowledge. A little extra.' }, { title: 'Rewards', icon: Star, detail: 'Discover your next reward.' }, { title: 'Lets', icon: ChartNoAxesCombined, detail: 'Explore more ways to earn.' }, { title: 'START', icon: CirclePlay, detail: 'Your next task starts here.' }].map(({title, icon: Icon, detail}) => <button key={title} className="action-card" onClick={() => { setNotice(''); setModal(title); }}><Icon size={31} strokeWidth={1.8}/><strong>{title}</strong><span className="action-detail">{detail}</span><ArrowUpRight className="action-arrow" size={16}/></button>)}</div>
            <div className="summary-grid"><section className="summary-card"><strong>12</strong><span>Tasks Done</span><span className="sample-label">Demo total</span></section><section className="summary-card"><strong>$4.50</strong><span>Earned</span><span className="sample-label">Demo total · not a cash balance</span></section></div>
            <div className="info-grid"><section className="quick-tip"><h2><Lightbulb size={19}/>Quick tip</h2><p>Complete surveys and offers daily to grow your balance faster. Cash out anytime once you hit the minimum.</p></section><section className="recent-activity"><h2>Recent activity</h2><p>No recent tasks yet. Start a Fun Quiz or check Rewards to begin earning.</p></section></div>
          </> : selectedTab === 'Completed Tasks' ? <div className="tab-empty"><BadgeCheck size={38}/><h2>Completed Tasks</h2><p>Your completed tasks will appear here.</p><span>The 12-task total is sample data for this demo.</span><button className="outline-button" onClick={() => selectTab('All Actions')}>Explore actions</button></div> : selectedTab === 'Earnings' ? <div className="tab-empty"><ChartNoAxesCombined size={38}/><h2>Earnings</h2><strong className="earnings-total">$4.50</strong><p>Sample earnings · your available balance is $0.00.</p><span>Real earnings and payouts are not connected.</span><button className="outline-button" onClick={() => { setNotice(''); setModal('Cash out'); }}>View cash out</button></div> : <div className="tab-empty"><History size={38}/><h2>History</h2><p>No activity yet.</p><span>Your task and payout history will appear here.</span><button className="outline-button" onClick={() => selectTab('All Actions')}>Explore actions</button></div>}
        </section>
      </main>
      <footer><p>© 2026 FlyDollar <span className="footer-divider">·</span> Front-end demo</p><div>{['Terms', 'Privacy', 'FAQ', 'Contact'].map((title, i) => <span key={title}>{i > 0 && <span className="footer-divider">|</span>}<button onClick={() => { setNotice(''); setModal(title); }}>{title}</button></span>)}</div></footer>
      {ready && <span className="sr-only" data-testid="demo-ready">Demo ready</span>}
    </div>
    {modal && <div className="modal-backdrop" onClick={() => setModal(null)}><section className="modal panel" role="dialog" aria-modal="true" aria-label={modal} onClick={e => e.stopPropagation()} onKeyDown={e => { if(e.key === 'Escape') setModal(null); }}><h2 className="panel-title flex items-center justify-between">{modal}<button aria-label="Close dialog" onClick={() => setModal(null)} autoFocus><X size={22}/></button></h2><div className="panel-body">{modal === 'Login' ? <form onSubmit={e => { e.preventDefault(); setNotice('This is a front-end demo. No account was signed in.'); }}><label htmlFor="username">Username</label><input id="username" autoComplete="username" required/><label htmlFor="password">Password</label><input id="password" type="password" autoComplete="current-password" required/><button className="gold-button w-full">Log In</button><p className="new-here">New here? <button type="button" onClick={() => { setNotice(''); setModal('Create a free account'); }}>Create a free account</button></p></form> : modal === 'Create a free account' ? <form onSubmit={e => { e.preventDefault(); setNotice('Demo only: no account was created or information saved.'); }}><label htmlFor="demo-email">Email</label><input id="demo-email" type="email" required/><label htmlFor="demo-name">Username</label><input id="demo-name" required/><button className="gold-button w-full">Preview registration</button></form> : <><p>{modal === 'Cash out' ? 'Your demo balance is $0.00. Real payouts are not connected.' : modal === 'Contact support' || modal === 'Contact' ? 'This front-end demo does not send support messages.' : modal === 'Terms' || modal === 'Privacy' ? 'Add your approved policy here before launching a live service.' : modal === 'FAQ' ? 'Joining is free. Payout timing and eligibility rules will be provided by the site owner.' : `Explore ${modal.toLowerCase()} on FlyDollar. Task providers are not connected in this demo.`}</p><p className="demo-note">Front-end demonstration only. No real accounts, earnings, or payments.</p></>}{notice && <p role="status" className="form-notice">{notice}</p>}</div></section></div>}
  </div>;
}
