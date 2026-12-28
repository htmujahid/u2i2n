const trimmed = (parts: string[]) => parts.map((part) => part.trim());

// A table typed as text: a row per line, with commas between the cells.
const rowsOf = (text: string) =>
  text
    .split("\n")
    .filter((line) => line.trim())
    .map((line) => trimmed(line.split(",")));

export { rowsOf };
