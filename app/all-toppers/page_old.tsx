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
    <div className="mb-6">
      <form method="GET" className="flex gap-4">
        <input
          type="text"
          name="search"
          placeholder="Search toppers by name, rank, year, or optional subject..."
          defaultValue={initialValue}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
        >
          Search
        </button>
      </form>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(9)].map((_, i) => (
        <div key={i} className="bg-white border border-gray-200 rounded-lg shadow-md p-6 animate-pulse">
          <div className="flex items-center mb-4">
            <div className="w-16 h-16 rounded-full bg-gray-200 mr-4"></div>
            <div>
              <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-24"></div>
            </div>
          </div>
          <div className="space-y-2 mb-4">
            <div className="h-3 bg-gray-200 rounded w-full"></div>
            <div className="h-3 bg-gray-200 rounded w-3/4"></div>
          </div>
          <div className="grid grid-cols-2 gap-2 mb-4">
            {[...Array(6)].map((_, j) => (
              <div key={j} className="h-3 bg-gray-200 rounded w-16"></div>
            ))}
          </div>
          <div className="h-10 bg-gray-200 rounded w-full"></div>
        </div>
      ))}
    </div>
  );
}

export default async function AllToppersPage({ 
  searchParams 
}: { 
  searchParams: Promise<SearchParams>
}) {
  const params = await searchParams;
  const search = params.search || '';
  const page = params.page || '1';
  const limit = params.limit || '20';

  const { toppers, totalCount, currentPage, totalPages } = await getToppers({ search, page, limit });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">UPSC Toppers</h1>
          <p className="text-gray-600">
            Discover the success stories of UPSC toppers and their strategies
          </p>
          {search && (
            <p className="text-blue-600 mt-2">
              Search results for: <span className="font-semibold">&ldquo;{search}&rdquo;</span>
            </p>
          )}
        </div>

        <Suspense fallback={<div>Loading search...</div>}>
          <SearchBox initialValue={search} />
        </Suspense>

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
            <div className="mb-6">
              <p className="text-gray-600">
                Showing {toppers.length} of {totalCount} toppers
                {currentPage > 1 && ` (Page ${currentPage} of ${totalPages})`}
              </p>
            </div>

            <Suspense fallback={<LoadingSkeleton />}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {toppers.map((topper: TopperData) => (
                  <TopperCard key={topper._id} topper={topper} />
                ))}
              </div>
            </Suspense>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              baseUrl="/all-toppers"
              searchQuery={search}
            />
          </>
        )}
      </div>
    </div>
  );
}
