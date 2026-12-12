'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

type Post = {
  id: string;
  title: string;
  body: string;
  author: string;
  created_at: string;
};

export function PostSearch({ initialPosts }: { initialPosts: Post[] }) {
  const [query, setQuery] = useState('');
  const [posts, setPosts] = useState(initialPosts);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        const response = await fetch(
          `/api/posts?q=${encodeURIComponent(query.trim())}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error('Не удалось загрузить посты');
        }

        const data = await response.json();

        if (!controller.signal.aborted) {
          setPosts(data);
          setError('');
        }
      } catch {
        if (!controller.signal.aborted) {
          setError('Не удалось загрузить посты');
        }
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, initialPosts]);

  return (
    <>
      <input
        type="search"
        placeholder="Поиск по постам..."
        aria-label="Поиск по постам"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        style={{ width: '100%', margin: '16px 0', padding: '12px' }}
      />

      {error && <p role="alert">{error}</p>}

      {posts.length === 0 ? (
        <p className="muted">
          {query.trim()
            ? 'Ничего не найдено.'
            : 'Постов пока нет — создайте первый.'}
        </p>
      ) : (
        <ul className="posts">
          {posts.map((post) => (
            <li key={post.id} className="card">
              <Link href={`/posts/${post.id}`}>
                <h3>{post.title}</h3>
              </Link>
              <p className="muted">
                {post.author} · {new Date(post.created_at).toLocaleString('ru-RU')}
              </p>
              <p>
                {post.body.slice(0, 160)}
                {post.body.length > 160 ? '…' : ''}
              </p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}