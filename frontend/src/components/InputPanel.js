import './InputPanel.css';

function InputPanel({ value, onChange, onSubmit, disabled }) {
  return (
    <div className="panel panel--input">
      <h2 className="panel__title">Input FASTA Sequence</h2>
      <textarea
        className="panel__textarea"
        aria-label="Input FASTA sequence"
        placeholder={'>sequence_1\nATCGGCTAAGCTAGC...'}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <p className="panel__helper">Paste your FASTA sequence below:</p>
      <button
        type="button"
        className="btn btn--primary panel__submit"
        onClick={onSubmit}
        disabled={disabled}
      >
        Convert to Reverse Complement
      </button>
    </div>
  );
}

export default InputPanel;
