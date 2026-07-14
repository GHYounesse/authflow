import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Keyboard,
  useWindowDimensions,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "react-native-vector-icons/Ionicons";
import CustomOtpInput from "@/components/CustomOtpInput";
import { useState, useEffect } from "react";
import { colors } from "@/constants/theme";
import { useCountdown } from "@/hooks/useCountdown";
import { verifyEmailCode, resendVerificationCode } from "@/services/auth";
import { ApiError } from "@/services/api";

type VerifyAddressScreenProps = {
  email: string;
};

const RESEND_COOLDOWN_SECONDS = 60;

export default function VerifyAddressScreen({
  email,
}: VerifyAddressScreenProps) {
  const { width } = useWindowDimensions();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { secondsLeft: timer, reset: resetTimer } = useCountdown(
    RESEND_COOLDOWN_SECONDS,
  );

  const handleContinue = async () => {
    Keyboard.dismiss();

    if (code.length !== 6) {
      setError("Veuillez entrer un code valide à 6 chiffres");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await verifyEmailCode({ email, code });
    } catch (err: unknown) {
      setError(
        err instanceof ApiError ? err.message : "Une erreur est survenue",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      setLoading(true);
      setError(null);
      await resendVerificationCode(email);
      resetTimer();
    } catch (err: unknown) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Impossible de renvoyer le code",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => () => setCode(""), []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Icon
          name="arrow-back"
          size={26}
          color={colors.black}
          style={styles.backIcon}
        />
        <Text style={styles.headerTitle}>Verify your email address</Text>
        <View />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "height" : "padding"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.description}>
            We sent a verification 6-digit code to your email address.{"\n"}
            Enter it below.
          </Text>

          <CustomOtpInput
            length={6}
            value={code}
            error={!!error}
            onChange={(val) => {
              setCode(val);
              if (error) setError(null);
            }}
          />

          {error && <Text style={styles.errorText}>{error}</Text>}

          <Text style={styles.resendTxt}>
            {timer > 0 ? `Re-send in ${timer}s` : "Didn't receive the code?"}
          </Text>
          <Pressable
            onPress={handleResend}
            disabled={timer > 0 || loading}
            style={{ paddingVertical: width * 0.01 }}
          >
            <Text style={styles.resendText}>Resend</Text>
          </Pressable>
        </ScrollView>

        {/* Sticky bottom button */}
        <Pressable
          style={styles.button}
          onPress={handleContinue}
          disabled={loading}
        >
          <Text style={styles.buttonText}>Submit</Text>
        </Pressable>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 10,
  },
  headerTitle: {
    fontSize: 18,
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
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 16,
  },
  resendTxt: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 16,
  },
  resendText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.primary,
    textAlign: "center",
  },
  errorText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.errorText,
    textAlign: "center",
    marginTop: 8,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 10,
    width: "90%",
    alignSelf: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: {
    color: colors.white,
    fontWeight: "700",
    fontSize: 16,
  },
  backIcon: {
    paddingHorizontal: 10,
  },
});
