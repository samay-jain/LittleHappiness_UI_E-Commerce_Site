import React, { useState, useEffect } from "react";
import "./AddressPage.css";
import { deleteWarningAlert } from "../utils/SentAlert";
import {
  deleteRequest,
  generateHeaders,
  getRequest,
  postRequest,
  putRequest,
} from "../utils/ApiHelper";
import Constants from "../utils/Constants";
import Notification from "../utils/Notification";
import { validatePincode } from "../utils/Validations";
import { ENDPOINTS } from "../config/Endpoints";
import PhoneInput from "react-phone-input-2";
import { handlePhoneChange } from "../utils/Validations";
import AddressPageSkeletonLoader from "../skeletonLoaders/AddressPageSkeletonLoader";

export default function AddressPage() {
  const [addressData, setAddressData] = useState(null);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [formData, setFormData] = useState({});

  const [mobileNo, setMobileNo] = useState("");

  const fetchUserAddresses = async () => {
    const response = await getRequest(
      ENDPOINTS.ADDRESS.GET_ALL_BY_USERID,
      generateHeaders(sessionStorage.getItem(Constants.TOKEN))
    );
    if (response?.success === true) setAddressData(response.data);
  };

  if (addressData === null) fetchUserAddresses();

  useEffect(() => {
    if (addressData) {
      setAddresses(addressData);
      setFormData({ ...formData, user: { id: addressData[0]?.user?.id } });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [addressData]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleClearForm = () => {
    setFormData({
      user: { id: addressData[0]?.user?.id },
      address: "",
      landMark: "",
      city: "",
      state: "",
      pincode: "",
      mobileNo: "",
    });
    setMobileNo("");
    setSelectedAddressId(null);
  };

  const validateForm = () => {
    const { address, landMark, city, state, pincode } = formData;

    if (!address) {
      Notification(
        Constants.MESSAGE.WARNING,
        Constants.REGISTER.INVALID_ADDRESS
      );
      return false;
    } else if (
      address.length > Constants.REGISTER.MAX_CHARACTER_LIMIT_ADDRESS
    ) {
      Notification(
        Constants.MESSAGE.WARNING,
        Constants.REGISTER.MAX_CHARACTER_LIMIT_EXCEEDED +
          " for address limit is " +
          Constants.REGISTER.MAX_CHARACTER_LIMIT_ADDRESS
      );
      return false;
    }

    if (!landMark) {
      Notification(
        Constants.MESSAGE.WARNING,
        Constants.REGISTER.INVALID_LANDMARK
      );
      return false;
    } else if (
      landMark.length > Constants.REGISTER.MAX_CHARACTER_LIMIT_LANDMARK
    ) {
      Notification(
        Constants.MESSAGE.WARNING,
        Constants.REGISTER.MAX_CHARACTER_LIMIT_EXCEEDED +
          " for landmark limit is " +
          Constants.REGISTER.MAX_CHARACTER_LIMIT_LANDMARK
      );
      return false;
    }

    if (!city) {
      Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.INVALID_CITY);
      return false;
    } else if (city.length > Constants.REGISTER.MAX_CHARACTER_LIMIT_CITY) {
      Notification(
        Constants.MESSAGE.WARNING,
        Constants.REGISTER.MAX_CHARACTER_LIMIT_EXCEEDED +
          " for city limit is " +
          Constants.REGISTER.MAX_CHARACTER_LIMIT_CITY
      );
      return false;
    }

    if (!state) {
      Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.INVALID_STATE);
      return false;
    } else if (state.length > Constants.REGISTER.MAX_CHARACTER_LIMIT_STATE) {
      Notification(
        Constants.MESSAGE.WARNING,
        Constants.REGISTER.MAX_CHARACTER_LIMIT_EXCEEDED +
          " for state limit is " +
          Constants.REGISTER.MAX_CHARACTER_LIMIT_STATE
      );
      return false;
    }

    if (!validatePincode(pincode)) {
      Notification(
        Constants.MESSAGE.WARNING,
        Constants.REGISTER.INVALID_PINCODE
      );
      return false;
    }
    if (mobileNo === "") {
      Notification(
        Constants.MESSAGE.WARNING,
        Constants.REGISTER.INVALID_MOBILE_NUMBER
      );
      return false;
    }
    return true;
  };

  const addNewAddress = async () => {
    const response = await postRequest(
      ENDPOINTS.ADDRESS.CREATE_ALL,
      [{ ...formData, mobileNo }],
      generateHeaders(sessionStorage.getItem(Constants.TOKEN))
    );
    if (response?.success === true) {
      Notification(
        Constants.MESSAGE.SUCCESS,
        Constants.ADDRESS.ADDRESS_ADDED_SUCCESS
      );
      handleClearForm();
      fetchUserAddresses();
    } else {
      Notification(Constants.MESSAGE.ERROR, Constants.ADDRESS.ADDRESS_ADD_FAIL);
    }
  };

  const handleAddAddress = () => {
    if (validateForm()) {
      addNewAddress();
      setAddressData(null);
    }
  };

  const handleUpdateAddress = async () => {
    if (selectedAddressId && validateForm()) {
      let addressToUpdate = { ...formData, id: selectedAddressId };

      let updateAddressData;
      if (addressData) {
        updateAddressData = {
          ...addressToUpdate,
          user: { id: addressData[0]?.user?.id },
        };
        updateAddressData = { ...updateAddressData, mobileNo };
      }

      const response = await putRequest(
        ENDPOINTS.ADDRESS.EDIT_ALL,
        [updateAddressData],
        generateHeaders(sessionStorage.getItem(Constants.TOKEN))
      );

      if (response?.success === true)
        Notification(
          Constants.MESSAGE.SUCCESS,
          Constants.ADDRESS.ADDRESS_UPDATE_SUCCESS
        );
      else
        Notification(
          Constants.MESSAGE.ERROR,
          Constants.ADDRESS.ADDRESS_UPDATE_FAIL
        );

      setAddressData(null);
    }
  };

  const handleDeleteAddress = async (addressId) => {
    const response = await deleteRequest(
      `${ENDPOINTS.ADDRESS.DELETE}?addressId=${addressId}`,
      generateHeaders(sessionStorage.getItem(Constants.TOKEN))
    );

    if (response?.success === true)
      Notification(
        Constants.MESSAGE.SUCCESS,
        Constants.ADDRESS.ADDRESS_DELETED_SUCCESS
      );
    else
      Notification(
        Constants.MESSAGE.ERROR,
        Constants.ADDRESS.ADDRESS_DELETE_FAIL
      );
    setAddressData(null);
  };

  return (
    <>
      <Notification />
      {addressData === null ? (
        <AddressPageSkeletonLoader />
      ) : (
        <div className="addressPageContainer">
          <div className="contentWrapper">
            <div className="addressCardsContainer">
              <h3 className="addressPageCardsHeading">
                {window.LABELS.ADDRESS_PAGE.YOUR_ADDRESSES_HEADING}
              </h3>
              <div className="addressCards">
                {addresses.map((address) => (
                  <div className="addressCard" key={address.id}>
                    <h4>
                      {address?.address.length > 25
                        ? address?.address.substring(0, 25) + "..."
                        : address?.address}
                    </h4>
                    <p>
                      {address?.landMark.length > 25
                        ? address?.landMark.substring(0, 25) + "..."
                        : address?.landMark}
                    </p>
                    <p>
                      {address?.city},{" "}
                      {address?.state.length > 15
                        ? address?.state.substring(0, 15) + "..."
                        : address?.state}
                    </p>
                    <p>{address?.pincode}</p>
                    <p>{address?.mobileNo}</p>
                    <div className="addressPageAddressCardBtnContainer">
                      <button
                        className="addressPageEditBtn"
                        onClick={() => {
                          setSelectedAddressId(address.id);
                          setFormData({
                            id: address.id,
                            address: address.address,
                            landMark: address.landMark,
                            city: address.city,
                            state: address.state,
                            pincode: address.pincode,
                          });
                          setMobileNo(address.mobileNo);
                        }}
                      >
                        {window.LABELS.ADDRESS_PAGE.EDIT_BUTTON}
                      </button>
                      <button
                        className="addressPageDeleteBtn"
                        onClick={() =>
                          deleteWarningAlert(handleDeleteAddress, address.id)
                        }
                      >
                        {window.LABELS.ADDRESS_PAGE.DELETE_BUTTON}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="addressFormContainer">
              <h3 className="addressFormHeading">
                {selectedAddressId
                  ? window.LABELS.ADDRESS_PAGE.UPDATE_ADDRESS_BUTTON
                  : window.LABELS.ADDRESS_PAGE.ADD_NEW_ADDRESS_BUTTON}
              </h3>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder={window.LABELS.ADDRESS_PAGE.ADDRESS_INPUT_PLACEHOLDER}
              />
              <input
                type="text"
                name="landMark"
                value={formData.landMark}
                onChange={handleInputChange}
                placeholder={window.LABELS.REGISTER.ENTER_LANDMARK_PLACEHOLDER}
              />
              <div className="addressFieldsRow">
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder={window.LABELS.REGISTER.ENTER_CITY_PLACEHOLDER}
                />
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  placeholder={window.LABELS.REGISTER.ENTER_STATE_PLACEHOLDER}
                />
              </div>
              <input
                type="number"
                name="pincode"
                value={formData.pincode}
                onChange={handleInputChange}
                placeholder={window.LABELS.REGISTER.ENTER_PINCODE_PLACEHOLDER}
              />

              <PhoneInput
                country={"in"}
                placeholder={window.LABELS.REGISTER.ENTER_MOBILE_NUMBER_PLACEHOLDER}
                value={mobileNo}
                onChange={(value) => handlePhoneChange(value, setMobileNo)}
              />

              <div className="addressPageFormBtnHolder">
                <button
                  onClick={
                    selectedAddressId ? handleUpdateAddress : handleAddAddress
                  }
                >
                  {selectedAddressId
                    ? window.LABELS.ADDRESS_PAGE.UPDATE_ADDRESS_BUTTON
                    : window.LABELS.ADDRESS_PAGE.ADD_ADDRESS_BUTTON}
                </button>
                <button
                  className="addressPageFormBtnRedColor"
                  onClick={handleClearForm}
                >
                  {window.LABELS.ADDRESS_PAGE.CLEAR_FORM_BUTTON}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
