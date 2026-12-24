import { useEffect } from "react";
import RetroPCPortfolio from "./components/RetroPCPortfolio";

export default function App() {
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "dark");
  }, []);

  return <RetroPCPortfolio />;
}
