import MacWindow from "./MacWindow";
import "./resume.scss";

const Resume = () => {
  return (
    <MacWindow>
      <div className="resume-window">
        <img src="/resume.png" alt="Resume" />
      </div>
    </MacWindow>
  );
};

export default Resume;
