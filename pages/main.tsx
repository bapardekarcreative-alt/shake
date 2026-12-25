// Static entry used only by the GitHub Pages build (vite.pages.config.ts).
import { createRoot } from "react-dom/client";

import { Route } from "../src/routes/index";
import "../src/styles.css";

const Page = Route.options.component!;

createRoot(document.getElementById("root")!).render(<Page />);
