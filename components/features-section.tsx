import { Zap, Users, Shield } from "lucide-react"

export function FeaturesSection() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Feature Card 1 */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-8 text-center transition-transform duration-300 hover:-translate-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-600/10 mb-6">
            <Zap className="w-8 h-8 text-purple-500" />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">Lightning Fast</h3>
          <p className="text-gray-400 leading-relaxed">
            Experience blazing-fast performance with our optimized infrastructure designed for speed.
          </p>
        </div>

        {/* Feature Card 2 */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-8 text-center transition-transform duration-300 hover:-translate-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-600/10 mb-6">
            <Users className="w-8 h-8 text-purple-500" />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">Team Collaboration</h3>
          <p className="text-gray-400 leading-relaxed">
            Work seamlessly with your team in real-time and keep everyone on the same page.
          </p>
        </div>

        {/* Feature Card 3 */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-8 text-center transition-transform duration-300 hover:-translate-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-600/10 mb-6">
            <Shield className="w-8 h-8 text-purple-500" />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">Secure & Private</h3>
          <p className="text-gray-400 leading-relaxed">
            Your data is protected with enterprise-grade security and end-to-end encryption.
          </p>
        </div>
      </div>
    </div>
  )
}
