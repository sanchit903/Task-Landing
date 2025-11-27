import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <div className="max-w-4xl mx-auto text-center space-y-8 mb-32">
      <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight">
        Manage Projects with Ease
      </h1>

      <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
        Streamline your workflow, collaborate with your team, and deliver projects faster with our intuitive
        productivity platform.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
        <Button
          size="lg"
          className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white font-semibold px-8 border-0"
        >
          Get Started
        </Button>

        <Button
          size="lg"
          variant="outline"
          className="border-2 border-gray-700 text-white hover:bg-gray-900 hover:text-white font-semibold px-8 bg-transparent"
        >
          Watch Demo
        </Button>
      </div>
    </div>
  )
}
