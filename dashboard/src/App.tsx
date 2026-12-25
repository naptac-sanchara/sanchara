import { RouterProvider } from "react-router-dom";
import { isApiConfigured } from "./lib/api";
import { router } from "./routes";
import { ConfigMissing } from "./ui/ConfigMissing";

function App() {
  if (!isApiConfigured) return <ConfigMissing />;
  return <RouterProvider router={router} />;
}

export default App;
