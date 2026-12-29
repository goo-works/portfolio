import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { UIProvider } from '@/context/UIContext';
import { Home } from '@/pages/Home/Home';
import { BlogList } from '@/pages/Blog/BlogList';
import { BlogDetail } from '@/pages/Blog/BlogDetail';
import { WorksDetail } from '@/pages/Works/WorksDetail';
import { useScrollToHash } from '@/hooks/useScrollToHash';

function ScrollConfig() {
  useScrollToHash();
  return null;
}

export function App() {

  return (
    <UIProvider>
      <BrowserRouter>
        <ScrollConfig />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
          <Route path="/works/:id" element={<WorksDetail />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </UIProvider>
  );
}
