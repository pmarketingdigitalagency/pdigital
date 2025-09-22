import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home/Home';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ServiceDetailPage from './pages/services/ServicesDetail';


function App() {

  return (
    <Router>
      <Navbar />


      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/services/:id' element={<ServiceDetailPage />}></Route>
      </Routes>

      <Footer />
      <BackToTop />

    </Router >
  )
}

export default App
