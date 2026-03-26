import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/login-screen/Login';
import Menu from './pages/menu-screen/Menu';
import Game from './pages/game-screen/Game';
import Ranking from './pages/ranking-screen/Ranking';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/game" element={<Game />} />
        <Route path="/ranking" element={<Ranking />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;