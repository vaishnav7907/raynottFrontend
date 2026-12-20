import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import OpenPage from "./components/pages/openPage/OpenPage";
import Homepage from "./components/pages/homePage/Homepage";
import AboutUs from "./components/pages/aboutUs/AboutUs";
import Admission from "./components/pages/admission/Admission";

function App() {

  
  return (
    <>
      <BrowserRouter>
        <Routes>
           <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<OpenPage />}>
            <Route index element={<Homepage />} />
            <Route path="aboutUs" element={<AboutUs />} />
            <Route path="admission" element={<Admission />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
