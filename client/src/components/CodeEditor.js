import React, { useState, useEffect, useRef } from "react";
import Editor from "@monaco-editor/react";
import { saveProject, loadProject } from "../utils/api";

function CodeEditor({ currentFile, files, setFiles, setHtmlCode, theme }) {
  const [projectId, setProjectId] = useState("");
  const [projectName, setProjectName] = useState("My First Project");
  const autosaveInterval = useRef(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleCodeChange = (value) => {
    const updatedFiles = { ...files, [currentFile]: value };
    setFiles(updatedFiles);
    if (currentFile === "index.html" && setHtmlCode) setHtmlCode(value);
  };

  const handleSave = async () => {
    setIsSaving(true);
    const res = await saveProject(projectName, files);
    setIsSaving(false);
    if (res?.id) {
      setProjectId(res.id);
      alert("✅ Project saved! ID: " + res.id);
    }
  };

  const handleLoad = async () => {
    if (!projectId) return alert("❗ Enter a project ID first!");
    const res = await loadProject(projectId);
    if (res?.files) {
      setFiles(res.files);
      alert("✅ Project loaded!");
    }
  };

  useEffect(() => {
    if (!projectName) return;
    autosaveInterval.current = setInterval(async () => {
      setIsSaving(true);
      await saveProject(projectName, files);
      setIsSaving(false);
      console.log("💾 Autosaved", new Date().toLocaleTimeString());
    }, 10000);
    return () => clearInterval(autosaveInterval.current);
  }, [files, projectName]);

  return (
    <div
      className="code-editor"
      style={{
        padding: "10px",
        background: theme === "dark" ? "#1e1e1e" : "#fafafa",
        color: theme === "dark" ? "#fff" : "#000",
        display: "flex",
         overflow: "auto", 
        flexDirection: "column",
      }}
    >
      <h4>Editing: {currentFile}</h4>
      <Editor
        height="60vh"
        language={
          currentFile.endsWith(".js")
            ? "javascript"
            : currentFile.endsWith(".css")
            ? "css"
            : "html"
        }
        value={files[currentFile]}
        onChange={handleCodeChange}
        theme={theme === "dark" ? "vs-dark" : "light"}
      />
    <div
  className="editor-controls"
  style={{
    background: theme === "dark" ? "#2c2c2c" : "#e9e9e9",
    "--control-bg": theme === "dark" ? "#2c2c2c" : "#e9e9e9",
  }}
>

        <input
          type="text"
          placeholder="Project name"
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
          style={{
            padding: "5px",
            borderRadius: "4px",
            border: "1px solid #aaa",
            background: theme === "dark" ? "#3a3a3a" : "#fff",
            color: theme === "dark" ? "#fff" : "#000",
          }}
        />
        <input
          type="text"
          placeholder="Project ID"
          value={projectId}
          onChange={(e) => setProjectId(e.target.value)}
          style={{
            padding: "5px",
            borderRadius: "4px",
            border: "1px solid #aaa",
            background: theme === "dark" ? "#3a3a3a" : "#fff",
            color: theme === "dark" ? "#fff" : "#000",
          }}
        />
        <button
          onClick={handleSave}
          disabled={isSaving}
          style={{
            padding: "6px 10px",
            background: theme === "dark" ? "#007acc" : "#1976d2",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          💾 {isSaving ? "Saving..." : "Save"}
        </button>
        <button
          onClick={handleLoad}
          style={{
            padding: "6px 10px",
            background: theme === "dark" ? "#5c6bc0" : "#3f51b5",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          📂 Load
        </button>
      </div>
    </div>
  );
}

export default CodeEditor;
