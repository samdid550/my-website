import { BrowserRouter, Routes, Route } from "react-router-dom";
import CorporateSite from "./pages/CorporateSite";
export default function App() {
 return <BrowserRouter><Routes><Route path="*" element={<CorporateSite/>}/></Routes></BrowserRouter>;
}
