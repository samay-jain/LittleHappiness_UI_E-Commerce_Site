import { parsePhoneNumberFromString } from "libphonenumber-js";
import Constants from "./Constants";

function validateMobileNumber(mobileNumber) {
  const mobileRegex = /^[0-9]{10}$/;
  if (mobileRegex.test(mobileNumber)) return true;
  else return false;
}
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailRegex.test(email)) return true;
  else return false;
}
function validatePassword(password) {
  const minLength = 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasDigits = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  if (
    password !== null &&
    password.length >= minLength &&
    hasUpperCase &&
    hasLowerCase &&
    hasDigits &&
    hasSpecialChar
  ) {
    return true;
  } else return false;
}
function validatePincode(mobileNumber) {
  const mobileRegex = /^[0-9]{6}$/;
  return mobileRegex.test(mobileNumber);
}
function validatePAN(pan) {
  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  return panRegex.test(pan);
}
function validateGSTNumber(gstNumber) {
  const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[A-Z1-9]{1}Z[0-9A-Z]{1}$/;
  return gstRegex.test(gstNumber);
}

function formatDateTime(dateTimeString) {
  const date = new Date(dateTimeString);
  return (
    `${date.getFullYear()}-${(date.getMonth() + 1)
      .toString()
      .padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")} ` +
    `${date.getHours().toString().padStart(2, "0")}:${date
      .getMinutes()
      .toString()
      .padStart(2, "0")}`
  );
}

const validateName = (name) => {
  const namePattern = /^[A-Za-z\s]+$/;
  return namePattern.test(name);
};

const validateCountryMobileNumber = (value, countryCode = "IN") => {
  try {
    const formattedValue = value.startsWith("+") ? value : `+${value}`;
    const phoneNumber = parsePhoneNumberFromString(formattedValue, countryCode);
    return phoneNumber && phoneNumber.isValid();
  } catch (error) {
    return false;
  }
};

const handlePhoneChange = (value, ...state) => {
  if (validateCountryMobileNumber(value)) {
    state[0](value);
  } else state[0]("");
};

const validateProduct = (product) => {
  let errors = {};

  if (!product.name.trim()) errors.name = Constants.PRODUCT.ENTER_PRODUCT_NAME;
  if (product.name.length > Constants.PRODUCT.MAX_PRODUCT_NAME_CHARACTER_LIMIT)
    errors.name = `${Constants.REGISTER.MAX_CHARACTER_LIMIT_EXCEEDED} Characters are limited to ${Constants.PRODUCT.MAX_PRODUCT_NAME_CHARACTER_LIMIT} for Product Name!`;

  if (!product.brand.trim())
    errors.brand = Constants.PRODUCT.ENTER_PRODUCT_BRAND;
  if (
    product.brand.length > Constants.PRODUCT.MAX_PRODUCT_BRAND_CHARACTER_LIMIT
  )
    errors.brand = `${Constants.REGISTER.MAX_CHARACTER_LIMIT_EXCEEDED} Characters are limited to ${Constants.PRODUCT.MAX_PRODUCT_BRAND_CHARACTER_LIMIT} for Brand Name!`;

  if (!product.description.trim())
    errors.description = Constants.PRODUCT.ENTER_PRODUCT_DESCRIPTION;
  if (
    product.description.length >
    Constants.PRODUCT.MAX_DESCRIPTION_CHARACTER_LIMIT
  )
    errors.description = `${Constants.REGISTER.MAX_CHARACTER_LIMIT_EXCEEDED} Characters are limited to ${Constants.PRODUCT.MAX_DESCRIPTION_CHARACTER_LIMIT} for Product description!`;

  if (!product.minBuyQuantity || product.minBuyQuantity <= 0)
    errors.minBuyQuantity = Constants.PRODUCT.ENTER_MIN_BUY_QUANTITY;
  if (
    product.minBuyQuantity > Constants.PRODUCT.MAX_MIN_QUANTITY_CHARACTER_LIMIT
  )
    errors.minBuyQuantity = `maximum limit for minimum buy quantity is ${Constants.PRODUCT.MAX_MIN_QUANTITY_CHARACTER_LIMIT}!`;

  if (!product.maxBuyQuantity || product.maxBuyQuantity <= 0)
    errors.maxBuyQuantity = Constants.PRODUCT.ENTER_MAX_BUY_QUANTITY;
  else if (product.minBuyQuantity > product.maxBuyQuantity)
    errors.quantityMismatch = Constants.PRODUCT.INVALID_MAX_BUY_QUANTITY;
  else if (
    product.maxBuyQuantity > Constants.PRODUCT.MAX_MAX_QUANTITY_CHARACTER_LIMIT
  )
    errors.maxBuyQuantity = `maximum limit for maximum buy quantity is ${Constants.PRODUCT.MAX_MAX_QUANTITY_CHARACTER_LIMIT}!`;

  if (!product.gender) errors.gender = Constants.PRODUCT.ENTER_PRODUCT_GENDER;
  if (!product.categories.length)
    errors.categories = Constants.PRODUCT.SELECT_CATEGORY;

  product.productAgeColorImages.forEach((variant, index) => {
    if (!variant.age.id)
      errors[`variant_age_${index}`] = Constants.PRODUCT.SELECT_AGE;
    if (!variant.colors.id)
      errors[`variant_color_${index}`] = Constants.PRODUCT.SELECT_COLOR;
    if (!variant.price || variant.price <= 0)
      errors[`variant_price_${index}`] = Constants.PRODUCT.ENTER_PRODUCT_PRICE;
    if (variant.price.length > Constants.PRODUCT.MAX_PRICE_CHARACTER_LIMIT) {
      errors[
        `variant_price_${index}`
      ] = `maximum character limit for price is ${Constants.PRODUCT.MAX_PRICE_CHARACTER_LIMIT}!`;
    }

    if (!variant.quantity || variant.quantity < 0)
      errors[`variant_quantity_${index}`] =
        Constants.PRODUCT.ENTER_PRODUCT_QUANTITY;

    if (
      variant.quantity.length >
      Constants.PRODUCT.MAX_PRODUCT_QUANTITY_CHARACTER_LIMIT
    ) {
      errors[
        `variant_quantity_${index}`
      ] = `maximum character limit for Quantity is ${Constants.PRODUCT.MAX_PRODUCT_QUANTITY_CHARACTER_LIMIT}!`;
    }

    if (!variant.image)
      errors[`variant_image_${index}`] = Constants.PRODUCT.UPLOAD_PRODUCT_IMAGE;
  });

  return errors;
};

const validateUpdateProduct = (product, setErrors) => {
  const newErrors = {};
  if (!product.name) newErrors.name = Constants.PRODUCT.ENTER_PRODUCT_NAME;

  if (product.name.length > Constants.PRODUCT.MAX_PRODUCT_NAME_CHARACTER_LIMIT)
    newErrors.name = `${Constants.REGISTER.MAX_CHARACTER_LIMIT_EXCEEDED} Characters are limited to ${Constants.PRODUCT.MAX_PRODUCT_NAME_CHARACTER_LIMIT} for Product Name!`;

  if (!product.brand) newErrors.brand = Constants.PRODUCT.ENTER_PRODUCT_BRAND;

  if (
    product.brand.length > Constants.PRODUCT.MAX_PRODUCT_BRAND_CHARACTER_LIMIT
  )
    newErrors.brand = `${Constants.REGISTER.MAX_CHARACTER_LIMIT_EXCEEDED} Characters are limited to ${Constants.PRODUCT.MAX_PRODUCT_BRAND_CHARACTER_LIMIT} for Brand Name!`;

  if (!product.description)
    newErrors.description = Constants.PRODUCT.ENTER_PRODUCT_DESCRIPTION;

  if (
    product.description.length >
    Constants.PRODUCT.MAX_DESCRIPTION_CHARACTER_LIMIT
  )
    newErrors.description = `${Constants.REGISTER.MAX_CHARACTER_LIMIT_EXCEEDED} Characters are limited to ${Constants.PRODUCT.MAX_DESCRIPTION_CHARACTER_LIMIT} for Product description!`;

  if (!product.gender)
    newErrors.gender = Constants.PRODUCT.ENTER_PRODUCT_GENDER;

  if (!product.minBuyQuantity || product.minBuyQuantity <= 0)
    newErrors.minBuyQuantity = Constants.PRODUCT.ENTER_MIN_BUY_QUANTITY;

  if (
    product.minBuyQuantity > Constants.PRODUCT.MAX_MIN_QUANTITY_CHARACTER_LIMIT
  )
    newErrors.minBuyQuantity = `maximum limit for minimum buy quantity is ${Constants.PRODUCT.MAX_MIN_QUANTITY_CHARACTER_LIMIT}!`;

  if (!product.maxBuyQuantity || product.maxBuyQuantity <= 0)
    newErrors.maxBuyQuantity = Constants.PRODUCT.ENTER_MAX_BUY_QUANTITY;
  else if (product.maxBuyQuantity < product.minBuyQuantity)
    newErrors.maxBuyQuantity = Constants.PRODUCT.INVALID_MAX_BUY_QUANTITY;
  else if (
    product.maxBuyQuantity > Constants.PRODUCT.MAX_MAX_QUANTITY_CHARACTER_LIMIT
  )
    newErrors.maxBuyQuantity = `maximum limit for maximum buy quantity is ${Constants.PRODUCT.MAX_MAX_QUANTITY_CHARACTER_LIMIT}!`;

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

const validateProductVariant = (formData, productVariant, setErrors) => {
  let formErrors = {};
  let isValid = true;

  if (!formData.ageId) {
    formErrors.ageId = Constants.PRODUCT.SELECT_AGE;
    isValid = false;
  }

  if (!formData.colorId) {
    formErrors.colorId = Constants.PRODUCT.SELECT_COLOR;
    isValid = false;
  }

  if (!formData.price || formData.price <= 0) {
    formErrors.price = Constants.PRODUCT.ENTER_PRODUCT_PRICE;
    isValid = false;
  } else if (
    formData.price.length > Constants.PRODUCT.MAX_PRICE_CHARACTER_LIMIT
  ) {
    formErrors.price = `maximum character limit for price is ${Constants.PRODUCT.MAX_PRICE_CHARACTER_LIMIT}!`;
    isValid = false;
  }

  if (!formData.quantity || formData.quantity <= 0) {
    formErrors.quantity = Constants.PRODUCT.ENTER_PRODUCT_QUANTITY;
    isValid = false;
  } else if (
    formData.quantity.length >
    Constants.PRODUCT.MAX_PRODUCT_QUANTITY_CHARACTER_LIMIT
  ) {
    formErrors.quantity = `maximum character limit for Quantity is ${Constants.PRODUCT.MAX_PRODUCT_QUANTITY_CHARACTER_LIMIT}!`;
    isValid = false;
  }

  if (!formData.image && !productVariant?.image?.image) {
    formErrors.image = Constants.PRODUCT.UPLOAD_PRODUCT_IMAGE;
    isValid = false;
  }

  setErrors(formErrors);
  return isValid;
};

export {
  validateMobileNumber,
  validateEmail,
  validatePassword,
  validatePincode,
  validatePAN,
  validateGSTNumber,
  formatDateTime,
  validateCountryMobileNumber,
  handlePhoneChange,
  validateName,
  validateProduct,
  validateUpdateProduct,
  validateProductVariant,
};
