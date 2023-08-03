import Link from "next/link";

import "@/styles/animated-bg.css";
export default function NotFound() {
  return (
    <div className="error-body flex min-h-screen w-full items-center justify-center bg-background">
      <div className="text-container text-center text-8xl">
        <Link href="/">
          <h1>Not Found</h1>
        </Link>
      </div>
    </div>
  );
}
