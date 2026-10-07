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
import { useAuth } from "@/context/AuthContext";
import { loginUser } from "@/services/auth";
import { ApiError } from "@/services/api";
import {
  validateLogin,
  type LoginErrors,
  type LoginFields,
} from "@/utils/validation";

const EMPTY_ERRORS: LoginErrors = { email: "", password: "" };

export default function LoginScreen() {
  const router = useRouter();
  const { signIn } = useAuth();
  const { width } = useWindowDimensions();
  const [values, setValues] = useState<LoginFields>({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<LoginErrors>(EMPTY_ERRORS);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const passwordInputRef = useRef<TextInput>(null);

  const handleChange = (field: keyof LoginFields) => (text: string) => {
    const next = { ...values, [field]: text };
    setValues(next);
    setSubmitError(null);
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateLogin(next)[field] }));
    }
  };

  const handleSubmit = async () => {
    if (submitting) return;

    const newErrors = validateLogin(values);
    setErrors(newErrors);
    if (Object.values(newErrors).some(Boolean)) return;

    const email = values.email.trim();

    try {
      setSubmitting(true);
      setSubmitError(null);
      const { token } = await loginUser({ email, password: values.password });
      // The route guard moves the user to the signed-in stack automatically.
      await signIn(token);
    } catch (err: unknown) {
      if (err instanceof ApiError && err.status === 403) {
        // Account exists but the email hasn't been verified yet.
        router.push({ pathname: "/verify-email", params: { email } });
        return;
      }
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
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>Log in to your AuthFlow account</Text>
          </View>

          <View style={styles.card}>
            <FormField
              label="Email Address"
              icon="mail-outline"
              placeholder="Enter your email address"
              value={values.email}
              error={errors.email}
              onChangeText={handleChange("email")}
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
              placeholder="Enter your password"
              value={values.password}
              error={errors.password}
              onChangeText={handleChange("password")}
              editable={!submitting}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="current-password"
              textContentType="password"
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
                <Text style={styles.buttonText}>Log in</Text>
              )}
            </TouchableOpacity>

            <Text style={styles.linkText}>
              Don&apos;t have an account?
              <Link href="/register" style={styles.link}>
                {" "}
                Register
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
