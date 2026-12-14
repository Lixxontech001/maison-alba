'use client';

import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export interface AccordionItemData {
  id: string;
  title: string;
  meta?: string;
  content: ReactNode;
}

export interface AccordionItemProps {
  id?: string;
  title: string;
  meta?: string;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onToggle?: () => void;
  children: ReactNode;
  className?: string;
  triggerClassName?: string;
  contentClassName?: string;
}

export function AccordionItem({
  id,
  title,
  meta,
  isOpen: controlledOpen,
  defaultOpen = false,
  onToggle,
  children,
  className,
  triggerClassName,
  contentClassName,
}: AccordionItemProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const prefersReducedMotion = useReducedMotion();
  const isOpen = controlledOpen ?? internalOpen;

  const handleClick = () => {
    if (onToggle) {
      onToggle();
    } else {
      setInternalOpen((prev) => !prev);
    }
  };

  const panelId = id ? `accordion-panel-${id}` : undefined;
  const buttonId = id ? `accordion-trigger-${id}` : undefined;

  return (
    <div className={cn('border-t border-hairline last:border-b', className)}>
      <button
        id={buttonId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={handleClick}
        className={cn(
          'flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-burgundy',
          triggerClassName,
        )}
      >
        <span className="flex flex-col gap-1">
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-espresso">
            {title}
          </span>
          {meta && (
            <span className="font-sans text-[12px] font-normal text-stone">{meta}</span>
          )}
        </span>
        <Plus
          size={16}
          strokeWidth={1.25}
          aria-hidden="true"
          className={cn(
            'shrink-0 text-espresso transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
            isOpen && 'rotate-45 text-burgundy',
          )}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.35,
              ease: EDITORIAL_EASE,
            }}
            className="overflow-hidden"
          >
            <div className={cn('pb-6 pt-1 text-[13px] leading-[1.65] text-stone', contentClassName)}>
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export interface AccordionProps {
  items: AccordionItemData[];
  defaultOpenId?: string;
  allowMultiple?: boolean;
  className?: string;
}

export function Accordion({
  items,
  defaultOpenId,
  allowMultiple = false,
  className,
}: AccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenId ? [defaultOpenId] : []);

  const handleToggle = (id: string) => {
    setOpenIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      return allowMultiple ? [...prev, id] : [id];
    });
  };

  return (
    <div className={className}>
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          id={item.id}
          title={item.title}
          meta={item.meta}
          isOpen={openIds.includes(item.id)}
          onToggle={() => handleToggle(item.id)}
        >
          {item.content}
        </AccordionItem>
      ))}
    </div>
  );
}
