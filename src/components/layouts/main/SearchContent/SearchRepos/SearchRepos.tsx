import { GitAppUsageType } from '@app/api/anayltics.api';
import { useMemo, useState } from 'react';
import { SearchDropdown } from '../SearchDropdown/SearchDropdown';

type SearchRepoProps = {
  repoList: GitAppUsageType[];
};

export const SearchRepo: React.FC<SearchRepoProps> = ({ repoList }) => {
  const [query, setQuery] = useState<string>('');

  const [isOverlayOpen, setIsOverlayOpen] = useState<boolean>(false);

  const filteredRepoList = useMemo(
    () => (query ? repoList.filter((repo) => repo.repo_name.toLowerCase().includes(query.toLowerCase())) : []),
    [query, repoList],
  );

  return (
    <SearchDropdown
      query={query}
      setQuery={setQuery}
      data={filteredRepoList}
      isOverlayOpen={isOverlayOpen}
      setOverlayOpen={setIsOverlayOpen}
    />
  );
};
