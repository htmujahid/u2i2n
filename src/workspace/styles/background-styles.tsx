import { cn } from "cn";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { ColorInput } from "../controls/color-input.tsx";
import { ControlRow } from "../controls/control-row.tsx";
import { LengthInput } from "../controls/length-input.tsx";
import { Segmented } from "../controls/segmented.tsx";
import { surface } from "../controls/surface.ts";
import { ColorRow, SegmentedRow, SelectRow, StyleRow } from "./style-rows.tsx";
import { useStyles } from "./use-styles.ts";

type Gradient = { angle: string; from: string; to: string };

const parseGradient = (value: string): Gradient | null => {
  const match = /^linear-gradient\((-?[\d.]+deg), (.+), (.+)\)$/.exec(value);
  return match && { angle: match[1], from: match[2], to: match[3] };
};

const toGradient = ({ angle, from, to }: Gradient) => `linear-gradient(${angle}, ${from}, ${to})`;

const parseUrl = (value: string) => /^url\("(.*)"\)$/.exec(value)?.[1];

const startGradient: Gradient = { angle: "135deg", from: "#6366f1", to: "#ec4899" };

function GradientRows({ gradient }: { gradient: Gradient }) {
  const { set } = useStyles();
  const change = (part: Partial<Gradient>) =>
    set({ backgroundImage: toGradient({ ...gradient, ...part }) });
  return (
    <>
      <ControlRow label="From">
        <ColorInput
          label="From"
          value={gradient.from}
          computed={gradient.from}
          onValueChange={(from) => change({ from })}
        />
      </ControlRow>
      <ControlRow label="To">
        <ColorInput
          label="To"
          value={gradient.to}
          computed={gradient.to}
          onValueChange={(to) => change({ to })}
        />
      </ControlRow>
      <ControlRow label="Angle">
        <LengthInput
          label="Angle"
          // Takes an angle too, so it knows what's valid.
          property="rotate"
          units={["deg"]}
          defaultUnit="deg"
          value={gradient.angle}
          computed={startGradient.angle}
          onValueChange={(angle) => change({ angle: angle || startGradient.angle })}
        />
      </ControlRow>
    </>
  );
}

function ImageRows({ url }: { url: string }) {
  const { styles, set } = useStyles();
  return (
    <>
      <ControlRow label="URL">
        <Input
          aria-label="Background image URL"
          placeholder="https://…"
          value={url}
          onChange={(event) => {
            // Quotes and backslashes would end the CSS string early.
            const next = event.target.value.replace(/["\\\n]/g, encodeURIComponent);
            set({
              backgroundImage: next && `url("${next}")`,
              backgroundSize: styles.backgroundSize ?? "cover",
              backgroundPosition: styles.backgroundPosition ?? "center",
            });
          }}
          className={cn(surface, "px-2")}
        />
      </ControlRow>
      <SegmentedRow
        label="Image size"
        property="backgroundSize"
        options={[
          { value: "cover", label: "Cover" },
          { value: "contain", label: "Contain" },
          { value: "auto", label: "Tile" },
        ]}
      />
      <SelectRow
        label="Position"
        property="backgroundPosition"
        options={["center", "top", "right", "bottom", "left"].map((value) => ({
          value,
          label: value[0].toUpperCase() + value.slice(1),
        }))}
      />
    </>
  );
}

function BackgroundStyles() {
  const { styles, isAllowed, set } = useStyles();
  const image = styles.backgroundImage ?? "";
  const gradient = parseGradient(image);
  const url = parseUrl(image);
  // An image has no value to tell it by until there's a URL.
  const [isImage, setImage] = useState(url !== undefined);
  const kind = gradient ? "gradient" : isImage || url !== undefined ? "image" : "none";

  return (
    <>
      <ColorRow label="Fill" property="backgroundColor" />
      <StyleRow label="Image" properties={["backgroundImage"]}>
        <Segmented
          label="Image"
          options={[
            { value: "none", label: "None" },
            { value: "gradient", label: "Gradient" },
            { value: "image", label: "Photo" },
          ]}
          value={kind}
          onValueChange={(next) => {
            setImage(next === "image");
            set({
              backgroundImage: next === "gradient" ? toGradient(startGradient) : "",
              backgroundSize: "",
              backgroundPosition: "",
            });
          }}
        />
      </StyleRow>
      {isAllowed("backgroundImage") && gradient && <GradientRows gradient={gradient} />}
      {isAllowed("backgroundImage") && kind === "image" && <ImageRows url={url ?? ""} />}
    </>
  );
}

export { BackgroundStyles };
