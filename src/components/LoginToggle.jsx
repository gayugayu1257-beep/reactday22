import { useDispatch, useSelector } from "react-redux";
import { setUsername } from "../features/userSlice";

export default function LoginToggle(){
  const username = useSelector(s=>s.user.username);
  const dispatch = useDispatch();

  return(
    <>
      <input placeholder="Enter Username"
        onChange={(e)=>dispatch(setUsername(e.target.value))}/>
      
      <h2>{username ? `Welcome, ${username}` : "Please login"}</h2>
    </>
  );
}
