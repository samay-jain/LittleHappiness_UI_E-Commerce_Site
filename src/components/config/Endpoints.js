const BASE_URL = `${window.LABELS.SERVER_CONFIGURATION.PROTOCOL}://${window.LABELS.SERVER_CONFIGURATION.HOST_NAME}:${window.LABELS.SERVER_CONFIGURATION.PORT_NUMBER}/`;

export const ENDPOINTS = {

    USER:{
        CREATE: `${BASE_URL}user/register`,
        LOGIN: `${BASE_URL}user/login`,
        GET_OR_DELETE: `${BASE_URL}user`,
        EDIT: `${BASE_URL}user/updateProfile`,
    },
    PRODUCT:{
        GET_ALL: `${BASE_URL}products/all`,
        GET_ALL_ADDED_BY_RETAILER: `${BASE_URL}products/allProductsAddedByRetailer`,
        EDIT_PRODUCT: `${BASE_URL}products/editProduct`,
        DELETE_PRODUCT: `${BASE_URL}products`,
        ADD_PRODUCT: `${BASE_URL}products/addProduct`
    },
    CATEGORY:{
        GET_ALL: `${BASE_URL}category/all`,
        GET_ALL_NAMES: `${BASE_URL}category/allCategoryNames`
    },
    ADDRESS:{
        GET_ALL_BY_USERID: `${BASE_URL}user/address/all`,
        CREATE_ALL: `${BASE_URL}user/address/newAddress`,
        EDIT_ALL: `${BASE_URL}user/address/editAddress`,
        EDIT_ADDRESS: `${BASE_URL}user/address/editAddressById`,
        DELETE: `${BASE_URL}user/address/deleteAddress`
    },
    CART:{
        GET_CARTID_USING_TOKEN: `${BASE_URL}user/getCartIdFromToken`
    },
    CARTITEMS:{
        GET_ALL_BY_USER: `${BASE_URL}cartItems/user`,
        CREATE: `${BASE_URL}cartItems/addCartItem`,
        EDIT: `${BASE_URL}cartItems/updateCartItems`,
        DELETE: `${BASE_URL}cartItems/deleteByCartItemId`,
        DELETE_ALL_BY_CARTID: `${BASE_URL}cartItems/deleteByCartId`,
        IS_ALREADY_PRESENT: `${BASE_URL}cartItems/isAlreadyPresent`,
        TOTAL_QUANTITY_OF_CARTITEMS: `${BASE_URL}cartItems/quantityCount`
    },
    ORDER:{
        CREATE: `${BASE_URL}order/placeOrder`,
        GET_ALL_BY_USER: `${BASE_URL}order/user`
    },
    REVIEW:{
        CREATE: `${BASE_URL}review/addReview`,
    },
    AGE_GROUP:{
        GET_ALL: `${BASE_URL}age`
    },
    COLORS: {
        GET_ALL: `${BASE_URL}colors`
    },
    EMAIL:{
        SENT: `${BASE_URL}email`
    },
    PRODUCT_AGE_COLOR_IMAGE:{
        EDIT_QUANTITY: `${BASE_URL}productAgeColorImage/editProduct`,
        EDIT_PRODUCT_VARIANT: `${BASE_URL}productAgeColorImage/editProductVariant`,
        DELETE_PRODUCT_VARIANT: `${BASE_URL}productAgeColorImage/deleteProductVariant`
    }
};