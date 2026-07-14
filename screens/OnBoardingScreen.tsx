import { useRef, useState, useEffect } from "react";
import { Animated } from "react-native";
import FeatureHighlightScreen from "./onboarding/FeatureHighlightScreen";
import GetStartedScreen from "./onboarding/GetStartedScreen";
import WelcomeScreen from "./onboarding/WelcomeScreen";
export default function OnBoardingScreen() {
  const [activeIndex, setActiveIndex] = useState(0);
  const slides = [WelcomeScreen, FeatureHighlightScreen, GetStartedScreen];

  const ActiveSlide = slides[activeIndex];
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  useEffect(() => {
    fadeAnim.setValue(0);
    slideAnim.setValue(50);

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, [activeIndex]);

  return (
    <Animated.View
      style={{
        flex: 1,
        opacity: fadeAnim,
        transform: [{ translateY: slideAnim }],
      }}
    >
      <ActiveSlide
        total={slides.length}
        activeIndex={activeIndex}
        setActiveIndex={setActiveIndex}
      />
    </Animated.View>
  );
}
