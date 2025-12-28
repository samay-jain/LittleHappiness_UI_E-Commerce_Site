import React, { useState } from "react";
import "./AddressListModal.css";
import { generateHeaders, getRequest } from "../utils/ApiHelper";
import Constants from "../utils/Constants";
import { ENDPOINTS } from "../config/Endpoints";

export default function AddressListModal(props) {
  const [addressList, setAddressList] = useState(null);
  const [selectedAddress, setSelectedAddress] = useState(null);

  const fetchAllAddressByUserId = async () => {
    const response = await getRequest(
      ENDPOINTS.ADDRESS.GET_ALL_BY_USERID,
      generateHeaders(sessionStorage.getItem(Constants.TOKEN))
    );

    if (response?.success === true) {
      setAddressList(response.data);
    }
  };

  if (sessionStorage.getItem(Constants.TOKEN) !== null) {
    if (addressList === null) fetchAllAddressByUserId();
  }

  const cancelSelection = () => {
    setSelectedAddress(null);
    props.setShowAddressModal(false);
  };

  const handleHideAddressModal = () => {
    if (selectedAddress) {
      props.setSelectedAddress(selectedAddress);
    }
    props.setShowAddressModal(false);
  };

  return (
    <div className="addressListModalParent">
      <div className="addressListModalBox">
        <h3 className="addressListModalHeading">
          {window.LABELS.ADDRESS_LIST_MODAL.SELECT_DELIVERY_ADDRESS_HEADING}
        </h3>
        {addressList?.map((address) => (
          <div
            key={address.id}
            className={`addressListModalAddress ${
              selectedAddress === address ? "selected" : ""
            }`}
            onClick={() => setSelectedAddress(address)}
          >
            <p className="addressListModalData">
              {address.address}, {address.landMark}, {address.city},{" "}
              {address.state}, {address.pincode}, {address.mobileNo}
            </p>
          </div>
        ))}
        <div className="addressListModalBtnContainer">
          <button
            className="addressListModalCancelBtn"
            onClick={cancelSelection}
          >
            {window.LABELS.ADDRESS_LIST_MODAL.CANCEL_BUTTON}
          </button>
          <button
            className="addressListModalSelectBtn"
            onClick={handleHideAddressModal}
            disabled={!selectedAddress}
          >
            {window.LABELS.ADDRESS_LIST_MODAL.SELECT_BUTTON}
          </button>
        </div>
      </div>
    </div>
  );
}
