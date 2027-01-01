import { Fragment } from "react";
import styles from "./DeveloperApiCard.module.css";

const stack = ["C#", "C++", "PHP", "Java", "JavaScript", "Dart"];

export function DeveloperApiCard() {
  return (
    <section className={styles.card} aria-label="Developer API response">
      <div className={styles.header}>
        <span>
          <span className={styles.method}>GET</span> /api/v1/dev/sembunly
        </span>
        <span className={styles.status}>200 OK</span>
      </div>
      <pre className={styles.code}>
        <code>
          {"{\n"}
          {"  "}
          <span className={styles.key}>{'"name"'}</span>:{" "}
          <span className={styles.value}>{'"Sem Bunly"'}</span>,{"\n"}
          {"  "}
          <span className={styles.key}>{'"role"'}</span>:{" "}
          <span className={styles.value}>{'"Software developer"'}</span>,{"\n"}
          {"  "}
          <span className={styles.key}>{'"stack"'}</span>: {"\n"}
          {stack.map((item, i) => (
            <Fragment key={item}>
              {"    "}
              <span className={styles.stack}>{`"${item}"`}</span>
              {i < stack.length - 1 ? "," : ""}
              {"\n"}
            </Fragment>
          ))}
          {"  ],\n"}
          {"  "}
          <span className={styles.key}>{'"desc"'}</span>:{" "}
          <span className={styles.value}>
            {'"Build complete apps: API, frontend and DB"'}
          </span>
          ,{"\n"}
          {"  "}
          <span className={styles.key}>{'"student"'}</span>:{" "}
          <span className={styles.boolean}>true</span>
          {"\n"}
          {"}"}
        </code>
      </pre>
    </section>
  );
}
