import { GitAppUsageType } from '@app/api/analytics.api';
import { useEffect, useMemo, useRef, useState } from 'react';
import { InputSearch, Menu, Popover, SearchResultsWrapper, Text } from './SearchDropdown.styles';
import { BaseList } from '@app/components/common/BaseList/BaseList';
import { HashLink } from 'react-router-hash-link';
import { NotFound } from '@app/components/common/NotFound/NotFound';
import { VendorIconKey, vendorIcon } from '../VendorDropdown/VendorDropdown';

type SearchDropdownProps = {
  repos: GitAppUsageType[];
};

export const SearchDropdown: React.FC<SearchDropdownProps> = ({ repos }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDropdownOpen(!!searchQuery.trim());
  }, [searchQuery, setDropdownOpen]);

  const filteredRepos = useMemo(() => {
    if (!searchQuery) return [];

    return repos.filter((repo) => repo.repo_name.toLowerCase().includes(searchQuery.trim().toLowerCase()));
  }, [searchQuery, repos]);

  const renderSearchResults = useMemo(() => {
    if (searchQuery.trim() && !filteredRepos.length) return <NotFound title="Repository not found!" />;

    return (
      <BaseList
        key="searchList"
        split={false}
        dataSource={filteredRepos}
        renderItem={(item) => (
          <HashLink
            to={`/documentation-generator-dashboard/${item.organization_name}/${item.repo_name}?id=${item.installation_id}`}
          >
            <BaseList.Item>
              <BaseList.Item.Meta
                avatar={vendorIcon[item.vendor.toLowerCase() as VendorIconKey]}
                description={
                  <Text>
                    {item.organization_name} / {item.repo_name}
                  </Text>
                }
              />
            </BaseList.Item>
          </HashLink>
        )}
      />
    );
  }, [filteredRepos, searchQuery]);

  return (
    <Popover
      {...(filteredRepos.length > 0 && { trigger: 'click', onOpenChange: setDropdownOpen })}
      content={
        <Menu>
          <SearchResultsWrapper>{renderSearchResults}</SearchResultsWrapper>
        </Menu>
      }
      overlayStyle={{
        position: 'fixed',
        width: dropdownRef.current?.clientWidth // Match input width
      }}
      open={isDropdownOpen}
      getPopupContainer={() => dropdownRef.current || document.body}
      showArrow={false}
      placement="bottomLeft"
    >
      <div style={{ cursor: 'pointer', paddingBottom: '1rem' }}>
        <InputSearch
          width="100%"
          value={searchQuery}
          placeholder="Search for repositories..."
          onChange={(event) => setSearchQuery(event.target.value)}
          enterButton={null}
          addonAfter={null}
          style={{ width: '100%', fontSize: '1.5rem' }}
        />
        <div ref={dropdownRef} style={{ position: 'absolute', width: '100%' }} />
      </div>
    </Popover>
  );
};
