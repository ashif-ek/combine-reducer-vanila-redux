import { counterReducer } from "./counterReducer.js";
import { messageReducer } from "./messageReducer.js";

export function combineReducers(reducers) {
  return (state = {}, action) => {
    const newState = {};
    for (let key in reducers) {
      newState[key] = reducers[key](state[key], action);
    }
    return newState;
  };
}

export const rootReducer = combineReducers({
  counter: counterReducer,
  message: messageReducer,
});
