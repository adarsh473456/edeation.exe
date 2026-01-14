import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { AddFood } from './pages/AddFood';
import { Settings } from './pages/Settings';
import { ManageSupplements } from './pages/ManageSupplements';
import { Insights } from './pages/Insights';
import { Meals } from './pages/Meals';
import { CreateFood } from './pages/CreateFood';
import { seedDatabase } from './seed';

function App() {
  useEffect(() => {
    seedDatabase();
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="add-food" element={<AddFood />} />
          <Route path="create-food" element={<CreateFood />} />
          <Route path="settings" element={<Settings />} />
          <Route path="supplements" element={<ManageSupplements />} />
          <Route path="insights" element={<Insights />} />
          <Route path="meals" element={<Meals />} />
          {/* Add more routes here later */}
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
