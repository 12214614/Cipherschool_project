import React, { useState } from "react";
import Navbar from "../components/Navbar";
import FileExplorer from "../components/FileExplorer";
import CodeEditor from "../components/CodeEditor";
import Preview from "../components/Preview";
import "../index.css";

function Home() {
  const [currentFile, setCurrentFile] = useState("index.html");
  const [files, setFiles] = useState({
    "index.html": "<h1>Hello CipherStudio!</h1>",
    "style.css": "h1 { color: blue; }",
    "script.js": "console.log('Hello from JS!')",
  });
  const [htmlCode, setHtmlCode] = useState(files["index.html"]);

  // Theme state
  const [theme, setTheme] = useState("dark");

  return (
    <div className={`home ${theme}`}>
      <Navbar theme={theme} setTheme={setTheme} />
      <div className="main">
       <FileExplorer
  currentFile={currentFile}
  setCurrentFile={setCurrentFile}
  files={files}
  setFiles={setFiles}
  theme={theme}
/>


        <CodeEditor
          currentFile={currentFile}
          files={files}
          setFiles={setFiles}
          setHtmlCode={setHtmlCode}
          theme={theme}
        />
        <Preview files={files} />
      </div>
    </div>
  );
}

export default Home;
