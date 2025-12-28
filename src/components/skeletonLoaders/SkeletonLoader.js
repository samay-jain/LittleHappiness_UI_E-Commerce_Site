import React from "react";
import "./SkeletonLoader.css";

const SkeletonLoader = () => {
  return (
    <div className="skeletonCardParent">
      <div className="skeletonCardColumn">
        <div className="skeletonCardImage skeleton"></div>
        <div className="skeletonCardTitle skeleton"></div>
        <div className="skeletonCardBrand skeleton"></div>
        <div className="skeletonCardDescription skeleton"></div>
        <div className="skeletonCardPrice skeleton"></div>
        <div className="skeletonCardBtnContainer">
          <div className="skeletonCardAddToCartBtn skeleton"></div>
          <div className="skeletonCardAddToCartBtn skeleton"></div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonLoader;
