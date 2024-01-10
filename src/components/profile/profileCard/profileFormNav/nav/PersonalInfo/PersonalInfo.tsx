import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BaseButtonsForm } from '@app/components/common/forms/BaseButtonsForm/BaseButtonsForm';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { FirstNameItem } from '@app/components/profile/profileCard/profileFormNav/nav/PersonalInfo/FirstNameItem/FirstNameItem';
import { LastNameItem } from '@app/components/profile/profileCard/profileFormNav/nav/PersonalInfo/LastNameItem/LastNameItem';
import { SexItem } from '@app/components/profile/profileCard/profileFormNav/nav/PersonalInfo/SexItem/SexItem';
import { BirthdayItem } from '@app/components/profile/profileCard/profileFormNav/nav/PersonalInfo/BirthdayItem/BirthdayItem';
import { LanguageItem } from '@app/components/profile/profileCard/profileFormNav/nav/PersonalInfo/LanguageItem/LanguageItem';
import { EmailItem } from '@app/components/profile/profileCard/profileFormNav/nav/PersonalInfo/EmailItem/EmailItem';
import { CountriesItem } from '@app/components/profile/profileCard/profileFormNav/nav/PersonalInfo/CountriesItem/CountriesItem';
import { CitiesItem } from '@app/components/profile/profileCard/profileFormNav/nav/PersonalInfo/CitiesItem/CitiesItem';
import { ZipcodeItem } from '@app/components/profile/profileCard/profileFormNav/nav/PersonalInfo/ZipcodeItem/ZipcodeItem';
import { AddressItem } from '@app/components/profile/profileCard/profileFormNav/nav/PersonalInfo/AddressItem/AddressItem';
import { useAppDispatch, useAppSelector } from '@app/hooks/reduxHooks';
import { Dates } from '@app/constants/Dates';
import { notificationController } from '@app/controllers/notificationController';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { UserModel } from '@app/domain/UserModel';
import { doUpdateUserProfile, setUser } from '@app/store/slices/userSlice';
import { TrendingCollections } from '@app/components/snorkell-dashboard/trending-collections/TrendingCollections';
import { UserIDItem } from './UserIDItem/UserIDItem';
import { ReferralItem } from './ReferralItem/ReferralItem';
import { reloadUserProfile } from '@app/api/user.api';

interface PersonalInfoFormValues {
  birthday?: string;
  lastName: string;
  country?: string;
  city?: string;
  address: string;
  gender?: string;
  lang?: string;
  zipcode: string;
  firstName: string;
  phone: string;
  referredBy: number | null;
}

const initialPersonalInfoValues: PersonalInfoFormValues = {
  firstName: '',
  lastName: '',
  gender: undefined,
  birthday: undefined,
  lang: undefined,
  phone: '',
  country: undefined,
  city: undefined,
  address: '',
  zipcode: '',
  referredBy: null,
};

export const PersonalInfo: React.FC = () => {
  const user = useAppSelector((state) => state.user.user);

  const [isFieldsChanged, setFieldsChanged] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const privacyPolicyUrl = process.env.REACT_APP_BASE_URL + '/privacy-policy';
  const tocUrl = process.env.REACT_APP_BASE_URL + '/toc';

  const [isReferredColSm, setIsReferredColSm] = useState(user?.referredBy != null);

  const handleReferredCol = () => {
    setIsReferredColSm(true);
  };

  const userFormValues = useMemo(
    () =>
      user
        ? {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,

            gender: user.gender,
            birthday: Dates.getDate(user.birthday),
            lang: user.lang,
            country: user.country,
            city: user.city,
            address: user?.address,
            zipcode: user?.zipcode,
            referredBy: user?.referredBy,
          }
        : initialPersonalInfoValues,
    [user],
  );
  // console.log(userFormValues, 'userFormValues');

  const [form] = BaseButtonsForm.useForm();
  const dispatch = useAppDispatch();
  const { t } = useTranslation();

  const onFinish = useCallback(
    (values: UserModel) => {
      // todo dispatch an action here
      setLoading(true);
      const userId = user?.id || -1;
      const birthday: string = Dates.getDate(values.birthday).format('YYYY-MM-DD').toString();
      const data = { ...values, birthday, id: userId };
      dispatch(doUpdateUserProfile(data)).then(() => {
        setLoading(false);
        setFieldsChanged(false);
        notificationController.success({ message: 'Successfully updated' });
      });
    },
    [t],
  );

  useEffect(() => {
    if (!user) return;

    reloadUserProfile()
      .then((data) => {
        dispatch(setUser(data));
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <BaseCard>
      <BaseButtonsForm
        form={form}
        name="info"
        loading={isLoading}
        initialValues={userFormValues}
        isFieldsChanged={isFieldsChanged}
        setFieldsChanged={setFieldsChanged}
        onFieldsChange={() => setFieldsChanged(true)}
        onFinish={onFinish}
      >
        <BaseRow gutter={{ xs: 10, md: 15, xl: 30 }}>
          <BaseCol span={24}>
            <BaseButtonsForm.Item>
              <BaseButtonsForm.Title>{t('profile.nav.personalInfo.title')}</BaseButtonsForm.Title>
            </BaseButtonsForm.Item>
          </BaseCol>

          <BaseCol xs={24} md={12}>
            <UserIDItem />
          </BaseCol>
          <BaseCol span={12}>
            <EmailItem usrData={user?.email} />
          </BaseCol>

          <BaseCol xs={24} md={12}>
            <FirstNameItem />
          </BaseCol>

          <BaseCol xs={24} md={12}>
            <LastNameItem />
          </BaseCol>

          <BaseCol xs={24} md={12}>
            <SexItem />
          </BaseCol>

          <BaseCol xs={24} md={12}>
            <BirthdayItem />
          </BaseCol>

          <BaseCol xs={24} md={12}>
            <LanguageItem />
          </BaseCol>

          <BaseCol span={24}>
            <BaseButtonsForm.Item>
              <BaseButtonsForm.Title>{t('profile.nav.personalInfo.connectAccount')}</BaseButtonsForm.Title>
            </BaseButtonsForm.Item>
          </BaseCol>

          <BaseCol xs={24} md={24}>
            <TrendingCollections />
          </BaseCol>

          <BaseCol span={24}>
            <BaseButtonsForm.Item>
              <BaseButtonsForm.Title>{t('common.address')}</BaseButtonsForm.Title>
            </BaseButtonsForm.Item>
          </BaseCol>

          <BaseCol xs={24} md={12}>
            <CountriesItem />
          </BaseCol>

          <BaseCol xs={24} md={12}>
            <CitiesItem />
          </BaseCol>

          <BaseCol xs={24} md={12}>
            <AddressItem number={1} />
          </BaseCol>

          <BaseCol xs={24} md={12}>
            <AddressItem number={2} />
          </BaseCol>

          <BaseCol xs={24} md={12}>
            <ZipcodeItem />
          </BaseCol>

          <BaseCol span={24}>
            <BaseButtonsForm.Item>
              <BaseButtonsForm.Title>Referral</BaseButtonsForm.Title>
            </BaseButtonsForm.Item>
          </BaseCol>

          <BaseCol xs={24} md={isReferredColSm ? 12 : 16}>
            <ReferralItem
              referralID={user?.referredBy}
              handleReferredCol={handleReferredCol}
              setFieldsChanged={setFieldsChanged}
            />
          </BaseCol>
        </BaseRow>
      </BaseButtonsForm>

      <div className="text-align-center">
        &copy; {new Date().getFullYear()} Property of Snorkell Associates and Co |{' '}
        <a href={tocUrl} target="_blank" rel="noreferrer">
          Terms |
        </a>{' '}
        <a href={privacyPolicyUrl} target="_blank" rel="noreferrer">
          Privacy
        </a>
      </div>
    </BaseCard>
  );
};
