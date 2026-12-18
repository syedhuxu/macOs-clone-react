/* eslint-disable no-unused-vars */
import MarkDown from "react-markdown";
import { useEffect, useState } from "react";
import MacWindow from "./MacWindow";
import Markdown from "react-markdown";
import "./notes.scss";
const Note = () => {
  const [markDown, setMarkDown] = useState(null);

  useEffect(() => {
    fetch("/note.txt")
      .then((res) => res.text())
      .then((text) => setMarkDown(text));
  }, []);
  return (
    <MacWindow>
      <div className="note-window">
        {Markdown ? <Markdown>{markDown}</Markdown> : <p>Loading...</p>}
      </div>
    </MacWindow>
  );
};

export default Note;
