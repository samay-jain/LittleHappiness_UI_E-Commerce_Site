import React from "react";
import { Navigate } from "react-router-dom";
import Constants from "./Constants";
import Route from "./Routes";

const PrivateRoute = ({ children, allowedRoles }) => {
  const isAuthenticated = sessionStorage.getItem(Constants.TOKEN);
  const userRole = sessionStorage.getItem(Constants.USER_ROLE.ROLE);

  if(!isAuthenticated)
    return <Navigate to={Route.LOGIN_PAGE} />;


  if(allowedRoles && !allowedRoles.includes(userRole)) {
    if(userRole===Constants.USER_ROLE.ADMIN)
      return <Navigate to={Route.ADMIN_LANDING_PAGE}/>
    else if(userRole===Constants.USER_ROLE.CUSTOMER)
      return <Navigate to={Route.LANDING_PAGE}/>;
    else if(userRole===Constants.USER_ROLE.RETAILER)
      return <Navigate to={Route.RETAILER_LANDING_PAGE}/>
  }

  return children;
};

export default PrivateRoute;
