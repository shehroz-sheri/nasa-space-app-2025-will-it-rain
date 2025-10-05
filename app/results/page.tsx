'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Cloud, MapPin, Calendar, Clock, CloudRain, Sun, Loader as Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface PredictionData {
  eventName: string;
  location: string;
  dateTime: string;
  chanceOfRain: number;
  temperature: number;
  humidity: number;
  message: string;
}

function ResultsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [prediction, setPrediction] = useState<PredictionData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPrediction = () => {
      const eventName = searchParams.get('eventName') || '';
      const location = searchParams.get('location') || '';
      const dateTime = searchParams.get('dateTime') || '';
      const chanceOfRain = parseInt(searchParams.get('chanceOfRain') || '0');
      const temperature = parseInt(searchParams.get('temperature') || '0');
      const humidity = parseInt(searchParams.get('humidity') || '0');
      const message = searchParams.get('message') || '';

      if (!eventName || !location || !dateTime) {
        router.push('/check');
        return;
      }

      const data: PredictionData = {
        eventName,
        location,
        dateTime,
        chanceOfRain,
        temperature,
        humidity,
        message,
      };

      setPrediction(data);
      setLoading(false);
    };

    loadPrediction();
  }, [searchParams, router]);

  const getRainStatus = (chance: number) => {
    if (chance < 30) return { label: 'Low Risk', color: 'bg-green-500', icon: Sun };
    if (chance < 60) return { label: 'Moderate Risk', color: 'bg-yellow-500', icon: Cloud };
    return { label: 'High Risk', color: 'bg-red-500', icon: CloudRain };
  };

  if (loading || !prediction) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl shadow-xl">
          <CardContent className="py-16 px-8">
            <div className="flex flex-col items-center justify-center space-y-4">
              <Loader2 className="h-16 w-16 text-cyan-600 animate-spin" />
              <h2 className="text-2xl font-semibold text-gray-900">Fetching NASA Data...</h2>
              <p className="text-gray-600 text-center">
                Analyzing satellite imagery and weather patterns
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const rainStatus = getRainStatus(prediction.chanceOfRain);
  const RainIcon = rainStatus.icon;

  const eventDate = new Date(prediction.dateTime);

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-xl">
        <CardHeader className="text-center pb-4">
          <CardTitle className="text-3xl font-bold text-gray-900">Weather Prediction</CardTitle>
        </CardHeader>
        <CardContent className="px-8 pb-8 space-y-6">
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-lg p-6 border border-cyan-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-900">{prediction.eventName}</h3>
              <Badge className={`${rainStatus.color} text-white`}>{rainStatus.label}</Badge>
            </div>

            <div className="space-y-3 text-gray-700">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-cyan-600" />
                <span className="font-medium">Location:</span>
                <span>{prediction.location}</span>
              </div>

              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-cyan-600" />
                <span className="font-medium">Date:</span>
                <span>{eventDate.toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}</span>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-cyan-600" />
                <span className="font-medium">Time:</span>
                <span>{eventDate.toLocaleTimeString('en-US', {
                  hour: 'numeric',
                  minute: '2-digit',
                  hour12: true
                })}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="pt-6 text-center">
                <RainIcon className="h-8 w-8 mx-auto mb-2 text-cyan-600" />
                <p className="text-3xl font-bold text-gray-900">{prediction.chanceOfRain}%</p>
                <p className="text-sm text-gray-600 mt-1">Chance of Rain</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <Cloud className="h-8 w-8 mx-auto mb-2 text-cyan-600" />
                <p className="text-3xl font-bold text-gray-900">{prediction.temperature}°F</p>
                <p className="text-sm text-gray-600 mt-1">Temperature</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <CloudRain className="h-8 w-8 mx-auto mb-2 text-cyan-600" />
                <p className="text-3xl font-bold text-gray-900">{prediction.humidity}%</p>
                <p className="text-sm text-gray-600 mt-1">Humidity</p>
              </CardContent>
            </Card>
          </div>

          <Button
            onClick={() => router.push('/check')}
            className="w-full bg-cyan-600 hover:bg-cyan-700"
            size="lg"
          >
            Go Back!
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-16 w-16 text-cyan-600 animate-spin" />
      </div>
    }>
      <ResultsContent />
    </Suspense>
  );
}
