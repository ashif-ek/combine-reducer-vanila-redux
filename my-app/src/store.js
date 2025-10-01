import { rootReducer } from "./reducers/index.js";

export function createStore(reducer) {
  let state;
  let listeners = [];

  function getState() {
    return state;
  }

  function dispatch(action) {
    state = reducer(state, action);
    listeners.forEach((listener) => listener());
  }

  function subscribe(listener) {
    listeners.push(listener);
  }

  // initialize state
  dispatch({ type: "@@INIT" });

  return { getState, dispatch, subscribe };
}

export const store = createStore(rootReducer);
