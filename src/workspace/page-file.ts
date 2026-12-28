// Characters that a file name can't have on every system.
const fileNameOf = (name: string) => `${name.replace(/[\\/:*?"<>|]/g, "-")}.json`;

const downloadPage = (name: string, text: string) => {
  const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = fileNameOf(name);
  link.click();
  // Some browsers only start reading it after the click.
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

export { downloadPage };
