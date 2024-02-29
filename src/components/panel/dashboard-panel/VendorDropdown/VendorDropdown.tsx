import { DownOutlined } from '@ant-design/icons';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseDropdown } from '@app/components/common/BaseDropdown/Dropdown';

type VendorDropdownProps = {
  setSelectedVendor: (vendor: string) => void;
  vendors: string[];
};

const VendorDropdown: React.FC<VendorDropdownProps> = ({ setSelectedVendor, vendors }) => {
  const modifiedVendors = vendors.map((vendor) => {
    vendor = vendor.replace('GITHUB', 'GitHub');
    vendor = vendor.replace('GITLAB', 'GitLab');
    vendor = vendor.replace('BITBUCKET', 'BitBucket');
    vendor = vendor.replace('AZUREDEVOPS', 'AzureDevOps');

    return vendor;
  });

  const items = modifiedVendors.map((vendor) => ({
    key: vendor.toLowerCase(),
    label: vendor,
    onClick: () => setSelectedVendor(vendor.toLowerCase()),
  }));

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
      <BaseDropdown menu={{ items }} trigger={['click']} arrow>
        <BaseButton>
          Select Vendor <DownOutlined />
        </BaseButton>
      </BaseDropdown>
    </div>
  );
};

export default VendorDropdown;
