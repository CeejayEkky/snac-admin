import NavBar from "./components/NavBar/NavBar";
import Aside from "./components/Aside/Aside";
import { Route, Routes } from "react-router-dom";
import Add from "./pages/Add/Add";
import List from "./pages/List/List";
import Orders from "./pages/Orders/Orders";
import {ToastContainer} from 'react-toastify'

const App = () => {

  const url = "https://snac-end.onrender.com"

  return (
    <div className="app">
      <ToastContainer />
      <NavBar />
      <hr />
      <div className="app-tent">
        <Aside />
        <Routes>
          <Route path="/add" element={<Add url={url}/>} />
          <Route path="/list" element={<List url={url}/>} />
          <Route path="/orders" element={<Orders url={url}/>} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
