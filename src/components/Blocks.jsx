import { motion } from "motion/react";

// Fades and lifts its children in the first time they scroll into view.
export function Reveal({ as = "div", delay = 0, y = 18, className, children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// The shell prompt: user@host:path$
export function Prompt({ path = "~" }) {
  return (
    <span className="t-prompt" aria-hidden="true">
      <span className="t-user">dat@danang</span>:<span className="t-path">{path}</span>$
    </span>
  );
}

// Section opener: the command that "prints" the section, then its title as a markdown heading.
export function SectionHead({ cmd, title, subtitle, id }) {
  return (
    <Reveal as="header" className="t-head">
      <p className="t-cmd">
        <Prompt /> <span className="t-cmd-text">{cmd}</span>
      </p>
      <h2 className="t-title" id={id}>
        {title}
      </h2>
      {subtitle && <p className="t-subtitle">{subtitle}</p>}
    </Reveal>
  );
}
