/* eslint-disable no-unused-vars */
import { Rnd } from "react-rnd";
import "./window.scss";

const MacWindow = ({ children, width = "40vw", height = "50vh" }) => {
  return (
    <Rnd
      default={{
        height: height,
        width: width,
        x: 100,
        y: 80,
      }}
    >
      <div className="window">
        <div className="nav">
          <div className="dots">
            <div className="dot  red"></div>
            <div className="dot yellow"></div>
            <div className="dot green"></div>
          </div>
          <div className="title">
            <p>syedhuzaif -zsh</p>
          </div>
        </div>
        <div className="main-content">{children}</div>
      </div>
    </Rnd>
  );
};

export default MacWindow;
