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
  padding: 12px 20px;
  border-radius: 15px;
  background: #2a2a2a;
  border: none !important;
  color: ${({ selected }) => (selected ? '#ffffff' : '#808080')};
  box-shadow: 6px 6px 12px #1a1a1a,
              -6px -6px 12px #3a3a3a;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 8px 8px 15px #1a1a1a,
                -8px -8px 15px #3a3a3a;
  }

  &:active {
    transform: translateY(1px);
    box-shadow: inset 4px 4px 8px #1a1a1a,
                inset -4px -4px 8px #3a3a3a;
  }

  .anticon {
    transition: transform 0.3s ease;
  }

  &:hover .anticon {
    transform: rotate(180deg);
  }
`;

const DropdownWrapper = styled.div`
  .ant-dropdown-menu {
    max-height: 400px;
    overflow-y: auto;
    background: #1a1a1a;
    border-radius: 20px 0px 0px 20px;
    padding: 16px;
    box-shadow: 5px 5px 10px #1a1a1a,
                -5px -5px 10px #3a3a3a;

    &::-webkit-scrollbar {
      width: 8px;
      border-radius: 4px;
    }

    &::-webkit-scrollbar-track {
      background: #2a2a2a;
      border-radius: 4px;
    }

    &::-webkit-scrollbar-thumb { 
      background: #3a3a3a;
      border-radius: 4px;
      box-shadow: inset 2px 2px 4px #1a1a1a,
                  inset -2px -2px 4px #3a3a3a;
    }

    .ant-dropdown-menu-item {
      background: transparent;
      border-radius: 12px;
      margin: 8px 0;
      padding: 0px;
      transition: all 0.3s ease;

      &:hover {
        background: #353535;
        transform: translateX(5px);
      }
    }
  }
`;

const SearchWrapper = styled.div`
  position: sticky;
  top: 0;
  z-index: 1;
  width: 100%;
  background-color: #1a1a1a;
  padding: 12px 0;
`;

const SearchFinder = styled.div<{ isActive: boolean }>`
  background-color: #2a2a2a;
  border-radius: 15px;
  padding: 4px;
  width: 100%;
  box-shadow: ${({ isActive }) => isActive 
    ? 'inset 8px 8px 16px #1a1a1a, inset -8px -8px 16px #3a3a3a'
    : '6px 6px 12px #1a1a1a, -6px -6px 12px #3a3a3a'};
  transition: all 0.3s ease;
`;

const SearchInner = styled.div`
  display: flex;
  align-items: center;
  border-radius: 12px;
  padding: 8px 16px;
  background: ${({ isActive }) => isActive ? '#2a2a2a' : 'transparent'};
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
    transition: opacity 0.3s ease;
  }

  &:focus::placeholder {
    opacity: 0.5;
  }
`;

const StyledCheckbox = styled(BaseCheckbox)`
  .ant-checkbox {
    background: #2a2a2a;
    border-radius: 6px;
    border: none;
    box-shadow: inset 2px 2px 4px #1a1a1a,
                inset -2px -2px 4px #3a3a3a;
  }

  .ant-checkbox-checked {
    background: #01509a;
    box-shadow: 2px 2px 4px #1a1a1a,
                -2px -2px 4px #3a3a3a;
    
    &::after {
      content: '';
      position: absolute;
      width: 100%;
      height: 100%;
      background: rgba(1, 80, 154, 0.2);
      filter: blur(8px);
      border-radius: 6px;
    }
  }

  .ant-checkbox-inner {
    background: transparent;
    border: none;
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
          <SearchFinder isActive={isSearchActive}>
            <SearchInner isActive={isSearchActive}>
              <SearchInput
                ref={searchInputRef}
                placeholder="✨ Search repositories..."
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
        <StyledCheckbox
          onChange={(e) => onCheckboxChange(e, option.id?.toString() || '')}
          checked={checkedItems.includes(option.id?.toString() || '')}
        >
          {option.organization_name}/{option.repo_name}
        </StyledCheckbox>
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
