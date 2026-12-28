import { Routes, Route } from "react-router-dom";
import { OnePage } from "./components/OnePage";
import { PAGES } from "./seo";

export default function App() {
  return (
    <Routes>
      {Object.entries(PAGES).map(([path, page]) => (
        <Route key={path} path={path} element={<OnePage sectionId={page.sectionId} />} />
      ))}
      <Route path="*" element={<OnePage sectionId={null} />} />
    </Routes>
  );
}
