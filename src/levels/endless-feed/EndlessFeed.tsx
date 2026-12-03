import { useEffect, useMemo, useRef, useState, type JSX, type MouseEvent } from 'react';
import type { LevelProps } from '@/game/types';
import ui from '@/levels/shared/FakeUi.module.css';
import styles from './EndlessFeed.module.css';
import { buildPost } from './posts';

const POSTS_PER_PAGE = 10;
// Load long before the footer could scroll into view, so a mouse never reaches it.
const LOAD_THRESHOLD_PX = 900;
const FOOTER_LINKS: readonly string[] = ['About', 'Careers', 'Press'];

export function EndlessFeed({ onSolve }: LevelProps): JSX.Element {
  const [postCount, setPostCount] = useState(POSTS_PER_PAGE);
  const [likedIds, setLikedIds] = useState<ReadonlySet<number>>(() => new Set());
  const feedRef = useRef<HTMLDivElement>(null);
  const footerHeadingRef = useRef<HTMLHeadingElement>(null);
  const skipLinkRef = useRef<HTMLAnchorElement>(null);
  const hasSkippedRef = useRef(false);

  // Safari and Firefox on macOS skip links on Tab by default, so the first Tab is routed here by hand.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== 'Tab' || event.shiftKey) return;
      const feed = feedRef.current;
      const skipLink = skipLinkRef.current;
      if (feed === null || skipLink === null) return;
      const active = document.activeElement;
      const isBeforeFeed =
        active === null ||
        active === document.body ||
        (feed.compareDocumentPosition(active) & Node.DOCUMENT_POSITION_PRECEDING) !== 0;
      if (!isBeforeFeed || feed.contains(active)) return;
      event.preventDefault();
      skipLink.focus();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const posts = useMemo(() => Array.from({ length: postCount }, (_, index) => buildPost(index)), [postCount]);

  const handleScroll = (): void => {
    const feed = feedRef.current;
    // The loader only listens to scrolling. Jumping straight to the footer never wakes it.
    if (feed === null || hasSkippedRef.current) return;
    const distanceToBottom = feed.scrollHeight - feed.scrollTop - feed.clientHeight;
    if (distanceToBottom < LOAD_THRESHOLD_PX) {
      setPostCount((count) => count + POSTS_PER_PAGE);
    }
  };

  const skipToFooter = (event: MouseEvent<HTMLAnchorElement>): void => {
    event.preventDefault();
    hasSkippedRef.current = true;
    footerHeadingRef.current?.focus();
  };

  const toggleLike = (id: number): void => {
    setLikedIds((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div ref={feedRef} className={`${ui.surface} ${styles.feed}`} onScroll={handleScroll}>
      <a ref={skipLinkRef} href="#feed-footer" className={styles.skipLink} onClick={skipToFooter}>
        Skip to footer
      </a>

      <h2 className={styles.title}>For you</h2>

      <ol className={styles.posts} aria-label="Feed">
        {posts.map((post) => {
          const isLiked = likedIds.has(post.id);
          return (
            <li key={post.id} className={styles.post}>
              <p className={styles.meta}>
                <strong>{post.author}</strong> <span className={ui.muted}>{post.postedAgo}</span>
              </p>
              <p>{post.text}</p>
              <button
                type="button"
                className={styles.like}
                aria-pressed={isLiked}
                onClick={() => toggleLike(post.id)}
              >
                {isLiked ? 'Liked' : 'Like'} ({post.likes + (isLiked ? 1 : 0)})
              </button>
            </li>
          );
        })}
      </ol>

      <p className={styles.loading} aria-hidden="true">
        Loading more posts
      </p>

      <footer id="feed-footer" className={styles.footer}>
        <h3 ref={footerHeadingRef} tabIndex={-1}>
          Company
        </h3>
        <ul className={styles.footerLinks}>
          {FOOTER_LINKS.map((label) => (
            <li key={label}>
              <button type="button" className={ui.link}>
                {label}
              </button>
            </li>
          ))}
          <li>
            <button type="button" className={ui.link} onClick={onSolve}>
              Contact us
            </button>
          </li>
        </ul>
      </footer>
    </div>
  );
}
