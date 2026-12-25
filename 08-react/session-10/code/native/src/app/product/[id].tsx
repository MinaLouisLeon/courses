// A dynamic route: /product/lamp. useLocalSearchParams reads the [id] part.
import { Stack, useLocalSearchParams } from "expo-router";
import { Image, Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { useCart } from "../../cart/CartContext";
import { PRODUCT_IMAGES } from "../../data/images";
import { PRODUCTS } from "../../data/products";
import { formatEGP } from "../../format";
import { colors, space } from "../../theme";

export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const product = PRODUCTS.find((p) => p.id === id);
  const { lines, dispatch } = useCart();
  if (!product) return <Text style={{ padding: space.l }}>Product not found.</Text>;
  const inCart = lines.find((l) => l.id === product.id)?.qty ?? 0;
  const soldOut = inCart >= product.stock;
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: product.name }} />
      <Image source={PRODUCT_IMAGES[product.id]} style={styles.image} accessibilityLabel={product.name} />
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>{formatEGP(product.price)}{product.was ? `  (was ${formatEGP(product.was)})` : ""}</Text>
      <Text>{product.description}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: soldOut }}
        disabled={soldOut}
        onPress={() => dispatch({ type: "added", id: product.id })}
        style={[styles.button, soldOut && { opacity: 0.4 }]}
      >
        <Text style={styles.buttonText}>{product.stock === 0 ? "Sold out" : inCart ? `Add another (${inCart} in cart)` : "Add to cart"}</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: space.l, gap: space.m },
  image: { width: "100%", aspectRatio: 4 / 3, borderRadius: 12 },
  name: { fontSize: 22, fontWeight: "700", color: colors.ink },
  price: { fontSize: 18, color: colors.ink },
  button: { marginTop: space.m, minHeight: 48, borderRadius: 10, backgroundColor: colors.accent, alignItems: "center", justifyContent: "center" },
  buttonText: { fontSize: 17, fontWeight: "700" },
});
