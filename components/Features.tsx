export default function Features() {
  const features = [
    {
      title: "Fast & Modern",
      description: "Next.js provides optimized builds with latest React features.",
    },
    {
      title: "TypeScript Ready",
      description: "Built-in TypeScript support for scalable and safe apps.",
    },
    {
      title: "Deploy Anywhere",
      description: "Deploy easily to Vercel or any hosting platform.",
    },
  ];

  return (
    <section className="px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
      {features.map((feature, i) => (
        <div
          key={i}
          className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition"
        >
          <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
            {feature.title}
          </h3>
          <p className="text-gray-700 dark:text-gray-300">{feature.description}</p>
        </div>
      ))}
    </section>
  );
}
