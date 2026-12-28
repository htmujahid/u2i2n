import { Text } from "@/components/ui/text";

// The words of a part, with the line breaks people type. Takes no room without any.
function PartText({ children }: { children?: string }) {
  if (!children) return null;
  return (
    <Text tag="span" className="whitespace-pre-line">
      {children}
    </Text>
  );
}

export { PartText };
