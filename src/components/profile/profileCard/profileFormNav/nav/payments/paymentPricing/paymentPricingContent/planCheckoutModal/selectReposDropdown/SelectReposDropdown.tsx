import { DownOutlined } from '@ant-design/icons';
import { GitAppUsageType, getGitAppUsage } from '@app/api/analytics.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseCheckbox } from '@app/components/common/BaseCheckbox/BaseCheckbox';
import { BaseDropdown } from '@app/components/common/BaseDropdown/BaseDropdown';
import { MenuProps } from 'antd';
import { CheckboxChangeEvent } from 'antd/lib/checkbox';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

type SelectReposDropdownTypes = {
  checkedItems: string[];
  setCheckedItems: React.Dispatch<React.SetStateAction<string[]>>;
};

export const SelectReposDropdown: React.FC<SelectReposDropdownTypes> = ({ checkedItems, setCheckedItems }) => {
  const [repoList, setRepoList] = useState<GitAppUsageType[]>([]);

  const [params] = useSearchParams();
  const selectedRepo = params.get('accept_payment');

  const onCheckboxChange = (event: CheckboxChangeEvent, label: string) => {
    if (event.target.checked) {
      setCheckedItems([...checkedItems, label]);
    } else {
      setCheckedItems(checkedItems.filter((item) => item !== label));
    }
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

  useEffect(() => {
    getGitAppUsage()
      .then((resp) => setRepoList(resp.filter((data) => data.plan_type === 'FREE')))
      .catch((err) => {
        console.error(err);
      });
  }, []);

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

  return (
    <BaseDropdown menu={{ items: menuItems }} trigger={['click']} placement="topLeft">
      <BaseButton>
        {checkedItems.length > 0 ? `${checkedItems.length} items selected` : 'Please select'} <DownOutlined />
      </BaseButton>
    </BaseDropdown>
  );
};
