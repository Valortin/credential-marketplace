import Link from 'next/link';

interface JobCardProps {
  job: { id: string; title: string; requirements: string };
}

export default function JobCard({ job }: JobCardProps) {
  return (
    <div className="p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition">
      <h2 className="text-lg font-semibold">{job.title}</h2>
      <p className="text-gray-600">{job.requirements}</p>
      <Link href={`/jobs/${job.id}`} className="text-blue-500 hover:underline">
        Apply Now
      </Link>
    </div>
  );
}