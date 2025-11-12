import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Checkbox } from "@/components/ui/checkbox";

// ---------- Static Data ----------
const tamilNaduDistricts = [
  "Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri",
  "Dindigul", "Erode", "Kallakurichi", "Kancheepuram", "Kanyakumari", "Karur",
  "Krishnagiri", "Madurai", "Mayiladuthurai", "Nagapattinam", "Namakkal", "Nilgiris",
  "Perambalur", "Pudukkottai", "Ramanathapuram", "Ranipet", "Salem", "Sivagangai",
  "Tenkasi", "Thanjavur", "Theni", "Thoothukudi", "Tiruchirappalli", "Tirunelveli",
  "Tirupathur", "Tiruppur", "Tiruvallur", "Tiruvannamalai", "Tiruvarur", "Vellore",
  "Viluppuram", "Virudhunagar"
];

const skateTypes = [
  "Quad",
  "Recreational Inline (84mm Below)",
  "Recreational Inline (84mm Above)",
  "Professional Inline"
];

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

// ---------- Helper for Age & Events ----------
const getAgeGroup = (dob: string) => {
  const birthYear = new Date(dob).getFullYear();
  if (birthYear === 2020) return { group: "U/5", events: ["0.20 Sec", "0.30 Sec", "1.00 Min"] };
  if (birthYear === 2019) return { group: "U/6", events: ["0.20 Sec", "0.30 Sec", "1.00 Min"] };
  if (birthYear === 2018) return { group: "U/7", events: ["0.20 Sec", "0.30 Sec", "1.00 Min"] };
  if (birthYear === 2017) return { group: "U/8", events: ["0.20 Sec", "1.00 Min", "02.30 Min Road"] };
  if (birthYear >= 2015 && birthYear <= 2016) return { group: "U/10", events: ["0.20 Sec", "1.00 Min", "02.30 Min Road"] };
  if (birthYear >= 2013 && birthYear <= 2014) return { group: "U/12", events: ["0.20 Sec", "1.00 Min", "05.00 Min Road"] };
  if (birthYear >= 2011 && birthYear <= 2012) return { group: "U/14", events: ["0.20 Sec", "5.00 Min", "15.00 Min Road"] };
  if (birthYear >= 2009 && birthYear <= 2010) return { group: "U/16", events: ["0.20 Sec", "5.00 Min", "20.00 Min Road"] };
  if (birthYear >= 2006 && birthYear <= 2008) return { group: "U/19", events: ["0.20 Sec", "5.00 Min", "20.00 Min Road"] };
  if (birthYear <= 2005) return { group: "Above 19", events: ["0.20 Sec", "5.00 Min", "20.00 Min Road"] };
  return { group: "", events: [] };
};

// ---------- Validation Schema ----------
const formSchema = z.object({
  playerName: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Invalid email address").max(255),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Invalid phone number"),
  dob: z.string().min(1, "Date of birth is required"),
  gender: z.enum(["Male", "Female", "Other"]),
  skatingType: z.string().min(1, "Skating type is required"),
  district: z.string().min(1, "District is required"),
  bloodGroup: z.string().min(1, "Blood group is required"),
  chestNumber: z.string().min(1, "Chest number is required"),
  skateType: z.string().min(1, "Skate type is required"),
  selectedEvents: z.array(z.string()).min(1, "Select at least 1 event").max(3, "Maximum 3 events allowed"),
  aadharNumber: z.string().regex(/^\d{12}$/, "Aadhar must be 12 digits"),
  coachName: z.string().min(2, "Coach name is required").max(100),
  coachContact: z.string().regex(/^[6-9]\d{9}$/, "Invalid coach contact"),
  coachEmail: z.string().email("Invalid email").optional().or(z.literal("")),
});

type FormData = z.infer<typeof formSchema>;

// ---------- Component ----------
const RegistrationForm = () => {
  const [availableEvents, setAvailableEvents] = useState<string[]>([]);
  const [ageGroup, setAgeGroup] = useState("");
  const [calculatedAge, setCalculatedAge] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(formSchema) });

  const dob = watch("dob");
  const selectedEvents = watch("selectedEvents") || [];

  const handleDobChange = (date: string) => {
    setValue("dob", date);
    const birthDate = new Date(date);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    setCalculatedAge(age.toString());

    const ageData = getAgeGroup(date);
    setAgeGroup(ageData.group);
    setAvailableEvents(ageData.events);
    setValue("selectedEvents", []);
  };

  const handleEventToggle = (event: string) => {
    const current = selectedEvents || [];
    if (current.includes(event)) {
      setValue("selectedEvents", current.filter(e => e !== event));
    } else if (current.length < 3) {
      setValue("selectedEvents", [...current, event]);
    } else {
      toast.error("Maximum 3 events allowed");
    }
  };

  // const onSubmit = (data: FormData) => {
  //   console.log("✅ Form submitted:", data);
  //   toast.success("Registration submitted successfully! 🎉");
  // };

const [submitText, setSubmitText] = useState("Submit Registration");

const whatsappRedirection = (data: FormData) => {
  setSubmitText("Redirecting...");

  const waUrlNumber = "919014179714";

  // Convert object to a readable text format
  const message = Object.entries(data)
    .map(([key, value]) => {
      // Handle arrays (like selectedEvents)
      const formattedValue = Array.isArray(value)
        ? value.join(", ")
        : value;
      // Capitalize key and add label
      const label =
        key
          .replace(/([A-Z])/g, " $1") // split camelCase
          .replace(/^./, (str) => str.toUpperCase()); // capitalize first letter
      return `${label}: ${formattedValue}`;
    })
    .join("\n"); // newline between fields

  // Encode message for URL
  const encodedMessage = encodeURIComponent(message);

  // Construct WhatsApp URL
  const waUrl = `https://wa.me/${waUrlNumber}?text=${encodedMessage}`;
  
  

  console.log(waUrl);
  window.open(waUrl, "_blank"); 
  setSubmitText("Submit Registration");
};




const onSubmit = async (data: FormData) => {
  setSubmitText("Submitting...");
  try {
    const response = await fetch("https://endur-tamil-1d1n.vercel.app/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    if (response.ok) {
      toast.success("Registration submitted successfully! 🎉");
      whatsappRedirection(data);
    } else {
      toast.error(result.message || "Something went wrong");
      setSubmitText("Submit Registration");
    }
  } catch (err) {
    console.error(err);
    toast.error("Server error while submitting registration");
    setSubmitText("Submit Registration");
  }
};


  return (
    <section id="registration" className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Registration Form</h2>
          <p className="text-lg text-muted-foreground">Complete all fields to register</p>
        </div>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Registration Details</CardTitle>
            <CardDescription>Fill all the required fields carefully</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              {/* -------- Personal Information -------- */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold mb-2">Personal Information</h3>
                <div>
                  <Label htmlFor="playerName">Player Name *</Label>
                  <Input id="playerName" {...register("playerName")} />
                  {errors.playerName && <p className="text-sm text-destructive">{errors.playerName.message}</p>}
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" type="email" {...register("email")} />
                    {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone *</Label>
                    <Input id="phone" {...register("phone")} />
                    {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="dob">Date of Birth *</Label>
                    <Input id="dob" type="date" {...register("dob")} onChange={(e) => handleDobChange(e.target.value)} />
                    {errors.dob && <p className="text-sm text-destructive">{errors.dob.message}</p>}
                  </div>
                  <div>
                    <Label>Age</Label>
                    <Input value={calculatedAge} disabled />
                  </div>
                </div>

                <div>
                  <Label>Gender *</Label>
                  <RadioGroup onValueChange={(value) => setValue("gender", value as "Male" | "Female" | "Other")}>
                    <div className="flex gap-6">
                      {["Male", "Female", "Other"].map((g) => (
                        <div key={g} className="flex items-center space-x-2">
                          <RadioGroupItem value={g} id={g} />
                          <Label htmlFor={g}>{g}</Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                  {errors.gender && <p className="text-sm text-destructive">{errors.gender.message}</p>}
                </div>
              </div>

              {/* -------- Skating & Events -------- */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold mb-2">Skating & Events</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="skatingType">Skating Type *</Label>
                    <Input id="skatingType" {...register("skatingType")} />
                    {errors.skatingType && <p className="text-sm text-destructive">{errors.skatingType.message}</p>}
                  </div>
                  <div>
                    <Label htmlFor="district">District *</Label>
                    <Select onValueChange={(v) => setValue("district", v)}>
                      <SelectTrigger><SelectValue placeholder="Select district" /></SelectTrigger>
                      <SelectContent>
                        {tamilNaduDistricts.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    {errors.district && <p className="text-sm text-destructive">{errors.district.message}</p>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>Blood Group *</Label>
                    <Select onValueChange={(v) => setValue("bloodGroup", v)}>
                      <SelectTrigger><SelectValue placeholder="Select group" /></SelectTrigger>
                      <SelectContent>
                        {bloodGroups.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    {errors.bloodGroup && <p className="text-sm text-destructive">{errors.bloodGroup.message}</p>}
                  </div>
                  <div>
                    <Label htmlFor="chestNumber">Chest Number *</Label>
                    <Input id="chestNumber" {...register("chestNumber")} />
                    {errors.chestNumber && <p className="text-sm text-destructive">{errors.chestNumber.message}</p>}
                  </div>
                </div>

                <div>
                  <Label>Skate Type *</Label>
                  <RadioGroup onValueChange={(v) => setValue("skateType", v)}>
                    <div className="space-y-2">
                      {skateTypes.map(t => (
                        <div key={t} className="flex items-center space-x-2">
                          <RadioGroupItem value={t} id={t} />
                          <Label htmlFor={t}>{t}</Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                  {errors.skateType && <p className="text-sm text-destructive">{errors.skateType.message}</p>}
                </div>

                {ageGroup && (
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="font-semibold mb-2">Age Group: <span className="text-primary">{ageGroup}</span></p>
                    <p className="text-sm text-muted-foreground mb-3">Select up to 3 events</p>
                    {availableEvents.map(event => (
                      <div key={event} className="flex items-center space-x-2">
                        <Checkbox id={event} checked={selectedEvents.includes(event)} onCheckedChange={() => handleEventToggle(event)} />
                        <Label htmlFor={event}>{event}</Label>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* -------- Documents -------- */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold mb-2">Documents</h3>
                <div>
                  <Label htmlFor="aadharNumber">Aadhar Number *</Label>
                  <Input id="aadharNumber" {...register("aadharNumber")} maxLength={12} />
                  {errors.aadharNumber && <p className="text-sm text-destructive">{errors.aadharNumber.message}</p>}
                </div>

                <div>
                  <Label htmlFor="playerPhoto">Upload Player Photo *</Label>
                  <Input id="playerPhoto" type="file" accept="image/*" />
                </div>

                <div>
                  <Label htmlFor="aadharCard">Upload Aadhar Card (PDF) *</Label>
                  <Input id="aadharCard" type="file" accept=".pdf" />
                </div>
              </div>

              {/* -------- Coach Details -------- */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold mb-2">Coach Details</h3>
                <div>
                  <Label htmlFor="coachName">Coach Name *</Label>
                  <Input id="coachName" {...register("coachName")} />
                  {errors.coachName && <p className="text-sm text-destructive">{errors.coachName.message}</p>}
                </div>
                <div>
                  <Label htmlFor="coachContact">Coach Contact *</Label>
                  <Input id="coachContact" {...register("coachContact")} />
                  {errors.coachContact && <p className="text-sm text-destructive">{errors.coachContact.message}</p>}
                </div>
                <div>
                  <Label htmlFor="coachEmail">Coach Email (Optional)</Label>
                  <Input id="coachEmail" type="email" {...register("coachEmail")} />
                </div>
              </div>

              {/* -------- Submit -------- */}
              <div className="pt-8 text-center">
                <Button type="submit" className="bg-accent hover:bg-accent/90 w-full py-4 text-lg font-semibold">
                  {submitText}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default RegistrationForm;
