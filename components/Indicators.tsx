import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useState } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { colors } from "@/constants/theme";

type Props = {
  total: number;
  activeIndex: number;
};

export default function Indicators({ total, activeIndex }: Props) {
  const [widths] = useState(() =>
    Array.from(
      { length: total },
      (_, i) => new Animated.Value(i === activeIndex ? 24 : 8),
    ),
  );
  const [opacities] = useState(() =>
    Array.from(
      { length: total },
      (_, i) => new Animated.Value(i === activeIndex ? 1 : 0.5),
    ),
  );

  useEffect(() => {
    for (let i = 0; i < total; i++) {
      Animated.timing(widths[i], {
        toValue: i === activeIndex ? 24 : 8,
        duration: 300,
        useNativeDriver: false,
      }).start();

      Animated.timing(opacities[i], {
        toValue: i <= activeIndex ? 1 : 0.5,
        duration: 300,
        useNativeDriver: false,
      }).start();
    }
  }, [activeIndex, total, widths, opacities]);

  return (
    <View style={styles.container}>
      {Array.from({ length: total }).map((_, index) => (
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{
            height: 8,
            borderRadius: 9999,
          }}
          key={index}
          colors={
            index <= activeIndex
              ? [colors.primary, colors.accent]
              : [colors.inactive, colors.inactive]
          }
        >
          <Animated.View
            style={{
              height: 8,
              borderRadius: 9999,
              width: widths[index],
              opacity: opacities[index],
            }}
          />
        </LinearGradient>
      ))}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
});
