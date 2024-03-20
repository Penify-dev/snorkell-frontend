import { DownOutlined } from '@ant-design/icons';
import { GitAppUsageType } from '@app/api/anayltics.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseCheckbox } from '@app/components/common/BaseCheckbox/BaseCheckbox';
import { MenuProps } from 'antd';
import { CheckboxChangeEvent } from 'antd/lib/checkbox';
import { useEffect, useState } from 'react';
import { PaymentBaseDropdown } from './PaymentRepoDropdownStyles';
import { useSearchParams } from 'react-router-dom';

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

  const [params] = useSearchParams();
  const selectedRepo = params.get('accept_payment');

  useEffect(() => {
    if (selectedRepo) {
      const matchedItems = repoList.filter(
        (option) => `${option.organization_name}/${option.repo_name}` === selectedRepo,
      );

      if (matchedItems.length > 0) {
        const newCheckedItems = matchedItems.map((item) => item.id?.toString() || '');
        setCheckedItems(newCheckedItems);
      }
    }
  }, [repoList, selectedRepo, setCheckedItems]);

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
      <BaseCheckbox
        onChange={(e) => onCheckboxChange(e, option.id?.toString() || '')}
        checked={checkedItems.includes(option.id?.toString() || '')}
      >
        {option.organization_name}/{option.repo_name}
      </BaseCheckbox>
    ),
  }));

  return (
    <PaymentBaseDropdown
      menu={{ items: menuItems }}
      trigger={['click']}
      onOpenChange={(flag) => setDropdownVisible(flag)}
      open={dropdownVisible}
      placement="topLeft"
    >
      <BaseButton
        size="middle"
        type="default"
        style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
      >
        {checkedItems.length > 0 ? `${checkedItems.length} items selected` : 'Please Select'} <DownOutlined />
      </BaseButton>
    </PaymentBaseDropdown>
  );
};
