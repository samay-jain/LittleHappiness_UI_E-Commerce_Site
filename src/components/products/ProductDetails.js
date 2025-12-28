import React, { useState, useEffect } from "react";
import "./ProductDetails.css";
import Constants, { Alerts } from "../utils/Constants";
import Notification from './../utils/Notification';
import Route from "../utils/Routes";
import ReviewCard from "../Cards/ReviewCard";
import { Star, StarHalf } from 'lucide-react';
import ReviewModal from "../common/ReviewModal";
import { useLocation, useNavigate } from "react-router-dom";
import { addItemToCart, checkIfItemAlreadyPresentInCart, checkIfUserIsLoggedIn, fetchTotalCartQuantity } from "../utils/CartOperations";
import { useDispatch } from "react-redux";
export default function ProductDetails() {

  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state.product;

  const [averageRating, setAverageRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);

  const [selectedReview, setSelectedReview] = useState(null);

  const [isAddingOrBuying, setIsAddingOrBuying] = useState(false);

  useEffect(() => {
    let totalRating = 0;
    let reviewCount = 0;

    product.productAgeColorImages.forEach((variant) => {
      variant.reviews.forEach((review) => {
        totalRating += review.rating;
        reviewCount++;
      });
    });

    if(reviewCount > 0) {
      setAverageRating(totalRating / reviewCount);
      setTotalReviews(reviewCount);
    }
  }, [product]);


  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5 ? 1 : 0;
    const emptyStars = 5 - fullStars - halfStar;
  
    const stars = [];
    const starColor = window.LABELS.PRODUCT_DETAILS.STAR_COLOR_PINK;
  
    for(let i = 0; i < fullStars; i++) {
      stars.push(<Star key={`full-${i}`} color={starColor} />);
    }
    if(halfStar) {
      stars.push(<StarHalf key="half" color={starColor} />);
    }
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} color={window.LABELS.PRODUCT_DETAILS.STAR_COLOR_GREY} />);
    }
    return stars;
  };

  const sizes = [
    ...new Set(
      product.productAgeColorImages.map((variant) => variant.age.ageGroup)
    ),
  ];
  const colors = [
    ...new Set(
      product.productAgeColorImages.map((variant) => variant.colors.color)
    ),
  ];

  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [isVariantAvailable, setIsVariantAvailable] = useState(false);
  const [variantPrice, setVariantPrice] = useState(product.price);
  const [selectedVariantId, setSelectedVariantId] = useState(null);
  const [variantImage, setVariantImage] = useState(`data:image/png;base64,${product.productAgeColorImages[0].image?.image}`);

  useEffect(() => {
    if(product.productAgeColorImages.length > 0) {
      const firstVariant = product.productAgeColorImages[0];
      setSelectedSize(firstVariant.age.ageGroup);
      setSelectedColor(firstVariant.colors.color);
      setVariantPrice(firstVariant.price);
      setSelectedVariantId(firstVariant.id);
      setIsVariantAvailable(firstVariant.quantity > 0);
    }
  }, [product.productAgeColorImages]);

  const checkVariantAvailability = (size, color) => {
    const matchingVariant = product.productAgeColorImages.find(
      (variant) =>
        variant.age.ageGroup === size &&
        variant.colors.color === color &&
        variant.quantity > 0
    );

    if(matchingVariant) {
      setVariantPrice(matchingVariant?.price);
      setSelectedVariantId(matchingVariant.id);
      setIsVariantAvailable(true);
      setVariantImage(`data:image/png;base64,${matchingVariant?.image.image}`);
    } 
    else 
    {
      setVariantPrice(product.productAgeColorImages[0].price);
      setSelectedVariantId(null);
      setIsVariantAvailable(false);
    }
  };

  const handleSizeSelection = (size) => {
    setSelectedSize(size);
    if(selectedColor) 
      checkVariantAvailability(size, selectedColor);
  };

  const handleColorSelection = (color) => {
    setSelectedColor(color);
    if(selectedSize) 
      checkVariantAvailability(selectedSize, color);
  };


  const checkIfSizeAndVarientIsSelected = () => {
    if(!selectedSize || !selectedColor) {
      Notification(Constants.MESSAGE.WARNING, Alerts.SELECT_AGE_AND_COLOR);
      return false;
    }
    if(isVariantAvailable===false) {
      Notification(Constants.MESSAGE.WARNING, Alerts.SELECTED_COMBINATION_UNAVAILABLE);
      return false;
    }
  }


  const dispatch = useDispatch();
  const handleAddToCart = async () => {
    checkIfUserIsLoggedIn(navigate)
    checkIfSizeAndVarientIsSelected();

    const isItemAlreadyAdded = await checkIfItemAlreadyPresentInCart(selectedVariantId)
    if(isItemAlreadyAdded===true)
    {
      navigate(Route.CART_PAGE);
    }
    else{
      await addItemToCart(selectedVariantId, product);
      fetchTotalCartQuantity(dispatch);
    }
    setIsAddingOrBuying(false);
  };

  const handleBuyNow = async() => {
    checkIfUserIsLoggedIn(navigate);
    checkIfSizeAndVarientIsSelected();
    const isItemAlreadyAdded = await checkIfItemAlreadyPresentInCart(selectedVariantId)
    
    if(isItemAlreadyAdded===true)
      navigate(Route.CART_PAGE);
    else
    {
      await addItemToCart(selectedVariantId, product);
      navigate(Route.CART_PAGE);
    }
    setIsAddingOrBuying(false);
  }

  const handleSelectImageAndVariant = (imageURL, productItem) => {
    setVariantImage(imageURL);
    setSelectedVariantId(productItem.id);
    setSelectedSize(productItem.age.ageGroup);
    setSelectedColor(productItem.colors.color);
    const isVariantAvailable = productItem.quantity > 0;
    setIsVariantAvailable(isVariantAvailable);
    setVariantPrice(productItem.price);
  };

  return (
    <div className="productDetailsContainer">
      <Notification/>
      <div className="productDetailsWrapper">
        <div className="productDetailsAllImagesContainer">
          {product.productAgeColorImages.map((productItem, index) => (
            <img 
              key={index}
              className="productDetailsMiniImages" 
              alt="productImage" 
              src={`data:image/png;base64,${productItem.image?.image}`} 
              onClick={() => handleSelectImageAndVariant(`data:image/png;base64,${productItem.image?.image}`, productItem)} 
            />
          ))}
        </div>

        <div className="productDetailsImageContainer">
          <img
            src={variantImage}
            alt={product.name}
            className="productDetailsImage"
          />
        </div>

        <div className="productDetailsInfoContainer">
          <h1 className="productDetailsTitle">{product.name}</h1>
          <pre className="productDetailsDescription">{product.description}</pre>

          <div className="productDetailsRow">
            <div className="productDetailsDetail">
              <strong>{window.LABELS.PRODUCT_DETAILS.PRICE_HEADING} </strong>
              <span>{window.LABELS.PRODUCT_CARD.RUPEE_SYMBOL}{variantPrice?.toFixed(2)}</span>
            </div>
            <div className="productDetailsDetail">
              <strong>{window.LABELS.PRODUCT_DETAILS.BRAND_HEADING} </strong>
              <span>{product.brand}</span>
            </div>
            <div className="productDetailsDetail">
              <strong>{window.LABELS.PRODUCT_DETAILS.GENDER_HEADING} </strong>
              <span>{product.gender}</span>
            </div>
            <div className="productDetailsDetail">
              <strong>{window.LABELS.PRODUCT_DETAILS.CATEGORIES_HEADING} </strong>
              <span>
                {product.categories
                  ? product.categories.map((cat) => cat.name).join(", ")
                  : window.LABELS.PRODUCT_DETAILS.NA_HEADING}
              </span>
            </div>
          </div>

          <div className="productDetailsSizes">
            <strong>{window.LABELS.PRODUCT_DETAILS.SIZES_HEADING} </strong>
            <div className="sizeOptions">
              {sizes.map((size, index) => (
                <div
                  key={index}
                  className={`sizeBlock ${selectedSize === size ? "selected" : ""}`}
                  onClick={() => handleSizeSelection(size)}
                >
                  {size + window.LABELS.PRODUCT_DETAILS.YEARS_HEADING}
                </div>
              ))}
            </div>
          </div>

          <div className="productDetailsColors">
            <strong>{window.LABELS.PRODUCT_DETAILS.COLORS_HEADING} </strong>
            <div className="colorOptions">
              {colors.map((color, index) => (
                <div
                  key={index}
                  className={`colorBlock ${selectedColor === color ? "selected" : ""}`}
                  style={{ backgroundColor: color }}
                  onClick={() => handleColorSelection(color)}
                  title={color}
                />
              ))}
            </div>
          </div>

          {selectedSize && selectedColor && (
            <div className="productDetailsAvailability">
              {isVariantAvailable ? (
                <span className="available">{window.LABELS.PRODUCT_DETAILS.VARIANT_IS_AVAILABLE}</span>
              ) : (
                <span className="notAvailable">{window.LABELS.PRODUCT_DETAILS.VARIANT_IS_UNAVAILABLE}</span>
              )}
            </div>
          )}

          <div className="productDetailsBuyButtonContainer">
            <button
              className="productDetailsAddToCartButton"
              onClick={()=>{
                setIsAddingOrBuying(true);
                handleAddToCart();
              }}
              disabled={!isVariantAvailable || isAddingOrBuying}
            >
              {window.LABELS.PRODUCT_CARD.ADD_TO_CART}
            </button>
            <button className="productDetailsBuyNowButton" onClick={()=>{
              setIsAddingOrBuying(true);
              handleBuyNow();
            }} disabled={!isVariantAvailable || isAddingOrBuying}>{window.LABELS.PRODUCT_CARD.BUY}</button>
          </div>
        </div>
      </div>

      <div className="productReviewContainer">
        <h2 className="reviewTitle">{window.LABELS.PRODUCT_DETAILS.CUSTOMER_REVIEWS_HEADING}</h2>

        <div className="productRatingContainer">
            
            <div className="productRatingStars">
              <strong>{window.LABELS.PRODUCT_DETAILS.OVERALL_RATING_HEADING} &nbsp;</strong>
              {renderStars(averageRating)}
            </div>
            <span>{averageRating.toFixed(1)} ({totalReviews} {window.LABELS.PRODUCT_DETAILS.REVIEWS})</span>
        </div>

        


        <div className="carousel-container">
          <div className="carousel">
            {product.productAgeColorImages.map((productAgeColorImage, index) => 
              productAgeColorImage.reviews.map((review, index) => (
                <div key={index} className="carousel-item">
                  <img
                    onClick={() => setSelectedReview(review)}
                    className="reviewListImages"
                    src={`data:image/png;base64,${review.images.image}`}
                    alt="reviewImage"
                  />
                </div>
              ))
            )}
          </div>
          {selectedReview && <ReviewModal review={selectedReview} setSelectedReview={setSelectedReview}/>}
        </div>

        <div className="reviewList">
          {product.productAgeColorImages.map((productAgeColorImage) =>
            productAgeColorImage.reviews.map((review, index) => {
              if(index<5)
                return <ReviewCard key={index} review={review} />
              else
                return "";
            })
          )}
        </div>
      </div>
    </div>
  );
}
