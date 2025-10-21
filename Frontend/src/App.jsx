import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../src/components/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import NotFound from "./components/NotFound";
import toast, { Toaster } from 'react-hot-toast';
const App = () => {
const token=  localStorage.getItem("jwt")
  return (
    <div>
       <Toaster position="top-center" reverseOrder={false} />
      <Routes>
        <Route path="/" element={token?<Home />:<Navigate to={'/login'}/>} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </div>
  );
};

export default App;
