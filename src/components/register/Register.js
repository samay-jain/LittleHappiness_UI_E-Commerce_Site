import React, { useState, useEffect} from 'react'
import "./Register.css"
import { Link, useNavigate } from 'react-router-dom';
import Notification from '../utils/Notification';
import Constants from '../utils/Constants';
import Route from '../utils/Routes';
import { validateEmail, validateGSTNumber, validateName, validatePAN, validatePassword, validatePincode } from '../utils/Validations';
import { generateHeaders, postRequest } from '../utils/ApiHelper';
import { parsePhoneNumberFromString } from "libphonenumber-js";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { ENDPOINTS } from '../config/Endpoints';
import PasswordInput from '../common/PasswordInput';


export default function Register() {

    const navigate = useNavigate();

    const [isTokenPresent, ] = useState(sessionStorage.getItem(Constants.TOKEN)!=null?true:false);

    useEffect(() => {
        if(isTokenPresent)
            navigate(Route.LANDING_PAGE);
        
    },[isTokenPresent, navigate])
    

    const [role, setRole] = useState(Constants.USER_ROLE.CUSTOMER);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [mobileNo, setMobileNo] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');


    const [address, setAddress] = useState('');
    const [landMark, setLandMark] = useState('');
    const [city, setCity] = useState('');
    const [state, setState] = useState('');
    const [pincode, setPincode] = useState('');
    const [alternateMobileNo, setAlternateMobileNo] = useState('');


    const [companyName, setCompanyName] = useState('');
    const [PAN, setPAN] = useState('');
    const [gstNumber, setgstNumber] = useState('');


    const [nextClick, setNextClick] = useState(0);
    const [completeUserData, setCompleteUserData] = useState([]);

    const [disableBtn, setDisableBtn] = useState(false);

    const registerUser = async (data) => {
        setDisableBtn(true);
        const response = await postRequest(ENDPOINTS.USER.CREATE, data, generateHeaders());
        if(response?.success===true)
        {
            Notification(Constants.MESSAGE.SUCCESS, Constants.REGISTER.REGISTRATION_SUCCESS);
            navigate(Route.LOGIN_PAGE);
        }
        else if(response?.success===false)
        {
            Notification(Constants.MESSAGE.ERROR, response?.message);
        }
        else
            Notification(Constants.MESSAGE.ERROR, Constants.REGISTER.REGISTRATION_FAIL);

        setDisableBtn(false);
    };
    
    const handleNextClick = async (e) => {
        e.preventDefault();
    
        if(nextClick === 0) {
            if(name !== '' && validateName(name)) {
                if(name.length>Constants.REGISTER.MAX_CHARACTER_LIMIT)
                {
                    Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.MAX_CHARACTER_LIMIT_EXCEEDED+" Characters are limited to "+Constants.REGISTER.MAX_CHARACTER_LIMIT+" for name!");
                    return;
                }
                if(validateEmail(email)) {
                    if(email.length>Constants.REGISTER.MAX_CHARACTER_LIMIT)
                    {
                        Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.MAX_CHARACTER_LIMIT_EXCEEDED+" Characters are limited to "+Constants.REGISTER.MAX_CHARACTER_LIMIT+" for email!");
                        return;
                    }
                    if(mobileNo!=='') 
                    {
                        if(validatePassword(password)) 
                        {
                            if(password.length>Constants.REGISTER.MAX_CHARACTER_LIMIT_PASSWORD)
                            {
                                Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.MAX_CHARACTER_LIMIT_EXCEEDED+" Characters are limited to "+Constants.REGISTER.MAX_CHARACTER_LIMIT_PASSWORD+" for password!");
                                return;
                            }
                            if(password === confirmPassword) 
                            {
                                const userData = {
                                    name,
                                    email,
                                    mobileNo,
                                    hashedPassword: password,
                                    role,
                                };
                                setCompleteUserData(userData);
                                setNextClick(1);
                            } 
                            else {
                                Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.PASSWORDS_MUST_BE_SAME);
                            }
                        } 
                        else {
                            Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.INVALID_PASSWORD);
                        }
                    } 
                    else {
                        Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.INVALID_MOBILE_NUMBER);
                    }
                } 
                else {
                    Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.INVALID_EMAIL);
                }
            } 
            else {
                Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.INVALID_NAME);
            }
        } 
        else if(nextClick === 1) {
            if(address !== '') 
            {
                if(address.length>Constants.REGISTER.MAX_CHARACTER_LIMIT_ADDRESS)
                {
                    Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.MAX_CHARACTER_LIMIT_EXCEEDED+" Characters are limited to "+Constants.REGISTER.MAX_CHARACTER_LIMIT_ADDRESS+" for address!");
                    return;
                }
                if(landMark !== '') {
                    if(landMark.length>Constants.REGISTER.MAX_CHARACTER_LIMIT_LANDMARK)
                    {
                        Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.MAX_CHARACTER_LIMIT_EXCEEDED+" Characters are limited to "+Constants.REGISTER.MAX_CHARACTER_LIMIT_LANDMARK+" for landmark!");
                        return;
                    }
                    if(city !== '') {
                        if(city.length>Constants.REGISTER.MAX_CHARACTER_LIMIT_CITY)
                        {
                            Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.MAX_CHARACTER_LIMIT_EXCEEDED+" Characters are limited to "+Constants.REGISTER.MAX_CHARACTER_LIMIT_CITY+" for city!");
                            return;
                        }
                        if(state !== '') {
                            if(state.length>Constants.REGISTER.MAX_CHARACTER_LIMIT_STATE)
                            {
                                Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.MAX_CHARACTER_LIMIT_EXCEEDED+" Characters are limited to "+Constants.REGISTER.MAX_CHARACTER_LIMIT_STATE+" for state!");
                                return;
                            }
                            if(validatePincode(pincode)) {
                                if(alternateMobileNo!=='') {
                                    const userAddressData = [{
                                        address,
                                        landMark,
                                        city,
                                        state,
                                        pincode,
                                        mobileNo: alternateMobileNo,
                                    }];
                                    const updatedUserData = { ...completeUserData, addresses: userAddressData };
                                    setCompleteUserData(updatedUserData);
    
                                    if(role === Constants.USER_ROLE.CUSTOMER) {
                                        Notification(Constants.MESSAGE.SUCCESS, Constants.REGISTER.SIGNING_UP);
                                        await registerUser(updatedUserData);
                                    } 
                                    else {
                                        setNextClick(2);
                                    }
                                } 
                                else {
                                    Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.INVALID_MOBILE_NUMBER);
                                }
                            } 
                            else {
                                Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.INVALID_PINCODE);
                            }
                        } 
                        else {
                            Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.INVALID_STATE);
                        }
                    } 
                    else {
                        Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.INVALID_CITY);
                    }
                } 
                else {
                    Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.INVALID_LANDMARK);
                }
            } 
            else {
                Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.INVALID_ADDRESS);
            }
        } 
        else if(nextClick === 2) {
            if(companyName !== '') {
                if(companyName.length>Constants.REGISTER.MAX_CHARACTER_LIMIT)
                {
                    Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.MAX_CHARACTER_LIMIT_EXCEEDED+" Characters are limited to "+Constants.REGISTER.MAX_CHARACTER_LIMIT+" for Company Name!");
                    return;
                }
                if(validatePAN(PAN)) {
                    if(validateGSTNumber(gstNumber)) {
                        const retailerData = {
                            companyName,
                            panNo: PAN,
                            gstNumber,
                        };
                        const updatedUserData = { ...completeUserData, retailer: retailerData };
                        setCompleteUserData(updatedUserData);
    
                        Notification(Constants.MESSAGE.SUCCESS, Constants.REGISTER.SIGNING_UP);
                        await registerUser(updatedUserData); 
                    } 
                    else {
                        Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.INVALID_GST_NUMBER);
                    }
                } 
                else {
                    Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.INVALID_PAN);
                }
            } 
            else {
                Notification(Constants.MESSAGE.WARNING, Constants.REGISTER.INVALID_COMPANY_NAME);
            }
        }
    };

    const validateMobileNumber = (value, countryCode = "IN") => {
        try {
            const formattedValue = value.startsWith("+") ? value : `+${value}`;
            const phoneNumber = parsePhoneNumberFromString(formattedValue, countryCode);
            return phoneNumber && phoneNumber.isValid();
        } 
        catch (error) {
            return false;
        }
    };
    
    const handlePhoneChange = (value, ...state) => {
        if(validateMobileNumber(value)) {
            state[0](value);
        } 
    };
    
  return (
    <div className='registerParent'>
    <Notification/>
      <div className='registerBox'>
      {
        nextClick===0?
        <form className='registerForm'>
            <h1 className='registerHeadingMain'>{window.LABELS.REGISTER.REGISTER_HEADING}</h1>

            <div className='registerFormContentHeading'>
                <h2 className='registerHeading '>{window.LABELS.REGISTER.PERSONAL_DETAILS_FORM_HEADING}</h2>
            </div>

            <div className='registerDropDownContainer'>
                <label className='registerDropDownLabel registerInputFontsAndStylings' htmlFor="users">{window.LABELS.REGISTER.USERTYPE}</label>

                <select className='registerDropDownSelect registerInputFontsAndStylings' name="users" id="users" onChange={(e)=>{
                    return setRole(e.target.value)}}>
                    <option className='registerDropDownOptions registerInputFontsAndStylings' defaultValue={Constants.USER_ROLE.CUSTOMER}>{Constants.USER_ROLE.CUSTOMER}</option>
                    <option className='registerDropDownOptions registerInputFontsAndStylings' defaultValue={Constants.USER_ROLE.RETAILER}>{Constants.USER_ROLE.RETAILER}</option>
                </select>
            </div>

            <input className='registerInputs registerInputFontsAndStylings' type='text' placeholder={window.LABELS.REGISTER.ENTER_NAME_PLACEHOLDER} onChange={(e)=>setName(e.target.value)}/>

            <input className='registerInputs registerInputFontsAndStylings' type='email' placeholder={window.LABELS.REGISTER.ENTER_EMAIL_PLACEHOLDER} value={email} onChange={(e)=>setEmail(e.target.value.toLowerCase())}/>

            <PhoneInput country={"in"} placeholder={window.LABELS.REGISTER.ENTER_MOBILE_NUMBER_PLACEHOLDER} value={mobileNo} onChange={(value) => handlePhoneChange(value, setMobileNo)} />

            <div className='registerPasswordAndConfirmPasswordContainer'>
                <PasswordInput value={password} onChange={e => setPassword(e.target.value) } placeholder={window.LABELS.REGISTER.SET_NEW_PASSWORD_PLACEHOLDER} type="password"/>

                <input className='registerInputs registerPasswordAndConfirmPassword registerInputFontsAndStylings' type='password' placeholder={window.LABELS.REGISTER.CONFIRM_PASSWORD} onChange={(e)=>setConfirmPassword(e.target.value)}/>
            </div>

            <button className='registerBtn registerInputFontsAndStylings' type='submit' onClick={handleNextClick}>{window.LABELS.REGISTER.BTN_NEXT}</button>

            <span className='registerPageLoginLinkContainer'>
                <p>{window.LABELS.REGISTER.ALREADY_REGISTERED_HEADING}</p>
                <Link to={Route.LOGIN_PAGE}>&nbsp; {window.LABELS.REGISTER.LOGIN_LINK_HEADING}</Link>            
            </span>
        </form>



        :nextClick===1?
        <form className='registerForm'>
            <h1 className='registerHeading'>{window.LABELS.REGISTER.REGISTER_HEADING}</h1>

            <div className='registerFormContentHeading'>
                <h2 className='registerHeading '>{window.LABELS.REGISTER.DEFAULT_ADDRESS_HEADING}</h2>
            </div>
            
            <input className='registerInputs registerInputFontsAndStylings' type='text' placeholder={window.LABELS.REGISTER.ENTER_ADDRESS_PLACEHOLDER} value={address!==undefined ?address:""} onChange={(e)=>setAddress(e.target.value)}/>
            
            <input className='registerInputs registerInputFontsAndStylings' type='text' placeholder={window.LABELS.REGISTER.ENTER_LANDMARK_PLACEHOLDER} value={landMark!==undefined?landMark:""} onChange={(e)=>setLandMark(e.target.value)}/>

            <div className='registerPasswordAndConfirmPasswordContainer'>
                <input className='registerInputs registerPasswordAndConfirmPassword registerInputFontsAndStylings' type='text' placeholder={window.LABELS.REGISTER.ENTER_CITY_PLACEHOLDER} value={city!==undefined?city:""} onChange={(e)=>setCity(e.target.value)}/>
                <input className='registerInputs registerPasswordAndConfirmPassword registerInputFontsAndStylings' type='text' placeholder={window.LABELS.REGISTER.ENTER_STATE_PLACEHOLDER} value={state!==undefined?state:""} onChange={(e)=>setState(e.target.value)}/>
            </div>

                <input className='registerInputs registerInputFontsAndStylings' type='number' placeholder={window.LABELS.REGISTER.ENTER_PINCODE_PLACEHOLDER} value={pincode!==undefined?pincode:""} onChange={(e)=>setPincode(e.target.value)}/>


                <PhoneInput country={"in"} placeholder={window.LABELS.REGISTER.ENTER_ALTERNATE_MOBILE_NUMBER} value={alternateMobileNo} onChange={(value) => handlePhoneChange(value, setAlternateMobileNo)} />

            <button className='registerBtn registerInputFontsAndStylings' type='submit' onClick={handleNextClick} disabled={disableBtn}>{role===Constants.USER_ROLE.CUSTOMER? window.LABELS.REGISTER.SIGN_UP_BTN_HEADING: window.LABELS.REGISTER.NEXT_BTN_HEADING}</button>

            <span className='registerPageLoginLinkContainer'>
                <p>{window.LABELS.REGISTER.ALREADY_REGISTERED_HEADING}</p>
                <Link to={Route.LOGIN_PAGE}>&nbsp; {window.LABELS.REGISTER.LOGIN_LINK_HEADING}</Link>
            </span>
        </form>



        :nextClick===2 && role==='Retailer' && <form className='registerForm'>
            <h1 className='registerHeading'>{window.LABELS.REGISTER.REGISTER_HEADING}</h1>

            <div className='registerFormContentHeading'>
                <h2 className='registerHeading '>{window.LABELS.REGISTER.RETAILER_DETAILS_HEADING}</h2>
            </div>

            <input className='registerInputs registerInputFontsAndStylings' type='text' placeholder={window.LABELS.REGISTER.ENTER_COMPANY_NAME_HEADING} value={companyName} onChange={(e)=>setCompanyName(e.target.value)}/>

            <input className='registerInputs registerInputFontsAndStylings' type='text' placeholder={window.LABELS.REGISTER.ENTER_PAN_NUMBER_HEADING} value={PAN} onChange={(e)=>setPAN(e.target.value.toUpperCase())} />

            <input className='registerInputs registerInputFontsAndStylings' type='text' placeholder={window.LABELS.REGISTER.ENTER_GST_NUMBER_HEADING} value={gstNumber} onChange={(e)=>setgstNumber(e.target.value.toUpperCase())} />

            <button className='registerBtn registerInputFontsAndStylings' type='submit' onClick={handleNextClick} disabled={disableBtn}>{window.LABELS.REGISTER.SIGN_UP_BTN_HEADING}</button>

            <span className='registerPageLoginLinkContainer'>
                <p>{window.LABELS.REGISTER.ALREADY_REGISTERED_HEADING}</p>
                <Link to={Route.LOGIN_PAGE}>&nbsp; {window.LABELS.REGISTER.LOGIN_LINK_HEADING}</Link>
            </span>
        </form>
      }
      </div>
    </div>
  )
}
