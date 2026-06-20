import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CaseSelect from '@/pages/CaseSelect';
import Practice from '@/pages/Practice';
import Review from '@/pages/Review';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<CaseSelect />} />
        <Route path="/practice/:caseId" element={<Practice />} />
        <Route path="/review/:caseId" element={<Review />} />
      </Routes>
    </Router>
  );
}
