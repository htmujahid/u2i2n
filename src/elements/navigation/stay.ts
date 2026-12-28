import type { MouseEvent } from "react";

// The mockup has one page, so its links lead nowhere.
const stay = (event: MouseEvent) => event.preventDefault();

export { stay };
