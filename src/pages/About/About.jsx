import { TabButton } from "./components/ui/button/TabButton";
import { useState } from "react";
import { EXAMPLES } from "./data";
import { PageTitle } from "../../shared/ui/PageTitle/PageTitle";

export function About() {
  const [selectedTab, setTab] = useState("");

  const tabs = [
    { id: "components", label: "Components" },
    { id: "jsx", label: "JSX" },
    { id: "props", label: "Props" },
    { id: "state", label: "State" },
  ];

  function handleSelect(tab) {
    setTab(tab);
  }

  let tabContent = <p>Please select a tab.</p>;

  if (selectedTab) {
    tabContent = (
      <div id="tab-content" className="bg-amber-100 p-2 rounded-2xl">
        <h3 className="text-lg mb-2">{EXAMPLES[selectedTab].title}</h3>
        <p>{EXAMPLES[selectedTab].description}</p>
        <pre>
          <code className="font-medium">{EXAMPLES[selectedTab].code}</code>
        </pre>
      </div>
    );
  }

  return (
    <section id="about-section">
      <PageTitle className="mb-2 text-lg font-bold" title="About page" />
      <div className="flex gap-2.5 mb-2">
        {tabs.map((tab) => (
          <TabButton
            key={tab.id}
            label={tab.label}
            onClick={() => handleSelect(tab.id)}
            isActive={selectedTab === tab.id}
          />
        ))}
      </div>
      {tabContent}
    </section>
  );
}
