import { Avatar, AvatarFallback, AvatarImage } from "@ui-sdk/react/avatar";
import { cn } from "cn";
import { ImageIcon } from "lucide-react";
import type { ComponentProps } from "react";

type ImageProps = Omit<ComponentProps<typeof Avatar>, "children" | "className"> & {
  src?: string;
  alt?: string;
  className?: string;
};

// ui-sdk's avatar is an image with a fallback, so an empty or broken one shows a placeholder.
function Image({ src, alt = "", className, ...props }: ImageProps) {
  return (
    <Avatar
      {...props}
      className={cn("relative block overflow-hidden bg-muted object-cover", className)}
    >
      {src && (
        <AvatarImage
          src={src}
          alt={alt}
          // Fits as set on the outside, so one style is enough for both.
          className="size-full [object-fit:inherit]"
        />
      )}
      <AvatarFallback className="absolute inset-0 grid place-items-center text-muted-foreground">
        <ImageIcon aria-hidden className="size-8" />
      </AvatarFallback>
    </Avatar>
  );
}

export { Image };
