import { Link } from 'react-router-dom';
import { site } from '../config/site.config';
import { useTitle } from '../lib/useTitle';

export default function NotFound() {
  const p = site.pages.notFound;
  useTitle(p.title);
  return (
    <section className="container-x flex min-h-[60vh] flex-col justify-center py-24">
      <p className="font-heading text-8xl italic text-primary">404</p>
      <h1 className="h-section mt-6 max-w-2xl">{p.title}</h1>
      <p className="lede mt-4">{p.body}</p>
      <Link to="/" className="btn btn-primary mt-10 self-start">{p.home}</Link>
    </section>
  );
}
