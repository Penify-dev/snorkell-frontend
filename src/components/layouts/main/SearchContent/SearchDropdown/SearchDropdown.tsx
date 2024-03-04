import { useEffect, useRef } from 'react';
import { BasePopover } from '@app/components/common/BasePopover/BasePopover';
import { HeaderActionWrapper } from '@app/components/header/Header.styles';
import { InputSearch } from '../SearchRepos/SearchRepo.styles';
import { NotFound } from '@app/components/common/NotFound/NotFound';
import { SearchResults } from '../SearchResults/SearchResults';
import { SearchDiv } from './SearchDropdown.styles';
import { GitAppUsageType } from '@app/api/anayltics.api';

type SearchOverlayProps = {
  query: string;
  setQuery: (query: string) => void;
  data?: GitAppUsageType[] | null;
  isOverlayOpen: boolean;
  setOverlayOpen: (state: boolean) => void;
};

export const SearchDropdown: React.FC<SearchOverlayProps> = ({
  query,
  setQuery,
  data,
  isOverlayOpen,
  setOverlayOpen,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOverlayOpen(query.trim().length > 0);
  }, [query, setOverlayOpen]);

  return (
    <SearchDiv ref={ref}>
      <BasePopover
        content={data && data.length > 0 ? <SearchResults results={data} /> : query.length === 0 ? null : <NotFound />}
        overlayClassName="search-overlay"
        open={isOverlayOpen}
        onOpenChange={setOverlayOpen}
        getPopupContainer={() => ref.current || document.body}
        placement="bottom"
        trigger="focus"
      >
        <HeaderActionWrapper>
          <InputSearch
            width="100%"
            value={query}
            placeholder="Search for repositories..."
            onChange={(event) => setQuery(event.target.value)}
            allowClear
          />
        </HeaderActionWrapper>
      </BasePopover>
    </SearchDiv>
  );
};
