import ReactDOM from "react-dom/client";
import { App } from "./App";
import "./styles.css";

// No <React.StrictMode>: the workbench always runs on the dev server (export goes through it too), and StrictMode would mount every
// Remotion Player / thumbnail twice, so a dozen 1080p scenes flash once on the first screen, which users see as flicker.
ReactDOM.createRoot(document.getElementById("root")!).render(<App />);
