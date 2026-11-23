import { motion } from "motion/react";

// Fades and lifts its children in the first time they scroll into view.
export function Reveal({ as = "div", delay = 0, y = 24, className, children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Hand-drawn squiggle used under section titles.
export const Scribble = ({ className = "x-scribble" }) => (
  <svg className={className} viewBox="0 0 220 14" preserveAspectRatio="none" aria-hidden="true">
    <path d="M2 9c18-6 34-6 52-1s34 5 52 0 34-6 52-1 34 5 60-2" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

// Section opener: a handwritten kicker on a red rule, then the big title.
export function SectionHead({ kicker, title, subtitle, id }) {
  return (
    <Reveal as="header" className="x-head">
      {kicker && (
        <p className="x-kicker">
          <span aria-hidden="true" />
          {kicker}
        </p>
      )}
      <h2 className="x-title" id={id}>
        {title}
      </h2>
      <Scribble />
      {subtitle && <p className="x-subtitle">{subtitle}</p>}
    </Reveal>
  );
}
