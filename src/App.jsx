/* eslint-disable no-unused-vars */
import React from "react";
import "./app.scss";
import Dock from "./components/Dock";
import Nav from "./components/Nav";
import MacWindow from "./components/windows/MacWindow";

const App = () => {
  return (
    <main>
      <Nav />
      <Dock />
      <MacWindow>
        <h1>Hello World</h1>
      </MacWindow>
    </main>
  );
};

export default App;
