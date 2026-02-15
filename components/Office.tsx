export default function Office() {
  return (
    <section className="py-20 px-6 bg-secondary text-black">
      <h2 className="font-heading text-3xl text-center mb-6">
        A Calm Space for Healing
      </h2>
      <p className="max-w-3xl mx-auto text-center mb-10">
        Dr. Maya Reynolds offers in-person and hybrid sessions in a private,
        comfortable office designed to help clients feel safe and supported.
      </p>

     <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mt-10">
  <img src="/images/office1.jpg"  className="rounded-lg shadow-lg" alt="Therapy Office 1" />
  <img src="/images/office2.jpg" className="rounded-lg shadow-lg" alt="Therapy Office 2"/>
  <img src="/images/office3.jpg" className="rounded-lg shadow-lg" alt="Therapy Office 3"/>
</div>

     

    </section>
  )
}
