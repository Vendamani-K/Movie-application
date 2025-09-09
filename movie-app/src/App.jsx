
import './App.css';
import {Header, Footer} from "./components";
import { MovieList } from "./pages";
import AllRoutes from './Routes/AllRoutes';

 function App() {

  return (
   <div>
    <Header/>
    <AllRoutes/>
    <Footer/>
   </div>

  );
};

export default App;