import Constants from "./Constants";

const deleteTokenAndRole = () => {
    sessionStorage.removeItem(Constants.TOKEN);
    sessionStorage.removeItem(Constants.USER_ROLE.ROLE);
}

export {deleteTokenAndRole};