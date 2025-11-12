const Statistics = () => {
  const stats = [
    { number: "500+", label: "Skaters", icon: "🛼" },
    { number: "20+", label: "Districts", icon: "📍" },
    { number: "5", label: "Categories", icon: "🏆" },
    { number: "100%", label: "Certified Coaches", icon: "👨‍🏫" },
  ];

  return (
    <section className="py-20 gradient-primary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center text-white space-y-2 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-5xl mb-2">{stat.icon}</div>
              <div className="text-4xl md:text-5xl font-display font-bold">
                {stat.number}
              </div>
              <div className="text-lg font-medium opacity-90">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
