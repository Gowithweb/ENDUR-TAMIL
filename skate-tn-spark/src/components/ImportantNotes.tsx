import { Card } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

const ImportantNotes = () => {
  const notes = [
    {
      icon: "🇮🇳",
      title: "National Qualification",
      description: "Winners advance to Endurance National Challenge",
    },
    {
      icon: "🏅",
      title: "Top 5 Qualify",
      description: "Only first 5 skaters per category qualify for Nationals",
    },
    {
      icon: "🎯",
      title: "Event Participation",
      description: "Each player can participate in maximum 3 events",
    },
    {
      icon: "📅",
      title: "Registration Deadline",
      description: "Last date: 1st December 2025 at 6:00 PM IST",
    },
  ];

  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full text-accent font-semibold mb-4">
            <AlertCircle size={20} />
            <span>Important Information</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            Things to Remember
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {notes.map((note, index) => (
            <Card
              key={index}
              className="p-6 border-2 hover:border-primary transition-all duration-300 hover:shadow-card animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-5xl mb-4">{note.icon}</div>
              <h3 className="text-xl font-bold mb-2">{note.title}</h3>
              <p className="text-muted-foreground">{note.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImportantNotes;
