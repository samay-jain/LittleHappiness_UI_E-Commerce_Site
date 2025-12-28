export const SET_TOTAL_CART_QUANTITY = "SET_TOTAL_CART_QUANTITY";

export const setTotalCartQuantity = (quantity) => {
  return {
    type: SET_TOTAL_CART_QUANTITY,
    payload: quantity,
  };
};
