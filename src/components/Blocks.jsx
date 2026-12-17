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

// Section opener, set like a calendar sheet: a big sheet number beside the kicker and title.
export function SectionHead({ no, kicker, title, subtitle, id }) {
  return (
    <Reveal as="header" className="c-head">
      <span className="c-head-no" aria-hidden="true">
        {no}
      </span>
      <div className="c-head-text">
        {kicker && <p className="c-kicker">{kicker}</p>}
        <h2 className="c-title" id={id}>
          {title}
        </h2>
        {subtitle && <p className="c-subtitle">{subtitle}</p>}
      </div>
    </Reveal>
  );
}
