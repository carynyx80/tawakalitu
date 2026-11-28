'use client';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Clock3, LoaderCircle, Zap } from 'lucide-react';
import { money, type Market } from '../lib/mock';
import { AssetMark } from './ticker';
import { Sparkline } from './charts';

export type Trade = { market: Market; side: string; stake: number; payout: number };
type Props = { market: Market; price: number; elapsed: number; index: number; onTrade: (trade: Trade) => Promise<string | undefined> };

export function MarketCard({ market, price, elapsed, index, onTrade }: Props) {
  const [side, setSide] = useState(0);
  const [amount, setAmount] = useState('20');
  const [custom, setCustom] = useState(false);
  const [status, setStatus] = useState<'ready' | 'pending' | 'done'>('ready');
  const [hash, setHash] = useState('');
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(reset.current), []);
  const stake = Number(amount);
  const payout = stake * market.odds[side];
  const options = market.direction ? ['UP', 'DOWN'] : ['YES', 'NO'];
  const remaining = Math.max(0, market.days * 86400 + 46783 - elapsed);
  const expiry = `${Math.floor(remaining / 86400)}d ${Math.floor(remaining / 3600) % 24}h ${String(Math.floor(remaining / 60) % 60).padStart(2, '0')}m ${String(remaining % 60).padStart(2, '0')}s`;
  const change = market.change + (price - market.price) / market.price * 100;
  async function submit() {
    setStatus('pending');
    const transaction = await onTrade({ market, side: options[side], stake, payout });
    if (!transaction) { setStatus('ready'); return; }
    setHash(transaction);
    setStatus('done');
    reset.current = setTimeout(() => setStatus('ready'), 1800);
  }
  return <motion.article className="market-card panel" layout initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -25px 0px' }} transition={{ duration: .33, delay: (index % 3) * .055 }} whileHover={{ y: -4, rotate: index % 2 ? .35 : -.35 }}>
    <div className="market-top"><AssetMark market={market} /><div><strong>{market.symbol}</strong><small>{market.name}</small></div><span className="category">{market.category}</span></div>
    <div className="market-price"><div><b>${money(price)}</b><small className={change >= 0 ? 'positive' : 'negative'}>{change >= 0 ? '+' : ''}{change.toFixed(2)}%</small></div><Sparkline seed={index + 1} down={change < 0} /></div>
    <h3>{market.question}</h3>
    <div className="side-picker" aria-label={`${market.symbol} outcome`}>{options.map((option, i) => <button type="button" key={option} aria-pressed={side === i} className={side === i ? 'selected' : ''} onClick={() => setSide(i)}>{i === 0 ? '↗' : '↘'} {option}</button>)}</div>
    <div className="stake-picker" aria-label={`${market.symbol} stake`}>{['10', '20', '50', '100'].map(value => <button type="button" key={value} aria-pressed={!custom && amount === value} className={!custom && amount === value ? 'selected' : ''} onClick={() => { setCustom(false); setAmount(value); }}>${value}</button>)}<button type="button" aria-pressed={custom} className={custom ? 'selected' : ''} onClick={() => setCustom(true)}>Custom</button></div>
    {custom && <input className="custom-stake" aria-label={`${market.symbol} custom stake in USDC`} type="number" min="1" step=".01" value={amount} onChange={event => setAmount(event.target.value)} />}
    <div className="market-meta"><span>Potential payout</span><strong>Win ${money(Number.isFinite(payout) ? payout : 0)} <small>· {market.odds[side].toFixed(2)}x</small></strong></div>
    <motion.button type="button" className={`button primary flick-button ${status === 'done' ? 'completed' : ''}`} whileTap={{ scale: .97 }} animate={{ borderRadius: status === 'pending' ? 26 : 10 }} disabled={status !== 'ready' || !Number.isFinite(stake) || stake < 1 || !remaining} onClick={submit}>
      {status === 'pending' ? <><motion.span animate={{ rotate: 360 }} transition={{ duration: .8, repeat: Infinity, ease: 'linear' }}><LoaderCircle size={16} /></motion.span> Opening…</> : status === 'done' ? <><Check size={16} /> Position opened</> : <><Zap size={15} fill="currentColor" /> Open position</>}
    </motion.button>
    <div className="expiry"><span><Clock3 size={12} /> {remaining ? `Expires in ${expiry}` : 'Expired'}</span>{hash && <span title={hash}>Tx {hash.slice(0, 8)}…{hash.slice(-4)}</span>}</div>
  </motion.article>;
}
