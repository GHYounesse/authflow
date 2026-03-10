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

export default function GetStartedScreen({ total, activeIndex, setActiveIndex }: ScreenProps) {
    const { width } = useWindowDimensions();
    const handleBack = () => {
        if (activeIndex > 0) {
            setActiveIndex(activeIndex - 1);
        }
    };
    const handleGetStarted = () => {
        // Navigate to the main app or authentication screen
    }
    return (
        <SafeAreaView  style={styles.container} >
            <View style={styles.skipRow} >
                
            </View>
            <View style={styles.center} >
                    <Image
                      source={require("@/assets/images/getstarted.png")}
                       style={{ width: width * 0.75, height: width * 0.75 }}
                      resizeMode="contain"
                    />
                    <Indicators total={total} activeIndex={activeIndex}/>
                    <View>
                        <Text style={styles.title} >Let’s Get Started!</Text>
                        <Text style={styles.subtitle}>Sign up now to unlock your productivity journey and connect with your tasks seamlessly.</Text>
                    </View>
                  </View>
            <View style={styles.bottomRow} >
                <Pressable style={[styles.backButton]} onPress={handleBack}>
                    <Text style={styles.backButtonText} >Back</Text>
                </Pressable>
                <Pressable style={({ pressed }) => [
            styles.button,
            { opacity: pressed ? 0.8 : 1 },
          ]} onPress={handleGetStarted}>
                    <Text style={styles.buttonText} >Get Started</Text>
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