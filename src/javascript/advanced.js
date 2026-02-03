export function parseData(input) {
  return input
    .split(",")
    .map(x => parseFloat(x.trim()))
    .filter(x => !isNaN(x));
}

export function mean(arr) {
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

export function variance(arr, meanVal) {
  return arr.reduce((acc, val) => acc + (val - meanVal) ** 2, 0) / arr.length;
}

export function covariance(x, y, meanX, meanY) {
  return x.reduce(
    (sum, xi, i) => sum + (xi - meanX) * (y[i] - meanY),
    0
  ) / x.length;
}

export function standardDeviation(arr, meanVal) {
  return Math.sqrt(variance(arr, meanVal));
}

export function correlationCoefficient(x, y, meanX, meanY) {
  const cov = covariance(x, y, meanX, meanY);
  const stdX = standardDeviation(x, meanX);
  const stdY = standardDeviation(y, meanY);
  return cov / (stdX * stdY);
}

export function linearRegression(x, y, meanX, meanY) {
  const cov = covariance(x, y, meanX, meanY);
  const varX = variance(x, meanX);
  const slope = cov / varX;
  const intercept = meanY - slope * meanX;
  return { slope, intercept };
}

export function coefficientOfDetermination(x, y, slope, intercept) {
  const meanY = mean(y);
  let ssTotal = 0;
  let ssResidual = 0;

  for (let i = 0; i < y.length; i++) {
    ssTotal += (y[i] - meanY) ** 2;
    const yPred = slope * x[i] + intercept;
    ssResidual += (y[i] - yPred) ** 2;
  }

  return 1 - ssResidual / ssTotal;
}

export function zScores(arr, meanVal, stdDev) {
  return arr.map(val => ((val - meanVal) / stdDev).toFixed(3));
}

export function calculateAdvancedStats(xInput, yInput) {
  const x = parseData(xInput);
  const y = parseData(yInput);

  if (x.length === 0 || y.length === 0) {
    return { error: "Please enter valid numbers for both datasets." };
  }

  if (x.length !== y.length) {
    return { error: "Datasets must be of the same length." };
  }

  const meanX = mean(x);
  const meanY = mean(y);

  const cov = covariance(x, y, meanX, meanY);
  const corr = correlationCoefficient(x, y, meanX, meanY);
  const { slope, intercept } = linearRegression(x, y, meanX, meanY);
  const r2 = coefficientOfDetermination(x, y, slope, intercept);

  const stdDevX = standardDeviation(x, meanX);
  const stdDevY = standardDeviation(y, meanY);

  return {
    covariance: cov.toFixed(4),
    correlation: corr.toFixed(4),
    regression: `y = ${slope.toFixed(4)}x + ${intercept.toFixed(4)}`,
    rSquared: r2.toFixed(4),
    zScoresX: zScores(x, meanX, stdDevX),
    zScoresY: zScores(y, meanY, stdDevY)
  };
}
