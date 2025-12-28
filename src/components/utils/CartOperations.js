import Constants from "./Constants";
import { ENDPOINTS } from "../config/Endpoints";
import Route from "./Routes";
import { getRequest, postRequest, generateHeaders } from "./ApiHelper";
import Notification from "./Notification";
import { setTotalCartQuantity } from '../redux/actions';

const checkIfItemAlreadyPresentInCart = async (selectedVariantObjectOrId) => {
    const varientId = selectedVariantObjectOrId?.id? selectedVariantObjectOrId?.id: selectedVariantObjectOrId;
    
    if(!varientId) 
    {
        Notification(Constants.MESSAGE.WARNING, Constants.PRODUCT.SELECT_VARIENT)
        return;
    }
    const response = await getRequest(`${ENDPOINTS.CARTITEMS.IS_ALREADY_PRESENT}?${window.LABELS.ENTITIES.PRODUCT_AGE_COLOR_IMAGE.PRODUCT_AGE_COLOR_IMAGE_ID}=${varientId}`, generateHeaders(sessionStorage.getItem(Constants.TOKEN)));

    if(response?.success===true)
        return response.data;
};

const addItemToCart = async (selectedVariantObjectOrId, product) => {
    const varientId = selectedVariantObjectOrId?.id? selectedVariantObjectOrId?.id: selectedVariantObjectOrId;

    if(!varientId) {
        Notification(Constants.MESSAGE.WARNING, Constants.PRODUCT.SELECT_VARIENT)
        return;
    }

    const cartItemToBeAdded = {
        orderQuantity: product.minBuyQuantity,
        cart: null,
        productAgeColorImage: { id: varientId },
    };

    const response = await postRequest(ENDPOINTS.CARTITEMS.CREATE, cartItemToBeAdded, generateHeaders(sessionStorage.getItem(Constants.TOKEN)));

    if(response?.success===true)
        Notification(Constants.MESSAGE.SUCCESS, Constants.CART.ITEM_ADD_TO_CART_SUCCESS);
    else
        Notification(Constants.MESSAGE.ERROR, Constants.CART.ITEM_ADD_TO_CART_FAIL);
};

const checkIfUserIsLoggedIn = (navigate) => {
    if(sessionStorage.getItem(Constants.TOKEN) == null) {
        navigate(Route.LOGIN_PAGE);
        return;
    }
}

const fetchTotalCartQuantity = async (dispatch) => {
    if(sessionStorage.getItem(Constants.TOKEN)===null)
        return;

    const cartQuantity = await getRequest(
      ENDPOINTS.CARTITEMS.TOTAL_QUANTITY_OF_CARTITEMS,
      generateHeaders(sessionStorage.getItem(Constants.TOKEN))
    );
    dispatch(setTotalCartQuantity(cartQuantity?.data));
  };

export { checkIfItemAlreadyPresentInCart, addItemToCart, checkIfUserIsLoggedIn, fetchTotalCartQuantity};