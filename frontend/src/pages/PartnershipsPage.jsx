import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Partnerships from "../components/sections/Partnerships";

export default function PartnershipsPage() {
  return (
    <main className="pt-28" data-testid="partnerships-page">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-4">
        <Link
          to="/"
          data-testid="back-home-link"
          className="inline-flex items-center gap-2 text-sm text-foreground/60 hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4" /> Back to home
        </Link>
      </div>
      <Partnerships />
    </main>
  );
}
