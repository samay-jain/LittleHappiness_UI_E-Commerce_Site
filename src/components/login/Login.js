import React, { useState, useEffect } from "react";
import "./Login.css";
import { validateEmail, validatePassword } from "../utils/Validations";
import Notification from "../utils/Notification";
import Constants from "../utils/Constants";
import { generateHeaders, postRequest } from "../utils/ApiHelper";
import { Link, useNavigate } from "react-router-dom";
import Route from "../utils/Routes";
import { ENDPOINTS } from "../config/Endpoints.js"

export default function Login() {
  const navigate = useNavigate();

  const [isTokenPresent, ] = useState(sessionStorage.getItem(Constants.TOKEN)!=null?true:false);
    useEffect(() => {
      if(isTokenPresent)
        navigate(Route.LANDING_PAGE);
        
    },[isTokenPresent, navigate])

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [disableBtn, setDisableBtn] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setDisableBtn(true);

    if(!validateEmail(email)) {
      Notification(Constants.MESSAGE.ERROR, Constants.LOGIN.INVALID_EMAIL);
      return;
    }

    if(email?.length>Constants.REGISTER.MAX_CHARACTER_LIMIT)
    {
      Notification(Constants.MESSAGE.ERROR, Constants.LOGIN.INVALID_EMAIL+" you can enter max "+Constants.REGISTER.MAX_CHARACTER_LIMIT+" characters for email!");
      return;
    }

    if(!validatePassword(password)) {
      Notification(Constants.MESSAGE.ERROR, Constants.LOGIN.INVALID_CREDENTIALS);
      return;
    }

    const header = generateHeaders();
    const requestBody = {
      email: email,
      hashedPassword: password,
    };

    Notification(Constants.MESSAGE.SUCCESS, Constants.LOGIN.LOGGING_IN);

    const response = await postRequest(ENDPOINTS.USER.LOGIN, requestBody, header);

    if(response?.success === true) {
      sessionStorage.setItem(Constants.TOKEN, response.data.token);
      sessionStorage.setItem(Constants.USER_ROLE.ROLE, response.data.role);

      Notification(Constants.MESSAGE.SUCCESS, Constants.LOGIN.LOGIN_SUCCESS);
      if(response?.data?.role===Constants.USER_ROLE.CUSTOMER)
        navigate(Route.LANDING_PAGE);
      else if(response?.data?.role===Constants.USER_ROLE.RETAILER)
        navigate(Route.RETAILER_LANDING_PAGE);
      else if(response?.data?.role===Constants.USER_ROLE.ADMIN)
        navigate(Route.ADMIN_LANDING_PAGE);
    } 
    else {
      Notification(Constants.MESSAGE.ERROR, Constants.LOGIN.INVALID_CREDENTIALS);
    }
    setDisableBtn(false);
  };

  return (
    <div className="loginParent">
      <Notification />
      <div className="loginBox">
        <form className="loginForm">
          <h1 className="loginHeading">{window.LABELS.LOGIN.LOGIN_PAGE_HEADING}</h1>

          <input
            className="loginInputs"
            type="text"
            placeholder={window.LABELS.LOGIN.PLACEHOLDER_ENTER_EMAIL}
            value={email}
            onChange={(e) => setEmail(e.target.value.toLowerCase())}
          />

          <input
            className="loginInputs"
            type="password"
            placeholder={window.LABELS.LOGIN.PLACEHOLDER_ENTER_PASSWORD}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="loginBtn" type="submit" onClick={handleLogin} disabled={disableBtn}>
            {window.LABELS.LOGIN.LOGIN_BUTTON_TEXT}
          </button>

          <span className="loginPageRegisterLinkContainer">
            <p>{window.LABELS.LOGIN.NEW_USER_TEXT}</p>
            <Link to={Route.REGISTRATION_PAGE} >
              &nbsp;{window.LABELS.LOGIN.REGISTER_LINK_TEXT}
            </Link>
          </span>
        </form>
      </div>
    </div>
  );
}
