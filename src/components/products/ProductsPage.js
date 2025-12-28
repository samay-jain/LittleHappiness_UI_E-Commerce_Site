import React, { useState, useEffect } from "react";
import ProductCard from "../Cards/ProductCard";
import "./ProductsPage.css";
import FilterSideBar from "../common/FilterSideBar";
import Login from './../login/Login';
import Register from "../register/Register";
import SkeletonLoader from "../skeletonLoaders/SkeletonLoader";
import { generateHeaders, getRequest } from "../utils/ApiHelper";
import Notification from "../utils/Notification";
import { ENDPOINTS } from "../config/Endpoints";
import Constants from "../utils/Constants";
import { useLocation } from "react-router-dom";
import Footer from "../common/Footer";

export default function ProductsPage() {
  const location = useLocation();

  const [productsData, setProductsData] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedGender, setSelectedGender] = useState(null);
  const [selectedSortOptions, setSelectedSortOptions] = useState([]);
  const [selectedAge, setSelectedAge] = useState(null);
  const [showLoginPage, setShowLoginPage] = useState(false);
  const [showRegistrationPage, setShowRegistrationPage] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = Constants.PRODUCT.ITEMS_PER_PAGE;


  useEffect(() => {
    if(productsData == null) 
      fetchData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchData = async () => {
    const header = generateHeaders();
    const response = await getRequest(ENDPOINTS.PRODUCT.GET_ALL, header);
    if(response?.success === true)
    {
        setProductsData(response);
    }
    else 
        Notification(Constants.MESSAGE.ERROR, Constants.PRODUCT.PRODUCT_FETCH_ERROR);
};


  const filteredAndSortedProducts = () => {
    let filteredProducts = Array.isArray(productsData?.data) ? [...productsData.data] : [];
    if(selectedCategory && selectedCategory !== "All") {
      filteredProducts = filteredProducts.filter((product) =>
        product.categories.some((category) => category.name === selectedCategory)
      );
    }

    if(selectedGender && selectedGender !== "All") {
      filteredProducts = filteredProducts.filter((product) => product.gender === selectedGender);
    }

    if(selectedAge) {
      filteredProducts = filteredProducts.filter((product) =>
        product.productAgeColorImages.some((productAgeColorImage) => productAgeColorImage.age.ageGroup === selectedAge)
      );
    }

    if(location?.state?.searchKey) {
      const searchKeyLower = location.state.searchKey.toLowerCase();
      filteredProducts = filteredProducts.filter(
        (product) =>
          product.name.toLowerCase().includes(searchKeyLower) ||
          product.description.toLowerCase().includes(searchKeyLower)
      );
    }

    if(selectedSortOptions.length > 0) {
      filteredProducts.sort((a, b) => {
        for(const sortOption of selectedSortOptions) {
          if(sortOption === "price" && a.price !== b.price) {
            return a.price - b.price;
          }
        }
        return 0;
      });
    }
    return filteredProducts;
  };

  const currentPageProducts = () => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredAndSortedProducts().slice(startIndex, endIndex);
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };


  const totalPages = Math.ceil(filteredAndSortedProducts().length / itemsPerPage);

  return (
    <>
      {showLoginPage && <Login setShowLoginPage={setShowLoginPage} setShowRegistrationPage={setShowRegistrationPage} />}
      {showRegistrationPage && <Register setShowLoginPage={setShowLoginPage} setShowRegistrationPage={setShowRegistrationPage} />}


        <div className="productsPageGrandParentContainer">
          <div className="productsPageLeftParentContainer">
            <FilterSideBar
              setSelectedCategory={setSelectedCategory}
              setSelectedGender={setSelectedGender}
              setSelectedSortOptions={setSelectedSortOptions}
              setSelectedAge={setSelectedAge}
            />
          </div>

          <div className="productsPageRightGrandParentContainer">
            <div className="productsPageRightParentContainer">
              {productsData === null && (
                <>
                  {Array.from({ length: itemsPerPage }).map((_, index) => (
                    <SkeletonLoader key={index} />
                  ))}
                </>
              )}

              {currentPageProducts().map((filteredProduct) => {
                const imageURL = `data:image/png;base64,${filteredProduct.productAgeColorImages[0]?.image?.image}`;
                return (
                  <ProductCard key={filteredProduct.id} product={filteredProduct} imageURL={imageURL}/>
                );
              })}


              <div className="paginationControls">
                <button
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                  className="paginationButton"
                >
                  {window.LABELS.PRODUCTS_PAGE.PREVIOUS_BTN}
                </button>
                {[...Array(totalPages)].map((_, index) => (
                  <button
                    key={index}
                    className={`paginationButton ${currentPage === index + 1 ? "active" : ""}`}
                    onClick={() => handlePageChange(index + 1)}
                  >
                    {index + 1}
                  </button>
                ))}
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                  className="paginationButton">
                  {window.LABELS.PRODUCTS_PAGE.NEXT_BTN}
                </button>
              </div>
            </div>
          </div>
        </div>
        <Footer/>
    </>
  );
}
