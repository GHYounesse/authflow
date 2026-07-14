import React, { useEffect, useRef } from "react";
import { View, Image, Animated, Easing, Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

const { width, height } = Dimensions.get("window");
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
  }, []);

  const rotateInterpolate = rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const sizes = [20, 17, 14, 11, 8, 5, 3, 1];
  const radius = width * 0.1;
  return (
    <SafeAreaView
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
      }}
    >
      {/* Logo / Avatar */}
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Image
          source={require("@/assets/images/authflow_icon.png")}
          style={{ width: width * 0.5, height: width * 0.5 }}
          resizeMode="contain"
        />
      </View>

      {/* Custom Loader */}
      <View
        style={{
          justifyContent: "center",
          alignItems: "center",
          marginBottom: 32,
        }}
      >
        <Animated.View
          style={{
            width: radius * 2,
            height: radius * 2,
            justifyContent: "center",
            alignItems: "center",
            transform: [{ rotate: rotateInterpolate }],
          }}
        >
          {sizes.map((size, index) => {
            const angle = (index * 360) / sizes.length;
            // const radius = 40;

            const x = radius * Math.cos((angle * Math.PI) / 180);
            const y = radius * Math.sin((angle * Math.PI) / 180);

            return (
              // <View
              //   key={index}
              //   style={{
              //     position: "absolute",
              //     width: size,
              //     height: size,
              //     borderRadius: size / 2,
              //     transform: [{ translateX: x }, { translateY: y }],
              //   }}
              // >
              //   <LinearGradient colors={["#007BFF", "#2AC7B7"]} style={{ flex: 1, borderRadius: 100 }} />
              // </View>
              <LinearGradient
                key={index}
                colors={["#007BFF", "#2AC7B7"]}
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
