import React, { useEffect, useState } from "react";
import "./ProfilePage.css";
import profileImage from "../../images/userIcon.png";
import Constants from "../utils/Constants";
import Route from "../utils/Routes";
import { deleteWarningAlert, showNormalAlert } from "../utils/SentAlert";
import {
  deleteRequest,
  generateHeaders,
  getRequest,
  putRequest,
} from "../utils/ApiHelper";
import Notification from "../utils/Notification";
import { useNavigate } from "react-router-dom";
import { ENDPOINTS } from "../config/Endpoints";
import PhoneInput from "react-phone-input-2";
import {
  handlePhoneChange,
  validateEmail,
  validateName,
  validatePincode,
} from "../utils/Validations";
import ProfilePageSkeletonLoader from "../skeletonLoaders/ProfilePageSkeletonLoader";

export default function ProfilePage() {
  const navigate = useNavigate();

  const [userData, setUserData] = useState(null);
  const [mobileNo, setMobileNo] = useState(null);
  const [alternateMobileNo, setAlternateMobileNo] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const deleteUserData = async () => {
    if (deleteId != null) {
      const header = generateHeaders(sessionStorage.getItem(Constants.TOKEN));
      const response = await deleteRequest(
        `${ENDPOINTS.USER.GET_OR_DELETE}?id=${deleteId}`,
        header
      );
      if (response?.success !== true)
        Notification(
          Constants.MESSAGE.ERROR,
          Constants.PROFILE.PROFILE_DELETE_FAIL
        );
      else removeToken();
    }
  };

  useEffect(() => {
    deleteUserData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deleteId]);

  useEffect(() => {
    if (userData) {
      setFormData({
        id: userData.id || "",
        name: userData.name || "",
        email: userData.email || "",
        role: userData.role || "",
        hashedPassword: userData.hashedPassword || "",
        addressId: userData.addresses?.[0]?.id || "",
        address: userData.addresses?.[0]?.address || "",
        landmark: userData.addresses?.[0]?.landMark || "",
        city: userData.addresses?.[0]?.city || "",
        state: userData.addresses?.[0]?.state || "",
        pincode: userData.addresses?.[0]?.pincode || "",
        retailerId: userData.retailer?.id || "",
        companyName: userData.retailer?.companyName || "",
        panNo: userData.retailer?.panNo || "",
        gstNumber: userData.retailer?.gstNumber || "",
      });
      setMobileNo(userData.mobileNo || "");
      setAlternateMobileNo(userData.addresses?.[0]?.mobileNo || "");
    }
  }, [userData]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const fetchUserData = async () => {
    const response = await getRequest(
      ENDPOINTS.USER.GET_OR_DELETE,
      generateHeaders(sessionStorage.getItem(Constants.TOKEN))
    );
    if (response?.success === true) setUserData(response.data);
    else
      Notification(
        Constants.MESSAGE.ERROR,
        Constants.PROFILE.PROFILE_FETCH_ERROR
      );
  };

  if (userData === null) fetchUserData();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobileNo: "",
    address: "",
    landmark: "",
    city: "",
    state: "",
    pincode: "",
    retailerCompanyName: "",
    retailerPanNo: "",
    retailerGstNumber: "",
  });

  const validateForm = () => {
    if (!formData.name.trim()) {
      Notification(Constants.MESSAGE.ERROR, Constants.REGISTER.INVALID_NAME);
      return false;
    }

    if (!validateName(formData.name.trim())) {
      Notification(
        Constants.MESSAGE.ERROR,
        Constants.REGISTER.INVALID_SPECIAL_CHARACTER_NAME
      );
      return false;
    }

    if (!validateEmail(formData.email)) {
      Notification(Constants.MESSAGE.ERROR, Constants.REGISTER.INVALID_EMAIL);
      return false;
    }

    if (mobileNo === "") {
      Notification(
        Constants.MESSAGE.WARNING,
        Constants.REGISTER.INVALID_MOBILE_NUMBER
      );
      return false;
    }

    if (!formData.address.trim()) {
      Notification(
        Constants.MESSAGE.WARNING,
        Constants.REGISTER.INVALID_ADDRESS
      );
      return false;
    } else if (
      formData.address.length > Constants.REGISTER.MAX_CHARACTER_LIMIT_ADDRESS
    ) {
      Notification(
        Constants.MESSAGE.WARNING,
        Constants.REGISTER.MAX_CHARACTER_LIMIT_EXCEEDED +
          " for address limit is " +
          Constants.REGISTER.MAX_CHARACTER_LIMIT_ADDRESS
      );
      return false;
    }

    if (!formData.landmark) {
      Notification(
        Constants.MESSAGE.WARNING,
        Constants.REGISTER.INVALID_LANDMARK
      );
      return false;
    } else if (
      formData.landmark.length > Constants.REGISTER.MAX_CHARACTER_LIMIT_LANDMARK
    ) {
      Notification(
        Constants.MESSAGE.WARNING,
        Constants.REGISTER.MAX_CHARACTER_LIMIT_EXCEEDED +
          " for landmark limit is " +
          Constants.REGISTER.MAX_CHARACTER_LIMIT_LANDMARK
      );
      return false;
    }

    if (!formData.city.trim()) {
      Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.INVALID_CITY);
      return false;
    } else if (
      formData.city.length > Constants.REGISTER.MAX_CHARACTER_LIMIT_CITY
    ) {
      Notification(
        Constants.MESSAGE.WARNING,
        Constants.REGISTER.MAX_CHARACTER_LIMIT_EXCEEDED +
          " for city limit is " +
          Constants.REGISTER.MAX_CHARACTER_LIMIT_CITY
      );
      return false;
    }

    if (!formData.state.trim()) {
      showNormalAlert(
        Constants.MESSAGE.ERROR,
        Constants.REGISTER.INVALID_STATE
      );
      return false;
    } else if (
      formData.state.length > Constants.REGISTER.MAX_CHARACTER_LIMIT_STATE
    ) {
      Notification(
        Constants.MESSAGE.WARNING,
        Constants.REGISTER.MAX_CHARACTER_LIMIT_EXCEEDED +
          " for state limit is " +
          Constants.REGISTER.MAX_CHARACTER_LIMIT_STATE
      );
      return false;
    }

    if (!validatePincode(formData.pincode)) {
      Notification(
        Constants.MESSAGE.WARNING,
        Constants.REGISTER.INVALID_PINCODE
      );
      return false;
    }

    if (alternateMobileNo === "") {
      Notification(
        Constants.MESSAGE.WARNING,
        Constants.REGISTER.INVALID_MOBILE_NUMBER
      );
      return false;
    }
    return true;
  };

  const updateUserData = async (updateDataPayload) => {
    const response = await putRequest(
      ENDPOINTS.USER.EDIT,
      updateDataPayload,
      generateHeaders(sessionStorage.getItem(Constants.TOKEN))
    );

    if (response?.success === true) {
      showNormalAlert(
        Constants.MESSAGE.SUCCESS,
        Constants.MESSAGE.SUCCESS,
        Constants.PROFILE.PROFILE_UPDATE_SUCCESS
      );
    } else {
      showNormalAlert(
        Constants.MESSAGE.ERROR,
        Constants.PROFILE.PROFILE_UPDATE_FAIL
      );
    }
  };

  const updateUserAddress = async (updatedAddress) => {
    const response = await putRequest(
      ENDPOINTS.ADDRESS.EDIT_ADDRESS,
      updatedAddress,
      generateHeaders(sessionStorage.getItem(Constants.TOKEN))
    );

    if (response.success === true) {
    } else
      Notification(
        Constants.MESSAGE.ERROR,
        Constants.ADDRESS.ADDRESS_UPDATE_FAIL
      );
  };

  const handleSaveDetails = () => {
    if (!validateForm()) return;

    const updatedAddress = {
      id: formData.addressId,
      address: formData.address,
      landMark: formData.landmark,
      city: formData.city,
      state: formData.state,
      pincode: formData.pincode,
      mobileNo: alternateMobileNo,
    };
    if (formData.role === Constants.USER_ROLE.CUSTOMER) {
      const updateDataPayload = {
        id: formData.id,
        name: formData.name,
        email: formData.email,
        mobileNo: mobileNo,
        role: formData.role,
        hashedPassword: formData.hashedPassword,
      };

      updateUserData(updateDataPayload);
    } else if (
      formData.role === Constants.USER_ROLE.RETAILER ||
      formData.role === Constants.USER_ROLE.ADMIN
    ) {
      if (!formData.companyName) {
        Notification(
          Constants.MESSAGE.ERROR,
          Constants.REGISTER.INVALID_COMPANY_NAME
        );
        return;
      } else if (!validateName(formData.companyName)) {
        Notification(
          Constants.MESSAGE.ERROR,
          Constants.REGISTER.INVALID_SPECIAL_CHARACTER_COMPANY_NAME
        );
        return;
      } else if (
        formData.companyName > Constants.REGISTER.MAX_CHARACTER_LIMIT
      ) {
        Notification(
          Constants.MESSAGE.ERROR,
          Constants.REGISTER.MAX_CHARACTER_LIMIT_EXCEEDED +
            " for company name limit is " +
            Constants.REGISTER.MAX_CHARACTER_LIMIT
        );
        return false;
      }

      const updateDataPayload = {
        id: formData.id,
        name: formData.name,
        email: formData.email,
        mobileNo: mobileNo,
        role: formData.role,
        hashedPassword: formData.hashedPassword,
        retailer: {
          id: formData.retailerId,
          companyName: formData.companyName,
          panNo: formData.panNo,
          gstNumber: formData.gstNumber,
        },
      };
      updateUserData(updateDataPayload);
    }
    updateUserAddress(updatedAddress);
  };

  const removeToken = () => {
    sessionStorage.removeItem(Constants.TOKEN);
    if (sessionStorage.getItem(Constants.TOKEN) == null)
      navigate(Route.LOGIN_PAGE);
  };

  const handleDeleteAccount = () => {
    deleteWarningAlert(setDeleteId, formData.id);
  };

  return userData === null ? (
    <ProfilePageSkeletonLoader />
  ) : (
    <div className="profilePageContainer">
      <Notification />
      <div className="profilePageRow">
        <div className="profilePageColumn">
          <div className="profilePageCard profilePageCardLeft">
            <div className="profilePageImageContainer">
              <img
                className="profilePagePicture"
                src={profileImage}
                alt="Profile"
              />
            </div>
            <div className="profilePageInfo">
              <h2>{window.LABELS.PROFILE_PAGE.HEADING}</h2>

              <div className="profilePageAddressRow">
                <input
                  className="profilePageInput"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder={
                    window.LABELS.PROFILE_PAGE.NAME_INPUT_PLACEHOLDER
                  }
                />
                <input
                  className="profilePageInput"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder={
                    window.LABELS.PROFILE_PAGE.EMAIL_INPUT_PLACEHOLDER
                  }
                  disabled
                />
              </div>

              <div className="profilePageAddressRow">
                <PhoneInput
                  country={"in"}
                  placeholder={
                    window.LABELS.REGISTER.ENTER_MOBILE_NUMBER_PLACEHOLDER
                  }
                  value={mobileNo}
                  onChange={(value) => handlePhoneChange(value, setMobileNo)}
                />

                <input
                  className="profilePageInput"
                  type="text"
                  name="role"
                  value={formData.role}
                  placeholder={
                    window.LABELS.PROFILE_PAGE.ROLE_INPUT_PLACEHOLDER
                  }
                  disabled
                />
              </div>
            </div>
            <div className="profilePageButtons">
              <button
                className="profilePageBtn profilePageSaveBtn"
                onClick={handleSaveDetails}
              >
                {window.LABELS.PROFILE_PAGE.SAVE_DETAILS_BTN_TEXT}
              </button>
              <button
                className="profilePageBtn profilePageDeleteBtn"
                onClick={handleDeleteAccount}
              >
                {window.LABELS.PROFILE_PAGE.DELETE_ACCOUNT_BTN_TEXT}
              </button>
            </div>
          </div>
        </div>
        <div className="profilePageColumn">
          <div className="profilePageCard profilePageCardRight">
            <div className="profilePageCardContent">
              <h3>{window.LABELS.PROFILE_PAGE.ADDRESS_BLOCK.HEADING}</h3>

              <div className="profilePageAddressRow">
                <input
                  className="profilePageInput profilePageFullWidth"
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder={
                    window.LABELS.PROFILE_PAGE.ADDRESS_BLOCK
                      .ADDRESS_INPUT_PLACEHOLDER
                  }
                />
              </div>

              <div className="profilePageAddressRow">
                <input
                  className="profilePageInput profilePageHalfWidth"
                  type="text"
                  name="landmark"
                  value={formData.landmark}
                  onChange={handleInputChange}
                  placeholder={
                    window.LABELS.PROFILE_PAGE.ADDRESS_BLOCK
                      .LANDMARK_INPUT_PLACEHOLDER
                  }
                />
                <input
                  className="profilePageInput profilePageHalfWidth"
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder={
                    window.LABELS.PROFILE_PAGE.ADDRESS_BLOCK
                      .CITY_INPUT_PLACEHOLDER
                  }
                />
              </div>

              <div className="profilePageAddressRow">
                <input
                  className="profilePageInput profilePageHalfWidth"
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  placeholder={
                    window.LABELS.PROFILE_PAGE.ADDRESS_BLOCK
                      .STATE_INPUT_PLACEHOLDER
                  }
                />
                <input
                  className="profilePageInput profilePageHalfWidth"
                  type="number"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleInputChange}
                  placeholder={
                    window.LABELS.PROFILE_PAGE.ADDRESS_BLOCK
                      .PINCODE_INPUT_PLACEHOLDER
                  }
                />
              </div>

              <div className="profilePageAddressRow">
                <PhoneInput
                  country={"in"}
                  placeholder={
                    window.LABELS.REGISTER.ENTER_ALTERNATE_MOBILE_NUMBER
                  }
                  value={alternateMobileNo}
                  onChange={(value) =>
                    handlePhoneChange(value, setAlternateMobileNo)
                  }
                />
              </div>
            </div>
          </div>
          {formData.role !== "Customer" && formData.retailerId && (
            <div className="profilePageCard profilePageCardRight">
              <div className="profilePageCardContent">
                <h3>{window.LABELS.PROFILE_PAGE.RETAILER_BLOCK.HEADING}</h3>
                <div className="profilePageAddressRow">
                  <input
                    className="profilePageInput"
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    placeholder={
                      window.LABELS.PROFILE_PAGE.RETAILER_BLOCK
                        .COMPANY_NAME_PLACEHOLDER
                    }
                  />
                  <input
                    className="profilePageInput"
                    type="text"
                    name="panNo"
                    value={formData.panNo}
                    onChange={handleInputChange}
                    placeholder={
                      window.LABELS.PROFILE_PAGE.RETAILER_BLOCK
                        .PAN_NUMBER_PLACEHOLDER
                    }
                    disabled
                  />
                </div>
                <input
                  className="profilePageInput"
                  type="text"
                  name="gstNumber"
                  value={formData.gstNumber}
                  onChange={handleInputChange}
                  placeholder={
                    window.LABELS.PROFILE_PAGE.RETAILER_BLOCK
                      .GST_NUMBER_PLACEHOLDER
                  }
                  disabled
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
