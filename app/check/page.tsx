'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar as CalendarIcon, MapPin, Type } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function CheckEvent() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    eventName: '',
    location: '',
    date: '',
    time: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const dateTime = `${formData.date}T${formData.time}`;
console.log("Form data being sent:", {
  eventName: formData.eventName,
  location: formData.location,
  dateTime,
});

      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          eventName: formData.eventName,
          location: formData.location,
          dateTime,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch prediction');
      }

      const data = await response.json();
      console.log({data})

      const params = new URLSearchParams({
        eventName: data.eventName,
        location: data.location,
        dateTime: data.dateTime,
        chanceOfRain: data.chanceOfRain.toString(),
        temperature: data.temperature.toString(),
        humidity: data.humidity.toString(),
        message: data.message,
      });

      router.push(`/results?${params.toString()}`);
    } catch (error) {
      console.log('Error fetching prediction:', error.message);
      alert('Failed to get weather prediction. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-xl">
        <CardHeader className="text-center pb-4">
          <CardTitle className="text-3xl font-bold text-gray-900">
            Tell Us About Your Event
          </CardTitle>
          <p className="text-gray-600 mt-2">
            We'll check the weather forecast using NASA data
          </p>
        </CardHeader>
        <CardContent className="px-8 pb-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="eventName" className="text-base font-medium flex items-center gap-2">
                <Type className="h-4 w-4 text-cyan-600" />
                Event Name
              </Label>
              <Input
                id="eventName"
                type="text"
                placeholder="My awesome outdoor event"
                value={formData.eventName}
                onChange={(e) => setFormData({ ...formData, eventName: e.target.value })}
                required
                className="text-base"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location" className="text-base font-medium flex items-center gap-2">
                <MapPin className="h-4 w-4 text-cyan-600" />
                Location
              </Label>
              <Input
                id="location"
                type="text"
                placeholder="City name or coordinates (e.g., New York or 40.7128,-74.0060)"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
                className="text-base"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date" className="text-base font-medium flex items-center gap-2">
                  <CalendarIcon className="h-4 w-4 text-cyan-600" />
                  Date
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                  className="text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="time" className="text-base font-medium">
                  Time
                </Label>
                <Input
                  id="time"
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  required
                  className="text-base"
                />
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push('/')}
                className="flex-1"
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-cyan-600 hover:bg-cyan-700"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Analyzing...' : 'Check Weather'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
