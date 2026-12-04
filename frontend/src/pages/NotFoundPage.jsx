import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-softBg px-6">
      <div className="text-center max-w-md">
        <p className="font-display text-7xl font-extrabold text-primary">404</p>
        <h1 className="mt-3 font-display text-2xl font-bold text-charcoal">Page Not Found</h1>
        <p className="mt-2 text-sm text-neutral-600">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-white hover:bg-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>
      </div>
    </div>
  );
}
