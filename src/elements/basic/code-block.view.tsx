import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block";
import type { ElementViewProps } from "@/editor/react/index.ts";
import type { codeBlock } from "./code-block.ts";

function CodeBlockView({ props, attributes }: ElementViewProps<typeof codeBlock>) {
  return (
    <CodeBlock {...attributes}>
      {props.title && (
        <CodeBlockHeader>
          <CodeBlockTitle>{props.title}</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={props.code} />
          </CodeBlockActions>
        </CodeBlockHeader>
      )}
      <CodeBlockContent lineNumbers={props.lineNumbers}>{props.code}</CodeBlockContent>
    </CodeBlock>
  );
}

export { CodeBlockView };
