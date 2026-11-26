export function binaryMetrics(tp: number, fp: number, fn: number, tn: number) {
  const ratio = (a: number, b: number) => (b === 0 ? 0 : a / b);
  return {
    precision: ratio(tp, tp + fp),
    recall: ratio(tp, tp + fn),
    f1: ratio(2 * tp, 2 * tp + fp + fn),
    accuracy: ratio(tp + tn, tp + fp + fn + tn),
  };
}
export function eyeAspectRatio(verticalA: number, verticalB: number, horizontal: number) {
  return horizontal > 0 ? (verticalA + verticalB) / (2 * horizontal) : 0;
}
