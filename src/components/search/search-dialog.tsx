'use client';

import { useStaticSearch } from 'fumadocs-core/search/client';
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogOverlay,
  type SharedProps,
} from 'fumadocs-ui/components/dialog/search';

const from = '/api/search/index.json';
// Matches need every word of the query. If there are none, some of the words are enough.
const everyWord = { threshold: 0 };

export default function StaticSearchDialog(props: SharedProps) {
  const strict = useStaticSearch({ from, search: everyWord });
  const loose = useStaticSearch({ from });
  const results = strict.data?.items.length === 0 ? loose : strict;

  function search(query: string) {
    strict.onSearchChange(query);
    loose.onSearchChange(query);
  }

  return (
    <SearchDialog {...results} onSearchChange={search} {...props}>
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList />
      </SearchDialogContent>
    </SearchDialog>
  );
}
