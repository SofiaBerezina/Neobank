import Header from './components/Header.tsx';
import Home from './pages/Home.tsx';
import { Routes, Route } from 'react-router-dom';
import Footer from './components/Footer.tsx';
import Loan from './pages/Loan.tsx';

function App() {
  return (
    <div className="main-container">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/loan" element={<Loan />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
