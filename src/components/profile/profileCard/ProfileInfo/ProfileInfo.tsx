import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { UserModel } from '@app/domain/UserModel';
import * as S from './ProfileInfo.styles';
import { BaseAvatar } from '@app/components/common/BaseAvatar/BaseAvatar';
import { fetchUserProfile } from '@app/store/slices/userSlice';
import { useAppDispatch } from '@app/hooks/reduxHooks';

interface ProfileInfoProps {
  profileData: UserModel | null;
}

interface KeyCountResult {
  totalKeys: number;
  emptyKeys: number;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const countKeys = (obj: { [key: string]: any }): KeyCountResult => {
  let totalKeys = 0;
  let emptyKeys = 0;

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  Object.entries(obj).forEach(([key, val]) => {
    totalKeys++;

    if (typeof val === 'object' && val !== null) {
      const nestedCount = countKeys(val as Record<string, unknown>);
      totalKeys += nestedCount.totalKeys;
      emptyKeys += nestedCount.emptyKeys;
    } else if (val == null || val === '') {
      emptyKeys++;
    }
  });

  return { totalKeys, emptyKeys };
};

export const ProfileInfo: React.FC<ProfileInfoProps> = ({ profileData }) => {
  const { t } = useTranslation();
  const [fullness, setFullness] = useState(0);
  // dispatch(fetchUserProfile());

  useEffect(() => {
    if (profileData) {
      const { totalKeys, emptyKeys } = countKeys(profileData);
      const profilePercent = Math.round(((totalKeys - emptyKeys) / totalKeys) * 100);
      setFullness(profilePercent);
    }
  }, [profileData]);

  const imgURL =
    profileData?.imgUrl ??
    `https://ui-avatars.com/api/?name=${profileData?.firstName}+${profileData?.lastName}&rounded=true&format=svg`;

  return profileData ? (
    <S.Wrapper>
      <S.ImgWrapper>
        <BaseAvatar shape="circle" src={imgURL} alt="Profile" />
      </S.ImgWrapper>
      <S.Title>{`${profileData?.firstName} ${profileData?.lastName}`}</S.Title>
      <S.Subtitle>{profileData?.userName}</S.Subtitle>
      <S.FullnessWrapper>
        <S.FullnessLine width={fullness}>{fullness}%</S.FullnessLine>
      </S.FullnessWrapper>
    </S.Wrapper>
  ) : null;
};
