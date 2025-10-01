import { store } from "./store.js";

document.querySelector("#app").innerHTML = `
  <div style="text-align:center;">
    <h1>Count: <span id="count">0</span></h1>
    <button id="increment">Increment</button>
    <button id="decrement">Decrement</button>
    <button id="reset">Reset</button>

    <h2>Message: <span id="message">Hello</span></h2>
    <input id="msgInput" placeholder="Type message" />
    <button id="setMsg">Set Message</button>
  </div>
`;

function render() {
  document.getElementById("count").innerText = store.getState().counter.count;
  document.getElementById("message").innerText = store.getState().message.message;
}

store.subscribe(render);
render();

document.getElementById("increment").onclick = () =>
  store.dispatch({ type: "INCREMENT" });
document.getElementById("decrement").onclick = () =>
  store.dispatch({ type: "DECREMENT" });
document.getElementById("reset").onclick = () =>
  store.dispatch({ type: "RESET" });

document.getElementById("setMsg").onclick = () => {
  const msg = document.getElementById("msgInput").value;
  store.dispatch({ type: "SET_MESSAGE", payload: msg });
};
