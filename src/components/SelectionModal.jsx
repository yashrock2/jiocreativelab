import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Sparkles, X } from 'lucide-react';

export default function SelectionModal({ open, onYes, onNo, onClose }) {
  return (
    <AnimatePresence>
      {open && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <motion.div className="selection-modal" initial={{ opacity: 0, y: 35, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.98 }} transition={{ duration: 0.45 }}>
          <button className="modal-close" onClick={onClose} aria-label="Close selection popup"><X size={18}/></button>
          <div className="eyebrow centered"><span className="blue-line"/> FINAL SELECTION ROUND <span className="blue-line"/></div>
          <div className="modal-spark"><Sparkles size={22}/></div>
          <h2>So, Jio Creative Labs<span className="blue-period">...</span></h2>
          <p className="modal-question">Should we select <strong>Yash Nayak</strong> as our next intern?</p>
          <div className="modal-actions">
            <button className="button button-primary" onClick={onYes}>YES, LET'S MAKE MAGIC <ArrowRight size={17}/></button>
            <button className="button button-quiet" onClick={onNo}>NO, CONVINCE US <span>↗</span></button>
          </div>
          <p className="modal-footnote">A little creativity. A little courage. A big opportunity.</p>
        </motion.div>
      </motion.div>}
    </AnimatePresence>
  );
}
