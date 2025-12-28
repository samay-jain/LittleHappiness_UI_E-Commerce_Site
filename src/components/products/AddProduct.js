import React, { useState, useEffect } from "react";
import "./AddProduct.css";
import { generateHeaders, getRequest, postRequest } from "../utils/ApiHelper";
import Constants from "../utils/Constants";
import { ENDPOINTS } from "../config/Endpoints";
import { showNormalAlert } from "../utils/SentAlert";
import { validateProduct } from "../utils/Validations";

const AddProduct = (props) => {
  const [categories, setCategories] = useState([]);
  const [ageGroupsList, setAgeGroupsList] = useState([]);
  const [colorsList, setColorsList] = useState([]);

  const [selectedCategories, setSelectedCategories] = useState([]);

  const [validationErrors, setErrors] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      const token = generateHeaders(sessionStorage.getItem(Constants.TOKEN));
      const categoryResponse = await getRequest(
        ENDPOINTS.CATEGORY.GET_ALL,
        token
      );
      setCategories(categoryResponse?.data);
      const ageResponse = await getRequest(ENDPOINTS.AGE_GROUP.GET_ALL, token);
      setAgeGroupsList(ageResponse?.data);
      const colorResponse = await getRequest(ENDPOINTS.COLORS.GET_ALL, token);
      setColorsList(colorResponse?.data);
    };
    fetchData();
  }, []);

  const [product, setProduct] = useState({
    name: "",
    brand: "",
    description: "",
    minBuyQuantity: "",
    maxBuyQuantity: "",
    gender: "",
    retailer: { id: 0 },
    categories: [],
    productAgeColorImages: [
      {
        age: { id: "" },
        colors: { id: "" },
        price: "",
        quantity: "",
        image: null,
      },
    ],
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProduct((prevProduct) => ({
      ...prevProduct,
      [name]: value,
    }));
  };

  const handleCategoryChange = (e) => {
    const selectedOptions = Array.from(e.target.selectedOptions).map(
      (option) => ({
        id: option.value,
        name: option.text,
      })
    );

    setProduct((prevProduct) => {
      const updatedCategories = [
        ...prevProduct.categories.filter((cat) =>
          selectedOptions.every((newCat) => newCat.id !== cat.id)
        ),
        ...selectedOptions,
      ];

      setSelectedCategories(updatedCategories);

      return {
        ...prevProduct,
        categories: updatedCategories,
      };
    });
  };

  const handleProductAgeColorImageChange = (index, e) => {
    const { name, value } = e.target;
    setProduct((prevProduct) => {
      const updatedVariants = [...prevProduct.productAgeColorImages];
      if (name === "ageId") {
        updatedVariants[index].age.id = value;
      } else if (name === "colorId") {
        updatedVariants[index].colors.id = value;
      } else {
        updatedVariants[index][name] = value;
      }
      return { ...prevProduct, productAgeColorImages: updatedVariants };
    });
  };

  const handleImageChange = (index, e) => {
    const file = e.target.files[0];
    setProduct((prevProduct) => {
      const updatedVariants = [...prevProduct.productAgeColorImages];
      updatedVariants[index].image = file;
      return { ...prevProduct, productAgeColorImages: updatedVariants };
    });
  };

  const addProductVariant = () => {
    setProduct((prevProduct) => ({
      ...prevProduct,
      productAgeColorImages: [
        ...prevProduct.productAgeColorImages,
        {
          age: { id: "" },
          colors: { id: "" },
          price: "",
          quantity: "",
          image: null,
        },
      ],
    }));
  };

  const submitHandler = async (event) => {
    event.preventDefault();

    const validationErrors = validateProduct(product);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const formData = new FormData();

    product.productAgeColorImages.forEach((variant) => {
      if (variant.image) formData.append("imageFile", variant.image);
    });

    formData.append(
      "productDTO",
      new Blob([JSON.stringify(product)], {
        type: Constants.REQUEST_HEADERS.APPLICATION_JSON,
      })
    );

    const header = generateHeaders(sessionStorage.getItem(Constants.TOKEN), {
      "Content-Type": Constants.REQUEST_HEADERS.MULTIPART_FORMDATA,
    });
    const response = await postRequest(
      ENDPOINTS.PRODUCT.ADD_PRODUCT,
      formData,
      header
    );

    if (response?.success) {
      closeModal();
      showNormalAlert(
        Constants.MESSAGE.SUCCESS,
        Constants.MESSAGE.SUCCESS,
        Constants.PRODUCT.PRODUCT_ADD_SUCCESS
      );
    } else
      showNormalAlert(
        Constants.MESSAGE.ERROR,
        Constants.MESSAGE.ERROR,
        Constants.PRODUCT.PRODUCT_ADD_FAILURE
      );
  };

  const closeModal = () => {
    props.setShowAddNewProduct(false);
    props.getAllProducts();
  };

  return (
    <div className="addProductPageContainer">
      <div className="productVariantListModalRealCloseModalContainer">
        <h3
          className="productVariantListModalCloseModal addProductPageCloseModal"
          onClick={closeModal}
        >
          {window.LABELS.COMMONLY_USED.CLOSE_WINDOW_CROSS_SYMBOL}
        </h3>
      </div>
      <h2 className="addProductPageTitle">
        {window.LABELS.ADD_PRODUCT_MODAL.HEADING}
      </h2>
      <form className="addProductPageForm" onSubmit={submitHandler}>
        <div className="addProductPageLeftColumn">
          <div className="addProductPageProductVariant">
            <div className="addProductDisplayHorizontally">
              <div className="addProductInputsDiv">
                <input
                  className="addProductPageInput"
                  type="text"
                  name="name"
                  value={product.name}
                  onChange={handleInputChange}
                  placeholder={
                    window.LABELS.ADD_PRODUCT_MODAL
                      .PRODUCT_NAME_INPUT_PLACEHOLDER
                  }
                />
                {validationErrors.name && <span>{validationErrors.name}</span>}
              </div>

              <div className="addProductInputsDiv">
                <input
                  className="addProductPageInput"
                  type="text"
                  name="brand"
                  value={product.brand}
                  onChange={handleInputChange}
                  placeholder={
                    window.LABELS.ADD_PRODUCT_MODAL.BRAND_INPUT_PLACEHOLDER
                  }
                />
                {validationErrors.brand && (
                  <span>{validationErrors.brand}</span>
                )}
              </div>
            </div>

            <div className="addProductDisplayVertically">
              <textarea
                className="addProductPageInput"
                type="text"
                name="description"
                value={product.description}
                onChange={handleInputChange}
                placeholder={
                  window.LABELS.ADD_PRODUCT_MODAL
                    .PRODUCT_DESCRIPTION_INPUT_PLACEHOLDER
                }
              />
              {validationErrors.description && (
                <span>{validationErrors.description}</span>
              )}
            </div>

            <div className="addProductInputsDiv">
              <select
                className="addProductPageSelect"
                name="gender"
                value={product.gender}
                onChange={handleInputChange}
              >
                <option value="">
                  {window.LABELS.ADD_PRODUCT_MODAL.GENDER_DROPDOWN.HEADING}
                </option>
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
              {validationErrors.gender && (
                <span>{validationErrors.gender}</span>
              )}
            </div>

            <div className="addProductDisplayHorizontally">
              <div className="addProductInputsDiv">
                <input
                  className="addProductPageInput"
                  type="number"
                  name="minBuyQuantity"
                  value={product.minBuyQuantity}
                  onChange={handleInputChange}
                  placeholder={
                    window.LABELS.ADD_PRODUCT_MODAL.MIN_BUY_QUANTITY_PLACEHOLDER
                  }
                />
                {validationErrors.minBuyQuantity && (
                  <span>{validationErrors.minBuyQuantity}</span>
                )}
              </div>

              <div className="addProductInputsDiv">
                <input
                  className="addProductPageInput"
                  type="number"
                  name="maxBuyQuantity"
                  value={product.maxBuyQuantity}
                  onChange={handleInputChange}
                  placeholder={
                    window.LABELS.ADD_PRODUCT_MODAL.MAX_BUY_QUANTITY_PLACEHOLDER
                  }
                />
                {validationErrors.maxBuyQuantity && (
                  <span>{validationErrors.maxBuyQuantity}</span>
                )}
              </div>
            </div>

            <div className="addProductDisplayVertically">
              <div className="addProductInputsDiv">
                <select
                  className="addProductPageSelect"
                  multiple
                  onChange={handleCategoryChange}
                >
                  {categories?.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
                <div>
                  {window.LABELS.ADD_PRODUCT_MODAL.SELECT_CATEGORIES_TEXT}
                  {selectedCategories.map((category, index) => (
                    <span key={category.id} className="selectedCategory">
                      {index === 0 ? " " : ", "}
                      {category.name}
                    </span>
                  ))}
                </div>
                {validationErrors.categories && (
                  <span>{validationErrors.categories}</span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="addProductPageRightColumn">
          {product?.productAgeColorImages?.map((variant, index) => (
            <div key={index} className="addProductPageProductVariant">
              <div className="addProductDisplayHorizontally">
                <div className="addProductInputsDiv">
                  <select
                    className="addProductPageSelect"
                    name="ageId"
                    value={variant.age.id}
                    onChange={(e) => handleProductAgeColorImageChange(index, e)}
                  >
                    <option value="">
                      {window.LABELS.ADD_PRODUCT_MODAL.SELECT_AGE_TEXT}
                    </option>
                    {ageGroupsList?.map((age) => (
                      <option key={age.id} value={age.id}>
                        {age.ageGroup}
                      </option>
                    ))}
                  </select>
                  {validationErrors[`variant_age_${index}`] && (
                    <span>{validationErrors[`variant_age_${index}`]}</span>
                  )}
                </div>

                <div className="addProductInputsDiv">
                  <select
                    className="addProductPageSelect"
                    name="colorId"
                    value={variant.colors.id}
                    onChange={(e) => handleProductAgeColorImageChange(index, e)}
                  >
                    <option value="">
                      {window.LABELS.ADD_PRODUCT_MODAL.SELECT_COLOR_TEXT}
                    </option>
                    {colorsList?.map((color) => (
                      <option key={color.id} value={color.id}>
                        {color.color}
                      </option>
                    ))}
                  </select>
                  {validationErrors[`variant_color_${index}`] && (
                    <span>{validationErrors[`variant_color_${index}`]}</span>
                  )}
                </div>
              </div>

              <div className="addProductDisplayHorizontally">
                <div className="addProductInputsDiv">
                  <input
                    className="addProductPageInput addProductPagePriceAndQuantityInput"
                    type="number"
                    name="price"
                    value={variant.price}
                    onChange={(e) => handleProductAgeColorImageChange(index, e)}
                    placeholder={
                      window.LABELS.ADD_PRODUCT_MODAL.PRICE_PLACEHOLDER
                    }
                  />
                  {validationErrors[`variant_price_${index}`] && (
                    <span>{validationErrors[`variant_price_${index}`]}</span>
                  )}
                </div>

                <div className="addProductInputsDiv">
                  <input
                    className="addProductPageInput addProductPagePriceAndQuantityInput"
                    type="number"
                    name="quantity"
                    value={variant.quantity}
                    onChange={(e) => handleProductAgeColorImageChange(index, e)}
                    placeholder={
                      window.LABELS.ADD_PRODUCT_MODAL.QUANTITY_PLACEHOLDER
                    }
                  />
                  {validationErrors[`variant_quantity_${index}`] && (
                    <span>{validationErrors[`variant_quantity_${index}`]}</span>
                  )}
                </div>
              </div>

              <div className="addProductInputsDiv">
                <input
                  className="addProductPageFileInput"
                  type="file"
                  onChange={(e) => handleImageChange(index, e)}
                />
                {validationErrors[`variant_image_${index}`] && (
                  <span>{validationErrors[`variant_image_${index}`]}</span>
                )}
              </div>
            </div>
          ))}

          <div className="addProductPageBtnContainer">
            <button
              className="addProductPageAddButton"
              type="button"
              onClick={addProductVariant}
            >
              {window.LABELS.ADD_PRODUCT_MODAL.ADD_VARIANT_BTN}
            </button>
            <button className="addProductPageSubmitButton" type="submit">
              {window.LABELS.ADD_PRODUCT_MODAL.SUBMIT_BTN}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
