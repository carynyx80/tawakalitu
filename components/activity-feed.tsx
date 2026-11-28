'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Zap } from 'lucide-react';
import { activity } from '../lib/mock';
import { LiveDot } from './ticker';

export function ActivityFeed() {
  const [sequence, setSequence] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setSequence(value => value + 1), 2200);
    return () => window.clearInterval(timer);
  }, []);
  return <aside className="activity panel">
    <div className="activity-header"><span className="activity-icon"><Zap size={16} /></span><div><h3>Live activity</h3><p>Across Elysium</p></div><LiveDot /></div>
    <div className="activity-list"><AnimatePresence initial={false}>
      {Array.from({ length: 6 }, (_, index) => sequence - index).map((id, index) => {
        const item = activity[((id % activity.length) + activity.length) % activity.length];
        return <motion.div className="activity-row" key={id} layout initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 250, damping: 28 }}>
          <span className={item.win ? 'feed-icon win' : 'feed-icon'}>{item.win ? <ArrowUpRight size={15} /> : <Zap size={14} />}</span>
          <div><strong>{item.wallet}</strong> {item.action}<br /><b>{item.market}</b></div><small>{index === 0 ? 'now' : `${index * 2}s`}</small>
        </motion.div>;
      })}
    </AnimatePresence></div>
    <div className="activity-footer"><i className="live-dot" /> Simulated trade stream</div>
  </aside>;
}
