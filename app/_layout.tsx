import { Stack } from "expo-router";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { SplashScreen } from "@/screens/shared/SplashScreen";

function RootNavigator() {
  const { token, isLoading } = useAuth();

  if (isLoading) return <SplashScreen />;

  const isSignedIn = !!token;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={isSignedIn}>
        <Stack.Screen name="home" />
      </Stack.Protected>
      <Stack.Protected guard={!isSignedIn}>
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
        <Stack.Screen name="verify-email" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}
