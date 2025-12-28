import React, { useState, useEffect } from "react";
import "./CustomerNavbar.css";
import userProfileIcon from "../../images/userIcon.png";
import cartIcon from "../../images/cart.png";
import { Link, useNavigate } from "react-router-dom";
import searchIcon from "../../images/search.png";
import Constants from "../utils/Constants";
import Route from "../utils/Routes";

import { useDispatch, useSelector } from "react-redux";
import { fetchTotalCartQuantity } from "../utils/CartOperations";

export default function CustomerNavbar() {
  const navigate = useNavigate();

  const [userRole, setUserRole] = useState(null);

  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [isTokenPresent, setIsTokenPresent] = useState(
    sessionStorage.getItem(Constants.TOKEN) != null ? true : false
  );

  const handleSearchClick = (e) => {
    e.preventDefault();
    navigate(Route.PRODUCTS_PAGE, { state: { searchKey: e.target.value } });
  };

  const handleSearchForRetailer = (e) => {
    e.preventDefault();
    navigate(Route.RETAILER_PRODUCT_LIST_PAGE, {
      state: { searchKey: e.target.value },
    });
  };

  const showDropdown = () => {
    setDropdownVisible(true);
  };
  const hideDropdown = () => {
    setDropdownVisible(false);
  };
  const handleDropdownMouseEnter = () => {
    setDropdownVisible(true);
  };
  const handleDropdownMouseLeave = () => {
    setDropdownVisible(false);
  };

  const handleLogout = (e) => {
    e.preventDefault();

    if (isTokenPresent === false) navigate(Route.LOGIN_PAGE);
    else {
      sessionStorage.removeItem(Constants.TOKEN);
      sessionStorage.removeItem(Constants.USER_ROLE.ROLE);
      setIsTokenPresent(false);
    }
  };

  const dispatch = useDispatch();
  const totalCartItemQuantity = useSelector(
    (state) => state.cart.totalCartItemQuantity
  );
  if (totalCartItemQuantity == null) 
    fetchTotalCartQuantity(dispatch);

  useEffect(() => {
    if (sessionStorage.getItem(Constants.TOKEN) != null) {
      setIsTokenPresent(true);
      setUserRole(sessionStorage.getItem(Constants.USER_ROLE.ROLE));
    }
  }, [navigate]);

  return (
    <div className="customerNavbarParent">
      <div className="customerNavbarRow">

          <div className="customerNavbarColumn">
            <h1
              className="customerNavbarSiteHeading"
              onClick={() => userRole === Constants.USER_ROLE.RETAILER? navigate(Route.RETAILER_LANDING_PAGE): navigate(Route.LANDING_PAGE)}
            >
              {window.LABELS.NAVBAR.HEADING}
            </h1>
          </div>

        <div className="customerNavbarMiddleColumn">
          {(userRole === Constants.USER_ROLE.CUSTOMER || userRole == null) && (
            <div className="customerNavbarColumn">
              <Link to={Route.PRODUCTS_PAGE}>
                {window.LABELS.NAVBAR.PRODUCTS_NAVIGATION}
              </Link>
              <Link to="">{window.LABELS.NAVBAR.CATEGORIES_NAVIGATION}</Link>
            </div>
          )}

          {userRole === Constants.USER_ROLE.RETAILER && (
            <div className="customerNavbarColumn">
              <Link to={Route.RETAILER_LANDING_PAGE}>
                {window.LABELS.NAVBAR.HOME_NAVIGATION}
              </Link>
            </div>
          )}

          <div className="customerNavbarColumn">
            <img
              className="customerNavbarSearchIcon"
              src={searchIcon}
              alt="searchIcon"
            />
            <input
              className="searchBarInput"
              type="text"
              placeholder={window.LABELS.NAVBAR.SEARCH_INPUT_FIELD_PLACEHOLDER}
              onChange={
                userRole == null ||
                userRole === Constants.USER_ROLE.CUSTOMER ||
                userRole === Constants.USER_ROLE.ADMIN
                  ? (e) => handleSearchClick(e)
                  : userRole === Constants.USER_ROLE.RETAILER
                  ? (e) => handleSearchForRetailer(e)
                  : ""
              }
            />
          </div>
        </div>

        <div className="customerNavbarColumn">
          {(userRole === Constants.USER_ROLE.CUSTOMER || userRole === null) && (
            <div className="cartIconWithBadge">
              <img
                className="customerNavbarIcon"
                src={cartIcon}
                alt="cartIcon"
                onClick={() => {
                  navigate(Route.CART_PAGE);
                }}
              />
              {totalCartItemQuantity > 0 && (
                <span className="cartQuantityBadge">
                  {totalCartItemQuantity}
                </span>
              )}
            </div>
          )}

          <img
            className="customerNavbarIcon customerNavbarProfileIcon"
            src={userProfileIcon}
            alt="profileIcon"
            onMouseEnter={showDropdown}
            onMouseLeave={hideDropdown}
          />
          {dropdownVisible &&
            (userRole === Constants.USER_ROLE.CUSTOMER ||
              userRole === null) && (
              <div
                className="customerNavbarDropdownMenu"
                onMouseEnter={handleDropdownMouseEnter}
                onMouseLeave={handleDropdownMouseLeave}
              >
                <Link to={Route.PROFILE_PAGE}>
                  {window.LABELS.NAVBAR.NAVBAR_DROPDOWN.PROFILE_OPTION}
                </Link>
                <Link to={Route.ADDRESS_PAGE}>
                  {window.LABELS.NAVBAR.NAVBAR_DROPDOWN.SAVED_ADDRESS_OPTION}
                </Link>
                <Link to={Route.ORDERS_PAGE}>
                  {window.LABELS.NAVBAR.NAVBAR_DROPDOWN.ORDERS_OPTION}
                </Link>
                <a href="/user/products" onClick={handleLogout}>
                  {isTokenPresent
                    ? window.LABELS.NAVBAR.NAVBAR_DROPDOWN.LOGOUT_OPTION
                    : window.LABELS.NAVBAR.NAVBAR_DROPDOWN
                        .LOGIN_OR_REGISTER_OPTION}
                </a>
              </div>
            )}

          {dropdownVisible && userRole === Constants.USER_ROLE.RETAILER && (
            <div
              className="customerNavbarDropdownMenu"
              onMouseEnter={handleDropdownMouseEnter}
              onMouseLeave={handleDropdownMouseLeave}
            >
              <Link to={Route.PROFILE_PAGE}>
                {window.LABELS.NAVBAR.NAVBAR_DROPDOWN.PROFILE_OPTION}
              </Link>
              <Link to={Route.RETAILER_PRODUCT_LIST_PAGE}>
                {window.LABELS.NAVBAR.NAVBAR_DROPDOWN.VIEW_PRODUCTS_OPTION}
              </Link>
              <a href="/user/products" onClick={handleLogout}>
                {isTokenPresent
                  ? window.LABELS.NAVBAR.NAVBAR_DROPDOWN.LOGOUT_OPTION
                  : window.LABELS.NAVBAR.NAVBAR_DROPDOWN
                      .LOGIN_OR_REGISTER_OPTION}
              </a>
            </div>
          )}

          {dropdownVisible && userRole === Constants.USER_ROLE.ADMIN && (
            <div
              className="customerNavbarDropdownMenu"
              onMouseEnter={handleDropdownMouseEnter}
              onMouseLeave={handleDropdownMouseLeave}
            >
              <Link to={Route.PROFILE_PAGE}>
                {window.LABELS.NAVBAR.NAVBAR_DROPDOWN.PROFILE_OPTION}
              </Link>
              <Link to={Route.ADDRESS_PAGE}>
                {window.LABELS.NAVBAR.NAVBAR_DROPDOWN.SAVED_ADDRESS_OPTION}
              </Link>
              <Link to={Route.ORDERS_PAGE}>
                {window.LABELS.NAVBAR.NAVBAR_DROPDOWN.ORDERS_OPTION}
              </Link>
              <Link to={Route.RETAILER_PRODUCT_LIST_PAGE}>
                {window.LABELS.NAVBAR.NAVBAR_DROPDOWN.VIEW_PRODUCTS_OPTION}
              </Link>
              <a href="/user/products" onClick={handleLogout}>
                {isTokenPresent
                  ? window.LABELS.NAVBAR.NAVBAR_DROPDOWN.LOGOUT_OPTION
                  : window.LABELS.NAVBAR.NAVBAR_DROPDOWN
                      .LOGIN_OR_REGISTER_OPTION}
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
