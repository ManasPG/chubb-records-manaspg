import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { Post, PostService } from '../post-service';

@Component({
  selector: 'app-posts',
  imports: [ReactiveFormsModule],
  templateUrl: './posts.html',
  styleUrl: './posts.css',
})
export class Posts {
  private readonly service = inject(PostService);
  private readonly destroyRef = inject(DestroyRef);

  readonly posts = signal<Post[]>([]);
  readonly selectedPost = signal<Post | null>(null);
  readonly message = signal('');
  readonly error = signal('');
  readonly busy = signal(false);
  readonly postId = new FormControl<number | null>(null, [
    Validators.required,
    Validators.min(1),
    (control) => Number.isSafeInteger(control.value) ? null : { wholeNumber: true },
  ]);
  readonly postForm = new FormGroup({
    title: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/\S/)] }),
    body: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/\S/)] }),
  });

  loadPosts(): void {
    if (this.busy()) return;
    this.beginRequest();
    this.service.getPosts().pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.busy.set(false)),
    ).subscribe({
      next: (posts) => {
        this.posts.set(posts);
        this.message.set(`Loaded ${posts.length} posts.`);
      },
      error: () => this.error.set('Unable to load posts. Please try again.'),
    });
  }

  findPost(): void {
    if (this.busy()) return;
    this.message.set('');
    this.error.set('');
    if (this.postId.invalid || this.postId.value === null) {
      this.error.set('Enter a positive whole-number post ID.');
      return;
    }

    this.beginRequest();
    this.service.getPost(this.postId.value).pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.busy.set(false)),
    ).subscribe({
      next: (post) => {
        this.selectedPost.set(post);
        this.postForm.setValue({ title: post.title, body: post.body });
        this.message.set(`Post ${post.id} loaded for editing.`);
      },
      error: (error: HttpErrorResponse) => {
        this.error.set(error.status === 404 ? 'Post not found. Check the ID and try again.' : 'Unable to retrieve post. Please try again.');
      },
    });
  }

  editPost(post: Post): void {
    this.selectedPost.set(post);
    this.postForm.setValue({ title: post.title, body: post.body });
    this.message.set(`Editing post ${post.id}.`);
    this.error.set('');
  }

  clearEditor(): void {
    this.selectedPost.set(null);
    this.postForm.reset();
    this.message.set('');
    this.error.set('');
  }

  savePost(): void {
    if (this.busy()) return;
    if (this.postForm.invalid) {
      this.postForm.markAllAsTouched();
      this.error.set('Enter a title and body.');
      this.message.set('');
      return;
    }
    const content = this.postForm.getRawValue();
    const selected = this.selectedPost();
    this.beginRequest();
    const request = selected
      ? this.service.updatePost({ ...selected, ...content })
      : this.service.createPost(content);
    request.pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.busy.set(false)),
    ).subscribe({
      next: (post) => {
        if (selected) {
          this.posts.update((posts) => posts.map((item) => item.id === selected.id ? post : item));
          this.selectedPost.set(post);
          this.message.set(`Post ${post.id} updated locally (simulated by JSONPlaceholder).`);
        } else {
          this.postForm.reset();
          this.message.set(`Post created with simulated ID ${post.id}. It is not saved on the server.`);
        }
      },
      error: () => this.error.set(`Unable to ${selected ? 'update' : 'create'} post. Please try again.`),
    });
  }

  deletePost(post: Post): void {
    if (this.busy()) return;
    this.beginRequest();
    this.service.deletePost(post.id).pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.busy.set(false)),
    ).subscribe({
      next: () => {
        this.posts.update((posts) => posts.filter((item) => item.id !== post.id));
        if (this.selectedPost()?.id === post.id) {
          this.selectedPost.set(null);
          this.postForm.reset();
        }
        this.message.set(`Post ${post.id} removed locally (simulated by JSONPlaceholder).`);
      },
      error: () => this.error.set('Unable to delete post. Please try again.'),
    });
  }

  private beginRequest(): void {
    this.error.set('');
    this.message.set('');
    this.busy.set(true);
  }
}
