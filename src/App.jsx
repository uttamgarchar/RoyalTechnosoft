<<<<<<< HEAD
/* eslint-disable no-unused-vars */
=======
>>>>>>> 651a9b7d6a2d37dc54d56309bd13713dfebcf130
import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
//import './App.css'
import { HeaderComponent } from "./components/HeaderComponent";
import { FooterComponent } from "./components/FooterComponent";
import ContentComponent from "./components/ContentComponent";
import { MapDemo1 } from "./components/MapDemo1";
import { MapDemo2 } from "./components/MapDemo2";
import { MapDemo3 } from "./components/MapDemo3";
import { MapDemo4 } from "./components/MapDemo4";
<<<<<<< HEAD
// eslint-disable-next-line no-unused-vars
import { MapDemo5 } from "./components/MapDemo5";
import { Route, Routes } from "react-router-dom";
import { NetflixHome } from "./components/NetflixHome";
import { NetflixMovies } from "./components/NetflixMovies";
import { NetflixShows } from "./components/NetflixShows";
import { Navbar } from "./components/Navbar";
import { HomeComponent } from "./components/HomeComponent";
import { ErrorNotFound } from "./components/ErrorNotFound";
import { Watch } from "./components/Watch";
import Teams from "./components/Teams";
import TeamDetails from "./components/TeamDetails";

function App() {
  return (
    <div>
      <Navbar></Navbar>

      <Routes>
        <Route path="/netflixhome" element={<NetflixHome />}></Route>
        <Route path="/netflixmovies" element={<NetflixMovies />}></Route>
        <Route path="/netflixshows" element={<NetflixShows />}></Route>
        <Route path="/" element={<HomeComponent />}></Route>
        <Route path="/teams" element={<Teams />}></Route>
        <Route path="/watch/:name" element={<Watch />}></Route>
        <Route path="/teamDetails/:name" element={<TeamDetails />}></Route>
        <Route path="/*" element={<ErrorNotFound />}></Route>
      </Routes>
=======
import { MapDemo5 } from "./components/MapDemo5";
import MapDemo6 from "./components/MapDemo6";
import MapDemo7 from "./components/MapDemo7";
import MapDemo8 from "./components/MapDemo8";
import MApDemo9 from "./components/MApDemo9";
import MapDemo10 from "./components/MapDemo10";

function App() {


  return (
    <div>
      <HeaderComponent></HeaderComponent>
      <MapDemo10></MapDemo10>
      <FooterComponent></FooterComponent>
>>>>>>> 651a9b7d6a2d37dc54d56309bd13713dfebcf130
    </div>
  );
}

export default App;
