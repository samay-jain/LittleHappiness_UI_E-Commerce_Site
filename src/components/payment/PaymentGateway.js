import React, { useState, useEffect } from "react";
import {
  FaCreditCard,
  FaCalendarAlt,
  FaLock,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
  FaTimes,
  FaArrowLeft,
} from "react-icons/fa";
import "./PaymentGateway.css";
import Constants from "../utils/Constants";

const generateTransactionId = () => {
  return "TXN" + Math.floor(Math.random() * 1000000000);
};

const PaymentGateway = (props) => {
  const [paymentGatewayMode, setPaymentGatewayMode] = useState("card");
  const [paymentGatewayCardNumber, setPaymentGatewayCardNumber] = useState("");
  const [paymentGatewayExpiry, setPaymentGatewayExpiry] = useState("");
  const [paymentGatewayCvv, setPaymentGatewayCvv] = useState("");
  const [paymentGatewayUpiId, setPaymentGatewayUpiId] = useState("");
  const [paymentGatewayLoading, setPaymentGatewayLoading] = useState(false);
  const [paymentGatewayTimer, setPaymentGatewayTimer] = useState(120);
  const [paymentGatewayStatus, setPaymentGatewayStatus] = useState(null);

  useEffect(() => {
    const countdown = setInterval(() => {
      setPaymentGatewayTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    if (paymentGatewayTimer === 0) {
      setPaymentGatewayStatus("failed");
      setTimeout(() => {
        props.setShowPaymentGateway(false);
        props.setPaymentStatus(false);
      }, 2000);
    }

    return () => clearInterval(countdown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paymentGatewayTimer]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setPaymentGatewayLoading(true);

    setTimeout(() => {
      const isSuccess = Math.random() > 0.2;
      setPaymentGatewayStatus(
        isSuccess
          ? Constants.PAYMENT_GATEWAY.SUCCESS
          : Constants.PAYMENT_GATEWAY.FAILED
      );
      setPaymentGatewayLoading(false);

      if (isSuccess) {
        props.setDisableCheckoutBtn(true);
      }

      setTimeout(() => {
        if (isSuccess) {
          props.setPaymentGatewayTransactionId(generateTransactionId());
          props.setPaymentStatus(true);
        } else {
          props.setPaymentStatus(false);
        }

        props.setShowPaymentGateway(false);
      }, 2000);
    }, 2000);
  };

  const handleBack = () => {
    props.setShowPaymentGateway(false);
    setPaymentGatewayStatus(null);
    setPaymentGatewayTimer(120);
    setPaymentGatewayCardNumber("");
    setPaymentGatewayExpiry("");
    setPaymentGatewayCvv("");
    setPaymentGatewayUpiId("");
  };

  return (
    <div className="paymentGatewayParentContainer">
      <div
        className={`paymentGatewayContainer ${
          paymentGatewayStatus === Constants.PAYMENT_GATEWAY.SUCCESS
            ? "paymentGatewaySuccessBg"
            : paymentGatewayStatus === Constants.PAYMENT_GATEWAY.FAILED
            ? "paymentGatewayFailureBg"
            : ""
        }`}
      >
        {paymentGatewayLoading && (
          <div className="paymentGatewayLoadingSpinner"></div>
        )}

        {paymentGatewayStatus === Constants.PAYMENT_GATEWAY.SUCCESS ? (
          <div className="paymentGatewaySuccess paymentGatewayAnimateSuccess">
            <FaCheckCircle className="paymentGatewaySuccessIcon" />
            <h2>{window.LABELS.PAYMENT_GATEWAY.PAYMENT_SUCCESSFUL}</h2>
            <button className="paymentGatewayBackButton" onClick={handleBack}>
              <FaArrowLeft /> {window.LABELS.PAYMENT_GATEWAY.BACK_BTN_TEXT}
            </button>
          </div>
        ) : paymentGatewayStatus === Constants.PAYMENT_GATEWAY.FAILED ? (
          <div className="paymentGatewayFailure paymentGatewayAnimateFailure">
            <FaTimesCircle className="paymentGatewayFailureIcon" />
            <h2>{window.LABELS.PAYMENT_GATEWAY.PAYMENT_FAILED_TEXT}</h2>
            <p>{window.LABELS.PAYMENT_GATEWAY.PLEASE_TRY_AGAIN_TEXT}</p>
            <button className="paymentGatewayBackButton" onClick={handleBack}>
              <FaTimes /> {window.LABELS.PAYMENT_GATEWAY.TRY_AGAIN_BTN_TEXT}
            </button>
          </div>
        ) : (
          <>
            <h2>{window.LABELS.PAYMENT_GATEWAY.HEADING}</h2>
            <p>
              <FaClock /> {window.LABELS.PAYMENT_GATEWAY.TIME_LEFT_TEXT}{" "}
              {paymentGatewayTimer} {window.LABELS.PAYMENT_GATEWAY.SECONDS_TEXT}
            </p>
            <label className="paymentGatewaySelectPaymentLabel">
              {window.LABELS.PAYMENT_GATEWAY.SELECT_PAYMENT_MODE_TEXT}
            </label>
            <select
              className="paymentGatewaySelect"
              onChange={(e) => setPaymentGatewayMode(e.target.value)}
              value={paymentGatewayMode}
            >
              <option value="card">
                {window.LABELS.PAYMENT_GATEWAY.CREDIT_OR_DEBIT_CARD_TEXT}
              </option>
              <option value="upi">
                {window.LABELS.PAYMENT_GATEWAY.UPI_TEXT}
              </option>
            </select>
            <form onSubmit={handleSubmit}>
              {paymentGatewayMode === "card" && (
                <>
                  <div className="paymentGatewayInputGroup">
                    <label>
                      <FaCreditCard />{" "}
                      {window.LABELS.PAYMENT_GATEWAY.CARD_NUMBER_TEXT}
                    </label>
                    <input
                      type="text"
                      placeholder={
                        window.LABELS.PAYMENT_GATEWAY.CARD_NUMBER_PLACEHOLDER
                      }
                      value={paymentGatewayCardNumber}
                      onChange={(e) =>
                        setPaymentGatewayCardNumber(e.target.value)
                      }
                      required
                    />
                  </div>
                  <div className="paymentGatewayInputRow">
                    <div className="paymentGatewayInputGroup">
                      <label>
                        <FaCalendarAlt />{" "}
                        {window.LABELS.PAYMENT_GATEWAY.EXPIRY_DATE_TEXT}
                      </label>
                      <input
                        type="text"
                        placeholder={
                          window.LABELS.PAYMENT_GATEWAY.EXPIRY_DATE_PLACEHOLDER
                        }
                        value={paymentGatewayExpiry}
                        onChange={(e) =>
                          setPaymentGatewayExpiry(e.target.value)
                        }
                        required
                      />
                    </div>
                    <div className="paymentGatewayInputGroup">
                      <label>
                        <FaLock /> {window.LABELS.PAYMENT_GATEWAY.CVV_TEXT}
                      </label>
                      <input
                        type="text"
                        placeholder={
                          window.LABELS.PAYMENT_GATEWAY.CVV_PLACEHOLDER
                        }
                        value={paymentGatewayCvv}
                        onChange={(e) => setPaymentGatewayCvv(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </>
              )}

              {paymentGatewayMode === "upi" && (
                <div className="paymentGatewayInputGroup">
                  <label>{window.LABELS.PAYMENT_GATEWAY.UPI_ID_TEXT}</label>
                  <input
                    type="text"
                    placeholder={
                      window.LABELS.PAYMENT_GATEWAY.UPI_ID_PLACEHOLDER
                    }
                    value={paymentGatewayUpiId}
                    onChange={(e) => setPaymentGatewayUpiId(e.target.value)}
                    required
                  />
                </div>
              )}
              <button
                className="paymentGatewayButton"
                type="submit"
                disabled={paymentGatewayLoading || paymentGatewayTimer === 0}
              >
                {paymentGatewayLoading
                  ? window.LABELS.PAYMENT_GATEWAY.PROCESSING_BTN_TEXT
                  : window.LABELS.PAYMENT_GATEWAY.PAY_NOW_BTN_TEXT}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default PaymentGateway;
