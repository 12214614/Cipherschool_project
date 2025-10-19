import React, { useState } from "react";

function FileExplorer({ currentFile, setCurrentFile, files, setFiles, theme }) {
  const [newFileName, setNewFileName] = useState("");

  const handleAddFile = () => {
    if (!newFileName.trim()) return alert("Enter a file name!");
    if (files[newFileName]) return alert("File already exists!");
    setFiles({ ...files, [newFileName]: "" });
    setNewFileName("");
  };

  const handleDeleteFile = (file) => {
    if (Object.keys(files).length <= 1)
      return alert("Cannot delete the last file!");
    const updated = { ...files };
    delete updated[file];
    setFiles(updated);
    if (currentFile === file) {
      setCurrentFile(Object.keys(updated)[0]);
    }
  };

  const handleRenameFile = (oldName) => {
    const newName = prompt("Enter new file name:", oldName);
    if (!newName || newName === oldName) return;
    if (files[newName]) return alert("A file with that name already exists!");
    const updated = { ...files };
    updated[newName] = updated[oldName];
    delete updated[oldName];
    setFiles(updated);
    if (currentFile === oldName) setCurrentFile(newName);
  };

  return (
    <div
      className="file-explorer"
      style={{
        background: theme === "dark" ? "#2d2d2d" : "#f4f4f4",
        color: theme === "dark" ? "#fff" : "#000",
        padding: "10px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h4>Files</h4>
      <ul style={{ listStyle: "none", padding: 0, flexGrow: 1 }}>
        {Object.keys(files).map((file) => (
          <li
            key={file}
            style={{
              padding: "6px 8px",
              marginBottom: "5px",
              borderRadius: "5px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background:
                currentFile === file
                  ? theme === "dark"
                    ? "#444"
                    : "#ddd"
                  : "transparent",
              cursor: "pointer",
            }}
          >
            <span onClick={() => setCurrentFile(file)}>{file}</span>
            <div>
              <button
                onClick={() => handleRenameFile(file)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: theme === "dark" ? "#fff" : "#000",
                  marginRight: "6px",
                }}
              >
                ✏️
              </button>
              <button
                onClick={() => handleDeleteFile(file)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: theme === "dark" ? "#ff5555" : "#e53935",
                }}
              >
                🗑️
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* New File Input */}
      <div style={{ display: "flex", marginTop: "10px" }}>
        <input
          type="text"
          placeholder="newfile.html"
          value={newFileName}
          onChange={(e) => setNewFileName(e.target.value)}
          style={{
            flex: 1,
            padding: "5px",
            borderRadius: "4px",
            border: "1px solid #aaa",
            background: theme === "dark" ? "#3a3a3a" : "#fff",
            color: theme === "dark" ? "#fff" : "#000",
          }}
        />
        <button
          onClick={handleAddFile}
          style={{
            marginLeft: "5px",
            background: theme === "dark" ? "#007acc" : "#1976d2",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            padding: "5px 10px",
            cursor: "pointer",
          }}
        >
          ➕
        </button>
      </div>
    </div>
  );
}

export default FileExplorer;
