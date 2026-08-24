import { useMemo, useState } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import DnaWatermark from './components/DnaWatermark';
import InputPanel from './components/InputPanel';
import OutputPanel from './components/OutputPanel';
import Footer from './components/Footer';
import { convertFasta, formatFasta } from './utils/revcomp';

function App() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);

  const hasSequence = useMemo(() => input.replace(/\s/g, '').length > 0, [input]);

  const handleInputChange = (value) => {
    setInput(value);
    setResult(null);
  };

  const handleConvert = () => {
    const { records, unknownChars } = convertFasta(input);
    if (records.length === 0) {
      setResult(null);
      return;
    }
    setResult({ text: formatFasta(records), unknownChars });
  };

  return (
    <div className="app">
      <Header />
      <main className="app__main">
        <DnaWatermark className="app__watermark app__watermark--left" />
        <DnaWatermark className="app__watermark app__watermark--right" />
        <Hero />
        <div className="panels">
          <InputPanel
            value={input}
            onChange={handleInputChange}
            onSubmit={handleConvert}
            disabled={!hasSequence}
          />
          <OutputPanel
            outputText={result?.text ?? ''}
            hasResult={Boolean(result)}
            unknownChars={result?.unknownChars ?? []}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
