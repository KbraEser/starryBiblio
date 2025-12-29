import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { store } from "./app/store.ts";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";

// Not: GoogleOAuthProvider kaldırıldı çünkü manuel OAuth2 akışı kullanılıyor
// (src/services/oauth2.ts'de manuel OAuth2 implementasyonu var)
// Eğer ileride @react-oauth/google kullanmak isterseniz, bu provider'ı geri ekleyebilirsiniz

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </Provider>
);
