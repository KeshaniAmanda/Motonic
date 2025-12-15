import breadcrumb from "../assets/images/breadcrumb.jpg";
const services = [
  {
    title: "Engine Repair",
    desc: "There are many variations of passages of Lorem Ipsum available,but the majority have",
    color: "bg-orange-500",
  },
  {
    title: "Tires Replacement",
    desc: "There are many variations of passages of Lorem Ipsum available, but the majority have",
    color: "bg-green-500",
  },
  {
    title: "Transmission",
    desc: "There are many variations of passages of Lorem Ipsum available, but the majority have",
    color: "bg-purple-500",
  },
];
{/* 🔶 Top Banner Section */}
      <div
        className="relative w-full h-72 md:h-80 bg-cover bg-center"
        style={{ backgroundImage: `url(${breadcrumb})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 flex flex-col justify-center items-center h-full text-white">
          <h1 className="text-4xl font-bold">Our Services</h1>

          <div className="flex items-center gap-2 mt-2">
            <span className="text-gray-200">Home</span>
            <span>/</span>
            <span className="text-orange-500 font-semibold">Services</span>
          </div>
        </div>
      </div>
// SVG Gear Icon Component
const GearIcon = () => (
  <svg
    width="30"
    height="30"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#ffffff"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a0.5 0.5 0 0 1-.35.85h-2.1a0.5 0.5 0 0 0-.46.3l-.4 1.2a0.5 0.5 0 0 1-.48.34h-1.8a0.5 0.5 0 0 1-.48-.34l-.4-1.2a0.5 0.5 0 0 0-.46-.3H8.1a0.5 0.5 0 0 0-.46.3l-.4 1.2A0.5 0.5 0 0 1 6.7 20H4.9a0.5 0.5 0 0 1-.35-.85l.06-.06A1.65 1.65 0 0 0 4.9 17.7l-1.2-.4a0.5 0.5 0 0 1-.34-.48V14.2c0-.2.12-.38.3-.46l1.2-.4c.1-.04.2-.12.26-.22.1-.17.14-.36.1-.55L4.6 10.5a0.5 0.5 0 0 1 .35-.85h2.1c.2 0 .38-.12.46-.3l.4-1.2A0.5 0.5 0 0 1 9.6 6h1.8c.2 0 .38.12.46.3l.4 1.2c.07.18.22.32.41.38l1.2.4c.19.06.36.17.49.33.07.08.15.15.26.2l1.2.4c.19.06.32.2.39.38l.4 1.2c.08.18.26.3.46.3h2.1a0.5 0.5 0 0 1 .35.85l-1.2.4c-.12.34-.06.73.18 1.02z" />
  </svg>
);

const Services = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        {services.map((item, index) => (
          <div
            key={index}
            className="bg-white p-10 rounded-xl shadow-md text-center hover:shadow-xl transition"
          >
            {/* ICON CIRCLE */}
            <div
              className={`w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center ${item.color}`}
            >
              <GearIcon />
            </div>

            <h3 className="text-xl font-bold mb-4">{item.title}</h3>

            <p className="text-gray-600 text-sm leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;


