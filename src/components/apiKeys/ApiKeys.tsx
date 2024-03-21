import { useAppSelector } from '@app/hooks/reduxHooks';
import { useResponsive } from '@app/hooks/useResponsive';
import { BaseCard } from '../common/BaseCard/BaseCard';
import { ApiKeyTable } from './apiKeysTable/ApiKeysTable';
import { BaseRow } from '../common/BaseRow/BaseRow';
import { BaseCol } from '../common/BaseCol/BaseCol';

export const ApiKeys: React.FC = () => {
  const { isDesktop } = useResponsive();

  const user = useAppSelector((state) => state.user.user);

  if (!user) return null;

  const content = (
    <BaseCard>
      <ApiKeyTable />
    </BaseCard>
  );

  return isDesktop ? (
    content
  ) : (
    <BaseRow gutter={[20, 20]}>
      <BaseCol span={24}>{content}</BaseCol>
    </BaseRow>
  );
};
