import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Posts } from './posts';

describe('Posts', () => {
  let fixture: ComponentFixture<Posts>;
  let component: Posts;
  let http: HttpTestingController;
  const url = 'https://jsonplaceholder.typicode.com/posts';
  const post = { id: 1, userId: 1, title: 'First post', body: 'Original body' };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Posts],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    fixture = TestBed.createComponent(Posts);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => http.verify());

  it('loads all posts and retrieves one by ID for editing', () => {
    component.loadPosts();
    const all = http.expectOne(url);
    expect(all.request.method).toBe('GET');
    all.flush([post]);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('First post');

    component.postId.setValue(1);
    component.findPost();
    http.expectOne(`${url}/1`).flush(post);
    expect(component.selectedPost()).toEqual(post);
    expect(component.postForm.getRawValue()).toEqual({ title: post.title, body: post.body });
  });

  it('reports invalid and missing IDs and network errors', () => {
    component.postId.setValue(-1);
    component.findPost();
    expect(component.error()).toContain('positive whole-number');
    http.expectNone(`${url}/-1`);

    component.postId.setValue(999);
    component.findPost();
    http.expectOne(`${url}/999`).flush({}, { status: 404, statusText: 'Not Found' });
    expect(component.error()).toContain('Post not found');
    expect(component.busy()).toBe(false);

    component.loadPosts();
    http.expectOne(url).flush('failure', { status: 500, statusText: 'Server Error' });
    expect(component.error()).toContain('Unable to load posts');
  });

  it('creates, updates and deletes through HTTP and reflects simulated writes', () => {
    component.loadPosts();
    http.expectOne(url).flush([post]);
    component.postForm.setValue({ title: 'New title', body: 'New body' });
    component.savePost();
    const create = http.expectOne(url);
    expect(create.request.method).toBe('POST');
    expect(create.request.body).toEqual({ title: 'New title', body: 'New body', userId: 1 });
    create.flush({ id: 101, userId: 1, title: 'New title', body: 'New body' });
    expect(component.message()).toContain('not saved on the server');
    expect(component.posts()).toEqual([post]);

    component.editPost(post);
    component.postForm.setValue({ title: 'Changed', body: 'Updated body' });
    component.savePost();
    const update = http.expectOne(`${url}/1`);
    expect(update.request.method).toBe('PUT');
    update.flush({ ...post, title: 'Changed', body: 'Updated body' });
    expect(component.posts()[0].title).toBe('Changed');

    component.deletePost(component.posts()[0]);
    const remove = http.expectOne(`${url}/1`);
    expect(remove.request.method).toBe('DELETE');
    remove.flush(null);
    expect(component.posts()).toEqual([]);
    expect(component.selectedPost()).toBeNull();
  });

  it('rejects empty content and reports failed writes without changing the list', () => {
    component.savePost();
    expect(component.error()).toContain('title and body');
    http.expectNone(url);
    component.editPost(post);
    component.savePost();
    http.expectOne(`${url}/1`).flush('failure', { status: 500, statusText: 'Server Error' });
    expect(component.error()).toContain('Unable to update');
    expect(component.selectedPost()).toEqual(post);
  });
});
