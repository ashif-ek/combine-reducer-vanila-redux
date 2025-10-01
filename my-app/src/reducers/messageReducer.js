export function messageReducer(state = { message: "Hello" }, action) {
  switch (action.type) {
    case "SET_MESSAGE":
      return { message: action.payload };
    default:
      return state;
  }
}
