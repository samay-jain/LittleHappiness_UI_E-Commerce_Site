import React from "react";
import "./ProductVariantListModal.css";
import deleteIcon from "../../../images/bin.png";
import { deleteRequest, generateHeaders } from "../../utils/ApiHelper";
import { ENDPOINTS } from "../../config/Endpoints";
import Constants from "../../utils/Constants";
import Notification from "../../utils/Notification";
import { deleteWarningAlert } from "../../utils/SentAlert";

export default function ProductVariantListModal(props) {
  const productVariants = props?.productVariants?.productAgeColorImages;

  const closeModal = () => {
    props.setSelectedProduct(null);
    props.setSelectedProductVariant(null);
    props.setAddNewProductVariant(false);
  };

  const deleteProductVariant = async (variantId) => {
    await deleteRequest(
      `${ENDPOINTS.PRODUCT_AGE_COLOR_IMAGE.DELETE_PRODUCT_VARIANT}?productAgeColorImageId=${variantId}`,
      generateHeaders(sessionStorage.getItem(Constants.TOKEN))
    );

    closeModal();
    props.getAllProducts();
  };

  return (
    <div className="productVariantListModalParentContainer">
      <Notification />
      <div className="productVariantListModalRealCloseModalContainer">
        <h3 className="productVariantListModalCloseModal" onClick={closeModal}>
          {window.LABELS.COMMONLY_USED.CLOSE_WINDOW_CROSS_SYMBOL}
        </h3>
      </div>

      <div className="productVariantListModalCloseModalContainer">
        <h3>{window.LABELS.PRODUCT_VARIANT_LIST_MODAL.HEADING_TEXT}</h3>
        <button
          className="productVariantListModalCloseAddNewVariantBtn"
          onClick={() => props.setAddNewProductVariant(true)}
        >
          {window.LABELS.PRODUCT_VARIANT_LIST_MODAL.ADD_NEW_VARIANT_BTN_TEXT}
        </button>
      </div>
      {productVariants?.map((variant, index) => (
        <div
          key={index}
          className="productVariantListContainer"
          onClick={() => props.setSelectedProductVariant(variant)}
        >
          <img
            className="productVariantListModalImage"
            src={`data:image/png;base64,${variant.image.image}`}
            alt="imageOfProduct"
          />
          <div className="productVariantListDataContainer">
            <div className="productVariantListRow">
              <p>
                {window.LABELS.PRODUCT_VARIANT_LIST_MODAL.AGE_TEXT}&nbsp;
                {variant.age.ageGroup}
              </p>
              <p>
                {window.LABELS.PRODUCT_VARIANT_LIST_MODAL.COLOR_TEXT}&nbsp;
                {variant.colors.color}
              </p>
            </div>
            <div className="productVariantListRow">
              <p>
                {window.LABELS.PRODUCT_VARIANT_LIST_MODAL.PRICE_TEXT}&nbsp;
                {window.LABELS.PRODUCT_CARD.RUPEE_SYMBOL}
                {variant.price}
              </p>
              <p>
                {
                  window.LABELS.PRODUCT_VARIANT_LIST_MODAL
                    .AVAILABLE_QUANTITY_TEXT
                }
                &nbsp;{variant.quantity}
              </p>
            </div>
          </div>
          <div className="productVariantDeleteIconDiv">
            <img
              src={deleteIcon}
              alt="BinImage"
              className="retailerProductListItemRemove"
              onClick={(e) => {
                e.stopPropagation();
                deleteWarningAlert(deleteProductVariant, variant.id);
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
