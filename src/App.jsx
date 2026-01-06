import { useSelector } from "react-redux";
import Counter from "./components/Counter";
import ThemeToggle from "./components/ThemeToggle";
import Todo from "./components/Todo";
import LoginToggle from "./components/LoginToggle";

export default function App(){

  const theme = useSelector(s=>s.theme.mode);

  return(
    <div className={theme === "dark" ? "dark" : "light"}>
      <h1>Redux Day 21 Tasks & MiniProjects</h1>

      <ThemeToggle/>
      <Counter/>
      <Todo/>
      <LoginToggle/>
    </div>
  );
}
