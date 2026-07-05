import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Sports from './pages/Sports.jsx'
import Finance from './pages/Finance.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/sports" element={<Sports />} />
      <Route path="/finance" element={<Finance />} />
    </Routes>
  )
}
