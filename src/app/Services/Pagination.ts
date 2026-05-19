
// farsi-mat-paginator-intl.ts
import { MatPaginatorIntl } from '@angular/material/paginator';

export function getFarsiPaginatorIntl() {
  const paginatorIntl = new MatPaginatorIntl();

  // paginatorIntl.itemsPerPageLabel = '';
  paginatorIntl.nextPageLabel = 'صفحه بعدی';
  paginatorIntl.previousPageLabel = 'صفحه قبلی';
  paginatorIntl.firstPageLabel = 'صفحه اول';
  paginatorIntl.lastPageLabel = 'صفحه آخر';

  paginatorIntl.getRangeLabel = (page: number, pageSize: number, length: number) => {
    if (length === 0) {
      return `0 مورد`;
    }
    const start = page * pageSize + 1;
    const end = Math.min((page + 1) * pageSize, length);

    return  `${start}-${end}/${length}`;
  };

  return paginatorIntl;
}
