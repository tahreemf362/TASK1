

"use client";

function Hero() {
  return (
    <section className="relative w-full h-screen flex items-center justify-start">
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        src="/hero-video.mp4"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/hero-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="absolute top-0 left-0 w-full h-full bg-black/40"></div>
      <div className="relative z-10 flex flex-col items-start justify-center h-full px-12 text-white" style={{maxWidth: '600px'}}>
        <h1 className="text-5xl font-bold mb-2 text-left">Revolutionizing Health Benefits</h1>
        <p className="text-base font-medium mb-4 text-left text-gray-200" style={{maxWidth: '500px'}}>
          EHP delivers next-gen preventive care through smart technology, real-time health insights, and seamless access to proactive support.
        </p>
        <p className="text-lg mb-6 text-left">
          Discover how our platform can improve your health and well-being.
        </p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium">
          Learn More
        </button>
      </div>
    </section>
  );
}

function IntroSection() {
  return (
    <section className="py-16 px-6 text-center">
      <h2 className="text-3xl font-bold mb-4">
        DHP leads in reshaping health benefits with its preventive services
      </h2>
      <p className="text-gray-600 max-w-3xl mx-auto">
        Discover how DHP can change your life for the better.
      </p>
    </section>
  );
}

function StepsSection() {
  const steps = [
    { title: "Step 1", desc: "Sign up easily with our guided form." },
    { title: "Step 2", desc: "Meet your virtual care doctor online." },
    { title: "Step 3", desc: "Access your personalized care dashboard." }
  ];
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 py-12">
      {steps.map((item, idx) => (
        <div key={idx} className="bg-blue-50 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
          <p>{item.desc}</p>
        </div>
      ))}
    </section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    "Amazing support!",
    "Life changing service.",
    "Very easy to use."
  ];
  return (
    <section className="bg-gray-50 py-16 px-6 text-center">
      <h2 className="text-3xl font-bold mb-8">What our users say</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((text, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow">
            <p className="italic">"{text}"</p>
            <span className="block mt-4 text-sm text-gray-500">
              — User {idx + 1}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="py-16 px-6">
      <h2 className="text-3xl font-bold mb-8 text-center">
        Preventive Care Services
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 border rounded-xl shadow">
          <h3 className="text-xl font-semibold mb-2">Virtual Care</h3>
          <p>
            Connect with doctors anytime through our digital care system.
          </p>
        </div>
        <div className="p-6 border rounded-xl shadow">
          <h3 className="text-xl font-semibold mb-2">Risk Planning</h3>
          <p>
            Personalized care plans based on your health profile.
          </p>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const faqs = [
    "What is DHP?",
    "How do I sign up?",
    "Is it available 24/7?",
    "How do I connect with my doctor?",
    "Does it support insurance?"
  ];
  return (
    <section className="bg-gray-50 py-16 px-6">
      <h2 className="text-3xl font-bold mb-8 text-center">
        Frequently Asked Questions
      </h2>
      <div className="space-y-4 max-w-2xl mx-auto">
        {faqs.map((q, idx) => (
          <details key={idx} className="border rounded-lg p-4">
            <summary className="cursor-pointer font-semibold">{q}</summary>
            <p className="mt-2 text-gray-600">
              This is a sample answer for: {q}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-blue-600 text-white py-8 text-center">
      <h2 className="text-2xl font-bold mb-4">Ready To Enroll?</h2>
      <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100">
        Enroll Now
      </button>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="bg-white text-gray-800">
      <nav className="w-full flex justify-between items-center px-8 py-4 bg-transparent absolute top-0 left-0 z-20">
        <div className="flex items-center space-x-3">
          <img src="/next.svg" alt="Logo" className="h-8 w-8" />
          <span className="text-xl font-bold text-blue-600">Digital Health Platform</span>
        </div>
        <ul className="flex space-x-8 text-lg font-medium">
          <li>
            <a href="#about" className="hover:text-blue-600 transition-colors">About Us</a>
          </li>
          <li>
            <a href="#how-it-works" className="hover:text-blue-600 transition-colors">How It Works</a>
          </li>
        </ul>
      </nav>
      <Hero />
      <section id="about">
        <IntroSection />
      </section>
      <section id="how-it-works">
        <StepsSection />
      </section>
      <TestimonialsSection />
      <ServicesSection />
      <FAQSection />
      <Footer />
    </main>
  );
}

