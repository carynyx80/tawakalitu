'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, ArrowUpRight, CirclePlay, Clock3, Zap } from 'lucide-react';
import { markets, money } from '../lib/mock';
import { AssetMark } from './ticker';
import { Sparkline } from './charts';

const assets = ['NVIDIA', 'SpaceX', 'Gold', 'Tesla'];

export function Hero() {
  const [rotation, setRotation] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setRotation(value => (value + 1) % assets.length), 3600);
    return () => clearInterval(timer);
  }, []);
  return <section className="hero"><div className="wrap hero-inner">
    <motion.div className="hero-copy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}>
      <span className="eyebrow hero-pill"><Zap size={12} fill="currentColor" /> ONE-TAP OPTIONS ON ELYSIUM</span>
      <h1>Bet on <span className="rotating"><AnimatePresence mode="popLayout" initial={false}><motion.span key={rotation} initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ type: 'spring', stiffness: 230, damping: 24 }}>{assets[rotation]}</motion.span></AnimatePresence></span><br />in one tap.</h1>
      <p><strong>Options, without the options chain.</strong><br />Pick a market, choose a side, and open a position. Trade stocks, gold, crypto, and pre-IPO names on Elysium.</p>
      <div className="hero-actions"><motion.a whileHover={{ y: -3 }} whileTap={{ scale: .97 }} className="button primary" href="#markets">Explore markets <ArrowRight size={17} /></motion.a><motion.a whileHover={{ y: -3 }} className="button secondary" href="#how-it-works"><CirclePlay size={17} /> How it works</motion.a></div>
    </motion.div>
    <motion.div className="hero-art" aria-hidden="true" initial={{ opacity: 0, scale: .95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .65, delay: .12 }}>
      <div className="art-glow" /><div className="art-ring ring-one" /><div className="art-ring ring-two" /><div className="art-ring ring-three" /><span className="orbit-cross cross-top">+</span><span className="orbit-cross cross-bottom">+</span><span className="orbit-cross cross-right">+</span>
      {[markets[1], markets[3], markets[0]].map((market, index) => <motion.div key={market.symbol} className={`hero-card hero-card-${index}`} animate={{ y: [0, -8, 0] }} transition={{ duration: 5 + index, delay: index * .3, repeat: Infinity, ease: 'easeInOut' }}>
        <div className="hero-card-body">
          <div className="hero-card-top"><AssetMark market={market} /><div><strong>{market.symbol}</strong><small>{market.name}</small></div><span className={market.change > 0 ? 'positive' : 'negative'}>{market.change > 0 ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}{Math.abs(market.change).toFixed(2)}%</span></div>
          <div className="hero-card-price"><b>${money(market.price)}</b><Sparkline seed={index + 4} blue={index === 2} down={market.change < 0} width={93} /></div>
          <p>{market.question}</p>
          {index === 2 && <><div className="hero-bet"><span>Pay <b>$20</b></span><ArrowRight size={15} /><span>Win <b>$100</b></span><small>5.00x</small></div><div className="hero-flick"><Zap size={15} fill="currentColor" /> Open position</div><div className="hero-expiry"><Clock3 size={11} /> Expires Friday</div></>}
        </div>
      </motion.div>)}
      <motion.span className="float-zap" animate={{ y: [0, -8, 0], rotate: [11, 18, 11] }} transition={{ duration: 4.5, repeat: Infinity }}><img src="/pispt-logo.jpg" width="52" height="52" alt="" /></motion.span>
    </motion.div>
  </div></section>;
}
