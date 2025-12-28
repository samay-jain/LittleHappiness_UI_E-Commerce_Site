import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Login from "./Login";

jest.mock("../utils/Validations", () => ({
  validateEmail: jest.fn(),
  validatePassword: jest.fn(),
}));

jest.mock("../utils/Notification", () => jest.fn());
jest.mock("../utils/ApiHelper", () => ({
  generateHeaders: jest.fn(),
  postRequest: jest.fn(),
}));
jest.mock("react-router-dom", () => ({
  useNavigate: jest.fn(),
  Link: ({ children }) => <div>{children}</div>,
}));

describe("Login Component", () => {
  test("renders login page with initial state", () => {
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );
    expect(screen.getByPlaceholderText("Enter your email")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter your password")).toBeInTheDocument();
    expect(screen.getByText("Login")).toBeDisabled();
  });

  test("enables button when inputs are filled", () => {
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText("Enter your email"), {
      target: { value: "test@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("Enter your password"), {
      target: { value: "password123" },
    });

    expect(screen.getByText("Login")).not.toBeDisabled();
  });

  test("shows error for invalid email", () => {
    const { validateEmail } = require("../utils/Validations");
    const Notification = require("../utils/Notification");
    validateEmail.mockReturnValue(false);

    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText("Enter your email"), {
      target: { value: "invalidemail" },
    });
    fireEvent.click(screen.getByText("Login"));

    expect(Notification).toHaveBeenCalledWith(
      "ERROR",
      "Invalid email provided."
    );
  });

  test("navigates to landing page if already logged in", () => {
    const { useNavigate } = require("react-router-dom");
    const mockNavigate = jest.fn();
    useNavigate.mockImplementation(() => mockNavigate);

    sessionStorage.setItem("TOKEN", "dummyToken");

    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    expect(mockNavigate).toHaveBeenCalledWith("/landing");
  });

  test("calls API on form submission", async () => {
    const { postRequest } = require("../utils/ApiHelper");
    const { validateEmail, validatePassword } = require("../utils/Validations");
    const Notification = require("../utils/Notification");

    validateEmail.mockReturnValue(true);
    validatePassword.mockReturnValue(true);
    postRequest.mockResolvedValue({ success: true, data: { token: "dummyToken", role: "customer" } });

    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText("Enter your email"), {
      target: { value: "test@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("Enter your password"), {
      target: { value: "password123" },
    });
    fireEvent.click(screen.getByText("Login"));

    expect(postRequest).toHaveBeenCalledWith(
      "/login",
      { email: "test@example.com", hashedPassword: "password123" },
      expect.any(Object)
    );
    expect(Notification).toHaveBeenCalledWith("SUCCESS", "Logging in...");
  });
});
