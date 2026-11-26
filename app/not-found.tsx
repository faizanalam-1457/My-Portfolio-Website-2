import Link from 'next/link';
import { PageIntro } from '../components/sections';
export default function NotFound() {
  return (
    <div className="wrap route-body">
      <PageIntro
        label="404"
        title="Page not found"
        description="This page may have moved or the address may be incorrect."
      />
      <Link className="button primary" href="/">
        Back to home
      </Link>
    </div>
  );
}
