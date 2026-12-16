import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export type PostContent = Pick<Post, 'title' | 'body'>;

@Injectable({ providedIn: 'root' })
export class PostService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://jsonplaceholder.typicode.com/posts';

  getPosts() {
    return this.http.get<Post[]>(this.apiUrl);
  }

  getPost(id: number) {
    return this.http.get<Post>(`${this.apiUrl}/${id}`);
  }

  createPost(content: PostContent) {
    return this.http.post<Post>(this.apiUrl, { ...content, userId: 1 });
  }

  updatePost(post: Post) {
    return this.http.put<Post>(`${this.apiUrl}/${post.id}`, post);
  }

  deletePost(id: number) {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
