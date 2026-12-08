import Image from "next/image";
import styles from "./HeroPhoto.module.css";

export function HeroPhoto() {
  return (
    <div className={styles.frame}>
      <Image
        src="/profile.jpg"
        alt="Portrait of Sem Bunly"
        width={400}
        height={500}
        sizes="(max-width: 899px) 280px, 400px"
        loading="eager"
        className={styles.photo}
      />
    </div>
  );
}
