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
  .drop-down-overflow {
    padding: 12px;
    overflow-y: auto;
    max-height: 200px;
    background: #f0f0f0;
    border-radius: 16px;
    box-shadow: inset 5px 5px 10px #d1d1d1,
                inset -5px -5px 10px #ffffff;

    .search-container {
      position: sticky;
      top: 0;
      padding: 8px 0;
      background: #f0f0f0;
      margin-bottom: 8px;
      z-index: 1;

      input {
        width: 100%;
        padding: 8px 12px;
        border: none;
        border-radius: 8px;
        background: #f0f0f0;
        box-shadow: inset 3px 3px 6px #d1d1d1,
                    inset -3px -3px 6px #ffffff;
        transition: all 0.3s ease;

        &:focus {
          outline: none;
          box-shadow: inset 4px 4px 8px #d1d1d1,
                      inset -4px -4px 8px #ffffff;
        }
      }
    }

    @media only screen and (${media('lg')}) {
      max-height: 400px;
    }

    @media only screen and (${media('xxl')}) {
      max-height: 500px;
    }
  }

  .ant-dropdown-menu-item {
    padding: 8px 12px;
    margin: 4px 0;
    border-radius: 8px;
    transition: all 0.3s ease;
    background: #f0f0f0;
    box-shadow: 3px 3px 6px #d1d1d1,
               -3px -3px 6px #ffffff;

    &:hover {
      transform: translateY(-1px);
      box-shadow: 4px 4px 8px #d1d1d1,
                 -4px -4px 8px #ffffff;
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
        <div className="search-container" onClick={e => e.stopPropagation()}>
          <input
            placeholder="Search repositories..."
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
          />
        </div>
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
    <CustomizedBaseDropdown
      menu={{ items: menuItems }}
      trigger={['click']}
      placement="bottomLeft"
      open={isDropdownVisible}
      onOpenChange={onDropdownVisible}
      className='drop-down-overflow'
    >
      <StyledBaseButton selected={checkedItems.length > 0}>
        {checkedItems.length > 0 ? `Selected ${checkedItems.length} Repo` : 'Please select'} <DownOutlined />
      </StyledBaseButton>
    </CustomizedBaseDropdown>
  );
};
