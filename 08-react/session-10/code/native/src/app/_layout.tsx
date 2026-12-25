// The root layout: providers, and a native stack navigator (each screen slides in, with a back button).
import { Link, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Text } from "react-native";
import { CartProvider } from "../cart/CartProvider";
import { useCart } from "../cart/CartContext";
import { countOf } from "../cart/cartReducer";
import { colors } from "../theme";

function CartLink() {
  const { lines } = useCart();
  return (
    <Link href="/cart" accessibilityLabel={`Cart, ${countOf(lines)} items`}>
      <Text style={{ color: colors.teal, fontWeight: "600" }}>Cart ({countOf(lines)})</Text>
    </Link>
  );
}

export default function RootLayout() {
  return (
    <CartProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerTintColor: colors.ink, headerRight: () => <CartLink />, contentStyle: { backgroundColor: colors.paper } }}>
        <Stack.Screen name="index" options={{ title: "ShopLite" }} />
        <Stack.Screen name="product/[id]" options={{ title: "Product" }} />
        <Stack.Screen name="cart" options={{ title: "Your cart", presentation: "modal", headerRight: () => null }} />
      </Stack>
    </CartProvider>
  );
}
