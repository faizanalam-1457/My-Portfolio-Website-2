export type SortFrame = { values: number[]; active: number[]; description: string };
export function sortFrames(input: readonly number[], algorithm: 'bubble' | 'insertion'): SortFrame[] {
  const values = [...input];
  const frames: SortFrame[] = [
    { values: [...values], active: [], description: 'Start with the selected array.' },
  ];
  const record = (active: number[], description: string) =>
    frames.push({ values: [...values], active, description });
  if (algorithm === 'bubble') {
    for (let end = values.length - 1; end > 0; end--) {
      let swapped = false;
      for (let i = 0; i < end; i++) {
        record([i, i + 1], `Compare ${values[i]} and ${values[i + 1]}.`);
        if (values[i] > values[i + 1]) {
          [values[i], values[i + 1]] = [values[i + 1], values[i]];
          swapped = true;
          record([i, i + 1], 'Swap the adjacent values.');
        }
      }
      if (!swapped) break;
    }
  } else {
    for (let i = 1; i < values.length; i++) {
      let j = i;
      while (j > 0) {
        record([j - 1, j], `Compare ${values[j - 1]} and ${values[j]} in the sorted prefix.`);
        if (values[j - 1] <= values[j]) break;
        [values[j - 1], values[j]] = [values[j], values[j - 1]];
        record([j - 1, j], 'Move the smaller value one place to the left.');
        j--;
      }
    }
  }
  record([], 'The array is sorted in ascending order.');
  return frames;
}
