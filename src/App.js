import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductsPage from "./components/products/ProductsPage";
import AddProduct from "./components/products/AddProduct";
import PaymentGateway from "./components/payment/PaymentGateway";
import Login from "./components/login/Login";
import PrivateRoute from "./components/utils/PrivateRoute";
import ProfilePage from "./components/profile/ProfilePage";
import AddressPage from "./components/address/AddressPage";
import CustomerOrders from "./components/orders/CustomerOrders";
import CartComponent from "./components/cart/CartComponent";
import CustomerLandingPage from "./components/Homepage/CustomerLandingPage";
import CustomerNavbar from "./components/navbar/CustomerNavbar";
import Register from "./components/register/Register";
import ProductDetails from "./components/products/ProductDetails";
import Breadcrumbs from "./components/common/Breadcrumbs";
import ROUTE from "./components/utils/Routes";
import RetailerProductList from "./components/retailer/products/RetailerProductList";
import RetailerHomepage from "./components/Homepage/RetailerHomepage";
import Constants from "./components/utils/Constants";
function App() {

  return (
    <BrowserRouter>
      <CustomerNavbar />
      <Breadcrumbs />
      <Routes>
        <Route path="/addProduct" element={<AddProduct />} />
        <Route path="/paymentGateway" element={<PaymentGateway />} />
        <Route path={ROUTE.PRODUCTS_PAGE} element={<ProductsPage />} />
        <Route path={ROUTE.PRODUCT_DETAILS_PAGE} element={<ProductDetails />} />
        <Route path={ROUTE.LANDING_PAGE} element={<CustomerLandingPage />}>
          <Route path={ROUTE.LOGIN_PAGE} element={<Login />} />
          <Route path={ROUTE.REGISTRATION_PAGE} element={<Register />} />
        </Route>
        <Route path="/" element={<CustomerLandingPage/>}/>

        <Route
          path={ROUTE.RETAILER_PRODUCT_LIST_PAGE}
          element={<RetailerProductList />}
        />
        <Route
          path={ROUTE.RETAILER_PRODUCT_LIST_PAGE}
          element={<RetailerHomepage />}
        />

        {/* User and Admin access */}

        <Route
          path={ROUTE.PROFILE_PAGE}
          element={
            <PrivateRoute
              allowedRoles={[
                Constants.USER_ROLE.CUSTOMER,
                Constants.USER_ROLE.ADMIN,
                Constants.USER_ROLE.RETAILER,
              ]}
            >
              <ProfilePage />
            </PrivateRoute>
          }
        />

        <Route
          path={ROUTE.ADDRESS_PAGE}
          element={
            <PrivateRoute
              allowedRoles={[
                Constants.USER_ROLE.CUSTOMER,
                Constants.USER_ROLE.ADMIN,
              ]}
            >
              <AddressPage />
            </PrivateRoute>
          }
        />

        <Route
          path={ROUTE.ORDERS_PAGE}
          element={
            <PrivateRoute
              allowedRoles={[
                Constants.USER_ROLE.CUSTOMER,
                Constants.USER_ROLE.ADMIN,
              ]}
            >
              <CustomerOrders />
            </PrivateRoute>
          }
        />

        <Route
          path={ROUTE.CART_PAGE}
          element={
            <PrivateRoute
              allowedRoles={[
                Constants.USER_ROLE.CUSTOMER,
                Constants.USER_ROLE.ADMIN,
              ]}
            >
              <CartComponent />
            </PrivateRoute>
          }
        />

        {/* Retailer and Admin access */}
        <Route
          path={ROUTE.RETAILER_LANDING_PAGE}
          element={
            <PrivateRoute
              allowedRoles={[
                Constants.USER_ROLE.RETAILER,
                Constants.USER_ROLE.ADMIN,
              ]}
            >
              <RetailerHomepage />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
