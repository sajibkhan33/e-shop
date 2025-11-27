import "./index.css";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from "./Layout/Root";
import ShopNow from "./Page/ShopNow/ShopNow";
import Home from "./Page/Home/Home";
import About from "./Page/About/About";
import Blog from "./Page/Blog/Blog";
import Contact from "./Page/Contact/Contact";
import SingleProductPage from "./Components/SharedComponents/SingleProductPage";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "/shop", Component: ShopNow },
      { path: "/about", Component: About },
      { path: "/blog", Component: Blog },
      { path: "/contact", Component: Contact },
      { path: "/shop/:id", Component: SingleProductPage },
    ],
  },
]);

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(<RouterProvider router={router} />);
