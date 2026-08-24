const COMPLEMENT_MAP = {
  A: 'T',
  T: 'A',
  G: 'C',
  C: 'G',
  U: 'A',
  N: 'N',
  R: 'Y',
  Y: 'R',
  S: 'S',
  W: 'W',
  K: 'M',
  M: 'K',
  B: 'V',
  V: 'B',
  D: 'H',
  H: 'D',
};

function complementChar(char) {
  const upper = char.toUpperCase();
  const complement = COMPLEMENT_MAP[upper];
  if (!complement) {
    return { char, unknown: true };
  }
  const isLower = char === char.toLowerCase() && char !== char.toUpperCase();
  return { char: isLower ? complement.toLowerCase() : complement, unknown: false };
}

export function parseFasta(rawInput) {
  const lines = rawInput.replace(/\r\n/g, '\n').split('\n');
  const records = [];
  let current = null;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    if (trimmed.startsWith('>')) {
      current = { header: trimmed.slice(1).trim(), sequence: '' };
      records.push(current);
    } else {
      if (!current) {
        current = { header: null, sequence: '' };
        records.push(current);
      }
      current.sequence += trimmed.replace(/\s+/g, '');
    }
  }

  return records.filter((record) => record.sequence.length > 0);
}

export function reverseComplement(sequence) {
  let result = '';
  const unknownChars = new Set();

  for (let i = sequence.length - 1; i >= 0; i -= 1) {
    const { char, unknown } = complementChar(sequence[i]);
    result += char;
    if (unknown) unknownChars.add(sequence[i]);
  }

  return { sequence: result, unknownChars: Array.from(unknownChars) };
}

export function convertFasta(rawInput) {
  const records = parseFasta(rawInput);
  const unknownChars = new Set();

  const converted = records.map((record, index) => {
    const { sequence, unknownChars: recordUnknown } = reverseComplement(record.sequence);
    recordUnknown.forEach((char) => unknownChars.add(char));
    const header = record.header ? `${record.header}_revcomp` : `seq${index + 1}_revcomp`;
    return { header, sequence };
  });

  return { records: converted, unknownChars: Array.from(unknownChars) };
}

export function formatFasta(records) {
  return records.map((record) => `>${record.header}\n${record.sequence}`).join('\n\n');
}
