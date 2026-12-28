import { Fragment } from "react";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useEditor } from "@/editor/react/index.ts";
import { elements } from "@/elements/index.ts";
import { ElementIcon } from "./element-icon.tsx";

// More than this and the ones in between make place.
const most = 5;

// Where the selected element is on the page. Pressing one selects it, which is also the way to
// reach something that's fully covered by what's inside it.
function SelectedPath() {
  const { path, selected, select, reveal } = useEditor();
  if (path.length === 0) {
    return (
      <span className="px-1">
        {selected.length > 0 ? `${selected.length} elements selected` : "Nothing selected"}
      </span>
    );
  }
  const hidden = path.length > most ? path.slice(1, path.length - most + 2) : [];
  return (
    <Breadcrumb aria-label="Selected element" className="min-w-0 overflow-hidden">
      <BreadcrumbList className="flex-nowrap gap-0.5">
        {path.map((node, index) => {
          if (hidden.includes(node) && node !== hidden[0]) return null;
          const isSelected = index === path.length - 1;
          const label = elements.find(({ key }) => key === node.type)?.label ?? node.type;
          return (
            <Fragment key={node.id}>
              {index > 0 && <BreadcrumbSeparator className="text-muted-foreground/60" />}
              <BreadcrumbItem className="min-w-0">
                {hidden.includes(node) ? (
                  <BreadcrumbEllipsis />
                ) : (
                  <button
                    type="button"
                    aria-current={isSelected ? "true" : undefined}
                    onClick={() => {
                      select(node.id);
                      reveal(node.id);
                    }}
                    className="flex h-6 min-w-0 items-center gap-1 px-1 outline-none hover:bg-muted hover:text-foreground focus-visible:ring-1 focus-visible:ring-ring aria-[current]:font-medium aria-[current]:text-foreground"
                  >
                    <ElementIcon type={node.type} className="size-3 shrink-0" />
                    <span className="truncate">{label}</span>
                  </button>
                )}
              </BreadcrumbItem>
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

export { SelectedPath };
