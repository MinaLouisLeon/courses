// The cart screen: lines with quantity steppers, totals, and an empty state.
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { shippingFor, subtotalOf } from "../../src/cart/cartReducer";
import { useCart } from "../../src/cart/CartContext";
import { PRODUCTS } from "../../src/data/products";
import { formatEGP } from "../../src/format";
import { colors, space } from "../../src/theme";

interface Props {
  onBrowse: () => void;
  onCheckout: () => void;
}

function Button({ label, onPress, disabled, primary }: { label: string; onPress: () => void; disabled?: boolean; primary?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.button, primary && styles.primary, disabled && styles.disabled]}
    >
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}

export function CartScreen({ onBrowse, onCheckout }: Props) {
  const { lines, dispatch } = useCart();
  if (lines.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.title}>Your cart is empty.</Text>
        <Button label="Browse products" onPress={onBrowse} primary />
      </View>
    );
  }
  const subtotal = subtotalOf(lines);
  const shipping = shippingFor(subtotal);
  return (
    <View style={styles.screen}>
      <FlatList
        data={lines}
        keyExtractor={(l) => l.id}
        renderItem={({ item }) => {
          const product = PRODUCTS.find((p) => p.id === item.id)!;
          return (
            <View style={styles.line} accessibilityLabel={`${product.name}, quantity ${item.qty}`}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{product.name}</Text>
                <Text>{formatEGP(product.price * item.qty)}</Text>
              </View>
              <Button label="−" onPress={() => dispatch({ type: "qtyChanged", id: item.id, qty: item.qty - 1 })} />
              <Text style={styles.qty}>{item.qty}</Text>
              <Button
                label="+"
                disabled={item.qty >= product.stock}
                onPress={() => dispatch({ type: "added", id: item.id })}
              />
            </View>
          );
        }}
      />
      <View style={styles.totals} accessibilityLabel="Totals">
        <Text>Subtotal: {formatEGP(subtotal)}</Text>
        <Text>Shipping: {shipping === 0 ? "Free" : formatEGP(shipping)}</Text>
        <Text style={styles.total}>Total: {formatEGP(subtotal + shipping)}</Text>
        <Button label="Checkout" onPress={onCheckout} primary />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  empty: { flex: 1, alignItems: "center", justifyContent: "center", gap: space.l },
  title: { fontSize: 18, fontWeight: "600" },
  line: { flexDirection: "row", alignItems: "center", gap: space.s, padding: space.l, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: colors.line },
  name: { fontWeight: "600" },
  qty: { minWidth: 24, textAlign: "center" },
  totals: { padding: space.l, gap: space.xs, borderTopWidth: 1, borderColor: colors.line, backgroundColor: "#fff" },
  total: { fontSize: 18, fontWeight: "700" },
  button: { minWidth: 44, minHeight: 44, paddingHorizontal: space.m, borderRadius: 8, borderWidth: 2, borderColor: colors.ink, alignItems: "center", justifyContent: "center" },
  primary: { backgroundColor: colors.accent, borderColor: colors.accent },
  disabled: { opacity: 0.4 },
  buttonText: { fontSize: 16, fontWeight: "600" },
});
