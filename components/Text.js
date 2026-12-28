const split = (text) => text.split(' ').map((w, i, all) => (
  <span key={i}><span className="w"><span>{w}</span></span>{i < all.length - 1 ? ' ' : ''}</span>
));

/* Heading whose words rise into place on scroll. */
export function Words({ as: Tag = 'h2', children, ...rest }) {
  return <Tag data-words="" {...rest}>{split(children)}</Tag>;
}

/* Paragraph that inks in word by word on scroll. */
export function Ink({ children, ...rest }) {
  return <p data-ink="" {...rest}>{split(children)}</p>;
}

/* Label whose letters roll over when its .roll-on parent is hovered. */
export function Roll({ children }) {
  return (
    <span className="roll">
      <span className="sr">{children}</span>
      <span aria-hidden="true">{[...children].map((c, i) => <i key={i} data-c={c} style={{ '--i': i }}>{c}</i>)}</span>
    </span>
  );
}
