import { SET_TOTAL_CART_QUANTITY } from "./actions";

const initialCartState = {
  totalCartItemQuantity: null,
};

export const cartReducer = (state = initialCartState, action) => {
  switch (action.type) {
    case SET_TOTAL_CART_QUANTITY:
      return {
        ...state,
        totalCartItemQuantity: action.payload,
      };
    default:
      return state;
  }
};
