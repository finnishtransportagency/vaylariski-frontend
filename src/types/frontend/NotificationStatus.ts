import { AlertColor } from '@mui/material';

export type NotificationStatus = {
  readonly [NotificationStatusField.severity]: AlertColor;
  readonly [NotificationStatusField.message]: string;
  readonly [NotificationStatusField.visible]: boolean;
};

export enum NotificationStatusField {
  severity = 'severity',
  message = 'message',
  visible = 'visible',
}
