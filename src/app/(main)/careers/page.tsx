import Navbar from "@/components/layout/Navbar";

const openRoles = [
  {
    title: "Full-Stack Engineer",
    type: "Remote · Full-time",
    desc: "Help build and scale our e-commerce platform. Next.js, Supabase, TypeScript.",
  },
  {
    title: "Hardware Engineer",
    type: "Dhaka · Full-time",
    desc: "Design and test IoT hardware products for our catalogue.",
  },
  {
    title: "Content & Community Manager",
    type: "Remote · Part-time",
    desc: "Grow our tutorials, social media presence, and maker community.",
  },
];

export default function CareersPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Careers at BetaPID</h1>
        <p className="text-gray-500 mb-12 max-w-2xl">
          We&apos;re a small team building the future of IoT hardware access in
          Bangladesh. If you&apos;re passionate about engineering and open-source,
          we&apos;d love to hear from you.
        </p>

        <div className="space-y-4">
          {openRoles.map((role) => (
            <div key={role.title} className="card hover:shadow-md transition">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">{role.title}</h3>
                  <p className="text-sm text-brand-600 font-medium mt-0.5">{role.type}</p>
                  <p className="text-sm text-gray-500 mt-2">{role.desc}</p>
                </div>
                <a
                  href="mailto:careers@betapid.com"
                  className="btn-primary text-sm flex-shrink-0"
                >
                  Apply
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-sm text-gray-400">
          Don&apos;t see a role for you?{" "}
          <a href="mailto:careers@betapid.com" className="text-brand-600 hover:underline">
            Send us your CV anyway.
          </a>
        </p>
      </main>
    </>
  );
}
