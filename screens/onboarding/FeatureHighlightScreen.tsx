import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, Image, Dimensions,Pressable } from "react-native";
import { Link } from "expo-router";
import { StyleSheet } from "react-native";
import Indicators from "@/components/Indicators";
import { useWindowDimensions } from "react-native";

type ScreenProps = {
    total: number;
    activeIndex: number;
    setActiveIndex: (index: number) => void;
}


export default function FeatureHighlightScreen({ total, activeIndex, setActiveIndex }: ScreenProps) {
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
        <SafeAreaView  style={styles.container} >
            <View style={styles.skipRow} >
                <Link href="/" style={styles.skipText}>Skip</Link>
            </View>
            <View style={styles.center} >
                    <Image
                      source={require("@/assets/images/feature_highlight.png")}
                       style={{ width: width * 0.75, height: width * 0.75 }}
                      resizeMode="contain"
                    />
                    <Indicators total={total} activeIndex={activeIndex}/>
                    <View>
                        <Text style={styles.title} >Track Your Progress</Text>
                        <Text style={styles.subtitle}>Stay on top of your goals with real-time updates and smart reminders.</Text>
                    </View>
                  </View>
            <View style={styles.bottomRow} >
                <Pressable style={[styles.backButton]} onPress={handleBack}>
                    <Text style={styles.backButtonText} >Back</Text>
                </Pressable>
                <Pressable style={({ pressed }) => [
            styles.button,
            { opacity: pressed ? 0.8 : 1 },
          ]} onPress={handleNext}>
                    <Text style={styles.buttonText} >Next</Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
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
    color: "#007BFF",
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
    color: "#007BFF",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#2AC7B7",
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
    backgroundColor: "#007BFF",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },
  backButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
backButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#007BFF",
  },
});