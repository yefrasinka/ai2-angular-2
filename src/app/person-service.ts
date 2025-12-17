import { Injectable } from '@angular/core';
import { Person } from './person';

const STORAGE_KEY = 'persons';

@Injectable({
  providedIn: 'root',
})
export class PersonService {

  getAll(): Person[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  getByIndex(index: number): Person | undefined {
    return this.getAll()[index];
  }

  add(person: Person): void {
    const persons = this.getAll();
    persons.push(person);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(persons));
  }

  delete(index: number): void {
    const persons = this.getAll();
    persons.splice(index, 1);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(persons));
  }
}
