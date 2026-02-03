import { evaluate } from "mathjs";
import Plotly from "plotly.js-dist-min";

export function generatePlotData(expr, xMin, xMax, step = 0.1) {
  const xValues = [];
  const yValues = [];

  for (let x = xMin; x <= xMax; x += step) {
    try {
      const y = evaluate(expr, { x });
      if (isFinite(y)) {
        xValues.push(x);
        yValues.push(y);
      }
    } catch {
      return { error: "Invalid expression" };
    }
  }

  return {
    trace: {
      x: xValues,
      y: yValues,
      type: "scatter",
      mode: "lines"
    },
    layout: {
      title: `Graph of y = ${expr}`
    },
    Plotly
  };
}
