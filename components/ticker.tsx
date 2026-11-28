'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { markets, money, type Market } from '../lib/mock';

export function LiveDot() {
  const reduced = useReducedMotion();
  return <motion.i className="live-dot" aria-hidden="true"
    animate={reduced ? undefined : { boxShadow: ['0 0 0 3px #12b76a20', '0 0 0 6px #12b76a06', '0 0 0 3px #12b76a20'] }}
    transition={{ duration: 2, repeat: Infinity }}
  />;
}

export function AssetMark({ market }: { market: Market }) {
  return <span className="asset-mark" style={{ color: market.color, background: `${market.color}16` }}>{market.mark}</span>;
}

export function Ticker({ prices, tick }: { prices: number[]; tick: number }) {
  return <div className="ticker"><div className="wrap ticker-inner">
    <span className="ticker-label"><i className="live-dot" /> LIVE PRICES</span>
    <div className="ticker-scroll">{markets.slice(0, 7).map((market, index) => {
      const change = market.change + (prices[index] - market.price) / market.price * 100;
      return <div className="ticker-item" key={market.symbol}><strong>{market.symbol}</strong>
        <motion.span key={tick} initial={tick ? { color: tick % 2 === index % 2 ? '#12b76a' : '#f04438' } : false} animate={{ color: '#26334a' }} transition={{ duration: .85 }}>${money(prices[index])}</motion.span>
        <span className={change >= 0 ? 'positive' : 'negative'}>{change >= 0 ? '+' : ''}{change.toFixed(2)}%</span>
      </div>;
    })}</div>
  </div></div>;
}
