import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";

export default function Landing() {
  const navigate = useNavigate();

  const handleBook = () => {
    const user = JSON.parse(localStorage.getItem("beatcare_user") || "null");
    if (user) navigate("/services");
    else navigate("/login", { state: { from: "/services" } });
  };

  return (
    <AuthLayout>

      {/* خلفية كاملة */}
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/bg Landing.png')" }}
      />

      {/* طبقة تغميق مثل الصورة */}
      <div className="absolute inset-0 -z-10 bg-black/65" />

      {/* المحتوى */}
      <div className="mx-auto w-full max-w-3xl text-center text-white px-6">

        {/* العنوان */}
        <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight
                       drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)]">
          Feel the <span className="text-sky-400">Beat</span>
          <br />
          of Your <span className="text-sky-400">Grooming!</span>
        </h1>

        {/* الوصف */}
        <p className="mt-5 text-lg text-white/85
                      drop-shadow-[0_8px_20px_rgba(0,0,0,0.7)]">
          Premium Care &amp; Style Services for the Modern Man.
        </p>

        {/* زر واحد فقط */}
        <div className="mt-10 flex justify-center">
          <button
            onClick={handleBook}
            className="rounded-xl bg-gradient-to-b from-sky-400 to-sky-700
                       px-10 py-3 text-lg font-semibold
                       shadow-xl shadow-black/40
                       hover:from-sky-300 hover:to-sky-700
                       transition"
          >
            Book an Appointment
          </button>
        </div>

      </div>

    </AuthLayout>
  );
}