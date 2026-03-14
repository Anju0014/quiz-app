import Image from "next/image";
import Link from 'next/link'
export default function Home() {
  return (
     <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold mb-6"> Quiz App</h1>
      <Link
        href="/quiz"
        className="bg-purple-500 text-white px-6 py-3 rounded">
        Start Quiz
      </Link>
    </div>
  );
}
