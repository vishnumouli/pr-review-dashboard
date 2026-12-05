import { Route, Routes } from 'react-router'
import Header from './components/Header.tsx'
import FindingPage from './pages/FindingPage.tsx'
import ReviewPage from './pages/ReviewPage.tsx'
import ReviewsPage from './pages/ReviewsPage.tsx'

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <Routes>
          <Route path="/" element={<ReviewsPage />} />
          <Route path="/reviews/:reviewId" element={<ReviewPage />} />
          <Route path="/reviews/:reviewId/findings/:findingId" element={<FindingPage />} />
        </Routes>
      </main>
    </div>
  )
}
