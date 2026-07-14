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

type ScreenProps = {
  total: number;
  activeIndex: number;
  setActiveIndex: (index: number) => void;
};

export default function FeatureHighlightScreen({
  total,
  activeIndex,
  setActiveIndex,
}: ScreenProps) {
  const { width } = useWindowDimensions();
  const handleBack = () => {
    if (activeIndex > 0) {
      setActiveIndex(activeIndex - 1);
    }
  };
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
          source={require("@/assets/images/feature_highlight.png")}
          style={{ width: width * 0.75, height: width * 0.75 }}
          resizeMode="contain"
        />
        <Indicators total={total} activeIndex={activeIndex} />
        <View>
          <Text style={styles.title}>Track Your Progress</Text>
          <Text style={styles.subtitle}>
            Stay on top of your goals with real-time updates and smart
            reminders.
          </Text>
        </View>
      </View>
      <View style={styles.bottomRow}>
        <Pressable style={[styles.backButton]} onPress={handleBack}>
          <Text style={styles.backButtonText}>Back</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            { opacity: pressed ? 0.8 : 1 },
          ]}
          onPress={handleNext}
        >
          <Text style={styles.buttonText}>Next</Text>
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
    justifyContent: "space-between",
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
  backButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.primary,
  },
});
