import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';

export interface AccordionEntry {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionEntry[];
  tone?: 'dark' | 'light';
}

export function Accordion({ items, tone = 'light' }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const isDark = tone === 'dark';

  return (
    <div
      className={`divide-y border-t border-b ${
        isDark
          ? 'divide-white/10 border-white/10'
          : 'divide-[#090A0C]/12 border-[#090A0C]/12'
      }`}
    >
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer group"
            >
              <span
                className={`text-base sm:text-lg font-medium tracking-tight transition-colors ${
                  isDark
                    ? 'text-white group-hover:text-[#6FA6FF]'
                    : 'text-[#090A0C] group-hover:text-[#0066FF]'
                }`}
              >
                {item.question}
              </span>
              <span
                aria-hidden="true"
                className={`w-8 h-8 shrink-0 inline-flex items-center justify-center transition-colors ${
                  isOpen
                    ? 'text-[#0066FF]'
                    : isDark
                      ? 'text-[#9499A2] group-hover:text-white'
                      : 'text-[#555B66] group-hover:text-[#090A0C]'
                }`}
              >
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p
                    className={`pb-6 pr-10 text-sm sm:text-[15px] leading-relaxed max-w-3xl ${
                      isDark ? 'text-[#B5BAC3]' : 'text-[#4A505C]'
                    }`}
                  >
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
