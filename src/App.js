import React from 'react';
import FeatureCard from './FeatureCard';
import Counter from './Counter';
import Timer from './Timer';

const App = () => {
  const features = [
    { title: "Component-Based", description: "Build UI with reusable components." },
    { title: "JSX", description: "Write HTML-like syntax in JavaScript." },
    { title: "State Management", description: "Manage dynamic data with useState." },
    { title: "Hooks", description: "Use lifecycle methods in functional components." },
  ];

  return (
    <div>
      <h1>React Key Features</h1>
      {features.map((f, i) => (
        <FeatureCard key={i} title={f.title} description={f.description} />
      ))}
      <Counter />
      <Timer />
    </div>
  );
};

export default App;
