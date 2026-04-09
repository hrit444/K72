import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import LoaderAnimation from "./components/others/LoaderAnimation.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <LoaderAnimation>
      <App />
    </LoaderAnimation>
  </BrowserRouter>,
);
