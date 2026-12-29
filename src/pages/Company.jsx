import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Users,
  Lightbulb,
  TrendingUp,
  CheckCircle2,
  Target,
} from "lucide-react";

import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import usePageSEO from "../hooks/usePageSEO";

const benefits = [
  {
    icon: Users,
    title: "Connect with Young Talent",
    description:
      "Discover motivated young individuals with fresh perspectives and creative ideas.",
  },
  {
    icon: Lightbulb,
    title: "Fresh Ideas",
    description:
      "Bring innovative thinking and new energy to your business projects.",
  },
  {
    icon: Target,
    title: "Project Based Hiring",
    description: "Find talent for specific tasks and business requirements.",
  },
  {
    icon: TrendingUp,
    title: "Grow Together",
    description:
      "Support young talent while building meaningful business outcomes.",
  },
];

const steps = [
  {
    number: "01",
    title: "Create Your Requirement",
    description: "Tell us about your company and project requirements.",
  },
  {
    number: "02",
    title: "Discover Young Talent",
    description: "Connect with motivated teenagers who match your needs.",
  },
  {
    number: "03",
    title: "Collaborate & Grow",
    description: "Work together and bring your project ideas to life.",
  },
];

function Company() {
  usePageSEO({
    title: "Funngro for Businesses | Discover Young Talent",
    description:
      "Connect your business with talented young individuals. Discover fresh ideas and collaborate on real-world projects with Funngro.",
    keywords:
      "Funngro for business, young talent, business projects, project based hiring",
  });
  return (
    <>
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#f3fbf5]">
          <div className="absolute -top-32 -right-20 w-96 h-96 bg-green-200/40 rounded-full blur-3xl pointer-events-none" />

          <div className="relative w-full max-w-7xl mx-auto px-6 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* LEFT CONTENT */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="w-full"
            >
              <span className="inline-flex bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold mb-7">
                FOR COMPANIES & BUSINESSES
              </span>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.08] tracking-tight text-[#10251c]">
                Young Minds.
                <span className="text-green-500 block">Fresh Ideas.</span>
                Real Impact.
              </h1>

              <p className="mt-7 text-lg text-gray-600 leading-8 max-w-lg">
                Discover talented young minds, collaborate on exciting projects
                and bring fresh perspectives into your business.
              </p>

              <div className="flex flex-wrap gap-4 mt-9">
                <a
                  href="#contact"
                  className="bg-green-500 hover:bg-green-600 text-white px-7 py-4 rounded-full font-bold flex items-center gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/20"
                >
                  Hire Young Talent
                  <ArrowUpRight size={19} />
                </a>

                <a
                  href="#how-it-works"
                  className="border border-gray-300 hover:border-green-500 hover:text-green-600 px-7 py-4 rounded-full font-bold text-gray-800 transition-all duration-300"
                >
                  Explore More
                </a>
              </div>

              <div className="flex items-center gap-3 mt-12">
                <div className="flex -space-x-3">
                  {["J", "A", "S", "R"].map((letter, index) => (
                    <div
                      key={index}
                      className="w-10 h-10 rounded-full bg-green-200 border-2 border-white flex items-center justify-center font-bold text-green-800"
                    >
                      {letter}
                    </div>
                  ))}
                </div>

                <p className="text-sm text-gray-500">
                  <strong className="text-gray-900">Young talent</strong>
                  <br />
                  Creating tomorrow's possibilities
                </p>
              </div>
            </motion.div>

            {/* RIGHT HERO VISUAL */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-xl mx-auto"
            >
              <div className="relative bg-[#153c2a] rounded-[32px] md:rounded-[40px] p-7 sm:p-10 md:p-12 min-h-[420px] md:min-h-[480px] flex flex-col justify-between shadow-2xl overflow-hidden">
                <div className="absolute -right-20 -top-20 w-64 h-64 bg-green-400/10 rounded-full blur-3xl" />

                <div className="relative flex justify-between items-center">
                  <span className="text-green-300 font-bold tracking-wide text-sm">
                    FUNNGRO FOR BUSINESS
                  </span>

                  <div className="bg-green-400/10 p-3 rounded-xl">
                    <BriefcaseBusiness className="text-green-300" size={28} />
                  </div>
                </div>

                <div className="relative">
                  <h2 className="text-white text-4xl sm:text-5xl font-black leading-tight">
                    Ideas become
                    <span className="text-green-400 block">opportunities.</span>
                  </h2>

                  <p className="text-green-100/70 mt-5 leading-7">
                    Connect. Collaborate. Create something meaningful.
                  </p>
                </div>

                <div className="relative bg-white/10 backdrop-blur-lg rounded-2xl p-5 flex items-center justify-between border border-white/10">
                  <div>
                    <p className="text-green-200 text-sm">
                      Your next great idea
                    </p>

                    <p className="text-white font-bold mt-1">
                      Starts with young talent.
                    </p>
                  </div>

                  <div className="bg-green-400 p-3 rounded-xl text-green-950">
                    <ArrowUpRight size={22} />
                  </div>
                </div>
              </div>

              {/* FLOATING CARD */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-7 left-4 md:-left-8 bg-white rounded-2xl shadow-xl p-4 md:p-5"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-3 rounded-xl text-green-600">
                    <CheckCircle2 size={24} />
                  </div>

                  <div>
                    <p className="font-bold text-gray-900 text-sm">
                      Fresh Perspectives
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      New generation thinking
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="py-24 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-green-600 font-bold text-sm tracking-widest uppercase">
              A New Way To Collaborate
            </span>

            <h2 className="text-4xl md:text-5xl font-black text-[#10251c] mt-5 leading-tight">
              Great ideas don't have an age limit.
            </h2>

            <p className="text-gray-500 text-lg leading-8 mt-7">
              Funngro aims to connect companies with young talent through
              meaningful projects. Give teenagers an opportunity to showcase
              their abilities while bringing new perspectives into your
              business.
            </p>
          </div>
        </section>

        {/* BENEFITS SECTION */}
        <section className="bg-gray-50 py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-green-600 font-bold uppercase tracking-widest text-sm">
                Why Funngro
              </span>

              <h2 className="text-4xl md:text-5xl font-black text-[#10251c] mt-5">
                Better opportunities.
                <span className="text-green-500 block sm:inline">
                  {" "}
                  Better outcomes.
                </span>
              </h2>

              <p className="text-gray-500 mt-5 max-w-2xl mx-auto leading-7">
                Connect with the next generation of creative thinkers and
                discover new possibilities for your business.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white p-8 rounded-3xl border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition duration-300"
                  >
                    <div className="w-14 h-14 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center">
                      <Icon size={27} />
                    </div>

                    <h3 className="text-xl font-bold mt-7 text-[#10251c]">
                      {item.title}
                    </h3>

                    <p className="text-gray-500 mt-4 leading-7">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-green-600 font-bold uppercase tracking-widest text-sm">
                Simple Process
              </span>

              <h2 className="text-4xl md:text-5xl font-black text-[#10251c] mt-5">
                How it works
              </h2>

              <p className="text-gray-500 mt-5">
                Three simple steps to start collaborating.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {steps.map((step) => (
                <motion.div
                  key={step.number}
                  whileHover={{ y: -6 }}
                  className="border border-gray-200 rounded-3xl p-9 hover:border-green-400 hover:shadow-lg transition duration-300"
                >
                  <span className="text-5xl font-black text-green-200">
                    {step.number}
                  </span>

                  <h3 className="text-2xl font-bold mt-7 text-[#10251c]">
                    {step.title}
                  </h3>

                  <p className="text-gray-500 leading-7 mt-4">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section id="contact" className="px-6 pb-24">
          <div className="relative overflow-hidden max-w-7xl mx-auto bg-[#153c2a] rounded-[35px] p-10 md:p-20 text-center">
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-green-400/10 rounded-full blur-3xl" />

            <div className="relative">
              <span className="text-green-300 font-bold uppercase tracking-widest text-sm">
                Let's Build Together
              </span>

              <h2 className="text-4xl md:text-6xl text-white font-black mt-6 leading-tight">
                Ready to discover
                <span className="text-green-400 block">young talent?</span>
              </h2>

              <p className="text-green-100/70 mt-6 max-w-xl mx-auto leading-7">
                Take the first step towards meaningful collaboration and
                exciting new possibilities.
              </p>

              <Link
                to="/teen"
                className="inline-flex items-center gap-3 bg-green-400 hover:bg-green-300 text-green-950 font-bold px-8 py-4 rounded-full mt-9 transition-all duration-300 hover:shadow-lg"
              >
                Explore Funngro
                <ArrowRight size={19} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Company;
