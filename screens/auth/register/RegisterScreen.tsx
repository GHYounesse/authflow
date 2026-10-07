import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import React, { useRef, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import { Link, useRouter } from "expo-router";
import { colors } from "@/constants/theme";
import FormField from "@/components/FormField";
import { registerUser } from "@/services/auth";
import { ApiError } from "@/services/api";
import {
  hasErrors,
  validateField,
  validateRegister,
  type FormErrors,
  type RegisterFields,
} from "@/utils/validation";

const EMPTY_ERRORS: FormErrors = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export default function RegisterScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [values, setValues] = useState<RegisterFields>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<FormErrors>(EMPTY_ERRORS);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const emailInputRef = useRef<TextInput>(null);
  const passwordInputRef = useRef<TextInput>(null);
  const confirmPasswordInputRef = useRef<TextInput>(null);

  const handleChange = (field: keyof RegisterFields) => (text: string) => {
    const next = { ...values, [field]: text };
    setValues(next);
    setSubmitError(null);

    // Only re-validate fields that are already showing an error, so users
    // aren't nagged while typing for the first time.
    setErrors((prev) => {
      const updated = { ...prev };
      if (prev[field]) updated[field] = validateField(field, next);
      if (field === "password" && prev.confirmPassword) {
        updated.confirmPassword = validateField("confirmPassword", next);
      }
      return updated;
    });
  };

  const handleBlur = (field: keyof RegisterFields) => () => {
    if (!values[field]) return;
    setErrors((prev) => ({ ...prev, [field]: validateField(field, values) }));
  };

  const handleSubmit = async () => {
    if (submitting) return;

    const newErrors = validateRegister(values);
    setErrors(newErrors);
    if (hasErrors(newErrors)) return;

    try {
      setSubmitting(true);
      setSubmitError(null);
      const email = values.email.trim();
      await registerUser({
        name: values.name.trim(),
        email,
        password: values.password,
      });
      router.push({ pathname: "/verify-email", params: { email } });
    } catch (err: unknown) {
      setSubmitError(
        err instanceof ApiError ? err.message : "Something went wrong",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.flex}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.header}>
            <Image
              source={require("@/assets/images/authflow_icon.png")}
              style={{ width: width * 0.3, height: width * 0.3 }}
              resizeMode="contain"
            />
            <Text style={styles.title}>Create An Account</Text>
            <Text style={styles.subtitle}>
              Sign up to get started with AuthFlow
            </Text>
          </View>

          <View style={styles.card}>
            <FormField
              label="Name"
              icon="person-outline"
              placeholder="Enter your name"
              value={values.name}
              error={errors.name}
              onChangeText={handleChange("name")}
              onBlur={handleBlur("name")}
              editable={!submitting}
              autoComplete="name"
              textContentType="name"
              returnKeyType="next"
              onSubmitEditing={() => emailInputRef.current?.focus()}
            />

            <FormField
              ref={emailInputRef}
              label="Email Address"
              icon="mail-outline"
              placeholder="Enter your email address"
              value={values.email}
              error={errors.email}
              onChangeText={handleChange("email")}
              onBlur={handleBlur("email")}
              editable={!submitting}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              textContentType="emailAddress"
              returnKeyType="next"
              onSubmitEditing={() => passwordInputRef.current?.focus()}
            />

            <FormField
              ref={passwordInputRef}
              label="Password"
              icon="lock-closed-outline"
              password
              placeholder="At least 8 characters, with a number"
              value={values.password}
              error={errors.password}
              onChangeText={handleChange("password")}
              onBlur={handleBlur("password")}
              editable={!submitting}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="password-new"
              textContentType="newPassword"
              returnKeyType="next"
              onSubmitEditing={() => confirmPasswordInputRef.current?.focus()}
            />

            <FormField
              ref={confirmPasswordInputRef}
              label="Confirm Password"
              icon="lock-closed-outline"
              password
              placeholder="Confirm your password"
              value={values.confirmPassword}
              error={errors.confirmPassword}
              onChangeText={handleChange("confirmPassword")}
              onBlur={handleBlur("confirmPassword")}
              editable={!submitting}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="password-new"
              textContentType="newPassword"
              returnKeyType="done"
              onSubmitEditing={handleSubmit}
            />

            {submitError ? (
              <Text
                style={styles.submitErrorText}
                accessibilityLiveRegion="polite"
              >
                {submitError}
              </Text>
            ) : null}

            <TouchableOpacity
              style={[styles.button, submitting && styles.buttonDisabled]}
              disabled={submitting}
              onPress={handleSubmit}
              accessibilityRole="button"
              accessibilityState={{ disabled: submitting, busy: submitting }}
            >
              {submitting ? (
                <ActivityIndicator color={colors.white} />
              ) : (
                <Text style={styles.buttonText}>Register</Text>
              )}
            </TouchableOpacity>

            <Text style={styles.linkText}>
              Have an account already?
              <Link href="/login" style={styles.link}>
                {" "}
                Log in
              </Link>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 16,
  },
  header: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: colors.primary,
    textAlign: "center",
    paddingTop: 10,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.textMuted,
    textAlign: "center",
    marginTop: 4,
  },
  card: {
    width: "100%",
    maxWidth: 400,
    alignSelf: "center",
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    gap: 4,
    ...Platform.select({
      web: {
        boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.06)",
      },
      default: {
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 2,
      },
    }),
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
    minHeight: 48,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: colors.white,
    fontWeight: "700",
    fontSize: 16,
  },
  linkText: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 10,
  },
  link: {
    color: colors.primary,
    fontWeight: "600",
  },
  submitErrorText: {
    color: colors.errorText,
    fontSize: 14,
    textAlign: "center",
    marginVertical: 4,
  },
});
