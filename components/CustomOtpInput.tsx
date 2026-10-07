import React, { useRef, useState, useEffect } from "react";
import {
  TextInput,
  StyleSheet,
  Animated,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
} from "react-native";
import { colors } from "@/constants/theme";

interface CustomOtpInputProps {
  length?: number;
  value: string;
  onChange: (val: string) => void;
  onFilled?: (val: string) => void;
  error?: boolean;
  autoFocus?: boolean;
}

export default function CustomOtpInput({
  length = 6,
  value,
  onChange,
  onFilled,
  error,
  autoFocus = true,
}: CustomOtpInputProps) {
  const inputs = useRef<TextInput[]>([]);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  const [shakeAnim] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (error) {
      Animated.sequence([
        Animated.timing(shakeAnim, {
          toValue: -10,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: 10,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: -8,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: 8,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: 0,
          duration: 50,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [error, shakeAnim]);

  useEffect(() => {
    if (autoFocus) {
      inputs.current[0]?.focus();
    }
  }, [autoFocus]);

  const handleChange = (text: string, index: number) => {
    let digits = text.replace(/\D/g, "");
    if (text && !digits) return;

    if (digits.length > 1) {
      const existing = value[index];
      if (existing && digits.length === 2) {
        // Typing over a filled box: keep only the newly typed digit.
        digits = digits[0] === existing ? digits[1] : digits[0];
      } else {
        const pasted = digits.slice(0, length);
        onChange(pasted);
        inputs.current[Math.min(pasted.length, length - 1)]?.focus();
        if (pasted.length === length) onFilled?.(pasted);
        return;
      }
    }

    const newValue = value.split("");
    newValue[index] = digits;
    const updated = newValue.join("").slice(0, length);
    onChange(updated);

    if (digits && index < length - 1) inputs.current[index + 1]?.focus();
    if (updated.length === length) onFilled?.(updated);
  };

  const handleKeyPress = (
    e: NativeSyntheticEvent<TextInputKeyPressEventData>,
    index: number,
  ) => {
    if (e.nativeEvent.key === "Backspace" && !value[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <Animated.View
      style={[styles.container, { transform: [{ translateX: shakeAnim }] }]}
    >
      {Array.from({ length }).map((_, index) => (
        <TextInput
          key={index}
          ref={(ref) => {
            if (ref) inputs.current[index] = ref;
          }}
          style={[
            styles.input,
            focusedIndex === index && styles.focusedInput,
            error && styles.errorInput,
          ]}
          keyboardType="number-pad"
          maxLength={length}
          textContentType="oneTimeCode"
          autoComplete="sms-otp"
          value={value[index] || ""}
          onChangeText={(text) => handleChange(text, index)}
          onKeyPress={(e) => handleKeyPress(e, index)}
          onFocus={() => setFocusedIndex(index)}
          onBlur={() => setFocusedIndex(null)}
        />
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
  },
  input: {
    width: 45,
    height: 55,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.primary,
    textAlign: "center",
    fontSize: 20,
    outlineWidth: 0,
  },
  focusedInput: {
    borderColor: colors.borderFocused,
  },
  errorInput: {
    borderColor: colors.error,
  },
});
