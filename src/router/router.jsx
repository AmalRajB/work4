import {createBrowserRouter} from "react-router-dom";
import Home from "../components/home";
import About from "../components/About";
import Contact from '../components/Contact';
import App from "../App"

const router = createBrowserRouter([
    { path: '', element: <Home/> },
    { path: '', element: <App/> },
    { path: 'about', element: <About/> },
    { path:'contact',element:<Contact />},
]);
export default router


