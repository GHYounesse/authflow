import { useLocalSearchParams } from "expo-router";
import VerifyAddressScreen from "@/screens/auth/register/VerifyAddressScreen";

export default function VerifyEmail() {
  const { email } = useLocalSearchParams<{ email: string }>();
  return <VerifyAddressScreen email={email ?? ""} />;
}
