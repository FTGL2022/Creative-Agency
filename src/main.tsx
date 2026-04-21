import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"
import "./index.css"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
    <Navbar />
    <Hero/>
  </React.StrictMode>
)