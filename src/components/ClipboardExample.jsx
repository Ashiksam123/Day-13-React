import React, { useState } from "react";
import useClipboard from "../hooks/UseClipboard";

const ClipboardExample = () => {
  const { copy } = useClipboard();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copy("Hello World!");
    setCopied(success);
  };

  return (
    <div>
      <p>Hello World!</p>

      <button onClick={handleCopy}>
        Copy Text
      </button>

      {copied && <span>Copied! ✅</span>}
    </div>
  );
};

export default ClipboardExample;
