import { Injectable } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { FormControl } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { Subscription } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SearchService {

  setupSearch<T>(
    searchControl: FormControl<string | T>,
    dataSource: MatTableDataSource<T>,
    filterFn: (item: T) => string,
    setFilteredItems: (items: T[]) => void,
    paginator?: MatPaginator
  ): Subscription {

    return searchControl.valueChanges.subscribe(value => {
      const filterValue: string = this.extractFilterValue(value, filterFn);

      setFilteredItems(
        dataSource.data.filter(item =>
          filterFn(item).includes(filterValue)
        )
      );

      dataSource.filter = filterValue;
      paginator?.firstPage();
    });
  }

  private extractFilterValue<T>(
    value: string | T | null,
    filterFn: (item: T) => string
  ): string {
    if (!value) return '';

    if (typeof value === 'string') {
      return value.toLowerCase();
    }

    return filterFn(value).toLowerCase();
  }
}
