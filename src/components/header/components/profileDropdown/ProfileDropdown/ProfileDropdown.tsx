import React, { useEffect } from 'react';
import { ProfileOverlay } from '../ProfileOverlay/ProfileOverlay';
import { useAppSelector } from '@app/hooks/reduxHooks';
// import { useResponsive } from '@app/hooks/useResponsive';
import * as S from './ProfileDropdown.styles';
import { BasePopover } from '@app/components/common/BasePopover/BasePopover';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseAvatar } from '@app/components/common/BaseAvatar/BaseAvatar';
import { useNavigate } from 'react-router-dom';

export const ProfileDropdown: React.FC = () => {
  // const { isTablet } = useResponsive();
  const user = useAppSelector((state) => state.user.user);
  const navigate = useNavigate();
  useEffect(() => {
    if (!user) {
      navigate('/auth/login');
    }
  });

  // If no image, use the default image consisting of the user's initials
  let imgUrl = '';
  if (user) {
    imgUrl = user?.imgUrl ? user.imgUrl : `https://ui-avatars.com/api/?name=${user?.firstName}+${user?.lastName}`;
  }

  return user ? (
    <BasePopover content={<ProfileOverlay />} trigger="click">
      <S.ProfileDropdownHeader as={BaseRow} gutter={[10, 10]} align="middle">
        <BaseCol>
          <BaseAvatar src={imgUrl} alt="User" shape="circle" size={40} />
        </BaseCol>
        {/* {isTablet && (
          <BaseCol>
            <span>{`${user.firstName} ${user.lastName}`}</span>
          </BaseCol>
        )} */}
      </S.ProfileDropdownHeader>
    </BasePopover>
  ) : null;
};
