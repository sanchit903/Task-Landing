import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Quote } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Product Manager at TechCorp",
      quote:
        "This productivity app has transformed how our team collaborates. We've seen a 40% increase in project completion rates.",
      avatar: "/professional-woman-diverse.png",
      initials: "SJ",
    },
    {
      name: "Michael Chen",
      role: "CEO at StartupHub",
      quote:
        "The best investment we've made for our company. The intuitive interface means zero training time for new team members.",
      avatar: "/professional-man.jpg",
      initials: "MC",
    },
    {
      name: "Emily Rodriguez",
      role: "Team Lead at DesignStudio",
      quote:
        "Finally, a tool that actually makes project management easier. Our team productivity has never been better.",
      avatar: "/professional-woman-smiling.png",
      initials: "ER",
    },
  ]

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">Trusted by Teams</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="bg-zinc-900 border border-zinc-800 rounded-lg p-8 relative">
            <Quote className="w-8 h-8 text-purple-500 mb-6 opacity-50" />

            <p className="text-gray-300 leading-relaxed mb-8 italic">"{testimonial.quote}"</p>

            <div className="flex items-center gap-4">
              <Avatar className="w-12 h-12">
                <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                <AvatarFallback className="bg-purple-600 text-white font-semibold">
                  {testimonial.initials}
                </AvatarFallback>
              </Avatar>

              <div>
                <h4 className="text-white font-bold">{testimonial.name}</h4>
                <p className="text-gray-400 text-sm">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
