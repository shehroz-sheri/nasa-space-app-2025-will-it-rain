import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Cloud,
  Calendar,
  Bell,
  TrendingUp,
  Map,
  Shield,
  MapPin,
  Search,
  TriangleAlert as AlertTriangle,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Navbar />

      <main className="pt-16">
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Will It Rain on Your Parade?
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Don't let weather ruin your outdoor events. Get accurate weather
              predictions and risk assessments for your parades, festivals, and
              outdoor gatherings.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/check">
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-6"
                >
                  Check Weather Now
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                Learn More
              </Button>
            </div>
          </div>
        </section>

        <section id="benefits" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Why Choose RainCheck?
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Leverage NASA Earth Science data and advanced analytics to make
                informed decisions about your outdoor events.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="border-2 hover:border-blue-400 transition-colors">
                <CardHeader>
                  <Cloud className="h-12 w-12 text-blue-600 mb-4" />
                  <CardTitle>Accurate Predictions</CardTitle>
                  <CardDescription>
                    Access real-time weather data from NASA satellites and
                    ground stations for precise forecasts.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:border-blue-400 transition-colors">
                <CardHeader>
                  <Calendar className="h-12 w-12 text-green-600 mb-4" />
                  <CardTitle>Plan Ahead</CardTitle>
                  <CardDescription>
                    Get long-range forecasts up to 14 days in advance to plan
                    your events with confidence.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:border-blue-400 transition-colors">
                <CardHeader>
                  <Bell className="h-12 w-12 text-orange-600 mb-4" />
                  <CardTitle>Smart Alerts</CardTitle>
                  <CardDescription>
                    Receive timely notifications about weather changes that
                    could impact your event.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:border-blue-400 transition-colors">
                <CardHeader>
                  <TrendingUp className="h-12 w-12 text-purple-600 mb-4" />
                  <CardTitle>Risk Analysis</CardTitle>
                  <CardDescription>
                    Get comprehensive risk assessments based on historical data
                    and current conditions.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:border-blue-400 transition-colors">
                <CardHeader>
                  <Map className="h-12 w-12 text-red-600 mb-4" />
                  <CardTitle>Interactive Maps</CardTitle>
                  <CardDescription>
                    Visualize weather patterns with interactive radar and
                    satellite imagery.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:border-blue-400 transition-colors">
                <CardHeader>
                  <Shield className="h-12 w-12 text-cyan-600 mb-4" />
                  <CardTitle>Reliable Data</CardTitle>
                  <CardDescription>
                    Trust in data backed by NASA's Earth Science Division and
                    proven meteorological models.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        <section
          id="how-to-use"
          className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                How It Works
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Get weather insights for your event in three simple steps
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="relative">
                <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold mb-6 mx-auto">
                  1
                </div>
                <Card>
                  <CardHeader className="text-center">
                    <MapPin className="h-12 w-12 text-blue-600 mb-4 mx-auto" />
                    <CardTitle>Enter Location</CardTitle>
                    <CardDescription className="text-base">
                      Provide the location and date of your outdoor event. Be as
                      specific as possible for accurate results.
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>

              <div className="relative">
                <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold mb-6 mx-auto">
                  2
                </div>
                <Card>
                  <CardHeader className="text-center">
                    <Search className="h-12 w-12 text-green-600 mb-4 mx-auto" />
                    <CardTitle>Analyze Data</CardTitle>
                    <CardDescription className="text-base">
                      Our system processes NASA satellite data, historical
                      patterns, and current atmospheric conditions.
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>

              <div className="relative">
                <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold mb-6 mx-auto">
                  3
                </div>
                <Card>
                  <CardHeader className="text-center">
                    <AlertTriangle className="h-12 w-12 text-orange-600 mb-4 mx-auto" />
                    <CardTitle>Get Insights</CardTitle>
                    <CardDescription className="text-base">
                      Receive detailed weather forecasts, risk assessments, and
                      actionable recommendations for your event.
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>

            <div className="mt-16 text-center">
              <Card className="max-w-3xl mx-auto bg-blue-50 border-blue-200">
                <CardContent className="pt-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Ready to Protect Your Event?
                  </h3>
                  <p className="text-gray-700 mb-6">
                    Join event planners, festival organizers, and community
                    leaders who trust RainCheck for weather insights.
                  </p>
                  <Link href="/check">
                    <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                      Start Your Free Check
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
