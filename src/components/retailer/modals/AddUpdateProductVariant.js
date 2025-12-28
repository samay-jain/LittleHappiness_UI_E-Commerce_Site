// import React, { useState, useEffect } from "react";
// import "./AddUpdateProductVariant.css";
// import { generateHeaders, getRequest, putRequest } from "../../utils/ApiHelper";
// import Constants from "../../utils/Constants";
// import { ENDPOINTS } from "../../config/Endpoints";
// import { showNormalAlert } from "../../utils/SentAlert";

// export default function AddUpdateProductVariant(props) {
//   const { productVariant, productId } = props;

//   const [ageGroupsList, setAgeGroupsList] = useState([]);
//   const [colorsList, setColorsList] = useState([]);
//   const [formData, setFormData] = useState({
//     ageId: "",
//     colorId: "",
//     price: "",
//     quantity: "",
//     image: null,
//   });

//   const [imagePreview, setImagePreview] = useState(null);

//   useEffect(() => {
//     const fetchData = async () => {
//       const token = generateHeaders(sessionStorage.getItem(Constants.TOKEN));

//       const ageResponse = await getRequest(ENDPOINTS.AGE_GROUP.GET_ALL, token);
//       setAgeGroupsList(ageResponse?.data || []);

//       const colorResponse = await getRequest(ENDPOINTS.COLORS.GET_ALL, token);
//       setColorsList(colorResponse?.data || []);
//     };

//     fetchData();
//   }, []);

//   useEffect(() => {
//     if (productVariant) {
//       setFormData({
//         ageId: productVariant.age?.id || "",
//         colorId: productVariant.colors?.id || "",
//         price: productVariant.price || "",
//         quantity: productVariant.quantity || "",
//         image: null,
//       });

//       if (productVariant.image?.image) {
//         const base64String = `data:image/png;base64,${productVariant.image.image}`;
//         setImagePreview(base64String);
//       } else {
//         setImagePreview(null);
//       }
//     }
//   }, [productVariant]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];

//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setImagePreview(reader.result);
//         setFormData((prev) => ({
//           ...prev,
//           image: file,
//         }));
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const requestDataObject = {
//       id: productVariant?.id || null,
//       age: {
//         id: formData.ageId,
//       },
//       colors: {
//         id: formData.colorId,
//       },
//       product: {
//         id: productId,
//       },
//       price: Number(formData.price),
//       quantity: Number(formData.quantity),
//       image: null,
//     };

//     let requestData;
//     let isMultipart = formData.image !== null;

//     if (isMultipart) {
//       requestData = new FormData();
//       requestData.append(
//         "data",
//         new Blob([JSON.stringify(requestDataObject)], {
//           type: "application/json",
//         })
//       );
//       requestData.append("image", formData.image);
//     } else {
//       const dataObject = {
//         ...requestDataObject,
//         image: productVariant?.image,
//         id: productVariant?.id,
//       };
//       requestData = new FormData();
//       requestData.append(
//         "data",
//         new Blob([JSON.stringify(dataObject)], { type: "application/json" })
//       );
//       requestData.append("image", null);
//     }

//     const header = generateHeaders(sessionStorage.getItem(Constants.TOKEN), {
//       "Content-Type": Constants.REQUEST_HEADERS.MULTIPART_FORMDATA,
//     });

//     const response = await putRequest(
//       ENDPOINTS.PRODUCT_AGE_COLOR_IMAGE.EDIT_PRODUCT_VARIANT,
//       requestData,
//       header
//     );

//     if (response?.success) {
//       showNormalAlert(
//         Constants.MESSAGE.SUCCESS,
//         Constants.MESSAGE.SUCCESS,
//         Constants.PRODUCT.PRODUCT_SAVED_SUCCESS
//       );
//       props.getAllProducts();
//       closeModal();
//     } else
//       showNormalAlert(
//         Constants.MESSAGE.ERROR,
//         Constants.MESSAGE.ERROR,
//         Constants.PRODUCT.PRODUCT_SAVE_FAIL
//       );
//   };

//   const closeModal = () => {
//     props.setSelectedProductVariant(null);
//     props.setAddNewProductVariant(false);
//     props.setSelectedProduct(null);
//   };

//   return (
//     <div className="addUpdateProductVariantParentContainer">
//       <div className="addUpdateProductVariantCloseModalContainer">
//         <h3>
//           {productVariant
//             ? window.LABELS.ADD_UPDATE_PRODUCT_VARIANT
//                 .EDIT_PRODUCT_VARIANT_HEADING
//             : window.LABELS.ADD_UPDATE_PRODUCT_VARIANT
//                 .ADD_PRODUCT_VARIANT_HEADING}
//         </h3>
//         <h3
//           className="addUpdateProductVariantModalCloseModal"
//           onClick={closeModal}
//         >
//           {window.LABELS.COMMONLY_USED.CLOSE_WINDOW_CROSS_SYMBOL}
//         </h3>
//       </div>

//       <form
//         className="addUpdateProductVariantInputForm"
//         onSubmit={handleSubmit}
//       >
//         <div className="addUpdateProductVariantRow">
//           <select
//             className="addUpdateProductVariantSelect"
//             name="ageId"
//             value={formData.ageId}
//             onChange={handleChange}
//           >
//             <option value="">
//               {window.LABELS.ADD_UPDATE_PRODUCT_VARIANT.SELECT_AGE_TEXT}
//             </option>
//             {ageGroupsList.map((age) => (
//               <option key={age.id} value={age.id}>
//                 {age.ageGroup}{" "}
//                 {window.LABELS.ADD_UPDATE_PRODUCT_VARIANT.YEAR_TEXT}
//               </option>
//             ))}
//           </select>

//           <select
//             className="addUpdateProductVariantSelect"
//             name="colorId"
//             value={formData.colorId}
//             onChange={handleChange}
//           >
//             <option value="">
//               {window.LABELS.ADD_UPDATE_PRODUCT_VARIANT.SELECT_COLOR_HEADING}
//             </option>
//             {colorsList.map((color) => (
//               <option key={color.id} value={color.id}>
//                 {color.color}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div className="addUpdateProductVariantRow">
//           <input
//             className="addUpdateProductVariantInput"
//             type="number"
//             name="price"
//             value={formData.price}
//             placeholder={
//               window.LABELS.ADD_UPDATE_PRODUCT_VARIANT.PRICE_PLACEHOLDER
//             }
//             onChange={handleChange}
//           />
//           <input
//             className="addUpdateProductVariantInput"
//             type="number"
//             name="quantity"
//             value={formData.quantity}
//             placeholder={
//               window.LABELS.ADD_UPDATE_PRODUCT_VARIANT.QUANTITY_PLACEHOLDER
//             }
//             onChange={handleChange}
//           />
//         </div>

//         {imagePreview && (
//           <div className="addUpdateProductVariantImagePreviewContainer">
//             <img
//               src={imagePreview}
//               alt="Product Variant"
//               className="addUpdateProductVariantImagePreview"
//             />
//           </div>
//         )}

//         <label className="addUpdateProductVariantFileInput">
//           <input type="file" accept="image/*" onChange={handleImageChange} />
//         </label>

//         <button
//           className="addUpdateProductVariantSubmitButton"
//           onClick={handleSubmit}
//         >
//           {productVariant
//             ? window.LABELS.ADD_UPDATE_PRODUCT_VARIANT.UPDATE_BTN_TEXT
//             : window.LABELS.ADD_UPDATE_PRODUCT_VARIANT.ADD_BTN_TEXT}
//         </button>
//       </form>
//     </div>
//   );
// }





import React, { useState, useEffect } from "react";
import "./AddUpdateProductVariant.css";
import { generateHeaders, getRequest, putRequest } from "../../utils/ApiHelper";
import Constants from "../../utils/Constants";
import { ENDPOINTS } from "../../config/Endpoints";
import { showNormalAlert } from "../../utils/SentAlert";
import { validateProductVariant } from "../../utils/Validations";

export default function AddUpdateProductVariant(props) {
  const { productVariant, productId } = props;

  const [ageGroupsList, setAgeGroupsList] = useState([]);
  const [colorsList, setColorsList] = useState([]);
  const [formData, setFormData] = useState({
    ageId: "",
    colorId: "",
    price: "",
    quantity: "",
    image: null,
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [errors, setErrors] = useState({
    ageId: "",
    colorId: "",
    price: "",
    quantity: "",
    image: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      const token = generateHeaders(sessionStorage.getItem(Constants.TOKEN));

      const ageResponse = await getRequest(ENDPOINTS.AGE_GROUP.GET_ALL, token);
      setAgeGroupsList(ageResponse?.data || []);

      const colorResponse = await getRequest(ENDPOINTS.COLORS.GET_ALL, token);
      setColorsList(colorResponse?.data || []);
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (productVariant) {
      setFormData({
        ageId: productVariant.age?.id || "",
        colorId: productVariant.colors?.id || "",
        price: productVariant.price || "",
        quantity: productVariant.quantity || "",
        image: null,
      });

      if (productVariant.image?.image) {
        const base64String = `data:image/png;base64,${productVariant.image.image}`;
        setImagePreview(base64String);
      } else {
        setImagePreview(null);
      }
    }
  }, [productVariant]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setFormData((prev) => ({
          ...prev,
          image: file,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateProductVariant(formData, productVariant, setErrors)) {
      return;
    }

    const requestDataObject = {
      id: productVariant?.id || null,
      age: {
        id: formData.ageId,
      },
      colors: {
        id: formData.colorId,
      },
      product: {
        id: productId,
      },
      price: Number(formData.price),
      quantity: Number(formData.quantity),
      image: null,
    };

    let requestData;
    let isMultipart = formData.image !== null;

    if (isMultipart) {
      requestData = new FormData();
      requestData.append(
        "data",
        new Blob([JSON.stringify(requestDataObject)], {
          type: "application/json",
        })
      );
      requestData.append("image", formData.image);
    } else {
      const dataObject = {
        ...requestDataObject,
        image: productVariant?.image,
        id: productVariant?.id,
      };
      requestData = new FormData();
      requestData.append(
        "data",
        new Blob([JSON.stringify(dataObject)], { type: "application/json" })
      );
      requestData.append("image", null);
    }

    const header = generateHeaders(sessionStorage.getItem(Constants.TOKEN), {
      "Content-Type": Constants.REQUEST_HEADERS.MULTIPART_FORMDATA,
    });

    const response = await putRequest(
      ENDPOINTS.PRODUCT_AGE_COLOR_IMAGE.EDIT_PRODUCT_VARIANT,
      requestData,
      header
    );

    if (response?.success) {
      showNormalAlert(
        Constants.MESSAGE.SUCCESS,
        Constants.MESSAGE.SUCCESS,
        Constants.PRODUCT.PRODUCT_SAVED_SUCCESS
      );
      props.getAllProducts();
      closeModal();
    } else
      showNormalAlert(
        Constants.MESSAGE.ERROR,
        Constants.MESSAGE.ERROR,
        Constants.PRODUCT.PRODUCT_SAVE_FAIL
      );
  };

  const closeModal = () => {
    props.setSelectedProductVariant(null);
    props.setAddNewProductVariant(false);
    props.setSelectedProduct(null);
  };

  return (
    <div className="addUpdateProductVariantParentContainer">
      <div className="addUpdateProductVariantCloseModalContainer">
        <h3>
          {productVariant
            ? window.LABELS.ADD_UPDATE_PRODUCT_VARIANT
                .EDIT_PRODUCT_VARIANT_HEADING
            : window.LABELS.ADD_UPDATE_PRODUCT_VARIANT
                .ADD_PRODUCT_VARIANT_HEADING}
        </h3>
        <h3
          className="addUpdateProductVariantModalCloseModal"
          onClick={closeModal}
        >
          {window.LABELS.COMMONLY_USED.CLOSE_WINDOW_CROSS_SYMBOL}
        </h3>
      </div>

      <form
        className="addUpdateProductVariantInputForm"
        onSubmit={handleSubmit}
      >
        <div className="addUpdateProductVariantRow">
          <div className="addUpdateProductVariantVerticalCol">
            <select
              className="addUpdateProductVariantSelect"
              name="ageId"
              value={formData.ageId}
              onChange={handleChange}
            >
              <option value="">{window.LABELS.ADD_UPDATE_PRODUCT_VARIANT.SELECT_AGE_TEXT}</option>
              {ageGroupsList.map((age) => (
                <option key={age.id} value={age.id}>
                  {age.ageGroup} {window.LABELS.ADD_UPDATE_PRODUCT_VARIANT.YEAR_TEXT}
                </option>
              ))}
            </select>
            {errors.ageId && <span className="error-text">{errors.ageId}</span>}
          </div>

          <div className="addUpdateProductVariantVerticalCol">
            <select
              className="addUpdateProductVariantSelect"
              name="colorId"
              value={formData.colorId}
              onChange={handleChange}
            >
              <option value="">{window.LABELS.ADD_UPDATE_PRODUCT_VARIANT.SELECT_COLOR_HEADING}</option>
              {colorsList.map((color) => (
                <option key={color.id} value={color.id}>
                  {color.color}
                </option>
              ))}
            </select>
            {errors.colorId && <span className="error-text">{errors.colorId}</span>}
          </div>
          
        </div>

        <div className="addUpdateProductVariantRow">
          <div className="addUpdateProductVariantVerticalCol">
            <input
              className="addUpdateProductVariantInput"
              type="number"
              name="price"
              value={formData.price}
              placeholder={window.LABELS.ADD_UPDATE_PRODUCT_VARIANT.PRICE_PLACEHOLDER}
              onChange={handleChange}
            />
            {errors.price && <span className="error-text">{errors.price}</span>}
          </div>
          
          <div className="addUpdateProductVariantVerticalCol">
            <input
              className="addUpdateProductVariantInput"
              type="number"
              name="quantity"
              value={formData.quantity}
              placeholder={window.LABELS.ADD_UPDATE_PRODUCT_VARIANT.QUANTITY_PLACEHOLDER}
              onChange={handleChange}
            />
            {errors.quantity && <span className="error-text">{errors.quantity}</span>}
          </div>
        </div>

        {imagePreview && (
          <div className="addUpdateProductVariantImagePreviewContainer">
            <img
              src={imagePreview}
              alt="Product Variant"
              className="addUpdateProductVariantImagePreview"
            />
          </div>
        )}

        <label className="addUpdateProductVariantFileInput">
          <input type="file" accept="image/*" onChange={handleImageChange} />
        </label>
        {errors.image && <span className="error-text">{errors.image}</span>}

        <button
          className="addUpdateProductVariantSubmitButton"
          onClick={handleSubmit}
        >
          {productVariant
            ? window.LABELS.ADD_UPDATE_PRODUCT_VARIANT.UPDATE_BTN_TEXT
            : window.LABELS.ADD_UPDATE_PRODUCT_VARIANT.ADD_BTN_TEXT}
        </button>
      </form>
    </div>
  );
}
