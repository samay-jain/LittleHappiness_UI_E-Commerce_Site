import React, { useState, useEffect, useRef } from "react";
import "./CartComponent.css";
import Constants from "../utils/Constants";
import binImage from "../../images/bin.png";
import Notification from "../utils/Notification";
import {
  showNormalAlert,
  deleteWarningAlert,
  fancyAlert,
} from "../utils/SentAlert";
import PaymentGateway from "../payment/PaymentGateway";
import {
  deleteRequest,
  generateHeaders,
  getRequest,
  postRequest,
  putRequest,
} from "../utils/ApiHelper";
import emptyCart from "../../images/empty-cart.png";
import AddressListModal from "../address/AddressListModal";
import { ENDPOINTS } from "../config/Endpoints";
import CartComponentSkeleton from "../skeletonLoaders/CartComponentSkeletonLoader";
import { useDispatch, useSelector } from "react-redux";
import { setTotalCartQuantity } from "../redux/actions";

const CartComponent = () => {
  const [cartItems, setCartItems] = useState(null);

  const [cartTotal, setCartTotal] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);
  const [cgst, setCgst] = useState(0);
  const [sgst, setSgst] = useState(0);
  const [itemDiscount] = useState(0);
  const [gstCollapseOpen, setGstCollapseOpen] = useState(false);

  const [showAddressModal, setShowAddressModal] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);

  const [showPaymentGateway, setShowPaymentGateway] = useState(false);
  const [paymentGatewayTransactionId, setPaymentGatewayTransactionId] =
    useState(null);
  const [paymentStatus, setPaymentStatus] = useState(null);

  const [disableCheckoutBtn, setDisableCheckoutBtn] = useState(false);

  useEffect(() => {
    if (!cartItems) fetchCartItems();
  }, [cartItems]);

  const fetchCartItems = async () => {
    const response = await getRequest(
      ENDPOINTS.CARTITEMS.GET_ALL_BY_USER,
      generateHeaders(sessionStorage.getItem(Constants.TOKEN))
    );

    if (response?.success === true) setCartItems(response.data);
    else Notification(Constants.MESSAGE.ERROR, Constants.CART_ITEM_FETCH_FAIL);
  };

  useEffect(() => {
    const total = cartItems
      ? cartItems.reduce(
          (total, item) =>
            total + item.productAgeColorImage.price * item.orderQuantity,
          0
        )
      : 0;

    const cgstTax = cartItems
      ? cartItems.reduce((gst, item) => {
          const price = item.productAgeColorImage.price;
          if (price > 999) {
            gst +=
              ((price * item.orderQuantity) / 100) *
              Constants.GST.CGST_ABOVE_1000;
          } else {
            gst +=
              ((price * item.orderQuantity) / 100) *
              Constants.GST.CGST_BELOW_1000;
          }
          return gst;
        }, 0)
      : 0;

    const sgstTax = cgstTax;
    setCartTotal(total.toFixed(2));
    setCgst(cgstTax.toFixed(2));
    setSgst(sgstTax.toFixed(2));

    const totalAmountToBePaid = total + Constants.PLATFORM_FEES + cgstTax * 2;
    setTotalAmount(totalAmountToBePaid.toFixed(2));
  }, [cartItems]);

  const updateTimeoutRef = useRef(null);

  const handleQuantityChange = (id, change) => {
    setCartItems((prevItems) =>
      prevItems.map((item) => {
        if (item.id === id) {
          const updatedQuantity = item.orderQuantity + change;
          const { maxBuyQuantity, minBuyQuantity } =
            item.productAgeColorImage.product;
          const stockQuantity = item.productAgeColorImage.quantity;

          if (updatedQuantity < minBuyQuantity) {
            showNormalAlert(
              Constants.MESSAGE.INFO,
              Constants.MESSAGE.INFO,
              `The minimum buy quantity is ${minBuyQuantity}`
            );
            return item;
          }

          if (updatedQuantity > maxBuyQuantity) {
            showNormalAlert(
              Constants.MESSAGE.INFO,
              Constants.MESSAGE.INFO,
              `The maximum buy quantity is ${maxBuyQuantity}`
            );
            return item;
          }

          if (updatedQuantity > stockQuantity) {
            showNormalAlert(
              Constants.MESSAGE.INFO,
              Constants.MESSAGE.INFO,
              `Only ${stockQuantity} items of this product are available in stock.`
            );
            return item;
          }
          const updatedItem = { ...item, orderQuantity: updatedQuantity };
          const updatedCartItems = prevItems.map((i) =>
            i.id === id ? updatedItem : i
          );

          setCartItems(updatedCartItems);

          if (updateTimeoutRef.current) {
            clearTimeout(updateTimeoutRef.current);
          }

          updateTimeoutRef.current = setTimeout(() => {
            updateQuantity(id, updatedQuantity);
          }, 500);

          return updatedItem;
        }
        return item;
      })
    );
  };

  const updateQuantity = async (itemId, newQuantity) => {
    const requestBody = {
      id: itemId,
      orderQuantity: newQuantity,
      cart: null,
      productAgeColorImage: {
        id: cartItems.find((item) => item.id === itemId).productAgeColorImage
          .id,
      },
    };

    const response = await putRequest(
      ENDPOINTS.CARTITEMS.EDIT,
      requestBody,
      generateHeaders(sessionStorage.getItem(Constants.TOKEN))
    );

    if (response?.success === false) {
      Notification(
        Constants.MESSAGE.ERROR,
        Constants.CART.ITEM_QUANTITY_CHANGE_FAIL
      );
    } else {
      fetchCartItems();
    }
  };

  const handleRemoveItem = async (itemId) => {
    const response = await deleteRequest(
      `${ENDPOINTS.CARTITEMS.DELETE}?cartItemId=${itemId}`,
      generateHeaders(sessionStorage.getItem(Constants.TOKEN))
    );

    if (response?.success === true) {
      setCartItems((prevItems) =>
        prevItems.filter((item) => item.id !== itemId)
      );
      fetchCartItems();
    } else
      Notification(Constants.MESSAGE.ERROR, Constants.CART.ITEM_REMOVE_FAIL);
  };

  const toggleGstCollapse = () => {
    setGstCollapseOpen((prev) => !prev);
  };

  const removeCartItems = async () => {
    const response = await deleteRequest(
      ENDPOINTS.CARTITEMS.DELETE_ALL_BY_CARTID,
      generateHeaders(sessionStorage.getItem(Constants.TOKEN))
    );
    if (response?.success === true) setCartItems([]);
    else Notification(Constants.MESSAGE.ERROR, Constants.ITEM_REMOVE_FAIL);
  };

  const reduceProductQuantityInInventory = async () => {
    const requestBody = cartItems.map((item) => {
      return {
        productAgeColorImageId: item.productAgeColorImage.id,
        changedQuantity: item.orderQuantity,
      };
    });
    await putRequest(
      ENDPOINTS.PRODUCT_AGE_COLOR_IMAGE.EDIT_QUANTITY,
      requestBody,
      generateHeaders(sessionStorage.getItem(Constants.TOKEN))
    );
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (cartItems === null || JSON.stringify(cartItems) === "[]") {
      showNormalAlert(
        Constants.MESSAGE.WARNING,
        Constants.MESSAGE.WARNING,
        Constants.CART.PLEASE_ADD_ITEMS_TO_CART
      );
      return;
    }
    if (selectedAddress === null) {
      showNormalAlert(
        Constants.MESSAGE.WARNING,
        Constants.MESSAGE.WARNING,
        Constants.CART.DELIVERY_ADDRESS_NOT_SELECTED
      );
      setShowAddressModal(true);
      return;
    }
    setShowPaymentGateway(true);
  };

  useEffect(() => {
    const placeMyOrder = async () => {
      const orderProducts = cartItems.map((item) => {
        return {
          productAgeColorImage: item.productAgeColorImage,
          orderQuantity: item.orderQuantity,
        };
      });

      const orderObject = {
        totalAmount: totalAmount,
        user: null,
        transactions: [
          {
            transactionId: paymentGatewayTransactionId,
            modeOfPayment: "Online",
            transactionType: "User purchase",
            amount: totalAmount,
          },
        ],
        address: {
          id: selectedAddress.id,
        },
        orderProducts: orderProducts,
        invoice: {
          totalItemPrice: cartTotal,
          itemDiscount: itemDiscount,
          platformFees: Constants.PLATFORM_FEES,
          cgst: cgst,
          sgst: sgst,
          totalAmountPaid: totalAmount,
        },
      };

      const response = await postRequest(
        ENDPOINTS.ORDER.CREATE,
        orderObject,
        generateHeaders(sessionStorage.getItem(Constants.TOKEN))
      );

      if (response?.success === true) {
        fancyAlert(
          Constants.MESSAGE.SUCCESS,
          Constants.ORDER.ORDER_PLACED_SUCCESS
        );
        await reduceProductQuantityInInventory();
        await removeCartItems();
        setShowPaymentGateway(false);

        const emailResponse = await postRequest(
          ENDPOINTS.EMAIL.SENT,
          response.data,
          generateHeaders(sessionStorage.getItem(Constants.TOKEN))
        );
        if (emailResponse?.success === true)
          Notification(
            Constants.MESSAGE.SUCCESS,
            Constants.ORDER.ORDER_CONFIRMATION_EMAIL_SUCCESS
          );
        else
          Notification(
            Constants.MESSAGE.ERROR,
            Constants.ORDER.ORDER_CONFIRMATION_EMAIL_FAIL
          );
      } else
        Notification(
          Constants.MESSAGE.ERROR,
          Constants.ORDER.ORDER_PLACED_FAIL
        );
    };

    if (paymentGatewayTransactionId && paymentStatus) {
      placeMyOrder();
      setShowPaymentGateway(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paymentGatewayTransactionId]);

  useEffect(() => {
    if (paymentStatus === false) {
      Notification(Constants.MESSAGE.ERROR, Constants.ORDER.ORDER_PLACED_FAIL);
    }
  }, [paymentStatus]);

  const handleSelectDeliveryAddress = () => {
    setShowAddressModal(true);
  };

  const dispatch = useDispatch();
  const totalCartQuantity =
    cartItems && cartItems.length > 0
      ? cartItems.reduce((total, item) => total + item.orderQuantity, 0)
      : 0;
  const totalCartItemQuantity = useSelector(
    (state) => state.cart.totalCartItemQuantity
  );
  if (totalCartItemQuantity !== totalCartQuantity)
    dispatch(setTotalCartQuantity(totalCartQuantity));

  return cartItems === null ? (
    <CartComponentSkeleton />
  ) : (
    <div className="cartComponentContainer">
      <Notification />

      {showAddressModal && (
        <AddressListModal
          setShowAddressModal={setShowAddressModal}
          setSelectedAddress={setSelectedAddress}
        />
      )}

      <span className="cartComponentContainerSpan">
        <h1 className="cartComponentTitle">
          {window.LABELS.CART_COMPONENT.CART}{" "}
        </h1>
        <p>
          {totalCartQuantity} {window.LABELS.CART_COMPONENT.ITEMS}
        </p>
      </span>

      {(cartItems === null || cartItems.length === 0) && (
        <div className="cartComponentEmptyCartContainer">
          <h1>{window.LABELS.CART_COMPONENT.EMPTY_CART_HEADING}</h1>
          <img
            className="cartComponentEmptyCart"
            src={emptyCart}
            alt="emptyCartImage"
          />
        </div>
      )}

      {showPaymentGateway && (
        <PaymentGateway
          setPaymentGatewayTransactionId={setPaymentGatewayTransactionId}
          setShowPaymentGateway={setShowPaymentGateway}
          setPaymentStatus={setPaymentStatus}
          setDisableCheckoutBtn={setDisableCheckoutBtn}
        />
      )}

      {cartItems !== null && cartItems.length > 0 && (
        <div className="cartComponentContent">
          <div className="cartComponentItems">
            <div className="cartComponentSelectedAddress">
              {selectedAddress && (
                <p>
                  {
                    window.LABELS.CART_COMPONENT
                      .ITEMS_WILL_BE_DELIVERED_TO_ADDRESS
                  }{" "}
                  &nbsp;
                  <strong>
                    {selectedAddress.address}, {selectedAddress.landMark},{" "}
                    {selectedAddress.city}, {selectedAddress.state},{" "}
                    {selectedAddress.pincode}, {selectedAddress.mobileNo}
                  </strong>
                </p>
              )}
              <button
                className="cartComponentSelectDeliveryAddress"
                onClick={handleSelectDeliveryAddress}
              >
                {selectedAddress
                  ? window.LABELS.CART_COMPONENT.CHANGE_ADDRESS_BTN_HEADING
                  : window.LABELS.CART_COMPONENT
                      .SELECT_DELIVERY_ADDRESS_BTN_HEADING}
              </button>
            </div>

            {cartItems.map((item) => (
              <div key={item.id} className="cartComponentItem">
                <div className="cartComponentItemDetails">
                  <img
                    src={`data:image/png;base64,${item.productAgeColorImage.image.image}`}
                    alt="Product Thumbnail"
                    className="cartComponentItemImage"
                  />
                  <div className="cartComponentItemInfo">
                    <h2 className="cartComponentItemName">
                      {item.productAgeColorImage.product.name}
                    </h2>
                    <div className="cartComponentSizeAndColorDiv">
                      <p className="cartComponentItemSize">
                        {window.LABELS.CART_COMPONENT.SIZE_AGE_FIELD_NAME}{" "}
                        {item.productAgeColorImage.age.ageGroup}{" "}
                        {window.LABELS.CART_COMPONENT.YEARS}
                      </p>
                      <p className="cartComponentItemColor">
                        {window.LABELS.CART_COMPONENT.COLOR_FIELD_NAME}{" "}
                        {item.productAgeColorImage.colors.color}
                      </p>
                    </div>
                    <div className="cartComponentQuantityAndDeleteBtn">
                      <div className="cartComponentItemQuantity">
                        <button
                          onClick={() => handleQuantityChange(item.id, -1)}
                          className="quantityButton"
                          disabled={item.orderQuantity <= 1}
                        >
                          {window.LABELS.CART_COMPONENT.MINUS_SYMBOL}
                        </button>
                        <span>{item.orderQuantity}</span>
                        <button
                          onClick={() => handleQuantityChange(item.id, 1)}
                          className="quantityButton"
                        >
                          {window.LABELS.CART_COMPONENT.PLUS_SYMBOL}
                        </button>
                      </div>
                      <img
                        src={binImage}
                        alt="BinImage"
                        className="cartComponentItemRemove"
                        onClick={() =>
                          deleteWarningAlert(handleRemoveItem, item.id)
                        }
                      />
                    </div>
                    <p className="cartComponentItemPrice">
                      <strong>
                        {window.LABELS.PRODUCT_CARD.RUPEE_SYMBOL}
                        {item.productAgeColorImage.price.toFixed(2)}/-
                      </strong>
                      &nbsp; {window.LABELS.CART_COMPONENT.PER_ITEM}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="cartComponentRightCard">
            <div className="cartComponentPriceSummary">
              <h2 className="cartComponentPriceSummaryTitle">
                {window.LABELS.CART_COMPONENT.PRICE_CALCULATION.PRICE_SUMMARY}
              </h2>
              <p className="cartComponentPriceSummaryItem">
                <span>
                  {
                    window.LABELS.CART_COMPONENT.PRICE_CALCULATION
                      .TOTAL_ITEM_PRICE_FIELD
                  }
                </span>{" "}
                <span>
                  {window.LABELS.PRODUCT_CARD.RUPEE_SYMBOL}
                  {cartTotal}
                </span>
              </p>
              <p className="cartComponentPriceSummaryItem cartComponentDiscount">
                <span>
                  {
                    window.LABELS.CART_COMPONENT.PRICE_CALCULATION
                      .ITEM_DISCOUNT_FIELD
                  }
                </span>{" "}
                <span>
                  {
                    window.LABELS.CART_COMPONENT.PRICE_CALCULATION
                      .INITIAL_DISCOUNT_VALUE
                  }
                </span>
              </p>
              <p className="cartComponentPriceSummaryItem">
                <span>
                  {
                    window.LABELS.CART_COMPONENT.PRICE_CALCULATION
                      .SHIPPING_FEE_FIELD
                  }
                </span>{" "}
                <span>
                  {window.LABELS.CART_COMPONENT.PRICE_CALCULATION.SHIPPING_FEES}
                </span>
              </p>
              <p className="cartComponentPriceSummaryItem">
                <span>
                  {
                    window.LABELS.CART_COMPONENT.PRICE_CALCULATION
                      .PLATFORM_FEES_FIELD
                  }
                </span>{" "}
                <span>{Constants.PLATFORM_FEES}</span>
              </p>
              <p
                className="cartComponentPriceSummaryItem"
                onClick={toggleGstCollapse}
              >
                <span>
                  {window.LABELS.CART_COMPONENT.PRICE_CALCULATION.GST_FIELD}
                </span>{" "}
                <span>
                  {window.LABELS.PRODUCT_CARD.RUPEE_SYMBOL}
                  {parseFloat(cgst) + parseFloat(sgst)}
                </span>
              </p>

              {gstCollapseOpen && (
                <div className="gstDetails">
                  <p>
                    {window.LABELS.CART_COMPONENT.PRICE_CALCULATION.CGST_FIELD}
                    {window.LABELS.PRODUCT_CARD.RUPEE_SYMBOL}
                    {cgst}
                  </p>
                  <p>
                    {window.LABELS.CART_COMPONENT.PRICE_CALCULATION.SGST_FIELD}
                    {window.LABELS.PRODUCT_CARD.RUPEE_SYMBOL}
                    {sgst}
                  </p>
                </div>
              )}

              <hr className="cartComponentPriceSummaryDivider" />
              <p className="cartComponentPriceSummaryTotal">
                <span>
                  {window.LABELS.CART_COMPONENT.PRICE_CALCULATION.TOTAL_FIELD}
                </span>{" "}
                <span>
                  {window.LABELS.PRODUCT_CARD.RUPEE_SYMBOL}
                  {totalAmount}
                </span>
              </p>
              <button
                className="cartComponentCheckoutButton"
                onClick={handlePlaceOrder}
                disabled={disableCheckoutBtn}
              >
                {
                  window.LABELS.CART_COMPONENT.PRICE_CALCULATION
                    .PROCEED_TO_CHECKOUT
                }
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartComponent;
