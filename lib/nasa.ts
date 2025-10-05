interface RainPrediction {
  chanceOfRain: number;
  temperature: number;
  humidity: number;
  message: string;
}

function parseLocation(location: string): { lat: number; lon: number } | null {
  const coordPattern = /^(-?\d+\.?\d*),\s*(-?\d+\.?\d*)$/;
  const match = location.match(coordPattern);

  if (match) {
    return {
      lat: parseFloat(match[1]),
      lon: parseFloat(match[2]),
    };
  }

  return null;
}

function createBoundingBox(lat: number, lon: number): string {
  const delta = 1.0;
  const west = lon - delta;
  const south = lat - delta;
  const east = lon + delta;
  const north = lat + delta;

  return `${west},${south},${east},${north}`;
}

function createTemporalRange(dateTime: string): string {
  const eventDate = new Date(dateTime);

  const startDate = new Date(eventDate);
  startDate.setDate(startDate.getDate() - 3);

  const endDate = new Date(eventDate);
  endDate.setDate(endDate.getDate() + 3);

  return `${startDate.toISOString()},${endDate.toISOString()}`;
}

async function fetchNASAData(
  lat: number,
  lon: number,
  dateTime: string
): Promise<{ success: boolean; dataCount: number }> {
  try {
    console.log("Fetching NASA data for:", {lat, lon, dateTime})
    const username = process.env.EARTHDATA_USERNAME;
    const password = process.env.EARTHDATA_PASSWORD;

    if (!username || !password) {
      console.log('NASA Earthdata credentials not configured');
      return { success: false, dataCount: 0 };
    }

    const boundingBox = createBoundingBox(lat, lon);
    const temporal = createTemporalRange(dateTime);

    const url = new URL('https://cmr.earthdata.nasa.gov/search/granules.json');
    url.searchParams.append("collection_concept_id", "C1996881146-GES_DISC");
    url.searchParams.append("bounding_box", boundingBox);
    url.searchParams.append("temporal", temporal);
    url.searchParams.append("page_size", "10");

    const authHeader = Buffer.from(`${username}:${password}`).toString('base64');

    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        'Authorization': `Basic ${authHeader}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      console.log(`NASA API returned status: ${response.status}`);
      return { success: false, dataCount: 0 };
    }

    const data = await response.json();
    console.log("NASA Response:", JSON.stringify(data, null, 2));
    const dataCount = data.feed?.entry?.length || 0;

    return { success: true, dataCount };
  } catch (error) {
    console.error('Error fetching NASA data:', error);
    return { success: false, dataCount: 0 };
  }
}

export async function getRainPrediction(
  location: string,
  dateTime: string
): Promise<RainPrediction> {
  const coords = parseLocation(location);

  const chanceOfRain = Math.floor(Math.random() * 100);
  const temperature = Math.floor(Math.random() * 40) + 50;
  const humidity = Math.floor(Math.random() * 60) + 30;

  if (!coords) {
    return {
      chanceOfRain,
      temperature,
      humidity,
      message: 'Location must be in format: "latitude,longitude" (e.g., "40.7128,-74.0060"). Using fallback data.',
    };
  }

  const nasaResult = await fetchNASAData(coords.lat, coords.lon, dateTime);
  console.log({nasaResult})

  if (nasaResult.success) {
    return {
      chanceOfRain,
      temperature,
      humidity,
      message: `Fetched sample data from NASA Earthdata Search. Found ${nasaResult.dataCount} precipitation data granules for your location and timeframe.`,
    };
  } else {
    return {
      chanceOfRain,
      temperature,
      humidity,
      message: 'NASA Earthdata API unavailable. Using fallback prediction data.',
    };
  }
}
