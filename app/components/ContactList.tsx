export default function ContactList() {
  const contacts = {
    "Healthcare Providers": [
      { name: "City Heart Hospital", phone: "+91-9876543210" },
      { name: "Metro Cardio Clinic", phone: "+91-9123456789" },
    ],
    "Wellness Centers": [
      { name: "Green Wellness Center", phone: "+91-9988776655" },
      { name: "Holistic Health Zone", phone: "+91-8877665544" },
    ],
    "Nearby Yoga Centers": [
      { name: "Sunrise Yoga Studio", phone: "+91-7766554433" },
      { name: "Peace Yoga Academy", phone: "+91-6655443322" },
    ],
    "Specialist Dietitians": [
      { name: "Dr. Anjali Mehta", phone: "+91-5544332211" },
      { name: "Nutrition Plus Clinic", phone: "+91-4433221100" },
    ],
  };

  return (
    <section className="max-w-3xl mx-auto bg-white p-6 rounded shadow my-6">
      <h2 className="text-2xl font-bold text-red-600 mb-6">Contact Details</h2>
      {Object.entries(contacts).map(([category, entries]) => (
        <div key={category} className="mb-6">
          <h3 className="text-xl font-semibold mb-3">{category}</h3>
          <ul className="list-disc ml-6 space-y-1">
            {entries.map(({ name, phone }) => (
              <li
                key={phone}
                className="flex flex-col sm:flex-row sm:justify-between sm:items-center"
              >
                <span>{name}</span>
                <a
                  href={`tel:${phone}`}
                  className="text-red-600 hover:text-red-800 font-medium"
                >
                  {phone}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
