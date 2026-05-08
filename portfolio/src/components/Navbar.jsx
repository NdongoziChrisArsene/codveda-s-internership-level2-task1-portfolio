import styles from './Navbar.module.css'

function Navbar() {
  return (
    <nav className={styles.nav}>
      <span className={styles.logo}>Arsene.dev</span>
      <ul className={styles.links}>
        <li><a href="#hero">Home</a></li>
        <li><a href="#posts">Blog</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  )
}

export default Navbar