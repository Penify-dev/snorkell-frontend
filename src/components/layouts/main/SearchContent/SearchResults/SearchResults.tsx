import { BaseList } from '@app/components/common/BaseList/BaseList';
import { Link } from 'react-router-dom';
import { SearchResultsWrapper, Text } from './SearchResults.styles';
import { GitAppUsageType } from '@app/api/anayltics.api';
import { VendorIconKey, vendorIcon } from '@app/components/panel/dashboard-panel/RepoCard/ReposCard';

type SearchResultsProps = {
  results: GitAppUsageType[];
};

export const SearchResults: React.FC<SearchResultsProps> = ({ results }) => {
  return (
    <SearchResultsWrapper>
      <BaseList
        dataSource={results}
        renderItem={(item: GitAppUsageType) => (
          <BaseList.Item key={item.id}>
            <Link
              to={`/documentation-generator-dashboard/${item.organization_name}/${item.repo_name}?id=${item.installation_id}`}
            >
              {vendorIcon[item.vendor.toLowerCase() as VendorIconKey]}
              <Text style={{ marginLeft: '4px' }}>
                {item.organization_name} / {item.repo_name}
              </Text>
            </Link>
          </BaseList.Item>
        )}
      />
    </SearchResultsWrapper>
  );
};
