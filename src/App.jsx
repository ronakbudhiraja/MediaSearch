import React from 'react';
import CollectionPage from './Pages/CollectionPage';
import { ToastContainer } from 'react-toastify';
import { Route, Routes } from 'react-router-dom';
import HomePage from './Pages/HomePage';
import Navbar from './components/Navbar';
const App = () => {
  return (
    <div className=" min-h-full w-full bg-gray-950 text-white">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/collection" element={<CollectionPage />} />
      </Routes>

      <ToastContainer/>
    </div>
  );
};

export default App;
