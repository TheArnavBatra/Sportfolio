import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import SportsHome from './pages/SportsHome.jsx'
import SportsNews from './pages/SportsNews.jsx'
import SportsScores from './pages/SportsScores.jsx'
import TodayGames from './pages/TodayGames.jsx'
import Finance from './pages/Finance.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/sports" element={<SportsHome />} />
      <Route path="/sports/news" element={<SportsNews />} />
      <Route path="/sports/scores" element={<SportsScores />} />
      <Route path="/sports/today" element={<TodayGames />} />
      <Route path="/finance" element={<Finance />} />
    </Routes>
  )
}
