// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the page.tsx file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={16}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }


// import React from "react";

// export default function HomePage() {
//   return (
//     <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-8">
//       <h1 className="text-5xl font-bold text-blue-600 mb-6">
//         Welcome to NextFull Demo!
//       </h1>

//       <p className="text-lg text-gray-700 mb-6 text-center max-w-xl">
//         This is your starting point for building awesome apps with Next.js 13 and
//         TypeScript. Edit <code>app/page.tsx</code> to get started.
//       </p>

//       <div className="flex gap-4">
//         <a
//           href="https://nextjs.org/docs"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
//         >
//           Next.js Docs
//         </a>
//         <a
//           href="https://vercel.com/new"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="px-6 py-3 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition"
//         >
//           Deploy on Vercel
//         </a>
//       </div>

//       <footer className="mt-12 text-gray-500 text-sm">
//         Made with ❤️ by Your Name
//       </footer>
//     </main>
//   );
// }

// "use client";

// import React, { useState } from "react";

// export default function HomePage() {
//   const [darkMode, setDarkMode] = useState(false);

//   return (
//     <div className={darkMode ? "dark" : ""}>
//       <main className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
//         {/* Navbar */}
//         <nav className="flex justify-between items-center px-8 py-4 bg-white dark:bg-gray-800 shadow">
//           <h1 className="text-2xl font-bold text-blue-600">NextFull Demo</h1>
//           <button
//             onClick={() => setDarkMode(!darkMode)}
//             className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded"
//           >
//             {darkMode ? "Light Mode" : "Dark Mode"}
//           </button>
//         </nav>

//         {/* Hero Section */}
//         <section className="text-center py-20 px-4">
//           <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
//             Build Amazing Apps with Next.js
//           </h2>
//           <p className="text-gray-700 dark:text-gray-300 max-w-xl mx-auto mb-6">
//             This is a demo starter page using Next.js 13, TypeScript, and Tailwind CSS. 
//             You can edit this file to customize your app.
//           </p>
//           <a
//             href="https://nextjs.org/docs"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
//           >
//             Learn Next.js
//           </a>
//         </section>

//         {/* Feature Cards */}
//         <section className="px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
//           {[
//             {
//               title: "Fast & Modern",
//               description: "Next.js gives you fast, optimized builds with the latest React features.",
//             },
//             {
//               title: "TypeScript Ready",
//               description: "Built-in TypeScript support for safer and scalable apps.",
//             },
//             {
//               title: "Deploy Anywhere",
//               description: "Easily deploy to Vercel or any hosting platform with zero config.",
//             },
//           ].map((feature, i) => (
//             <div
//               key={i}
//               className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition"
//             >
//               <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
//                 {feature.title}
//               </h3>
//               <p className="text-gray-700 dark:text-gray-300">{feature.description}</p>
//             </div>
//           ))}
//         </section>

//         {/* Footer */}
//         <footer className="text-center py-6 text-gray-500 dark:text-gray-400">
//           Made with ❤️ by Mohammed Hassen
//         </footer>
//       </main>
//     </div>
//   );
// }


// import Hero from "../components/Hero";
// import Features from "../components/Features";
// import Footer from "../components/Footer";

// export default function HomePage() {
//   return (
//     <>
//       <Hero />
//       <Features />
//       <Footer />
//     </>
//   );
// }


"use client";

import React from "react";

export default function HomePage() {
  const features = [
    {
      title: "Fast Performance",
      description:
        "Next.js provides optimized builds for maximum speed, delivering a smooth user experience.",
    },
    {
      title: "SEO Friendly",
      description:
        "Server-side rendering and static site generation improve your search engine rankings.",
    },
    {
      title: "Scalable Architecture",
      description:
        "Easily scale your application with file-based routing and API routes.",
    },
  ];

  const pricingPlans = [
    { name: "Basic", price: "$9/month", benefits: ["1 Project", "Basic Support"] },
    { name: "Pro", price: "$29/month", benefits: ["10 Projects", "Priority Support"] },
    { name: "Enterprise", price: "$99/month", benefits: ["Unlimited Projects", "Dedicated Support"] },
  ];

  const faqs = [
    {
      question: "Can I use Next.js for e-commerce?",
      answer: "Absolutely! Next.js is perfect for modern, scalable e-commerce sites.",
    },
    {
      question: "Does this template include Tailwind CSS?",
      answer: "Yes! Tailwind CSS is fully configured for styling this page.",
    },
    {
      question: "Is it mobile responsive?",
      answer: "Yes! All sections are responsive out-of-the-box using Tailwind grids and flex.",
    },
  ];

  const testimonials = [
    {
      name: "Alice",
      role: "Web Developer",
      message: "This Next.js template saved me so much time. It’s clean and easy to customize!",
    },
    {
      name: "Bob",
      role: "Product Manager",
      message: "I love the dark mode toggle and responsive design. Perfect base for our app.",
    },
    {
      name: "Charlie",
      role: "Designer",
      message: "The layout and components are professional-looking. Highly recommend!",
    },
  ];

  return (
    <div className="text-gray-900 dark:text-gray-100">
      {/* Hero Section */}
      <section className="bg-blue-50 dark:bg-gray-800 py-24 px-6 text-center">
        <h1 className="text-5xl font-bold mb-4">Build Professional Apps with Next.js</h1>
        <p className="text-lg mb-6 max-w-2xl mx-auto">
          This starter page includes hero, features, pricing, testimonials, FAQ, and footer sections.
        </p>
        <button className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
          Get Started
        </button>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-700 dark:text-gray-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-6 bg-gray-50 dark:bg-gray-800">
        <h2 className="text-4xl font-bold text-center mb-12">Pricing</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow hover:shadow-lg transition flex flex-col"
            >
              <h3 className="text-2xl font-semibold mb-2">{plan.name}</h3>
              <p className="text-xl font-bold mb-4">{plan.price}</p>
              <ul className="mb-4 flex-1">
                {plan.benefits.map((benefit, j) => (
                  <li key={j} className="text-gray-700 dark:text-gray-300 mb-1">
                    • {benefit}
                  </li>
                ))}
              </ul>
              <button className="mt-auto px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">Testimonials</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testi, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow hover:shadow-lg transition"
            >
              <p className="mb-4 italic">"{testi.message}"</p>
              <p className="font-semibold">{testi.name}</p>
              <p className="text-gray-500 dark:text-gray-400">{testi.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 bg-gray-50 dark:bg-gray-800">
        <h2 className="text-4xl font-bold text-center mb-12">FAQs</h2>
        <div className="max-w-3xl mx-auto space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="font-semibold mb-2">{faq.question}</h3>
              <p className="text-gray-700 dark:text-gray-300">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-gray-200 dark:bg-gray-900 text-center">
        <p className="text-gray-700 dark:text-gray-300">
          © 2026 NextFull Starter. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
