import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Rocket,
  Wallet,
  Lightbulb,
  CheckCircle2,
  Star,
  Palette,
  Code2,
  Video,
  Megaphone,
  ChevronDown,
} from "lucide-react";

import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import usePageSEO from "../hooks/usePageSEO";

const benefits = [
  {
    icon: Wallet,
    title: "Earn While Learning",
    description:
      "Work on real-world projects and earn while developing valuable skills.",
  },
  {
    icon: Rocket,
    title: "Real Projects",
    description:
      "Explore exciting projects from companies and gain practical experience.",
  },
  {
    icon: GraduationCap,
    title: "Build Your Skills",
    description:
      "Improve your communication, creativity and professional abilities.",
  },
  {
    icon: Lightbulb,
    title: "Discover Your Potential",
    description: "Turn your interests and ideas into meaningful opportunities.",
  },
];

const projects = [
  {
    icon: Palette,
    title: "Graphic Design",
    category: "Creative",
    description: "Create engaging graphics and visual content.",
    color: "bg-purple-100 text-purple-600",
  },
  {
    icon: Code2,
    title: "Web Development",
    category: "Technology",
    description: "Build websites and explore coding opportunities.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Video,
    title: "Video Editing",
    category: "Media",
    description: "Create and edit exciting digital videos.",
    color: "bg-orange-100 text-orange-600",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    category: "Marketing",
    description: "Explore social media and digital campaigns.",
    color: "bg-green-100 text-green-600",
  },
];

const steps = [
  ["01", "Download Funngro", "Get started by exploring the Funngro platform."],
  [
    "02",
    "Choose Your Project",
    "Find opportunities that match your interests and skills.",
  ],
  [
    "03",
    "Complete & Earn",
    "Complete projects, gain experience and earn rewards.",
  ],
];

const faqs = [
  {
    question: "What is Funngro?",
    answer:
      "Funngro connects teenagers with companies through opportunities to work on real-world projects and develop practical skills.",
  },
  {
    question: "Who can join Funngro?",
    answer:
      "Funngro is designed for teenagers. Check the official platform for current age eligibility and participation requirements.",
  },
  {
    question: "Can I work on projects while studying?",
    answer:
      "The platform is designed to help teenagers explore project opportunities alongside their learning. Always prioritise your education.",
  },
  {
    question: "How do I get started?",
    answer:
      "Explore the official Funngro platform, review its eligibility requirements and follow the registration process.",
  },
];

function Teen() {
  usePageSEO({
    title: "Funngro for Teens | Explore Projects & Earn",
    description:
      "Explore real-world projects, develop practical skills and discover exciting opportunities with Funngro.",
    keywords:
      "Funngro for teens, student projects, earn while learning, teen opportunities",
  });
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <Navbar />

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-[#f1fbf4]">
          <div className="absolute top-0 right-0 w-96 h-96 bg-green-200/40 rounded-full blur-3xl" />

          <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-20 md:py-28 grid lg:grid-cols-2 gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-flex bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold mb-7">
                YOUR FUTURE STARTS HERE
              </span>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.08] tracking-tight text-[#10251c]">
                Dream Big.
                <span className="text-green-500 block">Work Smart.</span>
                Earn Young.
              </h1>

              <p className="mt-7 text-lg text-gray-600 leading-8 max-w-lg">
                Discover exciting projects, develop real-world skills and
                explore opportunities that help you build your future.
              </p>

              <div className="flex flex-wrap gap-4 mt-9">
                <a
                  href="#projects"
                  className="bg-green-500 hover:bg-green-600 text-white px-7 py-4 rounded-full font-bold flex items-center gap-2 transition shadow-lg shadow-green-500/20"
                >
                  Explore Projects <ArrowUpRight size={19} />
                </a>

                <a
                  href="#how-it-works"
                  className="border border-gray-300 hover:border-green-500 px-7 py-4 rounded-full font-bold text-gray-800 transition"
                >
                  How It Works
                </a>
              </div>

              <div className="flex items-center gap-3 mt-12">
                <div className="bg-green-100 p-3 rounded-xl text-green-600">
                  <Star />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Learn. Earn. Grow.</p>
                  <p className="text-sm text-gray-500">
                    Make your talent count.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* HERO CARD */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative max-w-xl w-full mx-auto"
            >
              <div className="relative overflow-hidden bg-[#153c2a] rounded-[36px] p-8 md:p-12 min-h-[450px] flex flex-col justify-between shadow-2xl">
                <div className="absolute -right-20 -top-20 w-72 h-72 bg-green-400/20 rounded-full blur-3xl" />

                <div className="relative flex justify-between items-center">
                  <span className="text-green-300 font-bold tracking-wide">
                    FUNNGRO TEEN
                  </span>
                  <GraduationCap className="text-green-300" size={30} />
                </div>

                <div className="relative">
                  <h2 className="text-white text-4xl md:text-5xl font-black leading-tight">
                    Your talent.
                    <span className="text-green-400 block">
                      Your opportunity.
                    </span>
                  </h2>

                  <p className="text-green-100/70 mt-5 leading-7">
                    Turn your curiosity into experience and your skills into
                    possibilities.
                  </p>
                </div>

                <div className="relative bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-5 flex items-center gap-4">
                  <div className="bg-green-400 text-green-950 p-3 rounded-xl">
                    <CheckCircle2 />
                  </div>
                  <div>
                    <p className="text-green-200 text-sm">
                      Your next opportunity
                    </p>
                    <p className="text-white font-bold mt-1">
                      Starts with one step.
                    </p>
                  </div>
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-6 right-3 md:-right-5 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3"
              >
                <div className="bg-green-100 p-3 rounded-xl text-green-600">
                  <Rocket />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">
                    Keep Growing!
                  </p>
                  <p className="text-xs text-gray-500">One project at a time</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* INTRO */}
        <section className="py-24 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-green-600 font-bold uppercase tracking-widest text-sm">
              Make Your Passion Count
            </span>

            <h2 className="text-4xl md:text-5xl font-black text-[#10251c] mt-5 leading-tight">
              Big opportunities start with small steps.
            </h2>

            <p className="text-gray-500 text-lg leading-8 mt-7">
              Discover practical experiences that help you understand the
              professional world, explore your interests and build confidence
              beyond the classroom.
            </p>
          </div>
        </section>

        {/* BENEFITS */}
        <section className="bg-gray-50 py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-green-600 font-bold uppercase tracking-widest text-sm">
                Why Join Funngro
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-[#10251c] mt-5">
                More than just an opportunity.
              </h2>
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

        {/* PROJECT CATEGORIES */}
        <section id="projects" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between md:items-end gap-5 mb-14">
              <div>
                <span className="text-green-600 font-bold uppercase tracking-widest text-sm">
                  Discover Your Interests
                </span>
                <h2 className="text-4xl md:text-5xl font-black text-[#10251c] mt-5">
                  Explore possibilities.
                </h2>
              </div>
              <p className="text-gray-500 max-w-md leading-7">
                Find different areas where you can explore your creativity,
                interests and practical skills.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {projects.map((project, index) => {
                const Icon = project.icon;

                return (
                  <motion.div
                    key={project.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="group border border-gray-100 rounded-3xl p-7 hover:shadow-xl hover:-translate-y-2 transition duration-300"
                  >
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center ${project.color}`}
                    >
                      <Icon size={27} />
                    </div>

                    <span className="text-xs uppercase tracking-widest text-gray-400 font-bold block mt-7">
                      {project.category}
                    </span>

                    <h3 className="text-xl font-bold text-[#10251c] mt-2">
                      {project.title}
                    </h3>

                    <p className="text-gray-500 leading-7 mt-3">
                      {project.description}
                    </p>

                    <a
                      href="https://www.funngro.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 text-green-600 font-bold flex items-center gap-2 text-sm group-hover:gap-3 transition-all"
                    >
                      Explore Skills <ArrowRight size={16} />
                    </a>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="bg-[#f3fbf5] py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-green-600 font-bold uppercase tracking-widest text-sm">
                Your Journey
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-[#10251c] mt-5">
                Three steps to get started.
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {steps.map(([number, title, description]) => (
                <motion.div
                  key={number}
                  whileHover={{ y: -6 }}
                  className="bg-white rounded-3xl p-9 border border-green-100 hover:shadow-lg transition"
                >
                  <span className="text-5xl font-black text-green-200">
                    {number}
                  </span>
                  <h3 className="text-2xl font-bold mt-7 text-[#10251c]">
                    {title}
                  </h3>
                  <p className="text-gray-500 leading-7 mt-4">{description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-14">
              <span className="text-green-600 font-bold uppercase tracking-widest text-sm">
                Got Questions?
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-[#10251c] mt-5">
                Frequently asked questions.
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={faq.question}
                  className="border border-gray-200 rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                    className="w-full flex justify-between items-center text-left p-6 font-bold text-[#10251c] gap-4"
                    aria-expanded={openFaq === index}
                  >
                    {faq.question}
                    <ChevronDown
                      className={`shrink-0 transition-transform ${openFaq === index ? "rotate-180 text-green-600" : ""}`}
                    />
                  </button>

                  {openFaq === index && (
                    <p className="px-6 pb-6 text-gray-500 leading-7">
                      {faq.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 pb-24">
          <div className="relative overflow-hidden max-w-7xl mx-auto bg-[#153c2a] rounded-[35px] p-10 md:p-20 text-center">
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-green-400/10 rounded-full blur-3xl" />

            <div className="relative">
              <span className="text-green-300 font-bold uppercase tracking-widest text-sm">
                Your Future Starts Today
              </span>

              <h2 className="text-4xl md:text-6xl text-white font-black mt-6 leading-tight">
                Don't just dream it.
                <span className="text-green-400 block">Start building it.</span>
              </h2>

              <p className="text-green-100/70 mt-6 max-w-xl mx-auto leading-7">
                Discover your potential, explore your interests and take your
                first step towards meaningful experiences.
              </p>

              <a
                href="https://www.funngro.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 bg-green-400 hover:bg-green-300 text-green-950 font-bold px-8 py-4 rounded-full mt-9 transition"
              >
                Explore Funngro <ArrowRight size={19} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Teen;
