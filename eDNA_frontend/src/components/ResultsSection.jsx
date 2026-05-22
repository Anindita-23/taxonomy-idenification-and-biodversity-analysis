import { motion } from "framer-motion";

export default function ResultsSection() {
  const cards = [
    { title: "Taxonomic Classification", content: "Species, Genus, Family, Order..." },
    { title: "Confidence Scores", content: "Prediction confidence percentages." },
    { title: "Ecological Roles", content: "Predicted roles in the ecosystem." },
    { title: "Novel / Unknown Species", content: "Species not found in database." },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="absolute bottom-0 w-full bg-gradient-to-t from-blue-950 via-blue-900 to-transparent py-20 px-10"
    >
      <h2 className="text-3xl font-bold mb-10 text-center">Analysis Results</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {cards.map((c, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-blue-800 p-6 rounded-2xl shadow-xl hover:scale-105 transition-transform"
          >
            <h3 className="font-semibold mb-3">{c.title}</h3>
            <p className="text-sm">{c.content}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
