import styles from './Hero.module.css'

function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.tag}>Available for work</div>
      <h1 className={styles.title}>Hi, I'm Arsene.<br />Frontend Developer.</h1>
      <p className={styles.subtitle}>
        I build clean, modern web interfaces using React and other JavaScript frameworks.
        Passionate about great UI and great code.
      </p>
      <div className={styles.actions}>
        <a href="#posts" className={styles.btnPrimary}>See my posts</a>
        <a href="#contact" className={styles.btnSecondary}>Contact me</a>
      </div>
    </section>
  )
}

export default Hero