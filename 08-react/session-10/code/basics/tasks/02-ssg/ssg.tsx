// Task 02: static site generation. See README.md.
import type { ReactElement } from "react";
import { PRODUCTS } from "../../src/data/products.ts";
import { HomePage, ProductPage } from "./pages.tsx";

export const SITE_URL = "https://shoplite.example";

export interface Page {
  path: string; // "/" or "/products/lamp/"
  title: string;
  element: ReactElement;
}

/** Every page of the site: the home page, then one per product. */
export function pages(): Page[] {
  void PRODUCTS; void HomePage; void ProductPage; // TODO
  return [];
}

/** Writes index.html for every page (and sitemap.xml) into outDir. Returns the files written, relative to outDir. */
export async function buildSite(outDir: string): Promise<string[]> {
  void outDir; // TODO
  return [];
}
