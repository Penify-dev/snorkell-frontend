import { GitAppUsageType } from '@app/api/git.api';
import { useEffect, useMemo, useRef, useState } from 'react';
import { InputSearch, Menu, Popover, SearchResultsWrapper, Text } from './SearchDropdown.styles';
import { BaseList } from '@app/components/common/BaseList/BaseList';
import { HashLink } from 'react-router-hash-link';
import { NotFound } from '@app/components/common/NotFound/NotFound';
import { VendorIconKey, vendorIcon } from '../VendorDropdown/VendorDropdown';

type SearchDropdownProps = {
  repos: GitAppUsageType[];
};

/**
 * A React component that renders a search dropdown for repositories.
 * @param {SearchDropdownProps} props - The properties of the SearchDropdown component.
 * @property {Repository[]} repos - An array of repository objects to be searched through.
 */
export const SearchDropdown: React.FC<SearchDropdownProps> = ({ repos }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDropdownOpen(!!searchQuery.trim());
  }, [searchQuery, setDropdownOpen]);

  const filteredRepos = useMemo(() => {
    if (!searchQuery) return [];

    return repos.filter((repo) => repo.repoName.toLowerCase().includes(searchQuery.trim().toLowerCase()));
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
            to={`/repositories/${item.organizationName}/${item.repoName}?id=${item.installationId}`}
          >
            <BaseList.Item>
              <BaseList.Item.Meta
                avatar={vendorIcon[item.vendor.toLowerCase() as VendorIconKey]}
                description={
                  <Text>
                    {item.organizationName} / {item.repoName}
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
      open={isDropdownOpen}
      getPopupContainer={() => dropdownRef.current || document.body}
      showArrow={false}
      placement="bottomLeft"
    >
      <div style={{ cursor: 'pointer' }}>
        <InputSearch
          width="100%"
          value={searchQuery}
          placeholder="Search for repositories..."
          onChange={(event) => setSearchQuery(event.target.value)}
          enterButton={null}
          addonAfter={null}
        />
        <div ref={dropdownRef} className="searchRef" />
      </div>
    </Popover>
  );
};
