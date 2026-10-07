import {
  hasErrors,
  validateField,
  validateLogin,
  validateRegister,
  type RegisterFields,
} from "./validation";

const valid: RegisterFields = {
  name: "Jane",
  email: "jane@example.com",
  password: "secret123",
  confirmPassword: "secret123",
};

describe("validateField", () => {
  it("requires a name", () => {
    expect(validateField("name", { ...valid, name: "  " })).toBe(
      "Name is required",
    );
    expect(validateField("name", valid)).toBe("");
  });

  it("validates email format", () => {
    expect(validateField("email", { ...valid, email: "" })).toBe(
      "Email is required",
    );
    expect(validateField("email", { ...valid, email: "a@b.c" })).toBe(
      "Invalid email address",
    );
    expect(
      validateField("email", { ...valid, email: " jane@example.com " }),
    ).toBe("");
  });

  it("enforces password rules", () => {
    const check = (password: string) =>
      validateField("password", { ...valid, password });
    expect(check("")).toBe("Password is required");
    expect(check("abc123")).toMatch(/at least 8/);
    expect(check("abcdefgh")).toMatch(/letter and a number/);
    expect(check("12345678")).toMatch(/letter and a number/);
    expect(check("abcd1234")).toBe("");
  });

  it("checks that passwords match", () => {
    expect(
      validateField("confirmPassword", { ...valid, confirmPassword: "" }),
    ).toBe("Confirm your password");
    expect(
      validateField("confirmPassword", { ...valid, confirmPassword: "nope" }),
    ).toBe("Passwords do not match");
    expect(validateField("confirmPassword", valid)).toBe("");
  });
});

describe("validateRegister / hasErrors", () => {
  it("reports no errors for valid input", () => {
    expect(hasErrors(validateRegister(valid))).toBe(false);
  });

  it("reports errors for empty input", () => {
    const errors = validateRegister({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
    expect(hasErrors(errors)).toBe(true);
    expect(Object.values(errors).every(Boolean)).toBe(true);
  });
});

describe("validateLogin", () => {
  it("only requires a valid email and a non-empty password", () => {
    expect(validateLogin({ email: "jane@example.com", password: "x" })).toEqual(
      { email: "", password: "" },
    );
    expect(validateLogin({ email: "bad", password: "" })).toEqual({
      email: "Invalid email address",
      password: "Password is required",
    });
  });
});
