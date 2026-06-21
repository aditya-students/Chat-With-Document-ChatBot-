import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Cpu, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import './ModelSelector.css';

export default function ModelSelector({ models, selectedModel, onSelect }) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const current = models?.find((m) => m.id === selectedModel) || models?.[0] || { name: 'Unknown Model', id: '' };

  return (
    <div className="modelSelectorWrapper" ref={wrapperRef}>
      <button
        className="modelSelectorTrigger"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="modelIcon"><Cpu size={14} /></span>
        <span>{current?.name}</span>
        <span className={`chevron ${isOpen ? 'open' : ''}`}>
          <ChevronDown size={14} />
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="modelDropdown"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
          >
            {models?.map((model) => (
              <button
                key={model.id}
                className={`modelOption ${model.id === selectedModel ? 'active' : ''}`}
                onClick={() => {
                  onSelect(model.id);
                  setIsOpen(false);
                }}
              >
                <div>
                  <div>{model.name}</div>
                  <span className="modelProvider">{model.provider}</span>
                </div>
                {model.id === selectedModel && (
                  <span className="checkMark"><Check size={14} /></span>
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
