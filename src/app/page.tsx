import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  BarChart2,
  MessageCircle,
  Zap,
  Users,
  TrendingUp,
  Check,
  Sparkles,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white selection:bg-pink-500/30">
      {/* Navigation */}
      <nav className="border-b border-zinc-800/50 backdrop-blur-xl bg-zinc-950/80 sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="w-10 h-10 bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-pink-500/20 group-hover:scale-105 transition-all duration-300">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-black tracking-tight bg-gradient-to-br from-white to-zinc-400 bg-clip-text text-transparent">InstaState</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link
                href="#features"
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
              >
                Features
              </Link>
              <Link
                href="#pricing"
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
              >
                Pricing
              </Link>
              <Link
                href="#about"
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
              >
                About
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                className="text-zinc-300 hover:text-white hover:bg-zinc-900"
              >
                Sign In
              </Button>
              <Link href="/chat">
                <Button className="bg-gradient-to-r from-yellow-500 via-pink-500 to-purple-600 hover:opacity-90 text-white border-0 shadow-lg shadow-pink-500/25 transition-all duration-300 hover:-translate-y-0.5 font-semibold">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900 via-zinc-950 to-zinc-950"></div>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-purple-600/10 rounded-full blur-[120px]"></div>
          <div className="absolute top-[20%] -right-[10%] w-[50%] h-[50%] bg-pink-500/10 rounded-full blur-[120px]"></div>
          <div className="absolute -bottom-[20%] left-[20%] w-[50%] h-[50%] bg-yellow-500/10 rounded-full blur-[120px]"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center space-y-10">
            <div className="inline-flex items-center space-x-2 bg-zinc-900/50 border border-zinc-800/80 backdrop-blur-sm rounded-full px-5 py-2.5 text-sm font-medium text-zinc-300 shadow-xl shadow-black/20 hover:border-zinc-700 transition-colors cursor-default">
              <Zap className="w-4 h-4 text-yellow-500" />
              <span>Next-Gen Instagram Analytics</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black leading-[1.1] tracking-tight">
              Master Your
              <br />
              <span className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent drop-shadow-sm">
                InstaState
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-zinc-400 max-w-3xl mx-auto leading-relaxed font-light">
              Elevate your grid. Get AI-powered insights, predictive engagement analysis, and viral content recommendations.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-4">
              <Link href="/chat">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-yellow-500 via-pink-500 to-purple-600 text-white border-0 px-10 py-7 text-lg rounded-2xl shadow-xl shadow-pink-500/20 hover:shadow-2xl hover:shadow-pink-500/40 hover:-translate-y-1 transition-all duration-300 font-bold"
                >
                  Analyze My Profile <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="bg-zinc-900/50 border-zinc-800 text-zinc-100 hover:bg-zinc-800 px-10 py-7 text-lg rounded-2xl backdrop-blur-sm transition-all duration-300 font-semibold"
              >
                View Live Demo
              </Button>
            </div>

            <div className="flex items-center justify-center space-x-10 text-sm font-medium text-zinc-500 pt-8">
              <div className="flex items-center space-x-2 bg-zinc-900/30 px-4 py-2 rounded-full border border-zinc-800/50">
                <Check className="w-4 h-4 text-pink-500" />
                <span>Instant Insights</span>
              </div>
              <div className="flex items-center space-x-2 bg-zinc-900/30 px-4 py-2 rounded-full border border-zinc-800/50">
                <Check className="w-4 h-4 text-pink-500" />
                <span>100% Secure</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-zinc-800/50 bg-zinc-950/50 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { number: "100K+", label: "Creators Scaling" },
              { number: "10M+", label: "Reels Analyzed" },
              { number: "3.5x", label: "Avg. Engagement Lift" },
              { number: "24/7", label: "AI Optimization" },
            ].map((stat, i) => (
              <div key={i} className="text-center group">
                <div className="text-4xl md:text-5xl font-black bg-gradient-to-br from-white to-zinc-500 bg-clip-text text-transparent mb-2 group-hover:scale-105 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-zinc-500 font-medium uppercase tracking-wider text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-5xl font-black mb-6 tracking-tight">The Edge You Need</h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto font-light">
              Stop guessing what the algorithm wants. Let AI decode your audience and perfect your strategy.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <MessageCircle className="w-7 h-7" />,
                title: "Contextual AI Agent",
                description:
                  "Chat directly with an AI trained exclusively on your historical engagement data.",
                gradient: "from-blue-500 to-cyan-400",
              },
              {
                icon: <BarChart2 className="w-7 h-7" />,
                title: "Viral Metrics",
                description:
                  "Break down exactly why your top posts succeeded and how to replicate that success.",
                gradient: "from-purple-500 to-pink-500",
              },
              {
                icon: <TrendingUp className="w-7 h-7" />,
                title: "Growth Trajectory",
                description:
                  "Predictive models show where your account will be in 30, 60, and 90 days.",
                gradient: "from-pink-500 to-orange-400",
              },
              {
                icon: <Users className="w-7 h-7" />,
                title: "Audience Decoding",
                description:
                  "Map out exactly when your most engaged followers are active and scrolling.",
                gradient: "from-orange-500 to-yellow-400",
              },
              {
                icon: <Sparkles className="w-7 h-7" />,
                title: "Hashtag Engineering",
                description:
                  "Generate the perfect mix of broad, niche, and trending tags for every post.",
                gradient: "from-yellow-400 to-pink-500",
              },
              {
                icon: <Zap className="w-7 h-7" />,
                title: "Competitor Tracking",
                description:
                  "Keep a pulse on your niche and automatically identify trending audio & formats.",
                gradient: "from-cyan-400 to-purple-500",
              },
            ].map((feature, i) => (
              <div key={i} className="group relative">
                <div
                  className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-3xl blur-2xl"
                  style={{
                    background: `linear-gradient(135deg, ${
                      feature.gradient.split(" ")[1]
                    }, ${feature.gradient.split(" ")[3]})`,
                  }}
                ></div>
                <div className="relative h-full bg-zinc-900/40 border border-zinc-800/80 rounded-3xl p-10 hover:border-zinc-700 hover:bg-zinc-900/80 transition-all duration-300 backdrop-blur-md hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/50 overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full pointer-events-none opacity-50 group-hover:scale-110 transition-transform duration-500"></div>
                  
                  <div
                    className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.gradient} mb-8 shadow-lg`}
                  >
                    <div className="text-white drop-shadow-md">{feature.icon}</div>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="text-zinc-400 leading-relaxed font-light text-lg">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-pink-500/5 to-zinc-950"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-t from-purple-600/20 to-transparent blur-[100px] pointer-events-none"></div>
        
        <div className="relative max-w-4xl mx-auto px-6 text-center z-10 bg-zinc-900/30 border border-zinc-800/50 backdrop-blur-xl p-16 rounded-[3rem] shadow-2xl">
          <h2 className="text-5xl md:text-6xl font-black mb-8 tracking-tight leading-tight">
            Ready to Dominate
            <br />
            <span className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
              Your Algorithm?
            </span>
          </h2>
          <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto font-light">
            Stop leaving your growth to chance. Take control with InstaState's advanced intelligence.
          </p>
          <Link href="/chat">
            <Button
              size="lg"
              className="bg-gradient-to-r from-yellow-500 via-pink-500 to-purple-600 text-white border-0 px-14 py-8 text-xl rounded-full shadow-2xl shadow-pink-500/25 hover:shadow-pink-500/50 hover:scale-105 transition-all duration-300 font-bold"
            >
              Start For Free <ArrowRight className="ml-3 w-6 h-6" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-900 bg-zinc-950 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 rounded-lg flex items-center justify-center opacity-80">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-zinc-300">InstaState</span>
            </div>
            <div className="flex items-center space-x-8 text-sm font-medium text-zinc-500">
              <Link href="#" className="hover:text-pink-400 transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-pink-400 transition-colors">Terms of Service</Link>
              <Link href="#" className="hover:text-pink-400 transition-colors">Contact Support</Link>
            </div>
          </div>
          <div className="border-t border-zinc-900 mt-12 pt-8 text-center text-zinc-600 text-sm">
            <p>&copy; {new Date().getFullYear()} InstaState. All rights reserved. Crafted for creators.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
