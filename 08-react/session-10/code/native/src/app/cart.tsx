import { router } from "expo-router";
import { Alert } from "react-native";
import { CartScreen } from "../screens/CartScreen";

export default function Cart() {
  return (
    <CartScreen
      onBrowse={() => router.back()}
      onCheckout={() => Alert.alert("Checkout", "Payments come with the real API (Course 09).")}
    />
  );
}
