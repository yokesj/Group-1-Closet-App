import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Closet } from './pages/Closet';
import { AddEditItem } from './pages/AddEditItem';
import { CreateOutfit } from './pages/CreateOutfit';
import { OutfitHistory } from './pages/OutfitHistory';
import { Analytics } from './pages/Analytics';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/closet" element={<Closet />} />
          <Route path="/add-item" element={<AddEditItem />} />
          <Route path="/edit-item/:id" element={<AddEditItem />} />
          <Route path="/create-outfit" element={<CreateOutfit />} />
          <Route path="/history" element={<OutfitHistory />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
