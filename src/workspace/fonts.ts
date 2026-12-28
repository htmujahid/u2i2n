type Font = { name: string; family: string };

const toFont = (name: string, family: string): Font => ({ name, family });

// Geist comes with the app, and the others with the computer. Each falls back to its closest match.
const fontGroups: { label: string; fonts: Font[] }[] = [
  {
    label: "Sans serif",
    fonts: [
      toFont("Geist", '"Geist Variable", sans-serif'),
      toFont("System", "system-ui, sans-serif"),
      toFont("Arial", "Arial, Helvetica, sans-serif"),
      toFont("Helvetica", '"Helvetica Neue", Helvetica, Arial, sans-serif'),
      toFont("Verdana", "Verdana, Geneva, sans-serif"),
      toFont("Tahoma", "Tahoma, Geneva, sans-serif"),
      toFont("Trebuchet", '"Trebuchet MS", Tahoma, sans-serif'),
      toFont("Century Gothic", '"Century Gothic", "Avenir Next", Futura, sans-serif'),
    ],
  },
  {
    label: "Serif",
    fonts: [
      toFont("Georgia", "Georgia, serif"),
      toFont("Times", '"Times New Roman", Times, serif'),
      toFont("Palatino", '"Palatino Linotype", Palatino, "Book Antiqua", serif'),
      toFont("Garamond", 'Garamond, "Apple Garamond", Baskerville, serif'),
      toFont("Cambria", "Cambria, Charter, Georgia, serif"),
      toFont("Rockwell", 'Rockwell, "Rockwell Nova", "Roboto Slab", serif'),
    ],
  },
  {
    label: "Monospace",
    fonts: [
      toFont("Code", "ui-monospace, Consolas, Menlo, monospace"),
      toFont("Courier", '"Courier New", Courier, monospace'),
    ],
  },
  {
    label: "Display",
    fonts: [
      toFont("Impact", 'Impact, "Arial Narrow Bold", sans-serif'),
      toFont("Comic Sans", '"Comic Sans MS", "Comic Sans", cursive'),
      toFont("Brush Script", '"Brush Script MT", "Segoe Script", cursive'),
    ],
  },
];

export { fontGroups };
