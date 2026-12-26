import { useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { BlogPost } from '../types';

export default function BlogCard({ post }: { post: BlogPost }) {
  const { t } = useTranslation();
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <article lang="en" dir="ltr">
      <small>
        {post.date} · {post.author}
      </small>
      <h2>{post.title}</h2>
      <p>{post.excerpt}</p>
      {post.content?.length ? (
        <>
          <button
            className="cm-link"
            onClick={() => dialog.current?.showModal()}
            type="button"
            aria-haspopup="dialog"
          >
            {t('blog.readStory')}
            <ArrowUpRight size={16} />
          </button>
          <dialog
            className="cm-dialog"
            ref={dialog}
            aria-label={post.title}
            onClick={(e) => {
              if (e.target === dialog.current) dialog.current.close();
            }}
          >
            <div>
              <button
                className="cm-icon"
                type="button"
                aria-label={t('brand.close')}
                onClick={() => dialog.current?.close()}
              >
                <X />
              </button>
              <small>
                {post.date} · {post.author}
              </small>
              <h2>{post.title}</h2>
              {post.content.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </dialog>
        </>
      ) : null}
    </article>
  );
}
