import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PostList from './components/PostList'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PostList />
      </main>
      <Footer />
    </>
  )
}

export default App