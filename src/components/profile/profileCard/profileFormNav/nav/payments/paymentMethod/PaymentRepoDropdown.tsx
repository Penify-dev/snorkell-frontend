import { DownOutlined } from '@ant-design/icons';
import { GitAppUsageType } from '@app/api/anayltics.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseCheckbox } from '@app/components/common/BaseCheckbox/BaseCheckbox';
import { BaseDropdown } from '@app/components/common/BaseDropdown/Dropdown';
import { MenuProps } from 'antd';
import { CheckboxChangeEvent } from 'antd/lib/checkbox';
import { useState } from 'react';

type PaymentRepoDropdownProps = {
  checkedItems: string[];
  repoList: GitAppUsageType[];
  setCheckedItems: React.Dispatch<React.SetStateAction<string[]>>;
};

export const PaymentRepoDropdown: React.FC<PaymentRepoDropdownProps> = ({
  checkedItems,
  repoList,
  setCheckedItems,
}) => {
  const [dropdownVisible, setDropdownVisible] = useState<boolean>(false);

  const onCheckboxChange = (event: CheckboxChangeEvent, label: string) => {
    if (event.target.checked) {
      setCheckedItems([...checkedItems, label]);
    } else {
      setCheckedItems(checkedItems.filter((item) => item !== label));
    }

    event.stopPropagation();
  };

  const menuItems: MenuProps['items'] = repoList.map((option) => ({
    key: option.repo_name,
    label: (
      <BaseCheckbox onChange={(e) => onCheckboxChange(e, option.id?.toString() || '')}>
        {option.organization_name}/{option.repo_name}
      </BaseCheckbox>
    ),
  }));

  return (
    <BaseDropdown
      menu={{ items: menuItems }}
      trigger={['click']}
      onOpenChange={(flag) => setDropdownVisible(flag)}
      open={dropdownVisible}
    >
      <BaseButton
        size="middle"
        type="default"
        style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
      >
        {checkedItems.length > 0 ? `${checkedItems.length} items selected` : 'Please Select'} <DownOutlined />
      </BaseButton>
    </BaseDropdown>
  );
};
