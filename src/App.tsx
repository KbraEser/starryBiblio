import RouteRenderer from "./routes/routeRenderer";
import { routes } from "./routes";

function App() {
  return <RouteRenderer routes={routes} />;
}

export default App;
