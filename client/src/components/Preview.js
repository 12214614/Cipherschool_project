import React, { useEffect, useRef } from "react";

function Preview({ files }) {
  const iframeRef = useRef(null);

  useEffect(() => {
    const html = files["index.html"] || "";
    const css = `<style>${files["style.css"] || ""}</style>`;
    const js = `<script>${files["script.js"] || ""}<\/script>`;
    const combined = `${html}${css}${js}`;
    if (iframeRef.current) {
      iframeRef.current.srcdoc = combined;
    }
  }, [files]);

  return (
    <div className="preview-pane" style={{ padding: "10px" }}>
      <h4>Preview</h4>
      <iframe
        ref={iframeRef}
        title="preview"
        sandbox="allow-scripts"
        style={{
          width: "100%",
          height: "80vh",
          border: "1px solid #ccc",
          background: "#fff",
        }}
      />
    </div>
  );
}

export default Preview;
