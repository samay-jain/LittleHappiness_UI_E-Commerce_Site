import React, { Fragment, Component } from "react";
import PropTypes from 'prop-types';
import "./PasswordInput.css";

const validatePassword = password => {
  const minLength = 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasDigits = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  return password.length >= minLength && hasUpperCase && hasLowerCase && hasDigits && hasSpecialChar;
};

const getPasswordStrength = password => {
  if (!password) return { text: "", color: "", level: "" };
  if (validatePassword(password)) return { text: "Strong", color: "#3CB170", level: "strong" };

  let strengths = 0;
  if (password.length >= 8) strengths++;
  if (/[0-9]/.test(password)) strengths++;
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strengths++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strengths += 2;

  console.log(strengths)

  if (strengths < 3) return { text: "Weak", color: "#DF2222", level: "weak" };
  if (strengths < 5) return { text: "Fair", color: "#FFB660", level: "fair" };

  return { text: "Strong", color: "#3CB170", level: "strong" };
};

class PasswordInput extends Component {
  static defaultProps = {
    value: "",
    onChange: () => {},
    inputClassName: "passwowrd-input",
    placeholder: "",
    disabled: false,
    statusClassName: "status-style",
    passwordStrength: () => {},
    strengthStyle: {},
    type: "text"
  };

  constructor(props) {
    super(props);
    this.state = {
      strengthText: "",
      strengthColor: "",
    };
  }

  handleColorChange = e => {
    const { value } = e.target;
    const { text, color, level } = getPasswordStrength(value);

    this.props.onChange(e);
    this.setState({ strengthText: text, strengthColor: color });
    this.props.passwordStrength(level);
  };

  render() {
    return (
      <Fragment>
        <div className="password-container">
          <input
            type={this.props.type}
            value={this.props.value}
            placeholder={this.props.placeholder}
            onChange={this.handleColorChange}
            className={this.props.inputClassName}
            disabled={this.props.disabled}
            data-strength={this.state.strengthText}
          />
          <span
            className={this.props.statusClassName}
            style={{ color: this.state.strengthColor }}
          > 
            {this.state.strengthText ? ` Your password is ${this.state.strengthText.toLowerCase()}` : ""}
          </span>
        </div>
        <div style={this.props.strengthStyle} className="meter-container">
          <div className={`${this.state.strengthText === "Weak" ? "red-indicator" : "gray-indicator"}`} />
          <div className={`${this.state.strengthText === "Fair" ? "fair-indicator" : "gray-indicator"}`} />
          <div className={`${this.state.strengthText === "Strong" ? "strong-indicator" : "gray-indicator"}`} />
        </div>
      </Fragment>
    );
  }
}

PasswordInput.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  inputClassName: PropTypes.string,
  placeholder: PropTypes.string,
  disabled: PropTypes.bool,
  statusClassName: PropTypes.string,
  passwordStrength: PropTypes.func,
  strengthStyle: PropTypes.object,
  type: PropTypes.string
};

export default PasswordInput;