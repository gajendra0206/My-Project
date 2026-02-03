export function showFields(setActiveShape, shape) {
  setActiveShape(shape);
}

export function calculate(shape, values) {
  let area = 0;
  let perimeter = 0;
  const pi = Math.PI;

  switch (shape) {
    case "square":
      area = values.side ** 2;
      perimeter = 4 * values.side;
      break;

    case "rectangle":
      area = values.length * values.width;
      perimeter = 2 * (values.length + values.width);
      break;

    case "circle":
      area = pi * values.radius ** 2;
      perimeter = 2 * pi * values.radius;
      break;

    case "triangle":
      area = 0.5 * values.base * values.height;
      perimeter = values.a + values.b + values.c;
      break;

    default:
      return "Please select a shape.";
  }

  return `Area: ${area.toFixed(2)} | Perimeter: ${perimeter.toFixed(2)}`;
}
