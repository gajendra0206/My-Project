// All your calculation and tool logic here
export function gcd(a, b) {
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return Math.abs(a);
}

export function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

export function isPrime(n) {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

export function findFactors(n) {
  let factors = [];
  for (let i = 1; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      factors.push(i);
      if (n / i !== i) factors.push(n / i);
    }
  }
  return factors.sort((a, b) => a - b);
}

// Function to calculate result based on selected tool
export function calculateResult(tool, values) {
  const { num1, num2, singleNum, modA, modB } = values;
  let result = "";

  const a = Number(num1);
  const b = Number(num2);
  const n = Number(singleNum);
  const x = Number(modA);
  const y = Number(modB);

  if (tool === "gcd" && !isNaN(a) && !isNaN(b)) {
    result = `GCD of ${a} and ${b} is ${gcd(a, b)}`;
  } else if (tool === "lcm" && !isNaN(a) && !isNaN(b)) {
    result = `LCM of ${a} and ${b} is ${lcm(a, b)}`;
  } else if (tool === "prime" && !isNaN(n)) {
    result = isPrime(n) ? `${n} is Prime` : `${n} is Not Prime`;
  } else if (tool === "factors" && !isNaN(n)) {
    result = `Factors of ${n}: ${findFactors(n).join(", ")}`;
  } else if (tool === "modulo" && !isNaN(x) && !isNaN(y)) {
    result = y === 0 ? "Error: Division by zero" : `${x} mod ${y} = ${x % y}`;
  } else {
    result = "Please enter valid numbers";
  }

  return result;
}
