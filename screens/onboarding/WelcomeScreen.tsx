import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { Link } from "expo-router";
import Indicators from "@/components/Indicators";
import { colors } from "@/constants/theme";

type WelcomeScreenProps = {
  total: number;
  activeIndex: number;
  setActiveIndex: (index: number) => void;
};

export default function WelcomeScreen({
  total,
  activeIndex,
  setActiveIndex,
}: WelcomeScreenProps) {
  const { width } = useWindowDimensions();
  const handleNext = () => {
    if (activeIndex < total - 1) {
      setActiveIndex(activeIndex + 1);
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.skipRow}>
        <Link href="/register" style={styles.skipText}>
          Skip
        </Link>
      </View>
      <View style={styles.center}>
        <Image
          source={require("@/assets/images/welcome_img.png")}
          style={{ width: width * 0.75, height: width * 0.75 }}
          resizeMode="contain"
        />
        <Indicators total={total} activeIndex={activeIndex} />
        <View>
          <Text style={styles.title}>Welcome to AuthFlow</Text>
          <Text style={styles.subtitle}>
            Your seamless authentication experience starts here.
          </Text>
        </View>
      </View>
      <View style={styles.bottomRow}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            { opacity: pressed ? 0.8 : 1 },
          ]}
          onPress={handleNext}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: 20,
  },
  skipRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingVertical: 16,
  },
  skipText: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.primary,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: colors.primary,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: colors.accent,
    textAlign: "center",
    marginTop: 8,
    fontWeight: "500",
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingVertical: 16,
  },
  button: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.white,
  },
});
