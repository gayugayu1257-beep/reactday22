import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, reset, incrementByAmount, incrementIfOdd } from "../features/counterSlice";
import { useState } from "react";

export default function Counter(){

  const count = useSelector(s=>s.counter.value);
  const history = useSelector(s=>s.counter.history);
  const dispatch = useDispatch();
  const [amount,setAmount] = useState(0);

  return(
    <>
      <h1>Counter : {count}</h1>

      <button disabled={count >= 10} onClick={()=>dispatch(increment())}>+</button>

      <button disabled={count <= 0} onClick={()=>dispatch(decrement())}>-</button>

      <button onClick={()=>dispatch(reset())}>Reset</button>

      <br/><br/>

      <input type="number" onChange={(e)=>setAmount(Number(e.target.value))}/>
      <button onClick={()=>dispatch(incrementByAmount(amount))}>
        Increment By Amount
      </button>

      <br/><br/>

      <button onClick={()=>dispatch(incrementIfOdd())}>
        Increment If Odd
      </button>

      <h3>History (Last 5)</h3>
      <ul>
        {history.map((h,i)=> <li key={i}>{h}</li>)}
      </ul>
    </>
  );
}
