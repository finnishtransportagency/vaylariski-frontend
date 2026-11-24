/** Specifies a risk value color range such that:
 *  0 < (green area) <= green < (yellow area) <= yellow < (red area) <= red].
 * For example with values { green: 10, yellow: 30, red: 50 }:
 * 0 < (green area) <= 10 < (yellow area) <= 30  < (red area) <= 50 (assumed max risk)
 */
export type TrafficLight = {
  readonly [TrafficLightField.green]: number;
  readonly [TrafficLightField.yellow]: number;
  readonly [TrafficLightField.red]: number;
};

export enum TrafficLightField {
  green = 'green',
  yellow = 'yellow',
  red = 'red',
}
