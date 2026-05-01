import { PageableInterface } from './pageable.interface';
import { SortInterface } from './sort.interface';

export interface PageResponseInterface<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  numberOfElements: number;
  first: boolean;
  last: boolean;
  empty: boolean;
  pageable: PageableInterface;
  sort: SortInterface;
}
