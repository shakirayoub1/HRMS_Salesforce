import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

window.renderHRMS = (container) => {
    ReactDOM.createRoot(container).render(
        <React.StrictMode>
            <App />
        </React.StrictMode>
    );
};

// Only for Visualforce
const root = document.getElementById("root");
if (root) {
    window.renderHRMS(root);
}