import { createElement } from "react";
import { skillGroups } from "../data/portfolioData";
import { Reveal, ScrollText } from "../components/portfolio/Animations";
import type { SkillGroupData } from "../types/portfolio";
import styles from "./Skills.module.css";

export function Skills() {
  return (
    <section id="skills" className="section-padding" aria-labelledby="skills-title">
      <Reveal>
        <h2 id="skills-title" className={styles.title}>
          <ScrollText text="Skills" />
        </h2>
      </Reveal>
      <div className={styles.groups}>
        {skillGroups.map((group, index) => (
          <SkillGroup key={group.title} {...group} delay={index * 0.1} />
        ))}
      </div>
      <Reveal>
        <div className={styles.supporting}>
          <div>
            <h3>Also comfortable with</h3>
            <p>Microsoft Word, Excel, and PowerPoint; Windows and macOS.</p>
          </div>
          <div>
            <h3>IT support</h3>
            <p>Hardware and software troubleshooting, basic networking, and system setup.</p>
          </div>
          <div>
            <h3>Strengths</h3>
            <p>Problem-solving, teamwork, fast learning, and English for IT.</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function SkillGroup({ title, description, categories, delay }: SkillGroupData & { delay?: number }) {
  const groupId = `skills-${title.toLowerCase().replace(/\W+/g, "-")}`;

  return (
    <Reveal delay={delay}>
      <article className={styles.row} aria-labelledby={groupId}>
        <div className={styles.summary}>
          <h3 id={groupId}>{title}</h3>
          <p>{description}</p>
        </div>
        <div className={styles.categories}>
          {categories.map((category) => (
            <div className={styles.category} key={category.title}>
              <h4>{category.title}</h4>
              <ul className={styles.pills}>
                {category.items.map(([name, Icon, color]) => (
                  <li className={styles.pill} key={name}>
                    {createElement(Icon, {
                      "aria-hidden": true,
                      focusable: "false",
                      className: styles.icon,
                      style: { color },
                    })}
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </article>
    </Reveal>
  );
}
