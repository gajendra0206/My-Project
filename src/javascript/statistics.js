export function parseNumbers(input) {
  return input
    .split(",")
    .map(n => parseFloat(n.trim()))
    .filter(n => !isNaN(n));
}

export function calcMean(arr) {
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

export function calcMedian(arr) {
  const sorted = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 !== 0
    ? sorted[mid]
    : (sorted[mid - 1] + sorted[mid]) / 2;
}

export function calcMode(arr) {
  const freq = {};
  let maxFreq = 0;

  arr.forEach(num => {
    freq[num] = (freq[num] || 0) + 1;
    maxFreq = Math.max(maxFreq, freq[num]);
  });

  return Object.keys(freq)
    .filter(num => freq[num] === maxFreq)
    .map(Number);
}

export function calcRange(arr) {
  return Math.max(...arr) - Math.min(...arr);
}

export function calcVariance(arr, mean) {
  const squaredDiffs = arr.map(x => (x - mean) ** 2);
  return squaredDiffs.reduce((a, b) => a + b, 0) / arr.length;
}

export function calculateAll(input) {
  const numbers = parseNumbers(input);

  if (numbers.length === 0) {
    return { error: "Please enter valid numbers." };
  }

  const mean = calcMean(numbers);
  const variance = calcVariance(numbers, mean);

  return {
    mean: mean.toFixed(2),
    median: calcMedian(numbers),
    mode: calcMode(numbers).join(", "),
    range: calcRange(numbers),
    variance: variance.toFixed(2),
    stdDev: Math.sqrt(variance).toFixed(2)
  };
}
