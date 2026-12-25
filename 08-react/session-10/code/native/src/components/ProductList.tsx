// The products screen's content: a search box and a virtualized list (FlatList renders only what's visible).
import { useState } from "react";
import { FlatList, Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { PRODUCT_IMAGES } from "../data/images";
import type { Product } from "../data/products";
import { formatEGP } from "../format";
import { colors, space } from "../theme";

interface Props {
  products: Product[];
  onSelect: (id: string) => void;
}

export function ProductList({ products, onSelect }: Props) {
  const [query, setQuery] = useState("");
  const shown = products.filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <View style={styles.screen}>
      <TextInput
        style={styles.search}
        placeholder="Search products"
        accessibilityLabel="Search products"
        value={query}
        onChangeText={setQuery}
        autoCorrect={false}
        clearButtonMode="while-editing"
      />
      <FlatList
        data={shown}
        keyExtractor={(p) => p.id}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={<Text style={styles.empty}>No products match “{query}”.</Text>}
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${item.name}, ${formatEGP(item.price)}${item.stock === 0 ? ", sold out" : ""}`}
            onPress={() => onSelect(item.id)}
            style={({ pressed }) => [styles.row, pressed && styles.pressed]}
          >
            <Image source={PRODUCT_IMAGES[item.id]} style={styles.thumb} accessibilityIgnoresInvertColors />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>{formatEGP(item.price)}</Text>
              {item.stock === 0 && <Text style={styles.soldOut}>Sold out</Text>}
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

// StyleSheet: CSS-like properties in camelCase, numbers are density-independent pixels, Flexbox is the default layout
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  search: { margin: space.l, padding: space.m, borderWidth: 1, borderColor: colors.line, borderRadius: 8, backgroundColor: "#fff", fontSize: 16 },
  row: { flexDirection: "row", gap: space.m, paddingHorizontal: space.l, paddingVertical: space.m, minHeight: 72 },
  pressed: { backgroundColor: "#f1efe9" },
  thumb: { width: 72, height: 54, borderRadius: 6 },
  info: { flex: 1, justifyContent: "center" },
  name: { fontSize: 16, fontWeight: "600", color: colors.ink },
  price: { color: colors.muted },
  soldOut: { color: colors.danger, fontWeight: "600" },
  separator: { height: StyleSheet.hairlineWidth, backgroundColor: colors.line, marginLeft: space.l },
  empty: { padding: space.xl, textAlign: "center", color: colors.muted },
});
