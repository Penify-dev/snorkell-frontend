import { GitAppUsageType } from '@app/api/anayltics.api';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { InnerBaseCard, TransparentCard } from '../ListRepo/listRepository.styles';
import { EyeOutlined, GithubOutlined, GitlabOutlined } from '@ant-design/icons';
import { AzureOutlined, BitBucketOutlined } from '../IconSet/OutlinedIcon';

type RepositoryCardProps = {
  repo: GitAppUsageType;
  handleViewUsage: (repoDetails: GitAppUsageType) => void;
};

export const vendorIcon = {
  github: <GithubOutlined style={{ fontSize: '1.5rem', verticalAlign: 'middle' }} />,
  gitlab: <GitlabOutlined style={{ fontSize: '1.5rem', verticalAlign: 'middle' }} />,
  bitbucket: <BitBucketOutlined style={{ fontSize: '1.5rem', verticalAlign: 'middle' }} />,
  azuredevops: <AzureOutlined style={{ fontSize: '1.5rem', verticalAlign: 'middle' }} />,
};

export type VendorIconKey = keyof typeof vendorIcon;

const RepositoryCard: React.FC<RepositoryCardProps> = ({ repo, handleViewUsage }) => (
  <BaseCol span={24} sm={12} md={8} xl={6} xxl={4} key={repo.id}>
    <InnerBaseCard
      type="inner"
      bordered={true}
      onClick={() => handleViewUsage(repo)}
      className={repo.plan_type === 'FREE' ? '' : 'premium-card'}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {vendorIcon[repo.vendor.toLowerCase() as VendorIconKey]}
        <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{repo.repo_name}</span>
      </div>
      <TransparentCard>
        <EyeOutlined style={{ fontSize: '28px', color: '#fff' }} />
      </TransparentCard>
    </InnerBaseCard>
  </BaseCol>
);

export default RepositoryCard;
