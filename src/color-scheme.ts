import { createColorScheme, createLocalStorage } from "@ui-sdk/core";

// Follows the system until someone chooses, for the editor and the page in it.
const colorScheme = createColorScheme({
  storage: createLocalStorage("color-scheme"),
  global: true,
});

export { colorScheme };
