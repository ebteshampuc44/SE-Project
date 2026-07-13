import { Routes, Route } from 'react-router-dom';
import Root from './Root';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Root />}>
        <Route index element={<Home />} />
        <Route path="product/:id" element={<ProductDetails />} />
      </Route>
    </Routes>
  );
}

export default App;