import { notFound } from 'next/navigation';
import Link from 'next/link';
import TopperImage from '@/components/TopperImage';

interface TopperData {
  _id: string;
  firstname: string;
  lastname: string;
  rank: number;
  year: number;
  optionalSub: string;
  gs1marks: number;
  gs2marks: number;
  gs3marks: number;
  gs4marks: number;
  essayMarks: number;
  optional1Marks: number;
  optional2Marks: number;
  interviewMarks: number;
  writtenMarks: number;
  prelimsScoreGs?: number;
  prelimsScoreCsat?: number;
  ProfileImage?: string;
  imageBase64?: string;
  slug?: string;
  Remarks?: string;
  essayLinks?: string[];
  gs1Links?: string[];
  gs2Links?: string[];
  gs3Links?: string[];
  gs4Links?: string[];
  optional1Links?: string[];
  optional2Links?: string[];
  metaDescription?: string;
}

async function getTopper(slug: string): Promise<TopperData | null> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_DOMAIN || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/toppers/${slug}`, {
      method: 'GET',
      cache: 'no-store'
    });

    if (!res.ok) {
      return null;
    }

    const data = await res.json();
    return data.topper;
  } catch (error) {
    console.error('Error fetching topper:', error);
    return null;
  }
}

function ScoreCard({ title, score, className = "" }: { title: string; score: number; className?: string }) {
  return (
    <div className={`bg-white rounded-lg border p-4 text-center ${className}`}>
      <h3 className="text-lg font-semibold text-gray-700 mb-2">{title}</h3>
      <p className="text-2xl font-bold text-blue-600">{score}</p>
    </div>
  );
}

function LinksSection({ title, links }: { title: string; links?: string[] }) {
  if (!links || links.length === 0) return null;

  return (
    <div className="mb-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-3">{title}</h3>
      <div className="space-y-2">
        {links.map((link, index) => (
          <a
            key={index}
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-3 bg-gray-50 border rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            <span className="text-blue-600 hover:text-blue-800">
              📄 {title} - Link {index + 1}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

export default async function TopperPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topper = await getTopper(slug);

  if (!topper) {
    notFound();
  }

  const profileImage = topper.imageBase64 ? `data:image/jpeg;base64,${topper.imageBase64}` : 
                       topper.ProfileImage || '/default-avatar.svg';
  const totalWrittenMarks = topper.gs1marks + topper.gs2marks + topper.gs3marks + topper.gs4marks + 
                           topper.essayMarks + topper.optional1Marks + topper.optional2Marks;
  const grandTotal = totalWrittenMarks + topper.interviewMarks;

  const marks = [
    { name: "Essay Marks", value: topper.essayMarks, max: 250 },
    { name: "GS 1", value: topper.gs1marks, max: 250 },
    { name: "GS 2", value: topper.gs2marks, max: 250 },
    { name: "GS 3", value: topper.gs3marks, max: 250 },
    { name: "GS 4", value: topper.gs4marks, max: 250 },
    { name: "Political Science & International Relations 1", value: topper.optional1Marks, max: 250 },
    { name: "Political Science & International Relations 2", value: topper.optional2Marks, max: 250 },
    { name: "Written", value: totalWrittenMarks, max: 1750 },
    { name: "Interview", value: topper.interviewMarks, max: 275 }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Back Button */}
        <div className="mb-6">
          <Link
            href="/all-toppers"
            className="text-orange-500 hover:text-orange-600 text-sm"
          >
            ← Back to All Toppers
          </Link>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-light text-gray-800 mb-2">
            {topper.firstname} {topper.lastname} <span className="font-bold text-orange-500">Complete Strategy</span>
          </h1>
          <p className="text-lg text-gray-600">
            {topper.firstname} {topper.lastname} <strong>Marksheet</strong>
            <span className="float-right text-orange-500 font-bold">Rank {topper.rank}</span>
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Side - Profile Image */}
            <div className="lg:w-1/3">
              <div className="w-48 h-48 rounded-full overflow-hidden mx-auto border-4 border-gray-200">
                <TopperImage
                  src={profileImage}
                  alt={`${topper.firstname} ${topper.lastname}`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Side - Marks */}
            <div className="lg:w-2/3">
              <div className="text-right mb-4">
                <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded">MARKS OBTAINED</span>
              </div>
              
              <div className="space-y-3">
                {marks.map((mark, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center flex-1">
                      <span className="text-gray-700 mr-4 text-sm min-w-0 flex-shrink-0 w-60">
                        {mark.name}
                      </span>
                      <div className="flex-1 mx-4 relative">
                        <div className="w-full bg-orange-100 rounded-full h-3">
                          <div 
                            className="bg-orange-400 h-3 rounded-full transition-all duration-300"
                            style={{ width: `${Math.min((mark.value / mark.max) * 100, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                    <span className="text-orange-600 font-bold text-sm ml-4 w-12 text-right">
                      {mark.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Strategy Description */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            {topper.firstname} {topper.lastname}'s UPSC Triumph: AIR 1 Strategy Revealed!
          </h2>
          <div className="prose max-w-none text-gray-700 leading-relaxed">
            <p className="mb-4">
              <strong>How is Shakti Dubey?</strong><br/>
              Shakti Dubey achieved All India Rank 1 in the UPSC Civil Services Examination 2024. His path from Prologue.
            </p>
            <p className="mb-4">
              <strong>Educational Background:</strong><br/>
              While specifics are still emerging, Dubey's educational foundation laid the groundwork for his success in one of the most challenging examinations in the country.
            </p>
            <p className="mb-4">
              <strong>UPSC Journey and Preparation Strategy:</strong><br/>
              Details about Shakti's previous attempts and scores are not yet available, but his ultimate success demonstrates years of dedication and strategic planning.
            </p>
            <p className="mb-4">
              <strong>Study Approach:</strong> Details of whether he opted for self-study or coaching are currently unavailable.<br/>
              <strong>Daily Routine:</strong> Specifics about his daily hours, balancing techniques, and break strategies are yet to be available.<br/>
              <strong>Prelims Strategy:</strong> Information on the specific books, notes, mock tests, and test series he utilized is not yet available.
            </p>
          </div>
        </div>

        {/* Answer Copies Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            {topper.firstname} {topper.lastname} <span className="text-orange-500">Answer Copies</span>
          </h2>
          
          <div className="space-y-4">
            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-lg font-semibold text-orange-600 mb-2">
                {topper.firstname} {topper.lastname} Essay Copies: <span className="text-orange-500">{topper.essayMarks} Marks</span>
              </h3>
              <button className="bg-orange-500 text-white px-4 py-2 rounded text-sm hover:bg-orange-600 transition-colors">
                View Papers
              </button>
            </div>

            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-lg font-semibold text-orange-600 mb-2">
                {topper.firstname} {topper.lastname} Gs-1 Copies: <span className="text-orange-500">{topper.gs1marks} Marks</span>
              </h3>
              <button className="bg-orange-500 text-white px-4 py-2 rounded text-sm hover:bg-orange-600 transition-colors">
                View Papers
              </button>
            </div>

            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-lg font-semibold text-orange-600 mb-2">
                {topper.firstname} {topper.lastname} Gs-2 Copies: <span className="text-orange-500">{topper.gs2marks} Marks</span>
              </h3>
              <button className="bg-orange-500 text-white px-4 py-2 rounded text-sm hover:bg-orange-600 transition-colors">
                View Papers
              </button>
            </div>

            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-lg font-semibold text-orange-600 mb-2">
                {topper.firstname} {topper.lastname} Gs-3 Copies: <span className="text-orange-500">{topper.gs3marks} Marks</span>
              </h3>
              <button className="bg-orange-500 text-white px-4 py-2 rounded text-sm hover:bg-orange-600 transition-colors">
                View Papers
              </button>
            </div>

            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-lg font-semibold text-orange-600 mb-2">
                {topper.firstname} {topper.lastname} Gs-4 Copies: <span className="text-orange-500">{topper.gs4marks} Marks</span>
              </h3>
              <button className="bg-orange-500 text-white px-4 py-2 rounded text-sm hover:bg-orange-600 transition-colors">
                View Papers
              </button>
            </div>

            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-lg font-semibold text-orange-600 mb-2">
                {topper.firstname} {topper.lastname} Political Science & International Relations-1 Copies: <span className="text-orange-500">{topper.optional1Marks} Marks</span>
              </h3>
              <button className="bg-orange-500 text-white px-4 py-2 rounded text-sm hover:bg-orange-600 transition-colors">
                View Papers
              </button>
            </div>

            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-lg font-semibold text-orange-600 mb-2">
                {topper.firstname} {topper.lastname} Political Science & International Relations-2 Copies: <span className="text-orange-500">{topper.optional2Marks} Marks</span>
              </h3>
              <button className="bg-orange-500 text-white px-4 py-2 rounded text-sm hover:bg-orange-600 transition-colors">
                View Papers
              </button>
            </div>
          </div>
        </div>

        {/* Other Toppers Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Other Toppers <span className="text-orange-500">Complete Strategy</span> and <span className="text-orange-500">Answer Copies</span>
          </h2>
          
          <div className="space-y-4">
            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-lg font-semibold text-orange-600 mb-2">Complete Strategy</h3>
              <p className="text-gray-700 text-sm mb-2">Access detailed preparation strategies from other UPSC toppers</p>
              <button className="bg-orange-500 text-white px-4 py-2 rounded text-sm hover:bg-orange-600 transition-colors">
                View Complete Strategy
              </button>
            </div>
          </div>
        </div>

        {/* Related Toppers */}
        <div className="mt-8 text-center">
          <Link
            href={`/all-toppers?search=${topper.year}`}
            className="inline-block bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors duration-200"
          >
            View Other {topper.year} Toppers
          </Link>
        </div>
      </div>
    </div>
  );
}
