import React, { useEffect, useState, useRef} from "react";
import { motion } from "framer-motion";


function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 4000);
    return () => clearTimeout(timer);
  }, []);

const audioRef = useRef(null);

useEffect(() => {
  const startMusic = () => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => {});
    }
    document.removeEventListener("click", startMusic);
    document.removeEventListener("touchstart", startMusic);
  };

  document.addEventListener("click", startMusic);
  document.addEventListener("touchstart", startMusic);

  return () => {
    document.removeEventListener("click", startMusic);
    document.removeEventListener("touchstart", startMusic);
  };
}, []);

  const photos = [
    "/images/photo1.jpg",
    "/images/photo2.jpg",
    "/images/photo3.jpg",
    "/images/photo4.jpg",
    "/images/photo5.jpg",
    "/images/photo6.jpg",
    "/images/photo7.jpg",
    "/images/photo8.jpg",
    "/images/photo9.jpg",
    "/images/photo10.jpg",
    "/images/photo11.jpg",
    "/images/photo12.jpg",
  ];

  const messages = [
    {
      telugu: "రెండు హృదయాలు ఒక్కటైన అందమైన ఆరంభం ❤️",
      english: "A beautiful beginning of two souls becoming one ❤️",
    },
    {
      telugu: "ప్రేమతో, నమ్మకంతో నిండిన పవిత్ర ప్రయాణం ✨",
      english: "A journey blessed with love and trust ✨",
    },
    {
      telugu: "ప్రతి కాలంలో ఒకరికొకరు తోడుగా నిలిచారు 🌸",
      english: "Through every season, you stood beside each other 🌸",
    },
    {
      telugu: "నవ్వులు, త్యాగాలు, మధుర జ్ఞాపకాల సందడి 💕",
      english: "Smiles, sacrifices and beautiful memories 💕",
    },
    {
      telugu: "ఆప్యాయతతో నిర్మించిన అందమైన ఇల్లు 🏡",
      english: "A home built with warmth and care 🏡",
    },
    {
      telugu: "పాత్రలో తల్లిదండ్రులు, హృదయంలో హీరోలు 👑",
      english: "Parents by role, heroes by heart 👑",
    },
    {
      telugu: "సంవత్సరాలు గడిచినా ప్రేమ మరింత పెరిగింది 💍",
      english: "Years passed, but love only grew stronger 💍",
    },
    {
      telugu: "మీ బంధమే మా జీవితంలోని గొప్ప ఆశీర్వాదం 🙏",
      english: "Your bond is our biggest blessing 🙏",
    },
    {
      telugu: "ప్రతి ముడతలో ప్రేమ కథ దాగి ఉంది 😊",
      english: "Every wrinkle tells a story of love 😊",
    },
    {
      telugu: "జీవిత ప్రయాణంలో ఇంకా చేతులు పట్టుకుని ముందుకు 🤝",
      english: "Still holding hands through life 🤝",
    },
    {
      telugu: "జీవితాంతం ప్రేమ, సేవ, అంకితభావం 🌹",
      english: "A lifetime of care and devotion 🌹",
    },
    {
      telugu: "ఎప్పటికీ మా ప్రేరణ మీరే ❤️",
      english: "Forever our inspiration ❤️",
    },
  ];

  return (
    <div className="bg-gradient-to-b from-rose-50 via-orange-50 to-pink-100 text-gray-800 overflow-x-hidden">

      {/* Music */}
      <audio ref={audioRef} loop controls className="fixed top-4 right-4 z-50">
        <source src="/music.mp3" type="audio/mp3" />
      </audio>

      {/* INTRO */}
      {showIntro ? (
        <div
          className="h-screen flex justify-center items-center relative"
          style={{
            backgroundImage: "url('/images/intro.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-white/45 backdrop-blur-sm"></div>

          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }}
            className="relative z-10 text-center px-4"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-rose-700 drop-shadow-xl">
              Nagaraju ❤️ Ramarani
            </h1>

            <p className="mt-5 text-2xl tracking-widest text-amber-800">
              Since 1992
            </p>

            <p className="mt-4 text-lg italic text-gray-700">
              A Journey of Love, Trust & Togetherness
            </p>
          </motion.div>
        </div>
      ) : (
        <>
          {/* HERO */}
          <section className="h-screen flex justify-center items-center text-center px-4">
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.3 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold text-rose-600">
                ❤️ Happy Anniversary ❤️
              </h1>

              <p className="mt-6 text-2xl text-gray-700">
                A Pure and Caring Couple Love
              </p>
            </motion.div>
          </section>

          {/* MEMORIES */}
          <section className="py-24 space-y-28 relative overflow-hidden">

            {/* Fireworks Video Background Only */}
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src="/videos/fireworks.mp4" type="video/mp4" />
            </video>

            {/* Dark Overlay for Readability */}
            <div className="absolute inset-0 bg-black/45"></div>

            {/* Content */}
            <div className="relative z-10 space-y-28">
              {photos.map((img, i) => {
                const left = i % 2 === 0;

                return (
                  <div
                    key={i}
                    className="grid md:grid-cols-2 gap-10 items-center px-6 md:px-20"
                  >
                    {/* LEFT PHOTO */}
                    {left && (
                      <motion.div
                        initial={{ opacity: 0, x: -200 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true }}
                        className="flex justify-center"
                      >
                        <img
                          src={img}
                          alt=""
                          className="w-72 md:w-96 h-80 object-cover rounded-3xl shadow-2xl border-4 border-white"
                        />
                      </motion.div>
                    )}

                    {/* TEXT */}
                    <motion.div
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1 }}
                      viewport={{ once: true }}
                      className={`text-center ${left ? "md:text-left" : "md:text-right"}`}
                    >
                      <h2 className="text-3xl font-bold text-yellow-300 mb-4">
                        Memory {i + 1}
                      </h2>

                      <p className="text-2xl font-semibold text-white">
                        {messages[i].telugu}
                      </p>

                      <p className="mt-4 text-lg italic text-gray-200">
                        {messages[i].english}
                      </p>
                    </motion.div>

                    {/* RIGHT PHOTO */}
                    {!left && (
                      <motion.div
                        initial={{ opacity: 0, x: 200 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true }}
                        className="flex justify-center"
                      >
                        <img
                          src={img}
                          alt=""
                          className="w-72 md:w-96 h-80 object-cover rounded-3xl shadow-2xl border-4 border-white"
                        />
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* CINEMATIC FINAL SECTION */}
            <section className="min-h-screen relative flex items-center justify-center overflow-hidden py-20">

              {/* Background Photo */}
              <img
                src="/images/final.jpg"
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/70"></div>

              {/* Emotional Telugu Voice */}
              <audio autoPlay controls className="absolute top-5 right-5 z-50">
                <source src="/finalvoice.mp3" type="audio/mp3" />
              </audio>

              {/* Content */}
              <div className="relative z-10 text-center max-w-5xl px-6">

                <motion.h2
                  initial={{ opacity: 0, y: -40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.5 }}
                  viewport={{ once: true }}
                  className="text-4xl md:text-6xl text-yellow-300 font-bold mb-12"
                >
                  అమ్మా ❤️ నాన్నా
                </motion.h2>

                {/* Line by Line Emotional Reveal */}

                {[
                  "చిన్నప్పటి నుండి మాకు కావాల్సిన ప్రతి చిన్న కోరికను కూడా మీరు మీ కోరికల కంటే ముందుగా చూసుకున్నారు...",

                  "మేము అడిగినప్పుడు ఎప్పుడూ “లేదు” అని చెప్పలేదు...",

                  "మాకు మంచి బట్టలు... మంచి చదువు... మంచి జీవితం ఇవ్వాలని మీరు ఎన్నో కష్టాలు భరించారు...",

                  "మీ నవ్వు వెనకాల ఎంత అలసట ఉందో ఇప్పుడు మాకు అర్థమవుతోంది...",

                  "మా సంతోషం కోసం మీరు మీ సంతోషాలను కూడా పక్కన పెట్టారు...",

                  "మేము నిర్భయంగా పెరగడానికి మీరు నిశ్శబ్దంగా ఎన్నో త్యాగాలు చేశారు...",

                  "ఇప్పుడు మేము పెద్దవాళ్లమయ్యాక ఒకటే కోరిక...",

                  "మీరు ఇద్దరూ ఎప్పటికీ ఇలా కలిసే ఉండాలి...",

                  "ఆరోగ్యంగా...",
                  "ఆనందంగా...",
                  "చిరునవ్వుతో...",

                  "మీరు కలలు కన్న ప్రతి ప్రయాణం నిజం కావాలి...",

                  "మీరు వెళ్లాలని అనుకున్న ప్రతి చోటుకు మేమే తీసుకెళ్తాం...",

                  "ఇప్పటి వరకు మీరు మాకు ప్రపంచం చూపించారు...",

                  "ఇక మిగిలిన ప్రపంచాన్ని మేము మీకు చూపిస్తాం...",

                  "మా జీవితంలో దేవుళ్లు ఉంటే అది మీరు ఇద్దరే...",

                  "అమ్మా... నాన్నా... మేము మిమ్మల్ని చాలా ప్రేమిస్తున్నాం...",
                  "పెళ్లిరోజు శుభాకాంక్షలు ❤️"
                ].map((line, i) => (

                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 1.2,
                      delay: i * 0.7
                    }}
                    viewport={{ once: true }}
                    className="text-lg md:text-2xl text-white leading-loose mb-4"
                  >
                    {line}
                  </motion.p>

                ))}

                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 9, duration: 2 }}
                  viewport={{ once: true }}
                  className="mt-12 text-pink-200 text-xl italic"
                >
                  With Endless Love, Your Children ❤️
                </motion.p>

              </div>
            </section>
        </>
      )}
    </div>
  );
}

export default App;


