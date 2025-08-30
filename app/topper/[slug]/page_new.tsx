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

function LinksSection({ title, links }: { title: string; links?: string[] }) {
  if (!links || links.length === 0) return null;

  return (
    <div className="mb-6">
      <div className="mb-4">
        <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
      </div>
      <div className="flex flex-col gap-4">
        {links.map((link, index) => (
          <a
            key={index}
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex justify-center items-center bg-blue-600 text-white text-lg py-3 px-6 font-semibold hover:bg-blue-700 transition-colors duration-200"
          >
            View Answer Sheet
          </a>
        ))}
      </div>
    </div>
  );
}

export default async function TopperPage({ params }: { params: { slug: string } }) {
  const resolvedParams = await params;
  const topper = await getTopper(resolvedParams.slug);

  if (!topper) {
    notFound();
  }

  const profileImage = topper.imageBase64 ? `data:image/jpeg;base64,${topper.imageBase64}` : 
                       topper.ProfileImage || '/default-avatar.svg';
  const totalWrittenMarks = topper.gs1marks + topper.gs2marks + topper.gs3marks + topper.gs4marks + 
                           topper.essayMarks + topper.optional1Marks + topper.optional2Marks;
  const grandTotal = totalWrittenMarks + topper.interviewMarks;

  const marks = [
    { label: "Essay", value: topper.essayMarks, max: 250 },
    { label: "GS1", value: topper.gs1marks, max: 250 },
    { label: "GS2", value: topper.gs2marks, max: 250 },
    { label: "GS3", value: topper.gs3marks, max: 250 },
    { label: "GS4", value: topper.gs4marks, max: 250 },
    { label: `${topper.optionalSub} 1`, value: topper.optional1Marks, max: 250 },
    { label: `${topper.optionalSub} 2`, value: topper.optional2Marks, max: 250 },
    { label: "Written Total", value: totalWrittenMarks, max: 1750, isTotal: true },
    { label: "Interview", value: topper.interviewMarks, max: 275 },
    { label: "Final Total", value: grandTotal, max: 2025, isTotal: true }
  ];

  return (
    <div className="flex justify-center items-center relative w-full pt-8 bg-gray-50 min-h-screen">
      <div className="w-full max-w-6xl flex flex-col">
        
        {/* Page Heading */}
        <div className="flex mb-4">
          <div className="py-4">
            <h1 className="text-3xl text-gray-700 font-light capitalize">
              {topper.firstname} {topper.lastname} <span className="font-bold text-gray-800">Complete Strategy</span>
            </h1>
          </div>
        </div>

        {/* Profile + Marks Section */}
        <div className="flex relative bg-gray-50 w-full justify-between mt-4">
          
          {/* Left Side - Profile */}
          <div className="p-4 flex flex-col gap-8">
            <div className="flex justify-center items-center">
              <h1 className="text-5xl text-center font-light text-gray-700">
                {topper.firstname} {topper.lastname} <span className="font-bold text-gray-800">Marksheet</span>
              </h1>
            </div>
            <div className="flex justify-center items-center">
              <div className="w-80 flex justify-center items-center shadow-lg rounded-full h-80">
                <div className="w-76 h-76 relative">
                  <TopperImage
                    src={profileImage}
                    alt={`${topper.firstname} ${topper.lastname}`}
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Marks */}
          <div className="p-4 flex flex-col justify-center items-center">
            <div className="flex justify-center items-center flex-col gap-4">
              <h1 className="text-5xl font-semibold text-blue-600">Rank {topper.rank}</h1>
              <h3 className="text-3xl font-semibold">MARKS OBTAINED</h3>

              <div className="flex flex-col gap-2">
                {marks.map((mark, index) => (
                  <div key={index} className="flex text-lg justify-between items-center gap-6">
                    <div className="flex justify-between items-center gap-4 text-black font-semibold">
                      {/* Mark Name with background meter */}
                      <div className={`relative w-80 ${mark.isTotal ? 'bg-blue-50' : 'bg-gray-50'} rounded`}>
                        <div 
                          className={`h-full ${mark.isTotal ? 'bg-blue-300' : 'bg-blue-200'} rounded absolute left-0 top-0 z-0`}
                          style={{ width: `${Math.min((mark.value / mark.max) * 100, 100)}%` }}
                        ></div>
                        <span className="relative z-10 py-2 px-4 text-base rounded block">
                          {mark.label}
                        </span>
                      </div>
                      {/* Mark Value */}
                      <div className={`${mark.isTotal ? 'bg-blue-300' : 'bg-blue-200'} relative z-10 py-2 px-4 text-base text-blue-700 rounded font-medium min-w-16 text-center`}>
                        {mark.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Remarks Section */}
        {topper.Remarks && (
          <div className="w-full mt-8 flex justify-center items-center p-4">
            <div className="w-full min-h-60 shadow-lg p-8 rounded bg-white">
              <p className="text-2xl" dangerouslySetInnerHTML={{ __html: topper.Remarks }}></p>
            </div>
          </div>
        )}

        {/* Study Materials Section */}
        <div className="p-4 flex w-full mt-8 gap-8 mb-8 flex-col">
          <h1 className="text-5xl font-light text-gray-700">
            Topper <span className="font-bold">Answer Sheets</span>
          </h1>
          
          <div className="flex flex-col gap-8">
            <div className="flex gap-12">
              <div className="flex-1">
                <LinksSection title="Essay" links={topper.essayLinks} />
                <LinksSection title="GS Paper 2" links={topper.gs2Links} />
                <LinksSection title="GS Paper 4" links={topper.gs4Links} />
                <LinksSection title="Optional 2" links={topper.optional2Links} />
              </div>
              <div className="flex-1">
                <LinksSection title="GS Paper 1" links={topper.gs1Links} />
                <LinksSection title="GS Paper 3" links={topper.gs3Links} />
                <LinksSection title="Optional 1" links={topper.optional1Links} />
              </div>
            </div>
          </div>
        </div>

        {/* Back to toppers link */}
        <div className="mt-8 text-center">
          <Link
            href="/all-toppers"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            ← Back to All Toppers
          </Link>
        </div>
      </div>
    </div>
  );
}
