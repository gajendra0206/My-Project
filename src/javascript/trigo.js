export function toRadians(deg) {
  return deg * (Math.PI / 180);
}

export function toDegrees(rad) {
  return rad * (180 / Math.PI);
}

export function calculateTrig(angle, unit, func) {
  if (isNaN(angle)) {
    return { error: "Please enter a valid angle." };
  }

  let value = angle;
  let result;

  if (unit === "deg" && ["sin", "cos", "tan"].includes(func)) {
    value = toRadians(angle);
  }

  try {
    switch (func) {
      case "sin":
        result = Math.sin(value);
        break;

      case "cos":
        result = Math.cos(value);
        break;

      case "tan":
        result = Math.tan(value);
        break;

      case "asin":
        if (value < -1 || value > 1) throw new Error("Invalid input for arcsin");
        result = unit === "deg"
          ? toDegrees(Math.asin(value))
          : Math.asin(value);
        break;

      case "acos":
        if (value < -1 || value > 1) throw new Error("Invalid input for arccos");
        result = unit === "deg"
          ? toDegrees(Math.acos(value))
          : Math.acos(value);
        break;

      case "atan":
        result = unit === "deg"
          ? toDegrees(Math.atan(value))
          : Math.atan(value);
        break;

      default:
        throw new Error("Unknown function");
    }

    return { result: result.toFixed(6) };
  } catch (err) {
    return { error: err.message };
  }
}
