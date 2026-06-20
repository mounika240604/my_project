export const initialState = [];

export function bookingReducer(state, action) {
  switch (action.type) {
    case "ADD_BOOKING":
      return [...state, action.payload];

    case "DELETE_BOOKING":
      return state.filter(
        (item) => item.id !== action.payload
      );

    default:
      return state;
  }
}