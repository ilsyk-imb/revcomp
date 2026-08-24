import { useState } from 'react';
import './OutputPanel.css';

const PLACEHOLDER_TEXT = '>seq1_revcomp\nCTAGCTTAGCCGAT...';

function OutputPanel({ outputText, hasResult, unknownChars }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(outputText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard access can be denied by the browser; nothing actionable to do here.
    }
  };

  const handleDownload = () => {
    const blob = new Blob([outputText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'revcomp_output.fasta';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="panel panel--output">
      <h2 className="panel__title">Output Reverse Complement</h2>
      <div className="output-box" aria-label="Reverse complement output">
        {hasResult ? (
          <pre className="output-box__text">{outputText}</pre>
        ) : (
          <p className="output-box__placeholder">{PLACEHOLDER_TEXT}</p>
        )}
        <div className="output-box__actions">
          <button
            type="button"
            className="btn btn--secondary"
            onClick={handleCopy}
            disabled={!hasResult}
          >
            {copied ? 'Copied!' : 'Copy to Clipboard'}
          </button>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={handleDownload}
            disabled={!hasResult}
          >
            Download
          </button>
        </div>
      </div>
      {hasResult && unknownChars.length > 0 && (
        <p className="panel__warning">
          알 수 없는 문자 발견: {unknownChars.join(', ')} — 원본 문자를 그대로 유지했습니다.
        </p>
      )}
    </div>
  );
}

export default OutputPanel;
