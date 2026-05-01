import { SortInterface } from './sort.interface';

export interface PageableInterface {
  pageNumber: number;
  pageSize: number;
  offset: number;
  paged: boolean;
  unpaged: boolean;
  sort: SortInterface;
}
