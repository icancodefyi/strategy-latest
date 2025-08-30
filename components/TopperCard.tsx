'use client';

import Link from 'next/link';
import TopperImage from './TopperImage';

interface TopperCardProps {
  topper: {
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
    ProfileImage?: string;
    imageBase64?: string;
    slug?: string;
  };
}

export default function TopperCard({ topper }: TopperCardProps) {
  const totalWrittenMarks = topper.gs1marks + topper.gs2marks + topper.gs3marks + topper.gs4marks + 
                           topper.essayMarks + topper.optional1Marks + topper.optional2Marks;

  const profileImage = topper.imageBase64 ? `data:image/jpeg;base64,${topper.imageBase64}` : 
                       topper.ProfileImage || '/default-avatar.svg';
  const topperUrl = topper.slug ? `/topper/${topper.slug}` : `/topper/${topper._id}`;

  const marks = [
    { name: "Essay Marks", value: topper.essayMarks || "N/A" },
    { name: "GS 1", value: topper.gs1marks || "N/A" },
    { name: "GS 2", value: topper.gs2marks || "N/A" },
    { name: "GS 3", value: topper.gs3marks || "N/A" },
    { name: "GS 4", value: topper.gs4marks || "N/A" },
    { name: `${topper.optionalSub?.split(' ')[0] || 'Optional'} 1`, value: topper.optional1Marks || "N/A" },
    { name: `${topper.optionalSub?.split(' ')[0] || 'Optional'} 2`, value: topper.optional2Marks || "N/A" },
    { name: "Written", value: totalWrittenMarks || "N/A" },
    { name: "Interview", value: topper.interviewMarks || "N/A" },
    { name: "Final", value: (totalWrittenMarks + topper.interviewMarks) || "N/A" }
  ];

  return (
    <div className="bg-white border border-gray-300 shadow-sm">
      {/* Main Content */}
      <div className="flex">
        {/* Left Side - Image */}
        <div className="w-1/3">
          <div className="relative h-80">
            <TopperImage
              src={profileImage}
              alt={`${topper.firstname} ${topper.lastname}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-4">
              <h3 className="font-bold text-lg">
                {topper.firstname} {topper.lastname}
              </h3>
              <p className="text-sm">
                Rank {topper.rank}
              </p>
            </div>
          </div>
        </div>

        {/* Right Side - Marks */}
        <div className="w-2/3 p-4">
          <div className="text-right mb-3">
            <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded">MARKS OBTAINED</span>
          </div>
          
          <div className="space-y-2">
            {marks.map((mark, index) => (
              <div key={index} className="flex items-center text-sm">
                <span className="text-gray-800 w-32 text-left font-medium">
                  {mark.name}:
                </span>
                <div className="flex-1 mx-3">
                  <div className="w-full bg-orange-200 rounded-full h-4 relative">
                    <div 
                      className={`${
                        mark.value === "N/A" ? "bg-gray-300" : "bg-orange-500"
                      } h-4 rounded-full transition-all duration-300 flex items-center justify-end pr-2`}
                      style={{ 
                        width: mark.value === "N/A" ? "100%" : 
                               mark.name === "Written" ? `${Math.min((Number(mark.value) / 1750) * 100, 100)}%` :
                               mark.name === "Interview" ? `${Math.min((Number(mark.value) / 275) * 100, 100)}%` :
                               mark.name === "Final" ? `${Math.min((Number(mark.value) / 2025) * 100, 100)}%` :
                               `${Math.min((Number(mark.value) / 250) * 100, 100)}%`
                      }}
                    >
                      <span className="text-white text-xs font-bold">
                        {mark.value}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Orange Bottom Bar */}
      <Link
        href={topperUrl}
        className="block w-full bg-orange-500 hover:bg-orange-600 text-white text-center py-3 text-sm font-bold transition-colors"
      >
        View Answer Sheet
      </Link>
    </div>
  );
}
