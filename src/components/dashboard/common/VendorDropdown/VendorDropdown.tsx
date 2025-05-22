import { DownOutlined, GithubOutlined, GitlabOutlined } from '@ant-design/icons';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseDropdown } from '@app/components/common/BaseDropdown/BaseDropdown';
import { MenuProps } from 'antd';
import { useTranslation } from 'react-i18next';
import { AzureOutlined, BitBucketOutlined, GitOutlined } from './vendorIcons/VendorIcons';

type VendorDropdownProps = {
  setSelectedVendor: (vendor: string) => void;
  selectedVendor: string;
  vendorOptions: string[];
};

export const vendorIcon = {
  github: <GithubOutlined style={{ fontSize: '1.5rem', verticalAlign: 'middle' }} />,
  gitlab: <GitlabOutlined style={{ fontSize: '1.5rem', verticalAlign: 'middle' }} />,
  bitbucket: <BitBucketOutlined style={{ fontSize: '1.5rem', verticalAlign: 'middle' }} />,
  azuredevops: <AzureOutlined style={{ fontSize: '1.5rem', verticalAlign: 'middle' }} />,
  git: <GitOutlined style={{ fontSize: '1.5rem', verticalAlign: 'middle' }} />,
};

export type VendorIconKey = keyof typeof vendorIcon;

export const VendorDropdown: React.FC<VendorDropdownProps> = ({ setSelectedVendor, selectedVendor, vendorOptions }) => {
  const { t } = useTranslation();

  const vendorNameFormatted: { [key: string]: string } = {
    GITHUB: 'GitHub',
    GITLAB: 'GitLab',
    BITBUCKET: 'BitBucket',
    AZUREDEVOPS: 'AzureDevOps',
    GIT: 'Git',
  };

  const updatedVendors = vendorOptions.map((vendor) => vendorNameFormatted[vendor] || vendor);

  const menuItems: MenuProps['items'] = updatedVendors.map((vendor) => ({
    key: vendor.toLowerCase(),
    label: vendor,
    onClick: () => setSelectedVendor(vendor.toLowerCase()),
  }));

  return (
    <BaseDropdown menu={{ items: menuItems }} placement="bottomRight" arrow trigger={['click']}>
      <BaseButton>
        {selectedVendor !== 'all'
          ? `${t('dropdown.selectedVendor')}: ${vendorNameFormatted[selectedVendor.toUpperCase()]}`
          : t('dropdown.selectVendor')}{' '}
        <DownOutlined />
      </BaseButton>
    </BaseDropdown>
  );
};
