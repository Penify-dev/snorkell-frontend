import { Repo } from '../SearchRepos/SearchRepos';
import { BaseList } from '@app/components/common/BaseList/BaseList';
import { HashLink } from 'react-router-hash-link';
import { Link } from 'react-router-dom';
import { SearchResultsWrapper, Text } from './SearchResults.styles';
import { GithubOutlined } from '@ant-design/icons';

type SearchResultsProps = {
  results: Repo[];
};

export const SearchResults: React.FC<SearchResultsProps> = ({ results }) => {
  return (
    <SearchResultsWrapper>
      <BaseList
        dataSource={results}
        renderItem={(item: Repo) => (
          <BaseList.Item key={item.id}>
            <Link
              to={`/documentation-generator-dashboard/github/${item.organization_name}/${item.repo_name}?id=${item.installation_id}`}
            >
              <GithubOutlined style={{ marginRight: '4px' }} />
              <Text>
                {item.organization_name} / {item.repo_name}
              </Text>
            </Link>
          </BaseList.Item>
        )}
      />
    </SearchResultsWrapper>
  );
};
