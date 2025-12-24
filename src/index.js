import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { MsalProvider } from "@azure/msal-react";
import { msalInstance } from "./auth/msalConfig";

import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";

async function startApp() {
  // ✅ REQUIRED
  await msalInstance.initialize();

  const root = ReactDOM.createRoot(document.getElementById("root"));

  root.render(
     <GoogleOAuthProvider clientId={process.env.REACT_APP_GOOGLE_CLIENT_ID}>
      <MsalProvider instance={msalInstance}>
        <App />
        <ToastContainer position="top-right" />
      </MsalProvider>
    </GoogleOAuthProvider>
  );
}

startApp();
