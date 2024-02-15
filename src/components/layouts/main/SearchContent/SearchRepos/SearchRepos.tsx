import { getGitAppUsage } from '@app/api/anayltics.api';
import { useEffect, useState } from 'react';
import { SearchDropdown } from '../SearchDropdown/SearchDropdown';

export type Repo = {
  id?: number;
  repo_name: string;
  organization_name?: string;
  installation_id?: number;
};

export const SearchRepo: React.FC = () => {
  const [query, setQuery] = useState<string>('');
  const [filteredRepo, setFilteredRepo] = useState<Repo[]>([]);

  const [isOverlayOpen, setIsOverlayOpen] = useState<boolean>(false);
  const [responseDataLength, setResponseDataLength] = useState<number>(0);

  useEffect(() => {
    const fetchData = async () => {
      const responseData = await getGitAppUsage();
      const filteredData = responseData.filter((repo) => repo.repo_name.toLowerCase().includes(query.toLowerCase()));
      setFilteredRepo(filteredData);
    };

    if (query) {
      fetchData();
    } else {
      setFilteredRepo([]);
    }
  }, [query]);

  useEffect(() => {
    const fetchData = async () => {
      const responseData = await getGitAppUsage();
      setResponseDataLength(responseData.length);
    };

    fetchData();
  }, []);

  return (
    <>
      {responseDataLength === 0 ? null : (
        <SearchDropdown
          query={query}
          setQuery={setQuery}
          data={filteredRepo}
          isOverlayOpen={isOverlayOpen}
          setOverlayOpen={setIsOverlayOpen}
        />
      )}
    </>
  );
};
