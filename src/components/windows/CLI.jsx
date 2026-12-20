import React from "react";
import MacWindow from "./MacWindow";
import TerminalModule from "react-console-emulator";

const Terminal = TerminalModule.default || TerminalModule;

const CLI = () => {
  return (
    <MacWindow>
      <div className="cli-window">
        <Terminal
          commands={{}}
          welcomeMessage={"Welcome to react terminal"}
          promptLabel={"syedhzaif-$"}
        />
      </div>
    </MacWindow>
  );
};

export default CLI;
