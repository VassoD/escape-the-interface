export interface FeedPost {
  id: number;
  author: string;
  postedAgo: string;
  text: string;
  likes: number;
}

const AUTHORS: readonly string[] = ['Mara K.', 'Theo P.', 'Ines R.', 'Jun W.', 'Lena S.', 'Omar D.', 'Nikos A.'];

const TEXTS: readonly string[] = [
  'Day 41 of scrolling. Still no footer.',
  'Shipped a feature nobody asked for. Feels great.',
  'Has anyone ever actually seen the Contact page?',
  'Just one more post, then I am going to bed.',
  'I reached the end of the feed once. It loaded more.',
  'Nobody reads the footer. That is why they keep it there.',
  'Our new app has infinite content and zero endings.',
  'Tip: you can stop scrolling at any time. Allegedly.',
  'Somewhere below this post there is a Contact link. I believe in it.',
  'Hot take: the bottom of the page is a myth.',
  'Scrolled so far my thumb filed a complaint.',
];

const LIKE_SEED_MULTIPLIER = 37;
const LIKE_SEED_MODULO = 480;
const MINUTES_PER_POST = 3;

export function buildPost(index: number): FeedPost {
  return {
    id: index,
    author: AUTHORS[index % AUTHORS.length] ?? 'Someone',
    postedAgo: `${(index + 1) * MINUTES_PER_POST}m`,
    text: TEXTS[index % TEXTS.length] ?? '',
    likes: (index * LIKE_SEED_MULTIPLIER) % LIKE_SEED_MODULO,
  };
}
