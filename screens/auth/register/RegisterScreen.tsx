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
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import Icon from "react-native-vector-icons/Ionicons";
import { Link, useRouter } from "expo-router";
import { colors } from "@/constants/theme";
import { registerUser } from "@/services/auth";
import { ApiError } from "@/services/api";

export default function RegisterScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const validateForm = () => {
    const newErrors: {
      name: string;
      email: string;
      password: string;
      confirmPassword: string;
    } = {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    };

    // Name
    if (!name.trim()) newErrors.name = "Name is required";

    // Email
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Invalid email address";
    }

    // Password
    if (!password) newErrors.password = "Password is required";
    else if (password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    // Confirm password
    if (!confirmPassword) newErrors.confirmPassword = "Confirm your password";
    else if (confirmPassword !== password)
      newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };
  const isValid =
    name &&
    email &&
    password &&
    confirmPassword &&
    password === confirmPassword;

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      setSubmitting(true);
      setSubmitError(null);
      await registerUser({ name, email, password });
      router.push({ pathname: "/verify-email", params: { email } });
    } catch (err: unknown) {
      setSubmitError(
        err instanceof ApiError ? err.message : "Une erreur est survenue",
      );
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <SafeAreaView style={[styles.container]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1 }}
        >
          <View style={[styles.header]}>
            <Image
              source={require("@/assets/images/authflow_icon.png")}
              style={{ width: width * 0.3, height: width * 0.3 }}
              resizeMode="contain"
            />
            <Text style={[styles.title]}>Create An Account</Text>
          </View>
          <View style={[styles.registerform]}>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Name</Text>
              <TextInput
                placeholder="Enter your name"
                style={styles.input}
                onChangeText={setName}
                placeholderTextColor={colors.placeholder}
                value={name}
              />
              {errors.name ? (
                <Text style={styles.errorText}>{errors.name}</Text>
              ) : null}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email Address</Text>
              <View style={[styles.emailContainer]}>
                <Icon
                  name="mail-outline"
                  size={22}
                  color={colors.textMuted}
                  style={styles.emailIcon}
                />
                <TextInput
                  style={styles.emailInput}
                  onChangeText={setEmail}
                  placeholder="Enter your email address"
                  value={email}
                  placeholderTextColor={colors.placeholder}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
              {errors.email ? (
                <Text style={styles.errorText}>{errors.email}</Text>
              ) : null}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.passwordContainer}>
                <TextInput
                  style={styles.passwordInput}
                  onChangeText={setPassword}
                  value={password}
                  placeholderTextColor={colors.placeholder}
                  placeholder="Enter your password"
                  secureTextEntry={!showPassword}
                  autoCorrect={false}
                />

                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeButton}
                >
                  <Icon
                    name={showPassword ? "eye-off" : "eye"}
                    size={22}
                    color={colors.textMuted}
                  />
                </TouchableOpacity>
              </View>
              {errors.password ? (
                <Text style={styles.errorText}>{errors.password}</Text>
              ) : null}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Confirm Password</Text>
              <View style={styles.passwordContainer}>
                <TextInput
                  style={styles.passwordInput}
                  onChangeText={setConfirmPassword}
                  value={confirmPassword}
                  placeholderTextColor={colors.placeholder}
                  placeholder="Confirm your password"
                  secureTextEntry={!showConfirmPassword}
                  autoCorrect={false}
                />

                <TouchableOpacity
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={styles.eyeButton}
                >
                  <Icon
                    name={showConfirmPassword ? "eye-off" : "eye"}
                    size={22}
                    color={colors.textMuted}
                  />
                </TouchableOpacity>
              </View>
              {errors.confirmPassword ? (
                <Text style={styles.errorText}>{errors.confirmPassword}</Text>
              ) : null}
            </View>
            {submitError ? (
              <Text style={styles.errorText}>{submitError}</Text>
            ) : null}
            <TouchableOpacity
              style={[
                styles.button,
                { opacity: isValid && !submitting ? 1 : 0.5 },
              ]}
              disabled={!isValid || submitting}
              onPress={handleSubmit}
            >
              <Text style={styles.buttonText}>Register</Text>
            </TouchableOpacity>
            <Text style={styles.linkText}>
              Have an account already?
              <Link href="/" style={styles.link}>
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
    padding: 10,
  },
  header: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: colors.primary,
    textAlign: "center",
    paddingTop: 10,
  },
  registerform: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 20,
    alignItems: "center",
    gap: 4,
    width: "100%",
    maxWidth: 400,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.primary,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 10,
    width: "100%",
    borderRadius: 10,
    borderColor: colors.primary,
    backgroundColor: colors.white,
    color: colors.text,
  },
  inputContainer: {
    width: "100%",
    marginBottom: 16,
    alignItems: "flex-start",
    gap: 6,
  },
  emailContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: colors.white,
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  emailIcon: {
    paddingHorizontal: 10,
  },
  emailInput: {
    flex: 1,
    paddingVertical: 10,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: colors.white,
    borderRadius: 8,
    paddingHorizontal: 10,
  },

  passwordInput: {
    flex: 1,
    paddingVertical: 10,
    paddingRight: 10,
  },
  eyeButton: {
    padding: 5,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    marginTop: 20,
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
  errorText: {
    color: colors.errorText,
    fontSize: 12,
    marginTop: 4,
  },
});
