import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

// --- Form Components ---
import Flights from "../SildeComponents/Flights";
import VisaForm from "../SildeComponents/VisaFrorm";
import Hotelform from "../SildeComponents/Hotelform";
import InsurenceForm from "../SildeComponents/InsurenceForm";
import Seopage from "../SildeComponents/Seopage";
import FAQSection, { homeFaqs } from "../SildeComponents/FAQSection";
import SEO from "../Components/SEO";

// --- Icons ---
import {
  MdLocalHotel,
  MdFlight,
  MdOutlineSecurity,
  MdOutlineArticle,
} from "react-icons/md";
import {
  FaPassport,
  FaFileSignature,
  FaStar,
  FaKaaba,
  FaPlane,
  FaQuoteLeft,
  FaCheckCircle,
  FaHotel,
  FaGlobeEurope,
  FaGlobeAsia,
  FaChevronDown,
} from "react-icons/fa";
import ResponsiveImage from "../Components/ResponsiveImage";

// --- Animation Variants ---
const sectionVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeInOut",
      staggerChildren: 0.1,
    },
  },
};

const gridContainerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const gridItemVariant = {
  hidden: { opacity: 0, scale: 0.9, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20,
    },
  },
};

// --- Main Nav for Hero Section ---
const mainNavItems = [
  { name: "Hotels", icon: <MdLocalHotel /> },
  { name: "Insurance", icon: <MdOutlineSecurity /> },
  { name: "Visa", icon: <MdOutlineArticle /> },
  { name: "Flights", icon: <MdFlight /> },
];

// --- Data for Dropbox Countries ---
const dropboxCountries = [
  { name: "Malaysia", code: "my", to: "/visa/malaysia" },
  { name: "Thailand", code: "th", to: "/visa/thailand" },
  { name: "Indonesia", code: "id", to: "/visa/indonesia" },
  { name: "Vietnam", code: "vn", to: "/visa/vietnam" },
];

// --- MAIN HOME COMPONENT ---
function Home() {
  const [activeMainTab, setActiveMainTab] = useState("Visa");

  const isFormOpen = activeMainTab !== null;

  const formVariants = {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
    exit: { opacity: 0, y: 20, transition: { duration: 0.2, ease: "easeIn" } },
  };

  const handleTabClick = (tabName) => {
    if (activeMainTab === tabName) {
      setActiveMainTab(null);
    } else {
      setActiveMainTab(tabName);
    }
  };

  const renderSearchForm = () => {
    if (activeMainTab === null) return null;
    switch (activeMainTab) {
      case "Hotels":
        return <motion.div key="hotels" variants={formVariants} initial="initial" animate="animate" exit="exit"><Hotelform /></motion.div>;
      case "Flights":
        return <motion.div key="flights" variants={formVariants} initial="initial" animate="animate" exit="exit"><Flights /></motion.div>;
      case "Visa":
        return <motion.div key="visa" variants={formVariants} initial="initial" animate="animate" exit="exit"><VisaForm /></motion.div>;
      case "Insurance":
        return <motion.div key="insurance" variants={formVariants} initial="initial" animate="animate" exit="exit"><InsurenceForm /></motion.div>;
      default:
        return null;
    }
  };


  return (
    <>
      <SEO
        title="Travel Agency in Islamabad: Visa, Umrah & Flights"
        description="OS Travels & Tours in Blue Area, Islamabad: visa file processing for 50+ countries, e-visas, Umrah packages, flights, hotels and travel insurance. Call 051-2120700."
        image="/images/og-default.jpg"
        path="/"
        faqs={homeFaqs}
      />
          <div className="w-full bg-white overflow-x-hidden">
            {/* --- HERO SECTION --- */}
            <section className="w-full relative min-h-[500px] flex flex-col items-center justify-start pt-28 pb-20">

              {/* Ken Burns Effect Background - Fixed Height */}
              <motion.div
                className="absolute top-0 left-0 w-full h-[500px] overflow-hidden z-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
              >
                <ResponsiveImage name="hero-lake" alt="" priority className="w-full h-full object-cover hero-zoom" />
                {/* Premium Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-transparent" />
              </motion.div>

              <div className="w-full px-4 flex flex-col items-center z-10">
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-white mb-8 text-center tracking-tight drop-shadow-2xl"
                >
                  SEE THE WORLD<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                    FOR LESS
                  </span>
                  <span className="block mt-4 text-lg md:text-2xl font-semibold tracking-normal">
                    Travel agency in Islamabad for visas, Umrah, flights and hotels
                  </span>
                </motion.h1>

                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                  className="w-[95%] sm:w-[90%] md:w-[80%] lg:w-[75%] max-w-4xl glass-effect rounded-3xl shadow-2xl relative border border-white/20"
                >
                  {/* --- Mini Navbar - Pixel Perfect Agoda Style --- */}
                  <div className="relative z-10 bg-white/40 backdrop-blur-md shadow-sm rounded-t-3xl border-b border-white/30 overflow-hidden">
                    <div className="grid grid-cols-4 w-full">
                      {mainNavItems.map((item) => (
                        <button
                          key={item.name}
                          onClick={() => handleTabClick(item.name)}
                          className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-3 sm:py-4 cursor-pointer transition-all duration-300
                            ${activeMainTab === item.name
                              ? "bg-blue-600 text-white shadow-inner"
                              : "text-gray-800 hover:bg-white/50 hover:text-blue-700"
                            }`}
                        >
                          <span className="text-xl sm:text-2xl">{item.icon}</span>
                          <span className={`text-xs sm:text-base font-bold ${activeMainTab === item.name ? "text-white" : "text-gray-700"}`}>
                            {item.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* --- Main Form Box --- */}
                  <div className={`relative transition-all duration-300 bg-white/80 backdrop-blur-sm rounded-b-3xl ${isFormOpen ? "p-6 md:p-8" : "h-0 overflow-hidden"}`}>
                    <AnimatePresence mode="wait" initial={false}>
                      {renderSearchForm()}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>
            </section>


            {/* --- CORE SERVICES SECTION --- */}
            <motion.section
              variants={sectionVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="mt-8 md:mt-1"
            >
              <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-12">
                  <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                    Your Trusted Partner in Travel
                  </h2>
                  <p className="text-lg text-gray-600">
                    O.S. Travel & Tours is one of the leading travel agencies in Islamabad, Pakistan, trusted for reliable visa processing, travel insurance, affordable flight bookings, and fully customized international tour packages.

                    We provide professional visa consultancy for more than 50 countries, including UAE, Saudi Arabia, Malaysia, Turkey, Schengen, UK, USA, and many more. The embassy always makes the final decision.
                  </p>
                </div>
                <motion.div
                  variants={gridContainerVariant}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                  <FeatureCard
                    icon={<FaFileSignature />}
                    title="Expert Visa Consultants"
                    desc="High success rate for complex file processing (Schengen, USA, UK, Canada) and fast E-Visas."
                  />
                  <FeatureCard
                    icon={<FaStar />}
                    title="Authorized Agents"
                    desc="Official dropbox for Malaysia, Thailand, & Vietnam. ICA authorized for Singapore."
                  />
                  <FeatureCard
                    icon={<FaKaaba />}
                    title="Hajj & Umrah Packages"
                    desc="We provide all-inclusive 5-Star and Economy packages with the best hotels and transport."
                  />
                  <FeatureCard
                    icon={<FaPlane />}
                    title="Complete Travel Solution"
                    desc="From cheap flights to hotel bookings and custom tours, we handle every detail of your trip."
                  />
                </motion.div>
              </div>
            </motion.section>

            {/* --- OFFICIAL DROPBOX SECTION --- */}
            <motion.section
              variants={sectionVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="py-16 md:py-24 bg-blue-50"
            >
              <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-4">
                    Official Dropbox Services
                  </h2>
                  <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                    We are proud to be <strong>official authorized Dropbox agents</strong> for several embassies.
                    This allows us to provide the fastest, most secure, and most reliable E-Visa and sticker visa processing for these destinations.
                  </p>
                </div>
                <motion.div
                  variants={gridContainerVariant}
                  className="grid grid-cols-2 md:grid-cols-4 gap-6"
                >
                  {dropboxCountries.map((country) => (
                    <DropboxCard
                      key={country.code}
                      name={country.name}
                      code={country.code}
                      to={country.to}
                    />
                  ))}
                </motion.div>
              </div>
            </motion.section>

            {/* --- FEATURED VISA CATEGORIES SECTION --- */}
            <motion.section
              variants={sectionVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="py-16 md:py-24 bg-gray-900 text-white"
            >
              <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-12">
                  <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
                    Explore Our Visa Services
                  </h2>
                  <p className="text-lg text-gray-300">
                    We are Pakistan's leading visa consultants. We make the complex simple.
                  </p>
                </div>
                <motion.div
                  variants={gridContainerVariant}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                >
                  <VisaCategoryCard
                    title="Schengen & Global File Processing"
                    desc="Expert guidance for complex, interview-based visas to Europe, USA, UK, & Canada."
                    image="travel-planning-map"
                    alt="Planning a Europe trip on a map with a notebook and camera"
                    linkTo="/fileprocessing"
                  />
                  <VisaCategoryCard
                    title="Asia & Africa E-Visas"
                    desc="Fast, simple E-Visa processing for top destinations like Turkey, Dubai (UAE), Malaysia, & more."
                    image="japan-pagoda"
                    alt="Pagoda with Mount Fuji in the background, Japan"
                    linkTo="/visas"
                  />
                </motion.div>
              </div>
            </motion.section>

            {/* --- HAJJ & UMRAH SECTION --- */}
            <motion.section
              variants={sectionVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="py-16 md:py-24 bg-white"
            >
              <div className="max-w-7xl mx-auto px-6">
                <VisaCategoryCard
                  title="Hajj & Umrah Packages"
                  desc="Book your blessed journey with us. We offer all-inclusive 5-Star and Economy packages from Pakistan."
                  image="masjid-nabawi-madinah"
                  alt="Masjid an-Nabawi in Madinah at sunset"
                  linkTo="/haj"
                />
              </div>
            </motion.section>



            {/* --- TESTIMONIALS SECTION --- */}
            <motion.section
              variants={sectionVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="py-16 md:py-24 bg-gray-50"
            >
              <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
                  What Our Clients Say
                </h2>
                <motion.div
                  variants={gridContainerVariant}
                  className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                  <ReviewCard
                    quote="The US visa interview is stressful, but O.S. Travel prepared me perfectly. They handled my DS-160 form and all documents. My visa was approved!"
                    name="Tariq M."
                  />
                  <ReviewCard
                    quote="Alhamdulillah, our Umrah was perfect. The hotels were exactly as promised, and the transport was always on time. Highly recommend O.S. Travel."
                    name="The Ahmed Family"
                  />
                  <ReviewCard
                    quote="O.S. Travel is the best for Schengen visas. They prepared my entire file for my France trip. I was so worried, but they handled everything. Got my visa!"
                    name="Omer S."
                  />
                </motion.div>
              </div>
            </motion.section>
            {/* Added Seopage here inside the content */}
            <FAQSection />
            <Seopage />

          </div>
    </>
  );
}

// --- Reusable Sub-components ---
const FeatureCard = ({ icon, title, desc }) => (
  <motion.div
    variants={gridItemVariant}
    whileHover={{ y: -10 }}
    className="text-center p-8 rounded-2xl bg-white hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 border border-transparent hover:border-blue-50"
  >
    <div className="w-20 h-20 bg-gradient-to-br from-blue-50 to-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner">
      <span className="text-4xl drop-shadow-sm">{icon}</span>
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-600 leading-relaxed text-sm">{desc}</p>
  </motion.div>
);

const VisaCategoryCard = ({ title, desc, image, alt, linkTo }) => (
  <motion.div
    variants={gridItemVariant}
    whileHover={{ y: -5 }}
    className="relative rounded-2xl overflow-hidden shadow-2xl h-[400px] group cursor-pointer"
  >
    <ResponsiveImage name={image} alt={alt} sizes="(min-width: 1024px) 50vw, 100vw" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

    <div className="absolute inset-0 p-8 flex flex-col justify-end items-start transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
      <h3 className="text-3xl font-bold text-white mb-3 tracking-wide">{title}</h3>
      <p className="text-lg text-gray-200 mb-6 font-light">{desc}</p>

      <Link
        to={linkTo}
        className="md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold py-3 px-8 rounded-full 
                   hover:bg-white hover:text-blue-900 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0"
      >
        Explore {title}
      </Link>
    </div>
  </motion.div>
);

const ReviewCard = ({ quote, name }) => (
  <motion.div
    variants={gridItemVariant}
    className="bg-gray-50 p-6 rounded-lg shadow-lg border-l-4 border-blue-500"
  >
    <FaQuoteLeft className="text-3xl text-blue-500 mb-4" />
    <p className="text-gray-600 italic mb-6 grow">"{quote}"</p>
    <div className="flex items-center gap-2">
      <div className="flex text-yellow-400">
        <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
      </div>
      <span className="text-lg font-semibold text-gray-800">- {name}</span>
    </div>
  </motion.div>
);

const DropboxCard = ({ name, code, to }) => (
  <motion.div variants={gridItemVariant}>
    <Link
      to={to}
      className="block bg-white rounded-lg shadow-xl overflow-hidden h-full group transform transition-all duration-300 hover:shadow-blue-300 hover:shadow-2xl hover:-translate-y-2 border-2 border-transparent hover:border-blue-500"
    >
      <div className="relative w-full h-40 overflow-hidden">
        <img
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          src={`https://flagcdn.com/w320/${code.toLowerCase()}.png`}
          alt={`Flag of ${name}`}
          width="320"
          height="213"
          loading="lazy"
        />
        <div className="absolute top-2 right-2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1">
          <FaStar className="text-yellow-300" />
          <span>Official Agent</span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
          {name}
        </h3>
        <p className="text-sm text-gray-600">Click to see E-Visa details</p>
      </div>
    </Link>
  </motion.div>
);

export default Home;