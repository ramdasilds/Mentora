import { useNavigate } from "react-router-dom";

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "",
    features: [
      "Community Access",
      "Learning Resources",
      "Basic Guidance",
    ],
  },
  {
    name: "Pro",
    price: "₹499",
    period: "/ Month",
    features: [
      "1-to-1 Mentor",
      "Progress Tracking",
      "Chat Support",
    ],
  },
  {
    name: "Premium",
    price: "₹999",
    period: "/ Month",
    features: [
      "Unlimited Sessions",
      "Interview Preparation",
      "Placement Support",
    ],
  },
];

function Pricing() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/register");
  };

  return (
    <section className="py-14 sm:py-18 md:py-24 bg-gray-50">

      {/* =========================
          HEADING
      ========================== */}

      <div className="text-center px-4">

        <span className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
          Plans & Pricing
        </span>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-gray-900">
          Choose Your Plan
        </h2>

        <p className="text-gray-500 mt-3 sm:mt-5 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
          Choose the plan that fits your learning and career goals.
        </p>

      </div>

      {/* =========================
          PRICING CARDS
      ========================== */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 sm:mt-14 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">

        {plans.map((plan) => (

          <div
            key={plan.name}
            className={`relative bg-white rounded-2xl shadow-lg p-6 sm:p-7 md:p-8 text-center transition duration-300 hover:shadow-2xl hover:-translate-y-2 ${
              plan.name === "Pro"
                ? "border-2 border-blue-600"
                : "border border-gray-100"
            }`}
          >

            {/* PRO BADGE */}

            {plan.name === "Pro" && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-bold shadow">
                  Most Popular
                </span>
              </div>
            )}

            {/* PLAN NAME */}

            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
              {plan.name}
            </h3>

            {/* PRICE */}

            <div className="flex items-baseline justify-center mt-5 sm:mt-6">

              <span className="text-4xl sm:text-5xl font-bold text-blue-600">
                {plan.price}
              </span>

              {plan.period && (
                <span className="text-gray-500 ml-2 text-sm sm:text-base">
                  {plan.period}
                </span>
              )}

            </div>

            {/* FEATURES */}

            <div className="mt-7 sm:mt-8 space-y-4 text-left">

              {plan.features.map((feature) => (

                <div
                  key={feature}
                  className="flex items-center gap-3"
                >

                  <span className="flex-shrink-0 w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm">
                    ✓
                  </span>

                  <p className="text-gray-600 text-sm sm:text-base">
                    {feature}
                  </p>

                </div>

              ))}

            </div>

            {/* BUTTON */}

            <button
              onClick={handleGetStarted}
              className={`mt-8 w-full px-6 py-3 rounded-xl font-semibold transition duration-300 ${
                plan.name === "Pro"
                  ? "bg-blue-600 text-white hover:bg-blue-700 shadow-md"
                  : "bg-gray-900 text-white hover:bg-gray-800"
              }`}
            >
              Get Started
            </button>

          </div>

        ))}

      </div>

      {/* BOTTOM TEXT */}

      <p className="text-center text-gray-500 text-sm mt-8 px-4">
        Start your journey with Mentorazone today 🚀
      </p>

    </section>
  );
}

export default Pricing;