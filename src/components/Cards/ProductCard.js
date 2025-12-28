import React, { useState, useEffect } from "react";
import "./ProductCard.css";
import Route from "../utils/Routes";
import Constants, { Alerts } from "../utils/Constants";
import Notification from "../utils/Notification";
import { useNavigate } from "react-router-dom";
import { addItemToCart, checkIfItemAlreadyPresentInCart, checkIfUserIsLoggedIn, fetchTotalCartQuantity } from "../utils/CartOperations";
import { useDispatch } from "react-redux";
export default function ProductCard(props) {

  const navigate = useNavigate();

  const product = props.product;

  const [showVariantSelector, setShowVariantSelector] = useState(false);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [variantImage, setVariantImage] = useState(props.imageURL); 

  const [isAddingOrBuying, setIsAddingOrBuying] = useState(false);
  

  const sizes = [...new Set(product.productAgeColorImages.map((variant) => variant.age.ageGroup))];
  const colors = [...new Set(product.productAgeColorImages.map((variant) => variant.colors.color))];

  useEffect(() => {
    if(selectedVariant) 
      setVariantImage(`data:image/png;base64,${selectedVariant.image.image}`);
    else 
      setVariantImage(props.imageURL); 
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedVariant]);


  const setProductToViewDetails = () => {
    navigate(Route.PRODUCT_DETAILS_PAGE, {state:{product: product}});
  };

  const handleVariantSelection = (e, size, color) => {
    e.stopPropagation();
    setSelectedSize(size);
    setSelectedColor(color);

    const variant = product.productAgeColorImages.find(
      (v) => v.age.ageGroup === size && v.colors.color === color && v.quantity > 0
    );
    setSelectedVariant(variant ? variant : null); 
  };

  const checkIfSizeAndVarientIsSelected = () => {
    if(!selectedSize || !selectedColor) {
      Notification(Constants.MESSAGE.WARNING, Alerts.SELECT_AGE_AND_COLOR);
      return false;
    }
    if(!selectedVariant) {
      Notification(Constants.MESSAGE.WARNING, Alerts.SELECTED_COMBINATION_UNAVAILABLE);
      return false;
    }
    return true;
  }

  const dispatch = useDispatch();
  const handleAddToCart = async (e) => {
    e.stopPropagation();

    checkIfUserIsLoggedIn(navigate);
    const shouldProceed = checkIfSizeAndVarientIsSelected();

    if(shouldProceed) 
    {
      const isItemAlreadyAdded = await checkIfItemAlreadyPresentInCart(selectedVariant)
      if(isItemAlreadyAdded===true)
      {
        navigate(Route.CART_PAGE);
      }
      else{
        await addItemToCart(selectedVariant, product);
        fetchTotalCartQuantity(dispatch);
      }
    }
    setIsAddingOrBuying(false);
  };

  const handleBuyNow = async(e) => {
    e.stopPropagation();
    checkIfUserIsLoggedIn(navigate);
    const shouldProceed = checkIfSizeAndVarientIsSelected();

    if(shouldProceed) 
    {
      const isItemAlreadyAdded = await checkIfItemAlreadyPresentInCart(selectedVariant)
      if(isItemAlreadyAdded===true)
      {
        navigate(Route.CART_PAGE);
      }
      else{
          await addItemToCart(selectedVariant, product);
          navigate(Route.CART_PAGE);
      }
    }
    setIsAddingOrBuying(false);
  }

  return (
    <div 
      className="productCardParent"
      onClick={setProductToViewDetails}
      onMouseLeave={() => setShowVariantSelector(false)}
    >
      <div className="productCardColumn">
        <div className="productCardImage">
          <img src={variantImage} alt="productImage" />
        </div>
        <div className="productCardTitle productCardDetails">
          {product.name.length > 30 ? product.name.substring(0, 30) + "..." : product.name}
        </div>
        <div className="productCardBrand productCardDetails">{product.brand}</div>
        <div className="productCardDescription productCardDetails">
          {product.description.length > 20 ? product.description.substring(0, 20) + "..." : product.description}
        </div>
        <div className="productCardPrice productCardDetails">{window.LABELS.PRODUCT_CARD.RUPEE_SYMBOL}{selectedVariant ? selectedVariant?.price : product?.productAgeColorImages[0]?.price}/-</div>

        <div className="productCardBtnsContainer">
          <button 
            className="productCardAddToCartBtn"
            onMouseEnter={() => setShowVariantSelector(true)}
            onClick={(e)=>{
                setIsAddingOrBuying(true);
                handleAddToCart(e);
              }}
              disabled={isAddingOrBuying}
          >
            {window.LABELS.PRODUCT_CARD.ADD_TO_CART}
          </button>
          <button 
            className="productCardBuyNowBtn"
            onMouseEnter={() => setShowVariantSelector(true)}
            onClick={(e)=>{
              setIsAddingOrBuying(true);
              handleBuyNow(e);
            }} disabled={isAddingOrBuying}
          >
            {window.LABELS.PRODUCT_CARD.BUY}
          </button>
        </div>

        {showVariantSelector && (
            <div 
                className="productCardVariantSelector"
                onMouseEnter={() => setShowVariantSelector(true)}
                onMouseLeave={() => setShowVariantSelector(false)}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="productCardSizeOptions">
                {sizes.map((size, index) => (
                    <div
                    key={index}
                    className={`productCardSizeBlock ${selectedSize === size ? "selected" : ""}`}
                    onClick={(e) => handleVariantSelection(e, size, selectedColor)}
                    >
                    {size} {window.LABELS.PRODUCT_CARD.YEARS}
                    </div>
                ))}
                </div>
                <div className="productCardColorOptions">
                {colors.map((color, index) => (
                    <div
                    key={index}
                    className={`productCardColorBlock ${selectedColor === color ? "selected" : ""}`}
                    style={{ backgroundColor: color }}
                    onClick={(e) => handleVariantSelection(e, selectedSize, color)}
                    title={color}
                    />
                ))}
                </div>
            </div>
            )}
      </div>
    </div>
  );
}
