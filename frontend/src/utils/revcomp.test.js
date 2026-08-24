import { parseFasta, reverseComplement, convertFasta, formatFasta } from './revcomp';

test('parseFasta splits multiple records and strips whitespace', () => {
  const input = '>seq1\nATCG\n\n>seq2\nGG CC\n';
  expect(parseFasta(input)).toEqual([
    { header: 'seq1', sequence: 'ATCG' },
    { header: 'seq2', sequence: 'GGCC' },
  ]);
});

test('parseFasta treats headerless input as a single sequence', () => {
  expect(parseFasta('ATCG\nGGCC')).toEqual([{ header: null, sequence: 'ATCGGGCC' }]);
});

test('reverseComplement reverses and complements uppercase bases', () => {
  expect(reverseComplement('ATCG')).toEqual({ sequence: 'CGAT', unknownChars: [] });
});

test('reverseComplement preserves lowercase', () => {
  expect(reverseComplement('atcg')).toEqual({ sequence: 'cgat', unknownChars: [] });
});

test('reverseComplement resolves IUPAC ambiguity codes', () => {
  expect(reverseComplement('RYSWKM')).toEqual({ sequence: 'KMWSRY', unknownChars: [] });
});

test('reverseComplement reports unknown characters without failing', () => {
  const result = reverseComplement('ATXG');
  expect(result.sequence).toBe('CXAT');
  expect(result.unknownChars).toEqual(['X']);
});

test('convertFasta builds _revcomp headers for named and unnamed records', () => {
  const { records, unknownChars } = convertFasta('>sequence_1\nATCG\nGGCC');
  expect(records).toEqual([{ header: 'sequence_1_revcomp', sequence: 'GGCCCGAT' }]);
  expect(unknownChars).toEqual([]);
});

test('convertFasta numbers unnamed sequences sequentially', () => {
  const { records } = convertFasta('>seq_a\nATCG\n\n>seq_b\nGGCC');
  expect(records.map((r) => r.header)).toEqual(['seq_a_revcomp', 'seq_b_revcomp']);
});

test('convertFasta treats headerless input as one sequence regardless of blank lines', () => {
  const { records } = convertFasta('ATCG\n\nGGCC');
  expect(records.map((r) => r.header)).toEqual(['seq1_revcomp']);
});

test('formatFasta joins records as header + sequence blocks', () => {
  const output = formatFasta([{ header: 'seq1_revcomp', sequence: 'CGAT' }]);
  expect(output).toBe('>seq1_revcomp\nCGAT');
});
