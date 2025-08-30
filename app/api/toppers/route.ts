import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongoose';
import Topper from '@/models/topper';

export async function GET(request: NextRequest) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const query = searchParams.get('search') || '';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const fields = searchParams.get('fields');
    const count = searchParams.get('count');

    const skip = (page - 1) * limit;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const pipeline: any[] = [
      { $sort: { year: -1, rank: 1 } },
      { $skip: skip },
      { $limit: limit },
    ];

    // If search query is provided, add search stage
    if (query) {
      pipeline.unshift({
        $match: {
          $or: [
            { firstname: { $regex: query, $options: 'i' } },
            { lastname: { $regex: query, $options: 'i' } },
            { optionalSub: { $regex: query, $options: 'i' } },
            { rank: isNaN(parseInt(query)) ? undefined : parseInt(query) },
            { year: isNaN(parseInt(query)) ? undefined : parseInt(query) },
          ].filter(Boolean),
        },
      });
    }

    let toppers;
    let totalCount;

    if (count) {
      // If count is requested, use aggregation
      const countPipeline = [...pipeline];
      countPipeline.push({ $count: 'total' });
      
      const [results, countResult] = await Promise.all([
        Topper.aggregate(pipeline),
        Topper.aggregate(countPipeline.slice(0, -2).concat([{ $count: 'total' }])),
      ]);
      
      toppers = results;
      totalCount = countResult[0]?.total || 0;
    } else {
      toppers = await Topper.aggregate(pipeline);
      totalCount = await Topper.countDocuments();
    }

    // If fields are specified, project only those fields
    if (fields) {
      const fieldArray = fields.split(',');
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const projection = fieldArray.reduce((acc: any, field: string) => {
        acc[field] = 1;
        return acc;
      }, {});
      
      toppers = await Topper.find({}, projection).sort({ year: -1, rank: 1 }).skip(skip).limit(limit);
    }

    return NextResponse.json({ 
      toppers, 
      totalCount,
      currentPage: page,
      totalPages: Math.ceil(totalCount / limit)
    }, { status: 200 });

  } catch (error) {
    console.error('Error fetching toppers:', error);
    return NextResponse.json({ error: 'Failed to fetch toppers' }, { status: 500 });
  }
}
