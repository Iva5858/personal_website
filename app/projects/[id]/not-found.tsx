import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="page min-h-[70vh] pt-12 sm:pt-20">
      <h1 className="title">There is no project here</h1>
      <p className="mt-6 text-lg">It may have moved. <Link href="/projects" className="link">See all projects</Link></p>
    </div>
  );
}
