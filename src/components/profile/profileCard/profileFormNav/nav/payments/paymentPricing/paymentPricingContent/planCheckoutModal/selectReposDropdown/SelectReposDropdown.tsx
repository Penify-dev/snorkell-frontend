import { DownOutlined } from '@ant-design/icons';
import { GitAppUsageType, getGitAppUsage } from '@app/api/analytics.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseCheckbox } from '@app/components/common/BaseCheckbox/BaseCheckbox';
import { DropdownProps, MenuProps } from 'antd';
import { CheckboxChangeEvent } from 'antd/lib/checkbox';
import { useContext, useEffect, useState, useRef } from 'react';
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
  z-index: 1;
  width: 100%;
  background-color: #2a2a2a;
`;

const SearchFinder = styled.div`
  border: 1px solid #3a3a3a;
  background-color: #2a2a2a;
  border-radius: 10px;
  padding: 4px;
  width: 100%;
  box-shadow: 9px 9px 16px rgba(0, 0, 0, 0.4),
    -9px -9px 16px rgba(60, 60, 60, 0.4);
`;

const SearchInner = styled.div`
  display: flex;
  align-items: center;
  border-radius: 10px;
  box-shadow: inset 10px 10px 15px -10px #1a1a1a,
    inset -10px -10px 15px -10px #3a3a3a;
`;

const SearchInput = styled.input`
  width: 100%;
  border: none;
  background-color: transparent;
  outline: none;
  font-size: 1rem;
  letter-spacing: 0.75px;
  color: #ffffff;
  padding: 8px;

  &::placeholder {
    color: #808080;
  }
`;

export const SelectReposDropdown: React.FC = () => {
  const { checkedItems, setCheckedItems } = useContext(PaymentContext);
  const [repoList, setRepoList] = useState<GitAppUsageType[]>([]);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [searchText, setSearchText] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [isSearchActive, setIsSearchActive] = useState(false);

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
          <SearchFinder className={isSearchActive ? 'active' : ''}>
            <SearchInner>
              <SearchInput
                ref={searchInputRef}
                placeholder="Search repositories..."
                value={searchText}
                onChange={e => setSearchText(e.target.value)}
                onFocus={() => setIsSearchActive(true)}
                onBlur={() => setIsSearchActive(searchText.length > 0)}
              />
            </SearchInner>
          </SearchFinder>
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
