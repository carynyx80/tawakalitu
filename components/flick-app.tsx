'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ChevronDown, CircleAlert, Flame, LoaderCircle, Menu, Radio, Send, Wallet, X, Zap } from 'lucide-react';
import { initialPositions, markets, money, type Position } from '../lib/mock';
import { ActivityFeed } from './activity-feed';
import { HowItWorks, Leaderboard, Portfolio, Reveal, Stats, Token } from './details';
import { Hero } from './hero';
import { MarketCard, type Trade } from './market-card';
import { LiveDot, Ticker } from './ticker';

const filters = ['All', 'Stocks', 'Pre-IPO', 'Commodities', 'Crypto', 'Trending'];
const links = [['Markets', '/#markets'], ['Portfolio', '/portfolio'], ['Leaderboard', '/#leaderboard'], ['How it works', '/#how-it-works']];
const wallets = [{ name: 'MetaMask', mark: '🦊', background: '#fff1e5' }, { name: 'Rabby', mark: 'R', background: '#eeebff' }, { name: 'WalletConnect', mark: 'W', background: '#e7f2ff' }];
const delay = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms));
type Account = { wallet: string; balance: number; positions: Position[]; claimed: boolean };
const defaultAccount: Account = { wallet: '', balance: 2450, positions: initialPositions, claimed: false };

function Wordmark() {
  return <Link href="/" className="wordmark" aria-label="FLICK home"><span><Zap size={22} fill="currentColor" strokeWidth={2.5} /></span>FLICK<span className="wordmark-period">.</span></Link>;
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const element = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    element.current?.showModal();
  }, []);
  return <dialog className="wallet-dialog" ref={element} aria-labelledby="wallet-title" onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <motion.div className="wallet-modal" initial={{ opacity: 0, scale: .96, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ type: 'spring', stiffness: 320, damping: 28 }}>
      <button className="close-button" aria-label="Close wallet dialog" onClick={onClose}><X size={20} /></button>
      <div className="activity-icon"><Wallet size={19} /></div><h2 id="wallet-title">{title}</h2>{children}
    </motion.div>
  </dialog>;
}

export function FlickApp({ portfolioPage = false }: { portfolioPage?: boolean }) {
  const [account, setAccount] = useState(defaultAccount);
  const accountRef = useRef(defaultAccount);
  const walletRun = useRef(0);
  const [filter, setFilter] = useState('All');
  const [modal, setModal] = useState(false);
  const [pendingWallet, setPendingWallet] = useState('');
  const [menu, setMenu] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [tick, setTick] = useState(0);
  const [notice, setNotice] = useState<{ text: string; error: boolean } | null>(null);
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const reserved = useRef(0);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('flick-account');
      if (saved) {
        accountRef.current = JSON.parse(saved) as Account;
        setAccount(accountRef.current);
      }
    } catch {}
    const start = Date.now();
    const clock = setInterval(() => setElapsed(Math.floor((Date.now() - start) / 1000)), 1000);
    const prices = setInterval(() => setTick(value => value + 1), 2000);
    return () => { clearInterval(clock); clearInterval(prices); clearTimeout(noticeTimer.current); };
  }, []);

  function updateAccount(update: (previous: Account) => Account) {
    const next = update(accountRef.current);
    accountRef.current = next;
    setAccount(next);
    try { sessionStorage.setItem('flick-account', JSON.stringify(next)); } catch {}
  }

  const prices = markets.map((market, index) => market.price * (1 + (tick ? Math.sin(tick * .91 + index * 1.68) * .0017 : 0)));
  const visible = markets.filter(market => filter === 'All' || (filter === 'Trending' ? market.trending : market.category === filter));
  function notify(text: string, error = false) {
    clearTimeout(noticeTimer.current);
    setNotice({ text, error });
    noticeTimer.current = setTimeout(() => setNotice(null), 4200);
  }
  function closeWallet() {
    walletRun.current += 1;
    setPendingWallet('');
    setModal(false);
  }
  async function connect(name: string) {
    const run = ++walletRun.current;
    setPendingWallet(name);
    await delay(1500);
    if (run !== walletRun.current) return;
    updateAccount(previous => ({ ...previous, wallet: name }));
    setPendingWallet('');
    notify('Connected 0x7a3f…c91e');
  }
  async function trade({ market, side, stake, payout }: Trade) {
    if (!accountRef.current.wallet) { setModal(true); return; }
    if (stake > accountRef.current.balance - reserved.current) {
      notify('Insufficient demo USDC for this position.', true);
      return;
    }
    reserved.current += stake;
    await delay(790);
    const id = '0x' + Array.from(crypto.getRandomValues(new Uint8Array(32)), byte => byte.toString(16).padStart(2, '0')).join('');
    updateAccount(previous => ({
      ...previous,
      balance: +(previous.balance - stake).toFixed(2),
      positions: [{ id, asset: market.symbol, side, stake, payout, pnl: 0 }, ...previous.positions],
    }));
    reserved.current -= stake;
    const move = market.question.match(/\d+%/)?.[0];
    notify(`Position opened · ${market.symbol} ${side}${move ? ` ${move}` : ''} · $${money(stake, stake % 1 ? 2 : 0)} → $${money(payout, payout % 1 ? 2 : 0)}`);
    return id;
  }
  async function claim() {
    if (!accountRef.current.wallet) { setModal(true); return false; }
    if (accountRef.current.claimed) return true;
    await delay(800);
    updateAccount(previous => previous.claimed ? previous : { ...previous, claimed: true, balance: previous.balance + 344 });
    notify('Winnings claimed · +344 USDC');
    return true;
  }

  return <MotionConfig reducedMotion="user">
    <header className="navbar"><div className="wrap nav-inner">
      <Wordmark />
      <nav className="desktop-nav" aria-label="Main navigation">{links.map(([label, href]) => <Link key={href} href={href} className={(portfolioPage ? label === 'Portfolio' : label === 'Markets') ? 'current' : ''}>{label}</Link>)}</nav>
      <div className="nav-actions"><span className="network"><LiveDot /> Elysium</span>
        <motion.button whileTap={{ scale: .96 }} className="button primary wallet-button" onClick={() => setModal(true)}><Wallet size={15} /><span>{account.wallet ? '0x7a3f…c91e' : 'Connect Wallet'}</span>{account.wallet && <ChevronDown size={13} />}</motion.button>
        <button className="menu-button" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X size={21} /> : <Menu size={21} />}</button>
      </div>
    </div>
    <AnimatePresence>{menu && <motion.nav aria-label="Mobile navigation" className="mobile-nav" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>{links.map(([label, href]) => <Link key={href} href={href} onClick={() => setMenu(false)}>{label}</Link>)}<span className="network"><LiveDot /> Elysium</span></motion.nav>}</AnimatePresence>
    </header>
    <main>
      {!portfolioPage && <>
        <Hero />
        <Ticker prices={prices} tick={tick} />
        <Stats tick={Math.floor(tick / 2)} />
        <Reveal id="markets" className="section markets-section"><div className="wrap">
          <div className="section-title market-heading"><div><span className="eyebrow blue"><Radio size={14} /> LIVE MARKETS</span><h2>Markets</h2><p>Pick an outcome. See your payout. Flick it.</p></div><span className="market-count"><i className="live-dot" /> {markets.length} markets live</span></div>
          <div className="filters" aria-label="Filter markets">{filters.map(item => <button className={filter === item ? 'active' : ''} aria-pressed={filter === item} onClick={() => setFilter(item)} key={item}>{item}{item === 'Trending' && <Flame size={14} className="flame" />}</button>)}</div>
          <div className="market-layout">
            <motion.div className="market-grid" layout>{visible.map(market => { const index = markets.indexOf(market); return <MarketCard key={market.symbol} market={market} index={index} price={prices[index]} elapsed={elapsed} onTrade={trade} />; })}</motion.div>
            <ActivityFeed />
          </div>
        </div></Reveal>
      </>}
      <Portfolio positions={account.positions} tick={tick} claimed={account.claimed} onClaim={claim} />
      {!portfolioPage && <><Leaderboard /><HowItWorks /><Token /></>}
    </main>
    <footer><div className="wrap footer-main"><div><Wordmark /><p>Options, without the options chain.</p></div><nav aria-label="Footer navigation">{links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}<Link href="/#token">$FLICK</Link></nav><div className="socials"><a href="https://x.com/" aria-label="X"><span>𝕏</span></a><a href="https://telegram.org/" aria-label="Telegram"><Send size={16} /></a><a href="https://discord.com/" aria-label="Discord"><span>☏</span></a></div></div><div className="wrap footer-bottom"><span><Zap size={13} fill="currentColor" /> Built on Elysium</span><span className="mini-badge">Preview</span></div></footer>
    {modal && <Modal title={account.wallet ? 'Connected wallet' : 'Connect Wallet'} onClose={closeWallet}>
      {account.wallet ? <><p>Connected 0x7a3f…c91e via {account.wallet}</p><div className="wallet-balance"><span>Demo balance</span><strong>{money(account.balance)} USDC</strong></div><button className="button secondary disconnect" onClick={() => { updateAccount(previous => ({ ...previous, wallet: '' })); closeWallet(); }}>Disconnect</button></>
        : <><p>Choose a wallet to start with 2,450 demo USDC.</p><div className="wallet-options">{wallets.map(wallet => <button key={wallet.name} disabled={!!pendingWallet} onClick={() => connect(wallet.name)}><span className="provider-icon" style={{ background: wallet.background }}>{wallet.mark}</span><strong>{wallet.name}</strong>{pendingWallet === wallet.name ? <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: .8, ease: 'linear' }}><LoaderCircle size={18} /></motion.span> : <ArrowUpRight size={16} />}</button>)}</div></>}
    </Modal>}
    <AnimatePresence>{notice && !modal && <motion.div className={`toast ${notice.error ? 'toast-error' : ''}`} role="status" initial={{ opacity: 0, y: 16, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16 }} transition={{ type: 'spring', stiffness: 330, damping: 27 }}>{notice.error ? <CircleAlert size={20} /> : <CheckCircle2 size={20} />}<span>{notice.text}</span><button aria-label="Dismiss notification" onClick={() => setNotice(null)}><X size={16} /></button></motion.div>}</AnimatePresence>
  </MotionConfig>;
}
