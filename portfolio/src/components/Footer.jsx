import styles from './Footer.module.css'

function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <p className={styles.name}>Arsene.dev</p>
      <p className={styles.copy}>Built with React + Vite · Data from JSONPlaceholder</p>
    </footer>
  )
}

export default Footer