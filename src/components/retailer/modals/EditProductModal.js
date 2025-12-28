import React, { useState } from "react";
import "./EditProductModal.css";
import Constants from "../../utils/Constants";
import { ENDPOINTS } from "../../config/Endpoints";
import Notification from "../../utils/Notification";
import { generateHeaders, putRequest } from "../../utils/ApiHelper";
import { showNormalAlert } from "../../utils/SentAlert";
import { validateUpdateProduct } from "../../utils/Validations";

const EditProductModal = (props) => {
  const existingProductData = props.productToEdit;
  const [product, setProduct] = useState(existingProductData);
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProduct((prevProduct) => ({
      ...prevProduct,
      [name]: value,
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!validateUpdateProduct(product, setErrors)) 
      return; 

    const productToBeUploaded = { ...product, productAgeColorImages: null };
    const response = await putRequest(
      ENDPOINTS.PRODUCT.EDIT_PRODUCT,
      productToBeUploaded,
      generateHeaders(sessionStorage.getItem(Constants.TOKEN))
    );
    if (response?.success) {
      showNormalAlert(
        Constants.MESSAGE.SUCCESS,
        Constants.MESSAGE.SUCCESS,
        Constants.PRODUCT.PRODUCT_SAVED_SUCCESS
      );
      closeModal();
      props.getAllProducts();
    } else {
      showNormalAlert(
        Constants.MESSAGE.ERROR,
        Constants.MESSAGE.ERROR,
        Constants.PRODUCT.PRODUCT_SAVE_FAIL
      );
    }
  };

  const closeModal = () => {
    props.setProductToEdit(null);
  };

  return (
    <div className="editProductModalContainer">
      <Notification />
      <div className="productVariantListModalRealCloseModalContainer">
        <h3
          className="productVariantListModalCloseModal addProductPageCloseModal"
          onClick={closeModal}
        >
          {window.LABELS.COMMONLY_USED.CLOSE_WINDOW_CROSS_SYMBOL}
        </h3>
      </div>
      <h2 className="editProductModalTitle">
        {window.LABELS.EDIT_PRODUCT_MODAL.HEADING}
      </h2>
      <form className="editProductModalForm" onSubmit={submitHandler}>
        <div className="editProductDisplayHorizontally">
          <div className="editProductModalInputWrapper">
            <input
              className="editProductModalInput editProductModalNameAndBrandInput"
              type="text"
              name="name"
              value={product?.name}
              onChange={handleInputChange}
              placeholder={
                window.LABELS.EDIT_PRODUCT_MODAL.PRODUCT_NAME_PLACEHOLDER
              }
            />
            {errors.name && <span className="errorText">{errors.name}</span>}
          </div>
          <div className="editProductModalInputWrapper">
            <input
              className="editProductModalInput editProductModalNameAndBrandInput"
              type="text"
              name="brand"
              value={product?.brand}
              onChange={handleInputChange}
              placeholder={
                window.LABELS.EDIT_PRODUCT_MODAL.BRAND_NAME_PLACEHOLDER
              }
            />
            {errors.brand && <span className="errorText">{errors.brand}</span>}
          </div>
        </div>
        <div className="editProductDisplayHorizontally">
          <div className="editProductModalInputWrapper">
            <textarea
              className="editProductModalInput editProductTextAreaInput"
              name="description"
              value={product?.description}
              onChange={handleInputChange}
              placeholder={
                window.LABELS.EDIT_PRODUCT_MODAL.DESCRIPTION_PLACEHOLDER
              }
            />
            {errors.description && (
              <span className="errorText">{errors.description}</span>
            )}
          </div>
        </div>
        <div className="editProductDisplayHorizontally">
          <div className="editProductModalInputWrapper">
            <select
              className="editProductModalSelect"
              name="gender"
              value={product?.gender}
              onChange={handleInputChange}
            >
              <option
                value={window.LABELS.ADD_PRODUCT_MODAL.GENDER_DROPDOWN.MALE}
              >
                {window.LABELS.ADD_PRODUCT_MODAL.GENDER_DROPDOWN.MALE}
              </option>
              <option
                value={window.LABELS.ADD_PRODUCT_MODAL.GENDER_DROPDOWN.FEMALE}
              >
                {window.LABELS.ADD_PRODUCT_MODAL.GENDER_DROPDOWN.FEMALE}
              </option>
              <option
                value={window.LABELS.ADD_PRODUCT_MODAL.GENDER_DROPDOWN.UNISEX}
              >
                {window.LABELS.ADD_PRODUCT_MODAL.GENDER_DROPDOWN.UNISEX}
              </option>
            </select>
            {errors.gender && (
              <span className="errorText">{errors.gender}</span>
            )}
          </div>
          <div className="editProductModalInputWrapper">
            <input
              className="editProductModalInput"
              type="number"
              name="minBuyQuantity"
              value={product?.minBuyQuantity}
              onChange={handleInputChange}
              placeholder={
                window.LABELS.ADD_PRODUCT_MODAL.MIN_BUY_QUANTITY_PLACEHOLDER
              }
            />
            {errors.minBuyQuantity && (
              <span className="errorText">{errors.minBuyQuantity}</span>
            )}
          </div>
          <div className="editProductModalInputWrapper">
            <input
              className="editProductModalInput"
              type="number"
              name="maxBuyQuantity"
              value={product?.maxBuyQuantity}
              onChange={handleInputChange}
              placeholder={
                window.LABELS.ADD_PRODUCT_MODAL.MAX_BUY_QUANTITY_PLACEHOLDER
              }
            />
            {errors.maxBuyQuantity && (
              <span className="errorText">{errors.maxBuyQuantity}</span>
            )}
          </div>
        </div>

        <div className="editProductModalSubmitButtonContainer">
          <button className="editProductModalSubmitButton" type="submit">
            {window.LABELS.EDIT_PRODUCT_MODAL.EDIT_PRODUCT_BTN_TEXT}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProductModal;
