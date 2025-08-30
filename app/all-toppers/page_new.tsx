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
  const search = searchParams.search || '';
  const page = searchParams.page || '1';
  const limit = searchParams.limit || '20';

  const { toppers, totalCount, currentPage, totalPages } = await getToppers({ search, page, limit });

  return (
    <div className="flex justify-center items-center relative w-full pt-8 bg-gray-50 min-h-screen">
      <div className="w-full max-w-6xl">
        {/* Page Heading */}
        <div className="flex mb-4">
          <div className="py-4">
            <h1 className="text-3xl text-gray-700 font-light">
              UPSC TOPPERS <span className="font-bold text-blue-600">RANK WISE</span>
            </h1>
          </div>
        </div>

        {/* Search and Filter */}
        <Suspense fallback={<div>Loading search...</div>}>
          <SearchBox initialValue={search} />
        </Suspense>

        {/* Results count and pagination info */}
        <div className="flex justify-center items-center gap-4 py-4">
          {totalCount > 0 && (
            <div className="flex items-center gap-2">
              <div className="px-3 py-2 border border-gray-400 rounded">
                {Math.min((currentPage - 1) * parseInt(limit) + 1, totalCount)} - {Math.min(currentPage * parseInt(limit), totalCount)} of {totalCount}
              </div>
            </div>
          )}
        </div>

        {search && (
          <p className="mb-4 text-gray-600">Showing results for "{search}"</p>
        )}

        {/* Toppers Grid */}
        {toppers.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-500 text-lg">
              {search ? 'No toppers found matching your search.' : 'No toppers found.'}
            </div>
            {search && (
              <a
                href="/all-toppers"
                className="text-blue-600 hover:text-blue-800 mt-2 inline-block"
              >
                View all toppers
              </a>
            )}
          </div>
        ) : (
          <>
            <Suspense fallback={<LoadingSkeleton />}>
              <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-4">
                {toppers.map((topper: TopperData) => (
                  <TopperCard key={topper._id} topper={topper} />
                ))}
              </div>
            </Suspense>

            {/* Pagination */}
            <div className="flex justify-center items-center gap-2 border-t border-gray-300 mt-4 pt-4 mb-8">
              {currentPage > 1 && (
                <a
                  href={`/all-toppers?${search ? `search=${search}&` : ''}page=${currentPage - 1}`}
                  className="flex items-center justify-center w-8 h-8 border border-gray-400 rounded hover:bg-gray-100"
                >
                  ←
                </a>
              )}
              
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const pageNum = Math.max(1, currentPage - 2) + i;
                if (pageNum <= totalPages) {
                  return (
                    <a
                      key={pageNum}
                      href={`/all-toppers?${search ? `search=${search}&` : ''}page=${pageNum}`}
                      className={`px-3 py-2 text-lg mt-4 border border-gray-400 ${
                        pageNum === currentPage 
                          ? 'bg-blue-600 text-white border-blue-600' 
                          : 'hover:bg-gray-100'
                      }`}
                    >
                      {pageNum}
                    </a>
                  );
                }
                return null;
              })}

              {currentPage < totalPages && (
                <a
                  href={`/all-toppers?${search ? `search=${search}&` : ''}page=${currentPage + 1}`}
                  className="flex items-center justify-center w-8 h-8 border border-gray-400 rounded hover:bg-gray-100"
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
