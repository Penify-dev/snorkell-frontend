import { useMemo, useState, useEffect } from 'react';
import { Overlay } from '@app/components/common/Overlay/Overlay';
import { useResponsive } from '@app/hooks/useResponsive';
import { SiderTutorial } from '@app/components/tutorials/SiderTutorial';
import * as S from './MainSider.styles';
import { SiderLogo } from '../SiderLogo';
import SiderMenu from '../SiderMenu/SiderMenu';

interface MainSiderProps {
  isCollapsed: boolean;
  setCollapsed: (isCollapsed: boolean) => void;
}

const MainSider: React.FC<MainSiderProps> = ({ isCollapsed, setCollapsed, ...props }) => {
  const { isDesktop, mobileOnly, tabletOnly } = useResponsive();
  const [runTutorial, setRunTutorial] = useState(false);

  useEffect(() => {
    const tutorialComplete = localStorage.getItem('tutorialComplete');
    if (!tutorialComplete) {
      setRunTutorial(true);
    }
  }, []);

  const isCollapsible = useMemo(() => mobileOnly && tabletOnly, [mobileOnly, tabletOnly]);

  const toggleSider = () => setCollapsed(!isCollapsed);

  return (
    <>
      <SiderTutorial run={runTutorial} setRun={setRunTutorial} />
      <S.Sider
        trigger={null}
        collapsed={!isDesktop && isCollapsed}
        collapsedWidth={tabletOnly ? 80 : 0}
        collapsible={isCollapsible}
        width={260}
        {...props}
      >
        <SiderLogo isSiderCollapsed={isCollapsed} toggleSider={toggleSider} />
        <S.SiderContent>
          <SiderMenu setCollapsed={setCollapsed} />
        </S.SiderContent>
      </S.Sider>
      {mobileOnly && <Overlay onClick={toggleSider} show={!isCollapsed} />}
    </>
  );
};

export default MainSider;
