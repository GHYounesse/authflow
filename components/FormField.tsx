import { forwardRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  type TextInputProps,
} from "react-native";
import Icon from "@expo/vector-icons/Ionicons";
import { colors } from "@/constants/theme";

type FormFieldProps = TextInputProps & {
  label: string;
  error?: string;
  icon?: React.ComponentProps<typeof Icon>["name"];
  /** Adds a show/hide toggle and masks the input. */
  password?: boolean;
};

const FormField = forwardRef<TextInput, FormFieldProps>(function FormField(
  {
    label,
    error,
    icon,
    password = false,
    style,
    onFocus,
    onBlur,
    ...inputProps
  },
  ref,
) {
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <View
        style={[
          styles.container,
          focused && styles.focused,
          !!error && styles.errored,
        ]}
      >
        {icon ? (
          <Icon
            name={icon}
            size={22}
            color={colors.textMuted}
            style={styles.icon}
          />
        ) : null}
        <TextInput
          ref={ref}
          style={[styles.input, style]}
          placeholderTextColor={colors.placeholder}
          accessibilityLabel={label}
          secureTextEntry={password && !visible}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          {...inputProps}
        />
        {password ? (
          <TouchableOpacity
            onPress={() => setVisible((v) => !v)}
            accessibilityRole="button"
            accessibilityLabel={visible ? "Hide password" : "Show password"}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            style={styles.eyeButton}
          >
            <Icon
              name={visible ? "eye-off" : "eye"}
              size={22}
              color={colors.textMuted}
            />
          </TouchableOpacity>
        ) : null}
      </View>
      {error ? (
        <Text style={styles.errorText} accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : null}
    </View>
  );
});

export default FormField;

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    marginBottom: 16,
    gap: 6,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.primary,
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: colors.white,
    borderRadius: 10,
    paddingHorizontal: 12,
    width: "100%",
  },
  focused: {
    borderColor: colors.accent,
    borderWidth: 2,
  },
  errored: {
    borderColor: colors.error,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    color: colors.text,
    outlineWidth: 0,
  },
  eyeButton: {
    padding: 4,
  },
  errorText: {
    color: colors.errorText,
    fontSize: 12,
  },
});
