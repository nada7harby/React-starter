import { useState } from 'react';
import { Pagination } from './Pagination';

export default {
  title: 'UI/Pagination',
};

export const Default = {
  render: () => {
    function Wrapper() {
      const [page, setPage] = useState(4);
      return <Pagination page={page} pageCount={12} onPageChange={setPage} />;
    }
    return <Wrapper />;
  },
};
