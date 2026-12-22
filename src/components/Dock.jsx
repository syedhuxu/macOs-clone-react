/* eslint-disable no-unused-vars */
import React from "react";
import "./dock.scss";

const Dock = ({ windowsState, setWindowsState }) => {
  return (
    <footer className="dock">
      <div
        onClick={() => {
          setWindowsState((state) => ({ ...state, github: true }));
        }}
        className="icon github"
      >
        <img
          src="https://raw.githubusercontent.com/ankurdotio/mac-os/8ac7211021508f06721efd855966ad8a74a0f681/public/doc-icons/github.svg"
          alt="github-svg"
        />
      </div>
      <div
        onClick={() => {
          setWindowsState((state) => ({ ...state, note: true }));
        }}
        className="icon note"
      >
        <img
          src="https://raw.githubusercontent.com/ankurdotio/mac-os/8ac7211021508f06721efd855966ad8a74a0f681/public/doc-icons/note.svg"
          alt="note-svg"
        />
      </div>
      <div
        onClick={() => {
          setWindowsState((state) => ({ ...state, resume: true }));
        }}
        className="icon pdf"
      >
        <img
          src="https://raw.githubusercontent.com/ankurdotio/mac-os/8ac7211021508f06721efd855966ad8a74a0f681/public/doc-icons/pdf.svg"
          alt="pdf-svg"
        />
      </div>
      <div
        onClick={() => {
          window.open("https://calendar.google.com/", "_blank");
        }}
        className="icon calender"
      >
        <img
          src="https://raw.githubusercontent.com/ankurdotio/mac-os/8ac7211021508f06721efd855966ad8a74a0f681/public/doc-icons/calender.svg"
          alt="calender-svg"
        />
      </div>
      <div
        onClick={() => {
          setWindowsState((state) => ({ ...state, spotify: true }));
        }}
        className="icon spotify"
      >
        <img
          src="https://raw.githubusercontent.com/ankurdotio/mac-os/8ac7211021508f06721efd855966ad8a74a0f681/public/doc-icons/spotify.svg"
          alt="spotify-svg"
        />
      </div>
      <div
        onClick={() => {
          window.open("mailto:ankur@example.com", "_blank");
        }}
        className="icon mail"
      >
        <img
          src="https://raw.githubusercontent.com/ankurdotio/mac-os/8ac7211021508f06721efd855966ad8a74a0f681/public/doc-icons/mail.svg"
          alt="mail-svg"
        />
      </div>
      <div
        onClick={() => {
          window.open(
            "https://www.linkedin.com/in/ankur-prajapati-177542231/",
            "_blank",
          );
        }}
        className="icon link"
      >
        <img
          src="https://raw.githubusercontent.com/ankurdotio/mac-os/8ac7211021508f06721efd855966ad8a74a0f681/public/doc-icons/link.svg"
          alt="link-svg"
        />
      </div>
      <div
        onClick={() => {
          setWindowsState((state) => ({ ...state, CLI: true }));
        }}
        className="icon cli"
      >
        <img
          src="https://raw.githubusercontent.com/ankurdotio/mac-os/8ac7211021508f06721efd855966ad8a74a0f681/public/doc-icons/cli.svg"
          alt="cli-svg"
        />
      </div>
    </footer>
  );
};

export default Dock;
