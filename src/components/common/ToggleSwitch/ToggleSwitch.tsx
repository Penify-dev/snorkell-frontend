import React from 'react';
import * as S from './ToggleSwitch.styles';
import { Tooltip } from 'antd';

interface ToggleSwitchProps {
  isFirstActive: boolean;
  onClickFirst: () => void;
  onClickSecond: () => void;
  firstIcon: React.ReactNode;
  secondIcon: React.ReactNode;
  firstTooltip?: string;
  secondTooltip?: string;
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  isFirstActive,
  onClickFirst,
  onClickSecond,
  firstIcon,
  secondIcon,
  firstTooltip,
  secondTooltip
}) => {
  return (
    <S.ButtonGroup $isFirstActive={isFirstActive}>
      <Tooltip title={firstTooltip}>
        <S.Btn size="small" type="link" icon={firstIcon} onClick={onClickFirst} />
      </Tooltip>
      <Tooltip title={secondTooltip}>
        <S.Btn size="small" type="link" icon={secondIcon} onClick={onClickSecond} />
      </Tooltip>
    </S.ButtonGroup>
  );
};
