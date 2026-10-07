export type RegisterFields = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type FormErrors = Record<keyof RegisterFields, string>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PASSWORD_MIN_LENGTH = 8;

export function validateField(
  field: keyof RegisterFields,
  values: RegisterFields,
): string {
  switch (field) {
    case "name":
      return values.name.trim() ? "" : "Name is required";
    case "email": {
      const email = values.email.trim();
      if (!email) return "Email is required";
      return EMAIL_REGEX.test(email) ? "" : "Invalid email address";
    }
    case "password": {
      const { password } = values;
      if (!password) return "Password is required";
      if (password.length < PASSWORD_MIN_LENGTH)
        return `Password must be at least ${PASSWORD_MIN_LENGTH} characters`;
      if (!/[A-Za-z]/.test(password) || !/\d/.test(password))
        return "Password must contain a letter and a number";
      return "";
    }
    case "confirmPassword":
      if (!values.confirmPassword) return "Confirm your password";
      return values.confirmPassword === values.password
        ? ""
        : "Passwords do not match";
  }
}

export function validateRegister(values: RegisterFields): FormErrors {
  return {
    name: validateField("name", values),
    email: validateField("email", values),
    password: validateField("password", values),
    confirmPassword: validateField("confirmPassword", values),
  };
}

export function hasErrors(errors: FormErrors): boolean {
  return Object.values(errors).some((message) => message !== "");
}

export type LoginFields = Pick<RegisterFields, "email" | "password">;
export type LoginErrors = Record<keyof LoginFields, string>;

export function validateLogin({ email, password }: LoginFields): LoginErrors {
  return {
    email: validateField("email", { email } as RegisterFields),
    password: password ? "" : "Password is required",
  };
}
