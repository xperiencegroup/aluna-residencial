import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./layout/layout";
import Home from "./pages/home";

/* "/alunaresidencial/" → "/alunaresidencial"; "/" → "" */
const basename = import.meta.env.BASE_URL.replace(/\/$/, "");

export default function Router() {
  return (
    <BrowserRouter basename={basename}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}