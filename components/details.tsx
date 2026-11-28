'use client';
import { useState, useEffect } from 'react';
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { ArrowUpRight, ChartNoAxesCombined, Check, ChevronDown, Flame, Layers3, LoaderCircle, MousePointer2, Wallet, Zap } from 'lucide-react';
import { faq, money, settled, stats, traders, type Position } from '../lib/mock';
import { TrendChart } from './charts';

export function Reveal({ children, className = '', id }: { children: React.ReactNode; className?: string; id?: string }) {
  return <motion.section id={id} className={className} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .08 }} transition={{ duration: .45 }}>{children}</motion.section>;
}

export function Stats({ tick }: { tick: number }) {
  return <section className="stats"><div className="wrap stats-grid">{stats.map((item, index) => <div key={item.label}><span>{item.label}</span><Counter value={item.value + (tick ? Math.sin(tick * .6 + index) * (item.suffix ? .11 : 18) : 0)} prefix={item.prefix} suffix={item.suffix} /></div>)}</div></section>;
}

function Counter({ value, prefix, suffix }: { value: number; prefix: string; suffix: string }) {
  const target = useRef<HTMLElement>(null);
  const previous = useRef(0);
  const visible = useInView(target, { once: true });
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!visible) return;
    const controls = animate(previous.current, value, {
      duration: reduced ? 0 : .75,
      onUpdate: current => {
        previous.current = current;
        if (target.current) target.current.textContent = `${prefix}${money(current, suffix ? 1 : 0)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [visible, reduced, value, prefix, suffix]);
  return <strong ref={target}>{prefix}0{suffix}</strong>;
}

export function Portfolio({ positions, tick, claimed, onClaim }: { positions: Position[]; tick: number; claimed: boolean; onClaim: () => Promise<boolean> }) {
  const [claim, setClaim] = useState<'idle' | 'pending' | 'done'>('idle');
  const [tab, setTab] = useState('open');
  const live = positions.map((position, i) => ({ ...position, pnl: position.pnl + (tick ? Math.sin(tick * .45 + i) * (3 + i * .35) : 0) }));
  const pnl = live.reduce((sum, position) => sum + position.pnl, 0);
  async function collect() {
    setClaim('pending');
    setClaim(await onClaim() ? 'done' : 'idle');
  }
  return <Reveal id="portfolio" className="section portfolio-section"><div className="wrap">
    <div className="section-title"><span className="eyebrow blue"><Wallet size={14} /> YOUR TRADES</span><h2>Portfolio</h2><p>Track your positions, performance, and payouts.</p></div>
    <div className="portfolio-grid">
      <div className="panel chart-panel"><div className="chart-heading"><div><span>Open P&L</span><h3 className={pnl >= 0 ? 'positive' : 'negative'}>{pnl >= 0 ? '+' : '−'}${money(Math.abs(pnl))}</h3></div><span className="mini-badge">7-day history</span></div><TrendChart /></div>
      <div className="panel portfolio-side"><div><span>Win rate</span><h3>{Math.round(settled.filter(position => position.pnl > 0).length / settled.length * 100)}%</h3></div><div><span>Claimable winnings</span><h3>${claimed || claim === 'done' ? '0.00' : '344.00'}</h3></div><motion.button whileTap={{ scale: .96 }} className="button primary" disabled={claimed || claim !== 'idle'} onClick={collect}>
        {claimed || claim === 'done' ? <><Check size={16} /> Claimed</> : claim === 'pending' ? <><motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, ease: 'linear', duration: .8 }}><LoaderCircle size={16} /></motion.span> Claiming…</> : <><Wallet size={16} /> Claim winnings</>}
      </motion.button></div>
    </div>
    <div className="panel positions"><div className="position-tabs">{[['open', `Open positions (${positions.length})`], ['settled', 'Settled history']].map(([id, label]) => <button key={id} aria-pressed={tab === id} className={tab === id ? 'active' : ''} onClick={() => setTab(id)}>{label}</button>)}</div>
      <div className="table-scroll"><table><thead><tr><th>Market</th><th>Side</th><th>Stake</th><th>P&L</th></tr></thead><tbody>{(tab === 'open' ? live : settled).map((position, index) => <tr key={'id' in position && typeof position.id === 'string' ? position.id : index}><td><strong>{position.asset}</strong></td><td><span className="mini-badge">{position.side}</span></td><td>${money(position.stake)}</td><td className={position.pnl >= 0 ? 'positive' : 'negative'}>{position.pnl >= 0 ? '+' : '−'}${money(Math.abs(position.pnl))}</td></tr>)}</tbody></table></div>
    </div>
  </div></Reveal>;
}

function Avatar({ name, rank }: { name: string; rank: number }) {
  return <span className={`avatar avatar-${rank % 5}`}>{name.slice(0, 2).toUpperCase()}</span>;
}

export function Leaderboard() {
  return <Reveal id="leaderboard" className="section leaderboard-section"><div className="wrap">
    <div className="section-title"><span className="eyebrow blue"><Flame size={14} /> TOP TRADERS</span><h2>Leaderboard</h2><p>See who’s leading on Elysium by simulated P&L.</p></div>
    <div className="podium">{[1, 0, 2].map(index => { const trader = traders[index]; return <motion.div whileHover={{ y: -5 }} className={`panel podium-card place-${index + 1}`} key={trader.name}><span className="rank">#{index + 1}</span><Avatar name={trader.name} rank={index} /><h3>{trader.name}</h3><strong className="positive">+${money(trader.pnl, 0)}</strong><small>{trader.rate}% win rate · 🔥 {trader.streak}</small></motion.div>; })}</div>
    <div className="panel table-scroll"><table><thead><tr><th>Rank</th><th>Trader</th><th>P&L</th><th>Win rate</th><th>Streak</th></tr></thead><tbody>{traders.map((trader, i) => <tr key={trader.name}><td>{i + 1}</td><td><div className="trader"><Avatar name={trader.name} rank={i} /><strong>{trader.name}</strong></div></td><td className="positive">+${money(trader.pnl, 0)}</td><td>{trader.rate}%</td><td>🔥 {trader.streak}</td></tr>)}</tbody></table></div>
  </div></Reveal>;
}

export function HowItWorks() {
  const [open, setOpen] = useState<number | null>(null);
  const steps = [
    { title: 'Pick a market', text: 'Find a question about a stock, commodity, crypto asset, or pre-IPO company.', Icon: Layers3 },
    { title: 'Choose up or down', text: 'Select an outcome and set your stake. You’ll see the potential payout up front.', Icon: MousePointer2 },
    { title: 'Open position', text: 'Open your position in one tap and follow its performance in Portfolio.', Icon: Zap },
  ];
  return <Reveal id="how-it-works" className="section how-section"><div className="wrap">
    <div className="section-title"><span className="eyebrow blue"><Zap size={14} /> THE BASICS</span><h2>How it works</h2><p>From market to position in three steps.</p></div>
    <div className="steps">{steps.map(({ title, text, Icon }, i) => <motion.article className="panel step" key={title} whileHover={{ y: -5 }}><div className="step-art"><motion.span initial={{ scale: .75, rotate: -12 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: 'spring', delay: i * .13 }}><Icon size={32} /></motion.span></div><h3>{title}</h3><p>{text}</p></motion.article>)}</div>
    <div className="faq"><h3>Frequently asked questions</h3>{faq.map(([question, answer], index) => <div className="faq-item" key={question}>
      <button aria-expanded={open === index} aria-controls={`faq-${index}`} onClick={() => setOpen(open === index ? null : index)}>{question}<motion.span animate={{ rotate: open === index ? 180 : 0 }}><ChevronDown size={18} /></motion.span></button>
      <AnimatePresence initial={false}>{open === index && <motion.div id={`faq-${index}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}><p>{answer}</p></motion.div>}</AnimatePresence>
    </div>)}</div>
  </div></Reveal>;
}

export function Token() {
  return <Reveal id="token" className="section token-section"><div className="wrap token-panel">
    <div><span className="eyebrow token-eyebrow"><Zap size={14} fill="currentColor" /> THE PISPT TOKEN</span><h2>$PISPT</h2><ul>{['Fee discounts', 'Boosted payouts', 'Stake for a share of fees'].map(utility => <li key={utility}><Check size={16} /> {utility}</li>)}</ul><motion.button className="button white-button" whileTap={{ scale: .96 }}>Buy on Elysium <ArrowUpRight size={17} /></motion.button></div>
    <div className="panel chart-panel token-chart"><div className="chart-heading"><div><span><ChartNoAxesCombined size={14} /> $PISPT / USDC</span><h3>$0.248</h3></div><span className="mini-badge positive">+8.42%</span></div><TrendChart token /></div>
  </div></Reveal>;
}
