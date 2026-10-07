import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Keyboard,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "react-native-vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useState } from "react";
import CustomOtpInput from "@/components/CustomOtpInput";
import { colors } from "@/constants/theme";
import { useCountdown } from "@/hooks/useCountdown";
import { verifyEmailCode, resendVerificationCode } from "@/services/auth";
import { ApiError } from "@/services/api";

type VerifyAddressScreenProps = {
  email: string;
};

const CODE_LENGTH = 6;
const RESEND_COOLDOWN_SECONDS = 60;

export default function VerifyAddressScreen({
  email,
}: VerifyAddressScreenProps) {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);
  const [verified, setVerified] = useState(false);
  const { secondsLeft, reset: resetTimer } = useCountdown(
    RESEND_COOLDOWN_SECONDS,
  );

  const goBack = () =>
    router.canGoBack() ? router.back() : router.replace("/register");

  const verify = async (value: string) => {
    if (verifying) return;
    Keyboard.dismiss();

    if (value.length !== CODE_LENGTH) {
      setError(`Please enter the ${CODE_LENGTH}-digit code`);
      return;
    }

    try {
      setVerifying(true);
      setError(null);
      setInfo(null);
      await verifyEmailCode({ email, code: value });
      setVerified(true);
    } catch (err: unknown) {
      setError(err instanceof ApiError ? err.message : "Something went wrong");
    } finally {
      setVerifying(false);
    }
  };

  const handleResend = async () => {
    try {
      setResending(true);
      setError(null);
      setInfo(null);
      await resendVerificationCode(email);
      setCode("");
      resetTimer();
      setInfo("A new code has been sent to your email");
    } catch (err: unknown) {
      setError(
        err instanceof ApiError ? err.message : "Unable to resend the code",
      );
    } finally {
      setResending(false);
    }
  };

  if (!email) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centered}>
          <Text style={styles.title}>Missing email address</Text>
          <Text style={styles.description}>
            Please go back and register again.
          </Text>
          <Pressable
            style={styles.button}
            onPress={() => router.replace("/register")}
            accessibilityRole="button"
          >
            <Text style={styles.buttonText}>Back to register</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  if (verified) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centered}>
          <Icon name="checkmark-circle" size={80} color={colors.accent} />
          <Text style={styles.title}>Email verified</Text>
          <Text style={styles.description}>
            Your email address has been confirmed.
          </Text>
          <Pressable
            style={styles.button}
            onPress={() => router.replace("/login")}
            accessibilityRole="button"
          >
            <Text style={styles.buttonText}>Continue</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const canResend = secondsLeft === 0 && !resending && !verifying;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable
          onPress={goBack}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          style={styles.backButton}
        >
          <Icon name="arrow-back" size={26} color={colors.black} />
        </Pressable>
        <Text style={styles.headerTitle}>Verify your email address</Text>
        <View style={styles.backButton} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "height" : "padding"}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.description}>
            We sent a {CODE_LENGTH}-digit code to{"\n"}
            <Text style={styles.email}>{email}</Text>
            {"\n"}Enter it below.
          </Text>

          <CustomOtpInput
            length={CODE_LENGTH}
            value={code}
            error={!!error}
            onChange={(val) => {
              setCode(val);
              if (error) setError(null);
            }}
            onFilled={verify}
          />

          {error ? (
            <Text style={styles.errorText} accessibilityLiveRegion="polite">
              {error}
            </Text>
          ) : null}
          {info ? (
            <Text style={styles.infoText} accessibilityLiveRegion="polite">
              {info}
            </Text>
          ) : null}

          <View style={styles.resendRow}>
            {secondsLeft > 0 ? (
              <Text style={styles.resendHint}>
                Resend code in {secondsLeft}s
              </Text>
            ) : (
              <>
                <Text style={styles.resendHint}>
                  Didn&apos;t receive the code?
                </Text>
                <Pressable
                  onPress={handleResend}
                  disabled={!canResend}
                  hitSlop={8}
                  accessibilityRole="button"
                >
                  {resending ? (
                    <ActivityIndicator color={colors.primary} />
                  ) : (
                    <Text style={styles.resendLink}>Resend</Text>
                  )}
                </Pressable>
              </>
            )}
          </View>
        </ScrollView>

        <Pressable
          style={[
            styles.button,
            styles.stickyButton,
            verifying && styles.disabled,
          ]}
          onPress={() => verify(code)}
          disabled={verifying}
          accessibilityRole="button"
          accessibilityState={{ disabled: verifying, busy: verifying }}
        >
          {verifying ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <Text style={styles.buttonText}>Submit</Text>
          )}
        </Pressable>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 10,
  },
  backButton: {
    width: 40,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.primary,
    textAlign: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: colors.primary,
    textAlign: "center",
  },
  scrollContainer: {
    flexGrow: 1,
    alignItems: "center",
    padding: 25,
  },
  description: {
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 24,
  },
  email: {
    fontWeight: "700",
    color: colors.primary,
  },
  errorText: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.errorText,
    textAlign: "center",
    marginTop: 12,
  },
  infoText: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.accent,
    textAlign: "center",
    marginTop: 12,
  },
  resendRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 24,
    minHeight: 28,
  },
  resendHint: {
    fontSize: 15,
    color: colors.textMuted,
  },
  resendLink: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.primary,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 10,
    width: "90%",
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    minHeight: 48,
  },
  stickyButton: {
    marginBottom: 20,
  },
  disabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: colors.white,
    fontWeight: "700",
    fontSize: 16,
  },
});
