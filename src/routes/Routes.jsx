import { createBrowserRouter } from "react-router-dom";
import App from "../App"; // Path check kar lena
import Home from "../components/Home";
import Projects from "../components/Projects";
import About from "../components/About";
import Contact from "../components/Contact";

export const routes = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            { path: "/", element: <Home /> },
            { path: "/projects", element: <Projects /> },
            { path: "/about", element: <About /> },
            { path: "/contact", element: <Contact /> },
        ]
    }
]);