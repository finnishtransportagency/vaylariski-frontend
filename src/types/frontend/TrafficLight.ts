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
