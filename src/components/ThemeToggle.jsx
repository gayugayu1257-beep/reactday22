import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../features/themeSlice";

export default function ThemeToggle(){
  const theme = useSelector(s=>s.theme.mode);
  const dispatch = useDispatch();

  return(
    <>
      <h2>Theme : {theme}</h2>
      <button onClick={()=>dispatch(toggleTheme())}>
        Toggle Theme
      </button>
    </>
  );
}
