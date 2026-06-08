import Navbar from "@/components/layout/Navbar";
import Link from "next/link";

const tutorials = [
  {
    title: "Getting Started with PID Controllers",
    description: "Learn the fundamentals of PID control loops and how to tune them for your application.",
    tag: "Beginner",
    tagColor: "bg-green-100 text-green-700",
  },
  {
    title: "Arduino + SSRelay: AC Load Control",
    description: "Control high-voltage AC appliances safely using a solid-state relay and Arduino.",
    tag: "Intermediate",
    tagColor: "bg-yellow-100 text-yellow-700",
  },
  {
    title: "MQTT with ESP32 for IoT Dashboards",
    description: "Stream sensor data over MQTT and visualise it in real-time with Node-RED.",
    tag: "Intermediate",
    tagColor: "bg-yellow-100 text-yellow-700",
  },
  {
    title: "Building a 4-20 mA Current Loop Transmitter",
    description: "Understand the industrial 4-20 mA standard and build a simple transmitter from scratch.",
    tag: "Advanced",
    tagColor: "bg-red-100 text-red-700",
  },
];

export default function TutorialsPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Tutorials</h1>
        <p className="text-gray-500 mb-10">
          Step-by-step guides for engineers and makers.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {tutorials.map((t) => (
            <div key={t.title} className="card hover:shadow-md transition">
              <span className={`badge ${t.tagColor} mb-3`}>{t.tag}</span>
              <h2 className="font-semibold text-gray-900 text-lg mb-2">{t.title}</h2>
              <p className="text-sm text-gray-500">{t.description}</p>
              <Link
                href="#"
                className="inline-block mt-4 text-sm text-brand-600 font-medium hover:underline"
              >
                Read more →
              </Link>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
