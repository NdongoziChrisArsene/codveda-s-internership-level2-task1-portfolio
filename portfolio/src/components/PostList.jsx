import { useState, useEffect } from 'react'
import PostCard from './PostCard'
import styles from './PostList.module.css'

function PostList() {
  const [posts, setPosts]     = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch posts')
        return res.json()
      })
      .then(data => {
        setPosts(data.slice(0, 6))
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className={styles.center}>
        <div className={styles.spinner}></div>
        <p>Loading posts...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className={styles.center}>
        <p className={styles.error}>Error: {error}</p>
      </div>
    )
  }

  return (
    <section id="posts" className={styles.section}>
      <h2 className={styles.heading}>Latest Posts</h2>
      <p className={styles.sub}>Fetched live from JSONPlaceholder API</p>
      <div className={styles.grid}>
        {posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  )
}

export default PostList