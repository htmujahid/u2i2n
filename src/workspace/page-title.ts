import { useEditor } from "@/editor/react/index.ts";
import { body } from "@/elements/layout/body.ts";

const untitled = body.props.title.placeholder;

// The name of the page. It's a prop of the body, so it's saved and undone like the rest.
const usePageTitle = () => {
  const { root, update } = useEditor();
  const title = typeof root.props.title === "string" ? root.props.title : "";
  return {
    title,
    name: title.trim() || untitled,
    untitled,
    setTitle: (title: string) => update(root.id, { title }),
  };
};

export { usePageTitle };
