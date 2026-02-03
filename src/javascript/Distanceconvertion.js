// Conversion rates relative to 1 meter
const conversionRates = {
  meters: 1,
  kilometers: 0.001,
  miles: 0.000621371,
  feet: 3.28084,
  inches: 39.3701,
  yards: 1.09361,
};

export function convertDistance(value, fromUnit, toUnit) {
  if (!conversionRates[fromUnit] || !conversionRates[toUnit]) {
    throw new Error("Invalid unit");
  }
  // Convert from source to meters
  const valueInMeters = value / conversionRates[fromUnit];
  // Convert meters to target unit
  return valueInMeters * conversionRates[toUnit];
}

export const units = Object.keys(conversionRates); // ["meters", "kilometers", ...]
