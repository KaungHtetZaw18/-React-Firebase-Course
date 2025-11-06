import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
const router = createBrowserRouter([
  {
    path: "/", //localhost:3000/
    element: <App />,
    children: [
      {
        path: "", //localhost:3000/
        element: <Home />,
      },
      {
        path: "/about", //localhost:3000/about
        element: <About />,
      },
      {
        path: "/contact", //localhost:3000/contact
        element: <Contact />,
      },
    ],
  },
]);
export default router;
