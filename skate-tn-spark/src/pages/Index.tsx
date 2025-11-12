import Hero from "@/components/Hero";
import Statistics from "@/components/Statistics";
import RegistrationForm from "@/components/RegistrationForm";
import ImportantNotes from "@/components/ImportantNotes";
import Footer from "@/components/Footer";
import FloatingSocial from "@/components/FloatingSocial";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Statistics />
      <RegistrationForm />
      <ImportantNotes />
      <Footer />
      <FloatingSocial />
    </div>
  );
};

export default Index;
