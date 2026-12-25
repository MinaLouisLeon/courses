// Images are bundled with require(): Metro (the bundler) copies them into the app.
import type { ImageSourcePropType } from "react-native";

export const PRODUCT_IMAGES: Record<string, ImageSourcePropType> = {
  mouse: require("../../assets/products/mouse-400.jpg"),
  keyboard: require("../../assets/products/keyboard-400.jpg"),
  hub: require("../../assets/products/hub-400.jpg"),
  lamp: require("../../assets/products/lamp-400.jpg"),
  headphones: require("../../assets/products/headphones-400.jpg"),
  backpack: require("../../assets/products/backpack-400.jpg"),
};
