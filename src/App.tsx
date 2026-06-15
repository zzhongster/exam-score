import { HashRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ExamPage from './pages/ExamPage';
import InviteGate from './components/InviteGate';

// HashRouter：GH Pages 子路径下刷新不 404（CLAUDE.md §7.1 / §9）。
// InviteGate：进入前需邀请码（前端软门槛，见 src/config.ts）。
export default function App() {
  return (
    <InviteGate>
      <HashRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/exam/:id" element={<ExamPage />} />
        </Routes>
      </HashRouter>
    </InviteGate>
  );
}
