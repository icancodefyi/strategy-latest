import TopperCard from '@/components/TopperCard';
import Pagination from '@/components/Pagination';
import { Suspense } from 'react';

interface SearchParams {
  search?: string;
  page?: string;
  limit?: string;
}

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
  ProfileImage?: string;
  imageBase64?: string;
  slug?: string;
}

async function getToppers({ search, page = '1', limit = '20' }: SearchParams) {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_DOMAIN || 'http://localhost:3000';
    const url = new URL(`${baseUrl}/api/toppers`);
    
    if (search) url.searchParams.set('search', search);
    url.searchParams.set('page', page);
    url.searchParams.set('limit', limit);
    url.searchParams.set('count', 'true');

    const res = await fetch(url.toString(), {
      method: 'GET',
      cache: 'no-store' // Ensure fresh data
    });

    if (!res.ok) {
      throw new Error('Failed to fetch toppers');
    }

    return await res.json();
  } catch (error) {
    console.error('Error fetching toppers:', error);
    return { toppers: [], totalCount: 0, currentPage: 1, totalPages: 1 };
  }
}

function SearchBox({ initialValue }: { initialValue?: string }) {
  return (
    <div className="w-full border-b border-gray-300 flex pb-4 mb-4">
      <div className="flex items-center gap-2 w-3/5">
        <p className="text-2xl text-gray-600">🔍</p>
        <form method="GET" className="w-full">
          <input
            type="text"
            name="search"
            placeholder="Search toppers..."
            defaultValue={initialValue}
            className="w-full text-2xl p-2 bg-gray-50 border-none focus:outline-none"
          />
        </form>
      </div>
      <div className="flex items-center justify-end gap-2 w-2/5 text-xl">
        <p className="text-gray-600">Filter:</p>
        <select className="text-base shadow-md border-none p-2 rounded">
          <option>All Years</option>
          <option>2023</option>
          <option>2022</option>
          <option>2021</option>
        </select>
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-4">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="shadow-lg bg-white animate-pulse">
          <div className="flex">
            <div className="w-2/5 h-64 bg-gray-200"></div>
            <div className="w-3/5 p-4">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
              <div className="space-y-2">
                {[...Array(8)].map((_, j) => (
                  <div key={j} className="h-3 bg-gray-200 rounded"></div>
                ))}
              </div>
            </div>
          </div>
          <div className="h-12 bg-gray-200 m-2 rounded"></div>
        </div>
      ))}
    </div>
  );
}

export default async function AllToppersPage({
  searchParams
}: {
  searchParams: SearchParams
}) {
  const params = await searchParams;
  const search = params.search || '';
  const page = params.page || '1';
  const limit = params.limit || '20';

  const { toppers, totalCount, currentPage, totalPages } = await getToppers({ search, page, limit });

  return (
    <div className="min-h-screen bg-gray-50 py-6">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-light text-gray-800 mb-4">
            UPSC TOPPERS <span className="font-bold text-orange-500">RANK WISE</span>
          </h1>
          <div className="flex items-center gap-3 text-lg">
            <span className="text-blue-500">🔍</span>
            <form method="GET" className="flex-1 max-w-lg">
              <input
                type="text"
                name="search"
                placeholder="Search toppers and optional subjects..."
                defaultValue={search}
                className="w-full px-4 py-2 text-lg border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </form>
          </div>
        </div>

        {search && (
          <div className="mb-6">
            <p className="text-gray-600 text-lg">Showing results for "{search}"</p>
          </div>
        )}

        {/* Toppers Grid */}
        {toppers.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-gray-500 text-xl">
              {search ? 'No toppers found matching your search.' : 'No toppers found.'}
            </div>
            {search && (
              <a
                href="/all-toppers"
                className="text-orange-500 hover:text-orange-600 mt-4 inline-block text-lg"
              >
                View all toppers
              </a>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
              {toppers.map((topper: TopperData) => (
                <TopperCard key={topper._id} topper={topper} />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center space-x-2">
              {/* Orange active indicator */}
              <div className="w-4 h-4 bg-orange-500 rounded-sm mr-4"></div>
              
              {/* Previous button */}
              {currentPage > 1 && (
                <a
                  href={`/all-toppers?${search ? `search=${search}&` : ''}page=${currentPage - 1}`}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 text-lg"
                >
                  ←
                </a>
              )}
              
              {/* Page numbers */}
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const pageNum = Math.max(1, currentPage - 2) + i;
                if (pageNum <= totalPages) {
                  return (
                    <a
                      key={pageNum}
                      href={`/all-toppers?${search ? `search=${search}&` : ''}page=${pageNum}`}
                      className={`px-4 py-2 text-lg ${
                        pageNum === currentPage 
                          ? 'text-orange-500 font-bold' 
                          : 'text-gray-600 hover:text-gray-800'
                      }`}
                    >
                      {pageNum}
                    </a>
                  );
                }
                return null;
              })}

              {/* Next button */}
              {currentPage < totalPages && (
                <a
                  href={`/all-toppers?${search ? `search=${search}&` : ''}page=${currentPage + 1}`}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 text-lg"
                >
                  →
                </a>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
