// Homework ten: the cart screen. See README.md for what it must show and do.
import { Text, View } from "react-native";
import { useCart } from "../../src/cart/CartContext";

interface Props {
  onBrowse: () => void;
  onCheckout: () => void;
}

export function CartScreen({ onBrowse, onCheckout }: Props) {
  const { lines } = useCart();
  void onBrowse; void onCheckout; // TODO
  return (
    <View>
      <Text>{lines.length} lines</Text>
    </View>
  );
}
