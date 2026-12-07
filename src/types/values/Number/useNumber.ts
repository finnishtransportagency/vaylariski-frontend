export function useNumber() {
  const PRECISION = 10000;

  function GetPrecision(nbr: number) {
    let precision: number = 1;
    let rounded: number = nbr;
    while ((rounded * 10) % 10 !== 0) {
      precision *= 10;
      rounded *= 10;
    }
    return precision;
  }

  function GetNumberValue(columnKey: number): string {
    return `${RoundNumber(columnKey)}`;
  }

  function RoundNumber(nbr: number, precision: number = PRECISION) {
    return Math.round(nbr * precision) / precision;
  }

  function RoundToStep(value: number, step: number) {
    // 1. Obtain how many multiples of step y we need:
    // x = y * step (f.ex. 1.12345 = y * 0.01)
    // y = x / step (f.ex. y = 1.2345 / 0.01 = 123.45)
    // 2. Round to the nearest number (f.ex. y = 123.45 => 123)
    // 3. Restore the original number to get the result:
    // x = y * step (f.ex. x = 123 * 0.01 = 1.23)
    // Finally, ensure we cut the number to the desired number of decimals
    // Regardless of previous, floating point numbers aren't precise, so there may still be extra decimals
    const precision = GetPrecision(step);
    return RoundNumber(Math.round(value / step) * step, precision);
  }

  return { RoundNumber, GetNumberValue, RoundToStep };
}
