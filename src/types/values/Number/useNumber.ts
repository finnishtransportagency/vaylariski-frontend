export function useNumber() {
  const PRECISION = 10000;

  function GetNumberValue(columnKey: number): string {
    return `${RoundNumber(columnKey)}`;
  }

  function RoundNumber(nbr: number) {
    return Math.round(nbr * PRECISION) / PRECISION;
  }

  return { RoundNumber, GetNumberValue };
}
