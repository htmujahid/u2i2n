import {
  FileInput,
  FileInputDropzone,
  FileInputItem,
  FileInputItemRemove,
  FileInputList,
  FileInputTrigger,
  formatFileSize,
} from "@ui-sdk/react/file-input";
import { FileIcon, UploadIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ElementViewProps } from "@/editor/react/index.ts";
import type { fileUpload } from "./file-upload.ts";

// Files only show in the list. A mockup doesn't send them anywhere.
function FileUploadView({ props, attributes }: ElementViewProps<typeof fileUpload>) {
  return (
    <FileInput {...attributes} multiple className="flex w-full flex-col gap-2 text-xs">
      <FileInputDropzone className="flex flex-col items-center gap-1 border border-dashed p-6 text-center data-dragging:bg-muted">
        <UploadIcon aria-hidden className="mb-1 size-5 text-muted-foreground" />
        {props.title && <span className="font-medium">{props.title}</span>}
        {props.description && <span className="text-muted-foreground">{props.description}</span>}
        <FileInputTrigger
          className="mt-2"
          render={<Button variant="outline" size="sm" />}
          aria-label={props.button ? undefined : "Browse files"}
        >
          {props.button}
        </FileInputTrigger>
      </FileInputDropzone>
      <FileInputList aria-label="Files" className="flex flex-col gap-1 empty:hidden">
        <FileInputItem className="flex items-center gap-2 border p-2">
          {({ file }) => (
            <>
              <FileIcon aria-hidden className="size-4 text-muted-foreground" />
              <span className="min-w-0 flex-1 truncate">{file.name}</span>
              <span className="text-muted-foreground">{formatFileSize(file.size)}</span>
              <FileInputItemRemove render={<Button variant="ghost" size="icon-xs" />}>
                <XIcon aria-hidden />
              </FileInputItemRemove>
            </>
          )}
        </FileInputItem>
      </FileInputList>
    </FileInput>
  );
}

export { FileUploadView };
