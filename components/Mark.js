import { MARK } from '@/lib/site';

export default function Mark(props) {
  return (
    <svg viewBox="0 0 526 274" aria-hidden="true" {...props}>
      <path d={MARK.bird} fill="currentColor" />
      <path d={MARK.bars} fill="#fd6604" />
    </svg>
  );
}
