import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './HomePage.jsx'
import CourseInfo from './part1/CourseInfo.jsx'
import UnicafeApp from './part1/Exercises16-111.jsx'
import AnecdotesApp from './part1/Exercises112-114.jsx'
import Review from './part0/Review.jsx'
import NoteSinglePageApp from './part0/SPA.jsx'

const Main = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />

        <Route path='/part0/review' element={<Review />} />

        <Route path='/part0/new-note-single-page-app' element={<NoteSinglePageApp />} />

        <Route path='/part1/course-info' element={<CourseInfo />} />

        <Route path='/part1/unicafe' element={<UnicafeApp />} />

        <Route path='/part1/anecdotes' element={<AnecdotesApp />} />
      </Routes>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Main />
  </StrictMode>,
)
