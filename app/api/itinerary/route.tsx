import demoItinerary from '@/data/demoItinerary';
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json(demoItinerary);
}
