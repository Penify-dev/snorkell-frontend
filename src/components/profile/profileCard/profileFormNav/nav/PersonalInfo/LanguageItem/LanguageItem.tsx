import ReactCountryFlag from 'react-country-flag';
import { useTranslation } from 'react-i18next';
import { BaseButtonsForm } from '@app/components/common/forms/BaseButtonsForm/BaseButtonsForm';
import { BaseSelect } from '@app/components/common/selects/BaseSelect/BaseSelect';
import { languages } from '@app/constants/languages';
import { BaseSpace } from '@app/components/common/BaseSpace/BaseSpace';

const languageOptions = languages.map((lang) => ({
  value: lang.name,
  label: (
    <BaseSpace align="center">
      <ReactCountryFlag svg countryCode={lang.countryCode} alt="country flag" />
      {lang.title}
    </BaseSpace>
  ),
}));

export const LanguageItem: React.FC = () => {
  const { t } = useTranslation();

  return (
    <BaseButtonsForm.Item name="language" label={t('profilePage.heading.lang')}>
      <BaseSelect options={languageOptions} />
    </BaseButtonsForm.Item>
  );
};
