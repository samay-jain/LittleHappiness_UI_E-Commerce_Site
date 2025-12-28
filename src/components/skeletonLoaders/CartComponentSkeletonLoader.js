import React from "react";
import "./CartComponentSkeletonLoader.css"

const CartComponentSkeleton = () => {
    return (
      <div className="cartComponentSkeletonContainer">
        <div className="cartComponentSkeletonHeader">
          <div className="cartComponentSkeletonTitle"></div>
          <div className="cartComponentSkeletonItemCount"></div>
        </div>
        
        <div className="cartComponentSkeletonContent">
          <div className="cartComponentSkeletonItems">
            <div className="cartComponentSkeletonSelectedAddress"></div>
            
            {[...Array(3)].map((_, index) => (
              <div key={index} className="cartComponentSkeletonItem">
                <div className="cartComponentSkeletonItemImage"></div>
                <div className="cartComponentSkeletonItemDetails">
                  <div className="cartComponentSkeletonItemName"></div>
                  <div className="cartComponentSkeletonSizeAndColorDiv">
                    <div className="cartComponentSkeletonItemSize"></div>
                    <div className="cartComponentSkeletonItemColor"></div>
                  </div>
                  <div className="cartComponentSkeletonQuantityAndDeleteBtn">
                    <div className="cartComponentSkeletonItemQuantity"></div>
                    <div className="cartComponentSkeletonItemRemove"></div>
                  </div>
                  <div className="cartComponentSkeletonItemPrice"></div>
                </div>
              </div>
            ))}
          </div>
  
          <div className="cartComponentSkeletonRightCard">
            <div className="cartComponentSkeletonPriceSummary">
              <div className="cartComponentSkeletonPriceSummaryTitle"></div>
              {[...Array(4)].map((_, index) => (
                <div key={index} className="cartComponentSkeletonPriceSummaryItem"></div>
              ))}
              <div className="cartComponentSkeletonPriceSummaryTotal"></div>
              <div className="cartComponentSkeletonCheckoutButton"></div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  export default CartComponentSkeleton;
  