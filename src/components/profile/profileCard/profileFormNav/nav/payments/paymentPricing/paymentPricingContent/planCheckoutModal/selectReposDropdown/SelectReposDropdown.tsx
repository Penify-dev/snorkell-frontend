import { DownOutlined } from '@ant-design/icons';
import { GitAppUsageType, getGitAppUsage } from '@app/api/analytics.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseCheckbox } from '@app/components/common/BaseCheckbox/BaseCheckbox';
import { DropdownProps, MenuProps } from 'antd';
import { CheckboxChangeEvent } from 'antd/lib/checkbox';
import { useContext, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import styled from 'styled-components';
import { PaymentContext } from '../../../paymentContext/PaymentContext';
import { Dropdown as AntDropdown } from 'antd';

const StyledBaseButton = styled(BaseButton)<{ selected: boolean }>`
  font-weight: bold;
  border: ${({ selected }) =>
    selected ? '2px solid #01509a !important' : '1px solid rgba(0, 0, 0, 0.15)'};
  color: ${({ selected }) => (selected ? '#01509a' : 'rgba(0, 0, 0, 0.85)')};
`;

const DropdownWrapper = styled.div`
  .ant-dropdown-menu {
    max-height: 300px;
    overflow-y: auto;
  }
`;

const SearchWrapper = styled.div`
  position: sticky;
  top: 0;
  padding: 8px;
  background: white;
  z-index: 1;
  
  input {
    width: 100%;
    padding: 8px;
    border: 1px solid #d9d9d9;
    border-radius: 4px;
  }
`;

export const SelectReposDropdown: React.FC = () => {
  const { checkedItems, setCheckedItems } = useContext(PaymentContext);
  const [repoList, setRepoList] = useState<GitAppUsageType[]>([]);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [searchText, setSearchText] = useState('');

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

  const filteredRepoList = repoList.filter(option => 
    `${option.organization_name}/${option.repo_name}`
      .toLowerCase()
      .includes(searchText.toLowerCase())
  );

  const menuItems: MenuProps['items'] = [
    {
      key: 'search',
      label: (
        <SearchWrapper onClick={e => e.stopPropagation()}>
          <input
            placeholder="Search repositories..."
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
          />
        </SearchWrapper>
      )
    },
    ...filteredRepoList.map((option) => ({
      key: option.id?.toString() || '',
      label: (
        <BaseCheckbox
          onChange={(e) => onCheckboxChange(e, option.id?.toString() || '')}
          checked={checkedItems.includes(option.id?.toString() || '')}
        >
          {option.organization_name}/{option.repo_name}
        </BaseCheckbox>
      ),
    }))
  ];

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
    <AntDropdown
      menu={{ items: menuItems }}
      trigger={['click']}
      placement="bottomLeft"
      open={isDropdownVisible}
      onOpenChange={onDropdownVisible}
      dropdownRender={(menu) => (
        <DropdownWrapper>
          {menu}
        </DropdownWrapper>
      )}
    >
      <StyledBaseButton selected={checkedItems.length > 0}>
        {checkedItems.length > 0 ? `Selected ${checkedItems.length} Repo` : 'Please select'} <DownOutlined />
      </StyledBaseButton>
    </AntDropdown>
  );
};
