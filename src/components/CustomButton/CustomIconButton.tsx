import { ReactNode } from 'react';
import ClearIcon from '@mui/icons-material/Clear';
import { IconButton } from '@mui/material';

export type Props = {
  readonly icon: 'filter' | 'week' | 'clear';
  readonly onClick: () => void;
  readonly color?: 'success' | 'error';
};

export function CustomIconButton({ icon, onClick, color }: Props) {
  let IconComponent: ReactNode;
  switch (icon) {
    case 'clear':
      IconComponent = <ClearIcon />;
      break;
    default:
      return <></>;
  }

  return (
    <IconButton color={color} onClick={onClick}>
      {IconComponent}
    </IconButton>
  );
}
