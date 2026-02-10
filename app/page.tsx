"use client";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function LandingPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 bg-gray-50 pt-24 overflow-hidden">

        {/* HERO / HOME */}
        <section
          id="home"
          className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center"
        >
          {/* TEXT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-blue-700 mb-6">
              Dynamic Complaint & Accountability System
            </h1>
            <p className="text-gray-700 mb-8 leading-relaxed">
              A next-generation grievance redressal platform empowering
              educational institutions with evidence-based complaint management,
              dynamic escalation, and measurable accountability.
            </p>
            <Button text="Get Started" variant="gradient" onClick={() => setModalOpen(true)} />
          </motion.div>

          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            {/* Replace with your image later */}
            <Image
              src="/images/hero-placeholder.jpg"
              alt="System Overview"
              width={500}
              height={400}
              className="rounded-xl shadow-lg"
            />
          </motion.div>
        </section>

        {/* ABOUT */}
        <section id="about" className="bg-white py-28">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

            {/* LEFT – TEXT */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-4">
                About the System
              </h2>

              <p className="text-gray-700 mb-6 leading-relaxed">
                The Dynamic Complaint & Accountability System is a next-generation
                governance platform designed specifically for educational institutions.
                It replaces static grievance workflows with a data-driven escalation
                mechanism.
              </p>

              <p className="text-gray-700 leading-relaxed">
                At its core lies the <span className="font-semibold text-blue-700">
                  Dynamic Escalation & Accountability Algorithm (DEAA)</span>, which
                continuously evaluates complaint severity, evidence credibility, and
                historical response behavior to ensure transparency, fairness, and
                measurable institutional accountability.
              </p>
            </motion.div>

            {/* RIGHT – HIGHLIGHTS / IMAGE */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              <div className="bg-gray-50 rounded-xl shadow-sm p-6">
                <h4 className="font-semibold text-blue-700 mb-2">
                  Data-Driven Escalation
                </h4>
                <p className="text-sm text-gray-700">
                  Escalation decisions are computed dynamically using real-time
                  complaint intelligence.
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl shadow-sm p-6">
                <h4 className="font-semibold text-blue-700 mb-2">
                  Evidence-Based Resolution
                </h4>
                <p className="text-sm text-gray-700">
                  Complaints require verified multimedia proof before closure.
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl shadow-sm p-6">
                <h4 className="font-semibold text-blue-700 mb-2">
                  Accountability Index
                </h4>
                <p className="text-sm text-gray-700">
                  Institutional performance is tracked using a measurable accountability score.
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl shadow-sm p-6">
                <h4 className="font-semibold text-blue-700 mb-2">
                  Scalable Architecture
                </h4>
                <p className="text-sm text-gray-700">
                  Designed to scale from single institutions to state and national levels.
                </p>
              </div>
            </motion.div>
          </div>
        </section>


        {/* FEATURES */}
        <section id="features" className="bg-gray-50 py-28">
          <div className="max-w-7xl mx-auto px-6">

            {/* SECTION HEADER */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-4">
                Core Platform Features
              </h2>
              <p className="text-gray-700 max-w-2xl mx-auto">
                Designed to eliminate manual delays, enforce accountability, and ensure
                transparent grievance resolution through intelligent automation.
              </p>
            </motion.div>

            {/* FEATURE CARDS */}
            <div className="grid md:grid-cols-3 gap-10">
              {[
                {
                  title: "Dynamic Escalation Engine",
                  desc: "Escalation timelines and authority routing are computed dynamically based on complaint severity, evidence credibility, and historical response behavior—eliminating static workflows.",
                  icon: "⚡",
                  direction: -60,
                },
                {
                  title: "Institution Accountability Index",
                  desc: "Each institution and authority is continuously evaluated using a quantifiable accountability index that reflects response speed, resolution quality, and recurrence patterns.",
                  icon: "📊",
                  direction: 0,
                },
                {
                  title: "Evidence-Based Verification",
                  desc: "Complaints cannot be closed without uploading verifiable multimedia proof, ensuring authenticity, transparency, and prevention of false or forced resolutions.",
                  icon: "📁",
                  direction: 60,
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: item.direction }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group bg-white rounded-2xl shadow-sm p-8 text-left hover:shadow-xl transition-all"
                >
                  {/* ICON */}
                  <div className="text-4xl mb-4">
                    {item.icon}
                  </div>

                  {/* TITLE */}
                  <h3 className="font-semibold text-xl mb-3 text-blue-700">
                    {item.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="text-gray-700 text-sm leading-relaxed mb-4">
                    {item.desc}
                  </p>

                  {/* HOVER LINE */}
                  <div className="h-[2px] w-0 bg-blue-700 group-hover:w-full transition-all duration-300"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>


        {/* CONTACT */}
        <section id="contact" className="bg-white py-28">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-7xl mx-auto px-6"
          >
            {/* SECTION HEADER */}
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-4">
                Contact Us
              </h2>
              <p className="text-gray-700 max-w-xl mx-auto">
                Have questions, suggestions, or need technical support?
                Our team is ready to assist you.
              </p>
            </div>

            {/* CONTENT */}
            <div className="grid md:grid-cols-2 gap-12 items-center">

              {/* LEFT IMAGE */}
              <motion.div
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="flex justify-center"
              >
                <img
                  src="images/feature.png"
                  alt="Contact support"
                  className="max-w-md w-full"
                />
              </motion.div>

              {/* RIGHT FORM */}
              <motion.form
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-2xl shadow-lg p-8 space-y-6"
              >
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Type your message here..."
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-600 focus:outline-none resize-none"
                  ></textarea>
                </div>

                {/* Button */}
                <div>
                  <button
                    type="submit"
                    className="w-full py-3 bg-blue-700 text-white font-medium rounded-lg hover:bg-blue-800 transition"
                  >
                    Send Message
                  </button>
                </div>
              </motion.form>
            </div>
          </motion.div>
        </section>

      </main>

      {/* MODAL */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
        <h2 className="text-xl font-bold mb-4 text-blue-800">
          Sign Up / Login
        </h2>
        <p className="mb-4 text-gray-800">
          This is a prototype. Integrate your authentication flow here.
        </p>
        <Button text="Close" onClick={() => setModalOpen(false)} />
      </Modal>
    </div>
  );
}
