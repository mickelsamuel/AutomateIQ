import Link from "next/link";
import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#030712] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 mb-8 shadow-xl shadow-indigo-600/25">
          <Zap className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-7xl font-bold text-white mb-2">404</h1>
        <h2 className="text-xl font-semibold text-white mb-4">Page not found</h2>
        <p className="text-gray-400 mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Button asChild className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-full px-8 h-11 shadow-lg shadow-indigo-600/25">
          <Link href="/">Go Home</Link>
        </Button>
      </div>
    </div>
  );
}
