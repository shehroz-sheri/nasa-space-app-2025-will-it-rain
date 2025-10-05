import { NextRequest, NextResponse } from 'next/server';
import { getRainPrediction } from '@/lib/nasa';

export async function POST(request: NextRequest) {
  try {
    console.log("Hi")
    const body = await request.json();
    const { eventName, location, dateTime } = body;
    console.log(eventName, location, dateTime)

    if (!eventName || !location || !dateTime) {
      return NextResponse.json(
        { error: 'Missing required fields: eventName, location, dateTime' },
        { status: 400 }
      );
    }

    const prediction = await getRainPrediction(location, dateTime);
    console.log({prediction})

    const responseData = {
      eventName,
      location,
      dateTime,
      ...prediction,
    };

    return NextResponse.json(responseData);
  } catch (error) {
    console.log("api error: ", error)
    return NextResponse.json(
      { error: "Error fetching prediction" },
      { status: 400 }
    );
  }
}
