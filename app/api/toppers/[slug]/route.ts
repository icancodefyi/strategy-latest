import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongoose';
import Topper from '@/models/topper';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await dbConnect();

    const { slug } = await params;
    const topper = await Topper.findOne({ slug: slug });

    if (!topper) {
      return NextResponse.json({ error: 'Topper not found' }, { status: 404 });
    }

    return NextResponse.json({ topper }, { status: 200 });

  } catch (error) {
    console.error('Error fetching topper:', error);
    return NextResponse.json({ error: 'Failed to fetch topper' }, { status: 500 });
  }
}
