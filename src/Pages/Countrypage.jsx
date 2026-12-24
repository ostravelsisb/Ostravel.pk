import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { doc, getDoc } from "firebase/firestore";
import { FaGlobeAmericas, FaSearchMinus } from "react-icons/fa";
import { db } from "../firbase";
import SEO from "../Components/SEO";
import CountryTemplate from "../Countries/CountryTemplate";
import { usePrerenderData } from "../seo/context";
import { countrySeo, isThin } from "../seo/countries";

// Countries live in Firestore (`countries` collection, doc id = slug) so admins
// can edit them without a code deploy. The prerendered HTML already contains the
// country as it was at build time; the browser then refreshes it from Firestore.
export default function Countrypage() {
  const { country: countrySlug } = useParams();
  const slug = (countrySlug || "").toLowerCase();
  // Keyed so that moving between countries never shows the previous one's data.
  return <CountryView key={slug} slug={slug} />;
}

function CountryView({ slug }) {
  const prerendered = usePrerenderData()?.countries?.[slug] || null;
  const [country, setCountry] = useState(prerendered);
  const [status, setStatus] = useState(prerendered ? "ready" : "loading");

  useEffect(() => {
    let cancelled = false;
    getDoc(doc(db, "countries", slug))
      .then((snap) => {
        if (cancelled) return;
        if (snap.exists()) {
          setCountry((prev) => ({ updatedAt: prev?.updatedAt, ...snap.data(), id: snap.id }));
          setStatus("ready");
        } else {
          setStatus("notFound");
        }
      })
      .catch((err) => {
        console.error("Error fetching country:", err);
        // Keep the prerendered content if there is any.
        if (!cancelled && !prerendered) setStatus("notFound");
      });
    return () => { cancelled = true; };
  }, [slug, prerendered]);

  if (status === "loading") {
    return (
      <div className="container mx-auto p-10 min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (status === "notFound") {
    return (
      <div className="container mx-auto p-10 min-h-screen flex flex-col items-center justify-center text-center">
        <SEO title="Country Not Found" description="We have no visa information for this country yet." path={`/visa/${slug}`} noindex />
        <FaSearchMinus className="text-6xl text-gray-300 mb-6" />
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Country Not Found</h1>
        <p className="text-gray-500 mb-6">
          We couldn't find visa information for "{slug}".
        </p>
        <Link to="/visas" className="inline-flex items-center gap-2 text-blue-600 hover:underline">
          <FaGlobeAmericas /> Browse all countries
        </Link>
      </div>
    );
  }

  const seo = countrySeo(slug, country);
  const breadcrumbs = [{ name: "Home", url: "/" }, { name: "Visa Services", url: "/visas" }, { name: `${seo.name} Visa` }];

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        path={`/visa/${slug}`}
        breadcrumbs={breadcrumbs}
        faqs={(country.faqs || []).map(({ q, a }) => ({ q, a: a.replaceAll("*", "") }))}
        schema={seo.schema}
        dateModified={country.updatedAt}
        noindex={isThin(country)}
      />
      <CountryTemplate country={country} slug={slug} seo={seo} breadcrumbs={breadcrumbs} />
    </>
  );
}
