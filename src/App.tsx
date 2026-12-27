import { useState } from "react";
import { Text, type TextTag } from "./text/index.tsx";

const tags: TextTag[] = ["p", "span", "h1", "h2", "h3"];

export default function App() {
  const [tag, setTag] = useState<TextTag>("h1");

  return (
    <main className="flex flex-col items-start gap-4 p-8">
      <label className="flex items-center gap-2">
        Tag
        <select
          value={tag}
          onChange={(event) => setTag(event.target.value as TextTag)}
          className="rounded border border-neutral-500 px-2 py-1"
        >
          {tags.map((tag) => (
            <option key={tag}>{tag}</option>
          ))}
        </select>
      </label>
      <Text tag={tag} className="[h1&]:text-4xl [h2&]:text-3xl [h3&]:text-2xl">
        Hello world
      </Text>
    </main>
  );
}
