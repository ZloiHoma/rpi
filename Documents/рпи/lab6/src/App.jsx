import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeatureCards from "./components/FeatureCards";
import PageStub from "./components/PageStub";
import "./App.css";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="page-wrapper">
      <div className="container">
        <Navbar activeTab={activeTab} onSelectTab={setActiveTab} />

        {activeTab === "home" ? (
          <main>
            <Hero onLearnMore={() => setActiveTab("about")} />
            <FeatureCards />
          </main>
        ) : (
          <main>
            <PageStub tabId={activeTab} onBack={() => setActiveTab("home")} />
          </main>
        )}
      </div>
    </div>
  );
}
