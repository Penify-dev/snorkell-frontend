import React, { useCallback, useMemo, useState } from 'react';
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
import { useFeedback } from '@app/hooks/useFeedback';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { UserModel } from '@app/domain/UserModel';
import { UserIdItem } from './UserIdItem/UserIdItem';
import { ReferralItem } from './ReferralItem/ReferralItem';
import { ConnectAccountItems } from './ConnectAccountItem/ConnectAccountItems';
import { doUpdateUserProfile } from '@app/store/slices/userSlice';
import { DashboardFooter } from '../../footer/Footer';

interface PersonalInfoFormValues {
  address: string;
  birthday: string;
  city?: string;
  country?: string;
  firstName: string;
  gender?: string;
  id: string;
  language?: string;
  lastName: string;
  phone: string;
  zipcode: string;
}

const initialPersonalInfoValues: PersonalInfoFormValues = {
  address: '',
  birthday: '',
  city: '',
  country: '',
  firstName: '',
  gender: '',
  id: '',
  language: '',
  lastName: '',
  phone: '',
  zipcode: '',
};

// NeumorphicSection.ts
import styled from 'styled-components';

export const NeumorphicSection = styled.div`
  background: #2f2f2f;
  border-radius: 10px;
  padding: 1rem;
  margin-bottom: 1rem;
  box-shadow:
    8px 8px 16px #1c1c1c,  /* darker drop shadow */
    -8px -8px 16px #444444; /* lighter "highlight" shadow */

  /* Optional: Make text inside white for contrast */
  color: #ffffff;

  /* If you have buttons, inputs, etc. inside, 
   * you can give them inset shadows or color overrides here too. */
  .ant-btn {
    background: #2f2f2f;
    border: none;
    color: #ffffff;
    box-shadow: 
      inset 2px 2px 5px #1c1c1c,
      inset -2px -2px 5px #444444;
    
    &:hover {
      box-shadow:
        inset 2px 2px 5px #1c1c1c,
        inset -2px -2px 5px #444444,
        0 0 2px 1px #00509a; /* or your theme's primary color for a "focus" effect */
    }
  }
`;


export const PersonalInfo: React.FC = () => {
  const user = useAppSelector((state) => state.user.user);

  const [isFieldsChanged, setFieldsChanged] = useState(false);
  const [isLoading, setLoading] = useState(false);

  const [isReferredColSm, setIsReferredColSm] = useState(user?.referredBy != null);

  const handleReferredCol = () => {
    setIsReferredColSm(true);
  };

  const userFormValues = useMemo(
    () =>
      user
        ? {
            address: user.address,
            birthday: user.birthday ? Dates.getDate(user.birthday) : null,
            city: user.city,
            country: user.country,
            firstName: user.firstName,
            gender: user.gender,
            id: user.id,
            //language: user.lang ?? 'en',
            language: 'en',
            lastName: user.lastName,
            phone: user.phone,
            zipcode: user.zipcode,
          }
        : initialPersonalInfoValues,
    [user],
  );

  const [form] = BaseButtonsForm.useForm();
  const dispatch = useAppDispatch();

  const { t } = useTranslation();
  const { notification } = useFeedback();

  const email = useAppSelector(({ user }) => user.user?.email?.name);

  const onFinish = useCallback(
    (values: UserModel) => {
      setLoading(true);

      const data = { ...values, email };

      if (values.birthday !== user?.birthday) {
        data['birthday'] = Dates.format(values.birthday, 'YYYY-MM-DD');
      }

      dispatch(doUpdateUserProfile(data)).then(() => {
        setLoading(false);
        setFieldsChanged(false);
        notification.success({ message: t('profilePage.success') });
      });
    },
    [dispatch, email, notification, t, user?.birthday],
  );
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
              <BaseButtonsForm.Title>{t('profilePage.heading.personalInfo')}</BaseButtonsForm.Title>
            </BaseButtonsForm.Item>
          </BaseCol>

          <BaseCol xs={24} md={12}>
            <UserIdItem />
          </BaseCol>

          <BaseCol xs={24} md={12}>
            <EmailItem emailId={user?.email} />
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
            <NeumorphicSection>
              <BaseButtonsForm.Item>
                <BaseButtonsForm.Title>
                  {t('profilePage.heading.connectAccount')}
                </BaseButtonsForm.Title>
              </BaseButtonsForm.Item>

              <ConnectAccountItems />
            </NeumorphicSection>
          </BaseCol>

          <BaseCol span={24}>
            <BaseButtonsForm.Item>
              <BaseButtonsForm.Title>{t('profilePage.heading.address')}</BaseButtonsForm.Title>
            </BaseButtonsForm.Item>
          </BaseCol>

          <BaseCol xs={24} md={12}>
            <CountriesItem />
          </BaseCol>

          <BaseCol xs={24} md={12}>
            <CitiesItem />
          </BaseCol>

          <BaseCol xs={24} md={12}>
            <AddressItem />
          </BaseCol>

          <BaseCol xs={24} md={12}>
            <ZipcodeItem />
          </BaseCol>

          <BaseCol xs={24} md={isReferredColSm ? 12 : 12}>
            <ReferralItem
              referredById={user?.referredBy}
              handleReferredCol={handleReferredCol}
              setFieldsChanged={setFieldsChanged}
            />
          </BaseCol>
        </BaseRow>
      </BaseButtonsForm>

      <DashboardFooter placement="Personal Info" />
    </BaseCard>
  );
};
