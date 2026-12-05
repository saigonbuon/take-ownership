import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
      <footer>
        <a href="/images/CREDITS.md">Photo credits</a>
      </footer>
    </>
  )
}
