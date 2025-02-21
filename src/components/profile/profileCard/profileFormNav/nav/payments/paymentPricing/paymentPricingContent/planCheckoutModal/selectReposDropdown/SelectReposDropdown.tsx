import { DownOutlined } from '@ant-design/icons';
import { GitAppUsageType, getGitAppUsage } from '@app/api/analytics.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseCheckbox } from '@app/components/common/BaseCheckbox/BaseCheckbox';
import { BaseDropdown } from '@app/components/common/BaseDropdown/BaseDropdown';
import { DropdownProps, MenuProps } from 'antd';
import { CheckboxChangeEvent } from 'antd/lib/checkbox';
import { useContext, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { media } from '@app/utils/utils';
import styled from 'styled-components';
import { PaymentContext } from '../../../paymentContext/PaymentContext';

type SelectReposDropdownTypes = {
  checkedItems: string[];
  setCheckedItems: React.Dispatch<React.SetStateAction<string[]>>;
};

const CustomizedBaseDropdown = styled(BaseDropdown)`
  .ant-dropdown-menu {
    overflow-y: auto;
    max-height: 170px;
    scrollbar-width: thin;  /* For Firefox */
    scrollbar-color: #888 #f0f0f0;  /* For Firefox */

    /* WebKit Scrollbar Styling */
    &::-webkit-scrollbar {
      width: 8px;
    }

    &::-webkit-scrollbar-track {
      background: #f0f0f0;
      border-radius: 4px;
    }

    &::-webkit-scrollbar-thumb {
      background: #888;
      border-radius: 4px;
      &:hover {
        background: #555;
      }
    }

    @media only screen and (${media('lg')}) {
      max-height: 238px;
    }

    @media only screen and (${media('xxl')}) {
      max-height: 340px;
    }
  }

  .ant-dropdown-menu-title-content {
    flex: 0 !important;
  }
`;

// Styled version of BaseButton that makes the border thicker if items are selected.
const StyledBaseButton = styled(BaseButton)<{ selected: boolean }>`
  font-weight: bold;
  border: ${({ selected }) =>
    selected ? '2px solid #01509a !important' : '1px solid rgba(0, 0, 0, 0.15)'};
  color: ${({ selected }) => (selected ? '#01509a' : 'rgba(0, 0, 0, 0.85)')};
`;

export const SelectReposDropdown: React.FC = () => {
  const { checkedItems, setCheckedItems } = useContext(PaymentContext);
  const [repoList, setRepoList] = useState<GitAppUsageType[]>([]);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);

  const [params] = useSearchParams();
  const selectedRepo = params.get('accept_payment');

  const onCheckboxChange = (event: CheckboxChangeEvent, label: string) => {
    if (event.target.checked) {
      setCheckedItems([...checkedItems, label]);
    } else {
      setCheckedItems(checkedItems.filter((item) => item !== label));
    }
  };

  const onDropdownVisible: DropdownProps['onOpenChange'] = (nextOpen, info) => {
    if (info.source === 'trigger' || nextOpen) {
      setIsDropdownVisible(nextOpen);
    }
  };

  const menuItems: MenuProps['items'] = repoList.map((option) => ({
    key: option.id?.toString() || '',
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
      .then((resp) => setRepoList(resp.filter((data) => true || data.plan_type === 'FREE')))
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
    <CustomizedBaseDropdown
      menu={{ items: menuItems }}
      trigger={['click']}
      placement="bottomLeft"
      open={isDropdownVisible}
      onOpenChange={onDropdownVisible}
    >
      <StyledBaseButton selected={checkedItems.length > 0}>
        {checkedItems.length > 0 ? `Selected ${checkedItems.length} Repo` : 'Please select'} <DownOutlined />
      </StyledBaseButton>
    </CustomizedBaseDropdown>
  );
};
