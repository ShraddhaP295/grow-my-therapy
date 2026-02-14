const services = [
  {
    title: "Anxiety Therapy",
    desc: "Evidence-based therapy to manage anxiety, stress, and overwhelming thoughts."
  },
  {
    title: "Trauma & PTSD",
    desc: "Trauma-informed care to help you safely process and heal from past experiences."
  },
  {
    title: "Relationship Counseling",
    desc: "Support for communication, emotional connection, and healthy boundaries."
  },
]

export default function Services() {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <h2 className="font-heading text-3xl text-center mb-12">
        Services
      </h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {services.map((item, index) => (
          <div key={index} className="p-6 bg-white rounded-lg shadow">
            <h3 className="font-heading text-xl mb-3">{item.title}</h3>
            <p className="text-gray-600">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
