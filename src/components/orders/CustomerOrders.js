import React, { useState, useEffect } from 'react';
import "./CustomerOrders.css";
import Constants from '../utils/Constants';
import { FaStar } from 'react-icons/fa';
import { IoClose } from "react-icons/io5";
import { showNormalAlert } from '../utils/SentAlert';
import Notification from '../utils/Notification';
import { generateHeaders, getRequest, postRequest } from '../utils/ApiHelper';
import { ENDPOINTS } from '../config/Endpoints';
import Footer from '../common/Footer';
import generateAndDownloadReceipt from '../common/GenerateReceipt';
import OrderListImage from "../../images/OrderHistory.png"
import CustomerOrdersSkeleton from '../skeletonLoaders/CustomerOrdersSkeleton';

export default function CustomerOrders() {

  const [ordersList, setOrdersList] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [reviews, setReviews] = useState({});

  const [filteredOrders, setFilteredOrders] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  useEffect(() => {
    if(!ordersList)
      fetchOrders();
  },[ordersList])
  

  const fetchOrders = async () => {
      const orderResponse = await getRequest(ENDPOINTS.ORDER.GET_ALL_BY_USER, generateHeaders(sessionStorage.getItem(Constants.TOKEN)));
      if(orderResponse?.success === true) {
        setOrdersList(orderResponse.data);
        setFilteredOrders(orderResponse.data);
      } 
      else if(orderResponse?.data === null) {
        setOrdersList([]);
        setFilteredOrders([]);
      }
    }

  const handleReviewChange = (key, value) => {
    setReviews((prev) => ({
      ...prev,
      [selectedProduct.id]: {
        ...prev[selectedProduct.id],
        [key]: value,
      },
    }));
  };

  const handleImageChange = (e) => {
    setSelectedImage(e.target.files[0]);
  };

  const handleClearAllFields = () => {
    setSelectedProduct(null);
    setSelectedOrderId(null);
    setSelectedImage(null);
    setReviews({});
  };

  const validateForm = () => {
    const rating = reviews[selectedProduct.id]?.rating;
    const comment = reviews[selectedProduct.id]?.comment;
    if(!rating) {
      Notification(Constants.MESSAGE.INFO, Constants.REVIEW.INVALID_RATING);
      return false;
    }
    if(!comment || comment.trim() === '') {
      Notification(Constants.MESSAGE.INFO, Constants.REVIEW.INVALID_COMMENT);
      return false;
    }
    if(!selectedImage){
      Notification(Constants.MESSAGE.INFO, Constants.REVIEW.INVALID_IMAGE);
      return false;
    }
    return true;
  };

  const submitReview = async () => {
    if(!validateForm()) return;
    const reviewData = {
      order: {
        id: selectedOrderId,
      },
      productAgeColorImage: {
        id: selectedProduct.productAgeColorImage.id,
      },
      user: null,
      rating: reviews[selectedProduct.id]?.rating,
      comment: reviews[selectedProduct.id]?.comment,
    };

    const formData = new FormData();
    if(selectedImage) {
      formData.append("imageFile", selectedImage);
    }
    formData.append(
      "reviewDTO",
      new Blob([JSON.stringify(reviewData)], { type: Constants.REQUEST_HEADERS.APPLICATION_JSON })
    );

    const header = generateHeaders(sessionStorage.getItem(Constants.TOKEN), { 'Content-Type': Constants.REQUEST_HEADERS.MULTIPART_FORMDATA });

    const response = await postRequest(ENDPOINTS.REVIEW.CREATE, formData, header);

    if(response?.success === true) {
      showNormalAlert(Constants.MESSAGE.SUCCESS, Constants.REVIEW.REVIEW_SUBMITTED_SUCCESS);
      handleClearAllFields(); 
    } else {
      Notification(Constants.MESSAGE.ERROR, Constants.REVIEW.REVIEW_SUBMISSION_FAILED);
    }
  };

  function formatDateTime(dateTimeString) {
    const date = new Date(dateTimeString);
    return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')} ` +
           `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
  }

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    filterOrders(e.target.value, sortOrder, selectedDate);
  };

  const handleSortChange = (e) => {
    setSortOrder(e.target.value);
    filterOrders(searchTerm, e.target.value, selectedDate);
  };

  const handleDateChange = (e) => {
    const selectedDate = e.target.value;
    setSelectedDate(selectedDate);
    filterOrders(searchTerm, sortOrder, selectedDate);
  };

  const filterOrders = (search, sort, date) => {
    let filtered = ordersList;
    if(search) {
      filtered = filtered.filter(order => 
        order.orderProducts.some(product => 
          product.productAgeColorImage.product.name.toLowerCase().includes(search.toLowerCase())
        )
      );
    }
    if(sort) {
      filtered = [...filtered].sort((a, b) => new Date(a.dateAndTime) - new Date(b.dateAndTime));
      if(sort === 'desc') 
        filtered.reverse();
    }
    if(date) {
      filtered = filtered.filter(order => {
        const orderDate = new Date(order.dateAndTime).toISOString().split('T')[0];
        return orderDate === date;
      });
    }
    setFilteredOrders(filtered);
  };



  function downloadReceipt(order) {
    generateAndDownloadReceipt(order);
}



  return (
    <>
      {ordersList === null ? 
        <CustomerOrdersSkeleton/>
      : JSON.stringify(ordersList) === '[]' ? 
        <div className='customerOrdersHeadingAndImageContainer'>
          <h2 className='customerOrdersH2Heading customerOrdersH2Center'>{window.LABELS.ORDER_HISTORY.YOUR_ORDER_HISTORY_IS_EMPTY}</h2>
          <img className='customerOrdersOrdersListImage' src={OrderListImage} alt='orderListImage'/>
        </div>
         
      : <div className='customerOrdersContainer'>
        <h2 className='customerOrdersH2Heading'>{window.LABELS.ORDER_HISTORY.ORDER_HISTORY_HEADING}</h2>
          <Notification/>
          
          <div className="customerOrdersFilterBar">
            <input 
              type="text" 
              placeholder={window.LABELS.ORDER_HISTORY.SEARCH_BAR_PLACEHOLDER} 
              value={searchTerm} 
              onChange={handleSearch}
              className="customerOrdersSearchInput"
            />
            <select 
              className="customerOrdersSortSelect" 
              value={sortOrder} 
              onChange={handleSortChange}
            >
              <option value="">{window.LABELS.ORDER_HISTORY.SORT_BY_DATE}</option>
              <option value="asc">{window.LABELS.ORDER_HISTORY.ASCENDING}</option>
              <option value="desc">{window.LABELS.ORDER_HISTORY.DESCENDING}</option>
            </select>
            <input 
              type="date" 
              className="customerOrdersDatePicker" 
              value={selectedDate}
              onChange={handleDateChange}
            />
          </div>

          <div className='customerOrdersList'>
            {filteredOrders?.map((order) => (
              <div key={order.id} className='customerOrdersOrderCard'>

                <div className='customerOrdersOrderDetails'>
                  <p><strong>{window.LABELS.ORDER_HISTORY.ORDER_ID}</strong> {order.id}</p>
                  <p><strong>{window.LABELS.ORDER_HISTORY.TOTAL_VALUE}</strong> {window.LABELS.PRODUCT_CARD.RUPEE_SYMBOL}{order.totalAmount}/-</p>
                </div>

                <div className='customerOrdersShippingAddress'>
                  <p><strong>{window.LABELS.ORDER_HISTORY.ORDER_DATE}</strong> {formatDateTime(order.dateAndTime)}</p>
                </div>

                <div className='customerOrdersShippingAddress'>
                  <p><strong>{window.LABELS.ORDER_HISTORY.SHIPPING_ADDRESS} &nbsp;{`${order.address.address}, ${order.address.landMark}, ${order.address.city}, ${order.address.state}, ${order.address.pincode}, ${order.address.mobileNo}`.substring(0, 40) + "..."}</strong></p>
                </div>

                <div className='customerOrderDownloadReceiptBtnContainer'>
                  <h3 className='customerOrdersProductsPurchasedHeading'>{window.LABELS.ORDER_HISTORY.PRODUCTS_PURCHASED}</h3>
                  <div className='customerOrdersShippingAddress'>
                    <button className='customerOrderDownloadReceiptBtn' onClick={()=>downloadReceipt(order)}>{window.LABELS.ORDER_HISTORY.DOWNLOAD_INVOICE}</button>
                  </div>
                </div>

               
                <hr className="customerOrdersDivider" /> 

                <div className='customerOrdersProductsContainer'>
                  {order.orderProducts.map((product) => (
                    <div key={product.id} className='customerOrdersProductCard' onClick={() => {
                      setSelectedProduct(product);
                      setSelectedOrderId(order.id);
                    }}>

                      <img className='customerOrdersProductImage' src={`data:image/png;base64,${product?.productAgeColorImage.image.image}`} alt='productImg'/>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

      {selectedProduct && (
        <div className='customerOrdersReviewPanel'>
          <div className='customerOrdersReviewHeader'>
            <h3>{window.LABELS.ORDER_HISTORY.REVIEW_PRODUCT_HEADING}</h3>
            <IoClose size={window.LABELS.ORDER_HISTORY.IO_CLOSE_SIZE} className='customerOrdersCloseIcon' onClick={handleClearAllFields} />
          </div>

          <div className='customerOrdersReviewPopupData'>
            <img
              src={`data:image/png;base64,${selectedProduct.productAgeColorImage.image.image}`}
              alt='product'
              className='customerOrdersReviewProductImage'
            />
            <p><strong>{selectedProduct.productAgeColorImage.product.name}</strong></p>
            <div className='customerOrdersRatingContainer'>
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar
                  key={star}
                  size={window.LABELS.ORDER_HISTORY.FASTAR_SIZE}
                  color={reviews[selectedProduct.id]?.rating >= star ? window.LABELS.ORDER_HISTORY.FILLED_STAR_COLOR : window.LABELS.ORDER_HISTORY.EMPTY_STAR_COLOR}
                  onClick={() => handleReviewChange(window.LABELS.ORDER_HISTORY.RATING, star)}
                />
              ))}
            </div>
            <input
              type='text'
              placeholder={window.LABELS.ORDER_HISTORY.COMMENT_PLACEHOLDER}
              className='customerOrdersReviewInput'
              onChange={(e) => handleReviewChange(window.LABELS.ORDER_HISTORY.COMMENT, e.target.value)}
            />
            <input
              type='file'
              accept='image/*'
              className='customerOrdersImageUpload'
              onChange={handleImageChange}
            />
            <button className='customerOrdersSaveReview' onClick={submitReview}>{window.LABELS.ORDER_HISTORY.SUBMIT_REVIEW}</button>
          </div>
        </div>
      )}
      <Footer/>
    </div>
    }
    </>
  );
}
