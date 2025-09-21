import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './Components/Navbar';
 
import Dashboard from './Components/Dashboard';
import OrderList from './Components/OrderList';
 
 
function App() {
  return (
    <BrowserRouter>
   
      <Navbar />
      <div className="content-wrapper">
        <Routes>
          <Route path="/" element={<Dashboard />} />

          <Route path='/orderslist' element={<OrderList/>} />
 
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
