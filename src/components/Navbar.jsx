import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="min-h-[80vh]">
      {/* Hero */}
      <section className="grid gap-10 lg:grid-cols-2 items-center">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Your health, simplified
          </p>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            BeatCare <span className="text-blue-600">Clinic</span>
          </h1>

          <p className="mt-4 text-lg leading-7 text-gray-600 max-w-xl">
            Book appointments, explore services, and manage your schedule in one
            clean and modern experience.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/services"
              className="rounded-xl bg-blue-600 px-5 py-3 text-white font-semibold shadow-sm hover:bg-blue-700 transition"
            >
              Explore Services
            </Link>

            <Link
              to="/login"
              className="rounded-xl border border-gray-200 px-5 py-3 font-semibold text-gray-900 hover:bg-gray-50 transition"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="rounded-xl border border-gray-200 px-5 py-3 font-semibold text-gray-900 hover:bg-gray-50 transition"
            >
              Register
            </Link>
          </div>

          {/* Mini stats */}
          <div className="mt-8 grid grid-cols-3 gap-3 max-w-md">
            <Stat label="Doctors" value="12+" />
            <Stat label="Services" value="30+" />
            <Stat label="Happy Patients" value="2K+" />
          </div>
        </div>

        {/* Right card */}
        <div className="rounded-3xl border bg-white p-6 shadow-sm">
          <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-white p-6">
            <h2 className="text-xl font-bold text-gray-900">
              Quick booking preview
            </h2>
            <p className="mt-1 text-gray-600">
              (This is just a preview — real booking is in the Booking page)
            </p>

            <div className="mt-6 grid gap-3">
              <div className="rounded-2xl border bg-white p-4">
                <p className="text-sm text-gray-500">Service</p>
                <p className="font-semibold text-gray-900">Cardiology Checkup</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border bg-white p-4">
                  <p className="text-sm text-gray-500">Date</p>
                  <p className="font-semibold text-gray-900">Next Monday</p>
                </div>
                <div className="rounded-2xl border bg-white p-4">
                  <p className="text-sm text-gray-500">Time</p>
                  <p className="font-semibold text-gray-900">10:30 AM</p>
                </div>
              </div>

              <Link
                to="/booking"
                className="mt-2 inline-flex items-center justify-center rounded-2xl bg-gray-900 px-5 py-3 font-semibold text-white hover:bg-black transition"
              >
                Go to Booking
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mt-14">
        <h2 className="text-2xl font-extrabold text-gray-900">
          Why BeatCare?
        </h2>
        <p className="mt-2 text-gray-600">
          Simple flow, clean design, and organized pages — perfect for a final
          project.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            title="Fast Booking"
            desc="Pick a service, choose a date, and confirm in seconds."
          />
          <FeatureCard
            title="Manage Appointments"
            desc="View, filter, and cancel appointments easily."
          />
          <FeatureCard
            title="Admin Dashboard"
            desc="Simple management view with lists and controls."
          />
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl border bg-white p-4 text-center">
      <div className="text-2xl font-extrabold text-gray-900">{value}</div>
      <div className="mt-1 text-sm text-gray-500">{label}</div>
    </div>
  );
}

function FeatureCard({ title, desc }) {
  return (
    <div className="rounded-3xl border bg-white p-6 shadow-sm hover:shadow-md transition">
      <h3 className="text-lg font-bold text-gray-900">{title}</h3>
      <p className="mt-2 text-gray-600">{desc}</p>
    </div>
  );
}
