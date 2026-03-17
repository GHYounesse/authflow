import { View, Text, StyleSheet, Pressable, Keyboard, useWindowDimensions, ScrollView, Platform,KeyboardAvoidingView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from 'react-native-vector-icons/Ionicons';
import CustomOtpInput from "@/components/CustomOtpInput";
import { useState, useEffect } from "react";


export default function VerifyAddressScreen() {
    const { width } = useWindowDimensions();
    const [code, setCode] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [timer, setTimer] = useState(60);

    const handleContinue = async () => {
        Keyboard.dismiss();

        if (code.length !== 6) {
            setError("Veuillez entrer un code valide à 6 chiffres");
            return;
        }

        try {
            setLoading(true);
            setError(null);
            // Call API here
        } catch (err: any) {
            if (err.response?.data?.message) setError(err.response.data.message);
            else if (err.request) setError("Problème de connexion internet");
            else setError("Une erreur est survenue");
        } finally {
            setLoading(false);
        }
    };

    const handleResend = async () => {
        try {
            setLoading(true);
            setError(null);
            setTimer(60);
            // Resend API call
        } catch (err: any) {
            setError(err.response?.data?.message || "Impossible de renvoyer le code");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => () => setCode(""), []);
    useEffect(() => {
        if (timer > 0) {
            const interval = setInterval(() => setTimer(t => t - 1), 1000);
            return () => clearInterval(interval);
        }
    }, [timer]);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Icon name='arrow-back' size={26} color="black" style={{ paddingHorizontal: 10 }} />
                <Text style={styles.headerTitle}>Verify your email address</Text>
                <View />
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ?"height": "padding"  }
                style={{ flex: 1 }}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContainer}
                    keyboardShouldPersistTaps="handled"
                >
                    <Text style={styles.description}>
                        We sent a verification 6-digit code to your email address.{"\n"}Enter it below.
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
                    <Pressable onPress={handleResend} disabled={timer > 0 || loading} style={{ paddingVertical: width * 0.01 }}>
                        <Text style={styles.resendText}>Resend</Text>
                    </Pressable>
                </ScrollView>

                {/* Sticky bottom button */}
                <Pressable style={styles.button} onPress={handleContinue}>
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
        color: "#007BFF",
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
        color: "#007BFF",
        textAlign: "center",
    },
    errorText: {
        fontSize: 16,
        fontWeight: "600",
        color: "red",
        textAlign: "center",
        marginTop: 8,
    },
    button: {
        backgroundColor: "#007BFF",
        paddingVertical: 14,
        borderRadius: 10,
        width: "90%",
        alignSelf: "center",
        alignItems: "center",
        marginBottom: 20,
    },
    buttonText: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 16,
    },
});