"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const testimonials = [
  {
    name: "Jean Claude Niyonsaba",
    title: "Retail Distributor • Kigali, Rwanda",
    content:
      "Visiting the Inyange Industries website made it easy to explore their full lineup of milk, juices, and mineral water in one place. We quickly found the right product details and reached out to become a stocking partner.",
    highlighted:
      "We explored their full range of products and submitted a distribution inquiry in minutes.",
    firstPart:
      "We explored their full range of products and submitted a distribution inquiry in minutes",
    secondPart:
      ". Having clear product specs and direct contact options makes stocking Rwandan-made goods effortless.",
  },
  {
    name: "Aline Mukamana",
    title: "Home Cook & Parent • Kigali, Rwanda",
    content:
      "I visited Inyange Industries online looking for family breakfast ideas and discovered their recipe hub. The fluffy butter pancakes and tropical yoghurt parfait have become weekend favorites in our home.",
    highlighted:
      "Their easy kitchen recipes turned everyday Inyange milk and yoghurt into family favorites.",
    firstPart:
      "Their easy kitchen recipes turned everyday Inyange milk and yoghurt into family favorites",
    secondPart:
      ". It is great seeing practical ways to cook with their butter, ghee, and dairy products.",
  },
  {
    name: "Eric Habimana",
    title: "Agribusiness Researcher • Nyagatare, Rwanda",
    content:
      "Reading the editorial stories on the Inyange Industries website gave me a clear look at how milk moves from local farmers to their Masaka and Nyagatare plants. Their commitment to Rwandan dairy cooperatives stands out.",
    highlighted:
      "The editorial stories show how Inyange connects local farmers to modern processing plants.",
    firstPart:
      "The editorial stories show how Inyange connects local farmers to modern processing plants",
    secondPart:
      ". Seeing the scale of the Nyagatare milk powder facility highlights real progress for local agriculture.",
  },
  {
    name: "Diane Uwase",
    title: "Café Owner • Musanze, Rwanda",
    content:
      "Before placing bulk beverage orders for our café, I checked Inyange Industries online to browse all their juice flavors—from passion fruit and pink guava to mango and apple. Everything is clearly organized and easy to navigate.",
    highlighted:
      "Browsing their complete juice and beverage catalog online helped us plan our café menu.",
    firstPart:
      "Browsing their complete juice and beverage catalog online helped us plan our café menu",
    secondPart:
      ". Our customers love having fresh, locally made drinks available every day.",
  },
];

export default function LoginTestimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    // Set random starting index only on client to avoid hydration mismatch
    setCurrentTestimonial(Math.floor(Math.random() * testimonials.length));

    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative flex h-64 items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.div
          animate={{ opacity: 1 }}
          className="space-y-4 text-center"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          key={currentTestimonial}
          transition={{ duration: 0.3 }}
        >
          {/* Quote - First */}
          <motion.div
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            className="relative mx-auto max-w-md"
            initial={{ opacity: 0, filter: "blur(2px)", y: 10 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          >
            {/* Large opening quote */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform opacity-[0.02]">
              <svg
                className="size-55 object-contain"
                fill="none"
                height="220"
                viewBox="0 0 6 5"
                width="220"
                xmlns="http://www.w3.org/2000/svg"
              >
                <title>Quote</title>
                <path
                  d="M4.54533 4.828C4.16133 4.828 3.84333 4.684 3.59133 4.396C3.35133 4.108 3.23133 3.712 3.23133 3.208C3.23133 2.644 3.41133 2.104 3.77133 1.588C4.13133 1.072 4.68933 0.615999 5.44533 0.219999L5.76933 0.669999C5.12133 1.054 4.68933 1.438 4.47333 1.822C4.25733 2.206 4.14933 2.626 4.14933 3.082L3.68133 3.82C3.68133 3.52 3.77133 3.28 3.95133 3.1C4.14333 2.908 4.38333 2.812 4.67133 2.812C4.94733 2.812 5.18133 2.902 5.37333 3.082C5.56533 3.262 5.66133 3.502 5.66133 3.802C5.66133 4.09 5.55933 4.336 5.35533 4.54C5.15133 4.732 4.88133 4.828 4.54533 4.828ZM1.50333 4.828C1.11933 4.828 0.801328 4.684 0.549328 4.396C0.309328 4.108 0.189328 3.712 0.189328 3.208C0.189328 2.644 0.369328 2.104 0.729328 1.588C1.08933 1.072 1.64733 0.615999 2.40333 0.219999L2.72733 0.669999C2.07933 1.054 1.64733 1.438 1.43133 1.822C1.21533 2.206 1.10733 2.626 1.10733 3.082L0.639328 3.82C0.639328 3.52 0.729328 3.28 0.909328 3.1C1.10133 2.908 1.34133 2.812 1.62933 2.812C1.90533 2.812 2.13933 2.902 2.33133 3.082C2.52333 3.262 2.61933 3.502 2.61933 3.802C2.61933 4.09 2.51733 4.336 2.31333 4.54C2.10933 4.732 1.83933 4.828 1.50333 4.828Z"
                  fill="white"
                />
              </svg>
            </div>
            <p className="pl-4 font-serif text-xl leading-relaxed text-white/50">
              {(() => {
                const testimonial = testimonials[currentTestimonial];
                const secondPart = testimonial?.secondPart || "";
                const startsWithPunctuation =
                  secondPart.startsWith(".") || secondPart.startsWith(",");
                const punctuation = startsWithPunctuation ? secondPart[0] : ".";
                const secondPartWithoutPunctuation = startsWithPunctuation
                  ? secondPart.slice(1)
                  : secondPart;

                return currentTestimonial === 0 ? (
                  <>
                    {testimonial?.firstPart}
                    {punctuation}
                    <span className="text-white">
                      {secondPartWithoutPunctuation}"
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-white">
                      {testimonial?.firstPart}
                      {punctuation}
                    </span>
                    {secondPartWithoutPunctuation}"
                  </>
                );
              })()}
            </p>
          </motion.div>

          {/* Name and Title - Second */}
          <motion.p
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            className="font-sans text-xs text-white/70"
            initial={{ opacity: 0, filter: "blur(2px)", y: 10 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          >
            {testimonials[currentTestimonial]?.name},{" "}
            {testimonials[currentTestimonial]?.title}
          </motion.p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
