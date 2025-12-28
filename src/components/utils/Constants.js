const Constants = {
    USER_ROLE:{
        CUSTOMER: "Customer",
        ADMIN: "admin",
        RETAILER: "Retailer",
        ROLE: "role"
    },
    MESSAGE:{
        SUCCESS: "success",
        ERROR: "error",
        INFO: "info",
        WARNING: "warning"
    },
    LOGIN:{
        LOGIN_SUCCESS: "Login successfull!",
        INVALID_CREDENTIALS: "Invalid credentials!",
        INVALID_EMAIL: "Invalid email!",
        PLEASE_LOGIN: "Please login to the system!",
        LOGGING_IN: "logging in..."
    },
    REGISTER:{
        PASSWORDS_MUST_BE_SAME: "Password and Confirm Password should be same!",
        INVALID_PASSWORD: "Please enter valid password!",
        INVALID_MOBILE_NUMBER: "Please enter valid mobile number!",
        INVALID_EMAIL: "Please enter valid email!",
        INVALID_NAME: "Please enter valid name!",
        INVALID_PINCODE: "Please enter valid pincode!",
        INVALID_STATE :"Please enter valid state!",
        INVALID_CITY: "Please enter valid city!",
        INVALID_LANDMARK: "Please enter valid landmark!",
        INVALID_ADDRESS: "Please enter valid address!",
        INVALID_GST_NUMBER: "Please enter valid GST number!",
        INVALID_PAN: "Please enter valid PAN number!",
        INVALID_COMPANY_NAME: "Please enter valid Company name!",

        INVALID_SPECIAL_CHARACTER_NAME: "Special characters are not allowed in name!",
        INVALID_SPECIAL_CHARACTER_COMPANY_NAME: "Special characters are not allowed in company name!",  

        REGISTRATION_SUCCESS: "Registration successful!",
        REGISTRATION_FAIL: "Registration failed!",

        MAX_CHARACTER_LIMIT: 100,
        MAX_CHARACTER_LIMIT_PASSWORD: 20,
        MAX_CHARACTER_LIMIT_ADDRESS: 80,
        MAX_CHARACTER_LIMIT_LANDMARK: 50,
        MAX_CHARACTER_LIMIT_CITY: 50,
        MAX_CHARACTER_LIMIT_STATE: 50,
        MAX_CHARACTER_LIMIT_EXCEEDED: "Max character limit exceeded!",
        SIGNING_UP: "Signing up..."
    },
    PRODUCT:{
        ITEMS_PER_PAGE: 8,
        PRODUCT_FETCH_ERROR: "Error fetching products!",
        SELECTED_VARIENT_UNAVAILABLE: "Selected varient is unavailable",
        SELECT_VARIENT: "Please select product varient",
        PRODUCT_ADD_SUCCESS: "Product is added successfully!",
        PRODUCT_ADD_FAILURE: "Failed to add product!",
        PRODUCT_DELETE_SUCCESS: "Product is deleted successfully!",
        PRODUCT_DELETE_FAIL: "Failed to delete product!",
        PRODUCT_VARIANT_DELETE_SUCCESS: "Product variant is deleted successfully!",
        PRODUCT_VARIANT_DELETE_FAIL: "Failed to delete product variant!",
        PRODUCT_SAVED_SUCCESS: "Product details are saved successfully!",
        PRODUCT_SAVE_FAIL: "Failed to save product details!",

        ENTER_PRODUCT_NAME: "Please enter product name!",
        ENTER_PRODUCT_DESCRIPTION: "Please enter description!",
        ENTER_PRODUCT_BRAND: "Please enter brand name!",
        ENTER_PRODUCT_GENDER: "Please select a gender!",
        ENTER_MIN_BUY_QUANTITY: "Min buy quantity should be > zero",
        ENTER_MAX_BUY_QUANTITY: "Max buy quantity should be > zero",
        INVALID_MAX_BUY_QUANTITY: "Max buy quantity should be >= min buy quantity",
        SELECT_CATEGORY: "Select atleast one category!",
        SELECT_AGE: "Select age group!",
        SELECT_COLOR: "Select color!",
        ENTER_PRODUCT_PRICE: "Price should be greater than zero!",
        ENTER_PRODUCT_QUANTITY: "Product quantity should be >= zero",
        UPLOAD_PRODUCT_IMAGE: "Upload product image!",

        MAX_PRODUCT_NAME_CHARACTER_LIMIT: 100,
        MAX_PRODUCT_BRAND_CHARACTER_LIMIT: 50,
        MAX_DESCRIPTION_CHARACTER_LIMIT: 2000,
        MAX_MIN_QUANTITY_CHARACTER_LIMIT: 100,
        MAX_MAX_QUANTITY_CHARACTER_LIMIT: 1000,
        MAX_PRICE_CHARACTER_LIMIT: 10,
        MAX_PRODUCT_QUANTITY_CHARACTER_LIMIT: 10
    },
    CART:{
        ITEM_ADD_TO_CART_SUCCESS: "Item is added to cart!",
        ITEM_ADD_TO_CART_FAIL: "Failed to add item in cart!",
        ITEM_ALREADY_IN_CART: "Item is already added to cart!",
        ITEM_QUANTITY_CHANGE_FAIL: "Unable to change item quantity!",
        ITEM_REMOVE_FAIL: "Fail to remove cart item!",
        ITEM_FETCH_FAIL: "Unable to fetch cart items!",
        PLEASE_ADD_ITEMS_TO_CART: "Can't place order, please add some items in cart!",
        CART_FETCH_FAIL: "Fail to fetch cart details!",
        DELIVERY_ADDRESS_NOT_SELECTED: "Please select delivery address!"
    },
    ORDER:{
        ORDER_PLACED_SUCCESS: "Order placed successfully!",
        ORDER_PLACED_FAIL: "Order can't be placed",
        ORDERS_FETCH_FAIL: "Failed to fetch order history!",
        ORDER_CONFIRMATION_EMAIL_SUCCESS: "Order confirmation email is sent on your registered email address!",
        ORDER_CONFIRMATION_EMAIL_FAIL: "Failed to sent order confirmation email!"
    },
    REVIEW:{
        REVIEW_SUBMITTED_SUCCESS:"Review is submitted successfully!",
        REVIEW_SUBMISSION_FAILED:"Review is not submitted!",
        INVALID_COMMENT: "Please write valid comment!",
        INVALID_IMAGE: "Please upload image!",
        INVALID_RATING: "Please give valid rating!"
    },
    REQUEST_HEADERS:{
        APPLICATION_JSON: "application/json",
        MULTIPART_FORMDATA:"multipart/form-data"
    },
    PROFILE:{
        PROFILE_FETCH_ERROR: "Unable to fetch profile details!",
        PROFILE_UPDATE_SUCCESS: "Profile is updated successfully!",
        PROFILE_DELETE_SUCCESS: "Profile is deleted successfully!",
        PROFILE_UPDATE_FAIL: "Unable to update profile details!",
        PROFILE_DELETE_FAIL: "Failed to deleted account!"
    },
    ADDRESS:{
        ADDRESS_ADDED_SUCCESS: "Address is added successfully!",
        ADDRESS_ADD_FAIL: "Failed to add new address!",
        ADDRESS_UPDATE_SUCCESS: "Address is updated successfully!",
        ADDRESS_UPDATE_FAIL: "Failed to update address!",
        ADDRESS_DELETED_SUCCESS: "Address is deleted successfully!",
        ADDRESS_DELETE_FAIL: "Failed to delete address!",
    },
    CATEGORY:{
        CATEGORIES_FETCH_FAIL: "Failed to fetch categories list!"
    },
    PAYMENT_GATEWAY:{
        SUCCESS: "success",
        FAILED: "failed"
    },
    TOKEN: "token",
    GET: "GET",
    PUT: "PUT",
    POST: "POST",
    
    DELETE: "DELETE",
    INVALID_METHOD: "Invalid Method",
    PLATFORM_FEES: 10,
    GST:{
        CGST_BELOW_1000: 2.5,
        SGST_BELOW_1000: 2.5,
        CGST_ABOVE_1000: 6,
        SGST_ABOVE_1000: 6
    },
    INPUT_ERRORS: {
        INVALID_INPUT: "Please enter valid inputs!"
    },
    PROCESSING: "Processing..."
}

const Alerts = {
    SELECT_AGE_AND_COLOR: "Please select both size and color before adding to cart!",
    SELECTED_COMBINATION_UNAVAILABLE: "Selected combination is unavailable!"
}

export default Constants;
export {Alerts};
