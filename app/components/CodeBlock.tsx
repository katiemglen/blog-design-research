"use client";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

export default function CodeBlock({ code, language = "css" }: { code: string; language?: string }) {
  return (
    <SyntaxHighlighter
      language={language}
      style={oneDark}
      customStyle={{
        background: "#1a1a1a",
        padding: "1.25rem",
        borderRadius: "12px",
        fontSize: "0.85rem",
        border: "1px solid #2a2a2a",
      }}
    >
      {code.trim()}
    </SyntaxHighlighter>
  );
}
