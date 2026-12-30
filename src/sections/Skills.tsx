import { skillGroups } from "../data/portfolioData";
import { Reveal, ScrollText } from "../components/portfolio/Animations";
import type { SkillGroupData } from "../types/portfolio";
import styles from "./Skills.module.css";

export function Skills() {
  return (
    <section
      id="skills"
      className="section-padding"
      aria-labelledby="skills-title"
    >
      <Reveal>
        <h2 id="skills-title" className={styles.title}>
          <ScrollText text="Skills" />
        </h2>
        <p className={styles.intro}>
          What I use to build apps, from database to frontend.
        </p>
      </Reveal>
      <div className={styles.groups}>
        {skillGroups.map((group, index) => (
          <SkillGroup key={group.title} {...group} delay={index * 0.1} />
        ))}
      </div>
      <Reveal>
        <div className={styles.supporting}>
          <h3>Also learning</h3>
          <ul className={styles.skillList}>
            <li className={styles.skill}>Spring Boot</li>
            <li className={styles.skill}>ASP.NET Core</li>
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

export function SkillGroup({
  title,
  categories,
  delay,
}: SkillGroupData & { delay?: number }) {
  const groupId = `skills-${title.toLowerCase().replace(/\W+/g, "-")}`;

  return (
    <Reveal delay={delay}>
      <article className={styles.row} aria-labelledby={groupId}>
        <h3 className={styles.groupTitle} id={groupId}>
          {title}
        </h3>
        <div className={styles.categories}>
          {categories.map((category) => (
            <div className={styles.category} key={category.title}>
              <h4>{category.title}</h4>
              <ul className={styles.skillList}>
                {category.items.map(([name]) => (
                  <li className={styles.skill} key={name}>
                    {name}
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
