import { useAppSelector } from '@app/hooks/reduxHooks';
import { useResponsive } from '@app/hooks/useResponsive';
import { BaseRow } from '../common/BaseRow/BaseRow';
import { BaseCol } from '../common/BaseCol/BaseCol';

type DashboardWrapperProps = {
  children?: React.ReactNode;
};

export const DashboardWrapper: React.FC<DashboardWrapperProps> = ({ children }) => {
  const { isDesktop } = useResponsive();

  const user = useAppSelector((state) => state.user.user);

  if (!user) return null;

  return (
    <>
      {isDesktop ? (
        <BaseRow gutter={[30, 30]}>
          <BaseCol span={24}>{children}</BaseCol>
        </BaseRow>
      ) : (
        <BaseRow gutter={[20, 20]}>
          <BaseCol span={24}>{children}</BaseCol>
        </BaseRow>
      )}
    </>
  );
};
