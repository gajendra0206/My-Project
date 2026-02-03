export function solveLinear(a, b) {
  if (isNaN(a) || a === 0) {
    return { error: "Please enter a valid non-zero value for a." };
  }

  const x = -b / a;
  return { result: `Linear Equation Solution: x = ${x.toFixed(4)}` };
}

export function solveQuadratic(a, b, c) {
  if (isNaN(a) || a === 0) {
    return { error: "Please enter a valid non-zero value for a." };
  }

  const d = b * b - 4 * a * c;

  if (d > 0) {
    const x1 = (-b + Math.sqrt(d)) / (2 * a);
    const x2 = (-b - Math.sqrt(d)) / (2 * a);
    return {
      result: `Two real roots:
x₁ = ${x1.toFixed(4)}
x₂ = ${x2.toFixed(4)}`
    };
  }

  if (d === 0) {
    const x = -b / (2 * a);
    return {
      result: `One real root:
x = ${x.toFixed(4)}`
    };
  }

  const real = (-b / (2 * a)).toFixed(4);
  const imag = (Math.sqrt(-d) / (2 * a)).toFixed(4);
  return {
    result: `Complex roots:
x₁ = ${real} + ${imag}i          
x₂ = ${real} - ${imag}i`
  };
}
