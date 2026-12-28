import { createLocalStorage } from "@ui-sdk/core";
import { Preferences } from "@ui-sdk/react/preferences";
import { Route, Switch } from "wouter";
import { colorScheme } from "./color-scheme.ts";
import { EditorRoot } from "./editor/react/index.ts";
import { elements } from "./elements/index.ts";
import { body } from "./elements/layout/body.ts";
import { views } from "./elements/views.ts";
import { paths } from "./paths.ts";
import { Preview } from "./preview/preview.tsx";
import { devices } from "./workspace/devices.ts";
import { Workspace } from "./workspace/workspace.tsx";

const storage = createLocalStorage("page");

export default function App() {
  return (
    <Preferences preferences={[colorScheme]}>
      {/* Around both pages, so going from one to the other keeps what was made. */}
      <EditorRoot
        elements={elements}
        root={body.key}
        views={views}
        devices={devices}
        storage={storage}
      >
        <Switch>
          <Route path={paths.preview} component={Preview} />
          <Route component={Workspace} />
        </Switch>
      </EditorRoot>
    </Preferences>
  );
}
