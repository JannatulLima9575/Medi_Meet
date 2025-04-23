// Routes.jsx
import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Footer from "../components/Footer/Footer";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
  },
  {
    path: "/footer",
    Component: Footer,
  },
]);