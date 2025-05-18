import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useParams, useSearchParams, useLocation } from 'react-router-dom';
import { GitAppUsageType, getGitApp } from '@app/api/git.api';

interface RepoContextType {
  repoDetails: GitAppUsageType | null;
  isLoading: boolean;
  error: string | null;
  refreshRepoData: () => void;
}

const RepoContext = createContext<RepoContextType>({
  repoDetails: null,
  isLoading: true,
  error: null,
  refreshRepoData: () => {},
});

export const useRepoContext = () => useContext(RepoContext);

interface RepoProviderProps {
  children: ReactNode;
}

export const RepoProvider: React.FC<RepoProviderProps> = ({ children }) => {
  const { vendor, repoName, orgName } = useParams();
  const [params] = useSearchParams();
  const location = useLocation();
  const id = params.get('id');

  const [repoDetails, setRepoDetails] = useState<GitAppUsageType | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRepoData = () => {
    if (!orgName || !repoName) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    getGitApp(orgName, repoName, vendor)
      .then((response) => {
        setRepoDetails(response);
      })
      .catch((err) => {
        console.error('Failed to fetch repository details:', err);
        setError('Failed to load repository details');
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  // Reset state when navigating away from repo pages
  useEffect(() => {
    if (!orgName || !repoName) {
      setRepoDetails(null);
    }
  }, [location.pathname]);

  useEffect(() => {
    if (orgName && repoName) {
      fetchRepoData();
    } else {
      setIsLoading(false);
    }
  }, [orgName, repoName]);

  const value = {
    repoDetails,
    isLoading,
    error,
    refreshRepoData: fetchRepoData,
  };

  return <RepoContext.Provider value={value}>{children}</RepoContext.Provider>;
};
