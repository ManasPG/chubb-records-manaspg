import { Component, signal } from '@angular/core';
import { Users } from './users/users';
import { Posts } from './posts/posts';
import { UserSearch } from './user-search/user-search';
import { PerfMonDemo } from './perf-mon-demo/perf-mon-demo';

@Component({
  imports: [PerfMonDemo],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('http-demo');
}
