import styles from './PostCard.module.css'

function PostCard({ post }) {
  return (
    <article className={styles.card}>
      <span className={styles.id}>#{post.id}</span>
      <h3 className={styles.title}>{post.title}</h3>
      <p className={styles.body}>{post.body}</p>
      <a href="#" className={styles.link}>Read more →</a>
    </article>
  )
}

export default PostCard