import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

export default function Accordion({ items }) {
  const [openIdx, setOpenIdx] = useState(0);
  return (
    <div>
      {items.map((it, i) => {
        const open = openIdx === i;
        return (
          <div className="acc" key={it.name}>
            <button className="acc__btn" aria-expanded={open} onClick={() => setOpenIdx(open ? -1 : i)}>
              <span>{it.name}</span>
              {open ? <Minus size={18} /> : <Plus size={18} />}
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  className="acc__body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <p>{it.detail}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
