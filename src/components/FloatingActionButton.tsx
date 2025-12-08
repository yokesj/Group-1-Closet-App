import { Plus } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export const FloatingActionButton = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Only show on closet page
  if (location.pathname !== '/closet') {
    return null;
  }

  return (
    <button
      onClick={() => navigate('/add-item')}
      className="fixed bottom-24 right-4 w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center z-40 transition-all hover:scale-110"
      aria-label="Add item"
    >
      <Plus className="w-6 h-6" />
    </button>
  );
};

