import React, { useEffect, useRef } from "react";
import {
  View,
  Image,
  Animated,
  Easing,
  Dimensions,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { colors } from "@/constants/theme";

const { width } = Dimensions.get("window");
const LOADER_DOT_SIZES = [20, 17, 14, 11, 8, 5, 3, 1];
const LOADER_RADIUS = width * 0.1;

export function SplashScreen() {
  const rotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(rotate, {
        toValue: 1,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
  }, [rotate]);

  const rotateInterpolate = rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          source={require("@/assets/images/authflow_icon.png")}
          style={{ width: width * 0.5, height: width * 0.5 }}
          resizeMode="contain"
        />
      </View>

      <View style={styles.loaderContainer}>
        <Animated.View
          style={[
            styles.loader,
            {
              width: LOADER_RADIUS * 2,
              height: LOADER_RADIUS * 2,
              transform: [{ rotate: rotateInterpolate }],
            },
          ]}
        >
          {LOADER_DOT_SIZES.map((size, index) => {
            const angle = (index * 360) / LOADER_DOT_SIZES.length;
            const x = LOADER_RADIUS * Math.cos((angle * Math.PI) / 180);
            const y = LOADER_RADIUS * Math.sin((angle * Math.PI) / 180);

            return (
              <LinearGradient
                key={index}
                colors={[colors.primary, colors.accent]}
                style={{
                  position: "absolute",
                  width: size,
                  height: size,
                  borderRadius: size / 2,
                  transform: [{ translateX: x }, { translateY: y }],
                }}
              />
            );
          })}
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.white,
  },
  logoContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loaderContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 32,
  },
  loader: {
    justifyContent: "center",
    alignItems: "center",
  },
});
