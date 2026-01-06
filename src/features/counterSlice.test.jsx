import counterReducer, { increment } from "./counterSlice";

test("increment increases value", ()=>{
  const state = { value:0, history:[] };
  const result = counterReducer(state, increment());
  expect(result.value).toBe(1);
});
