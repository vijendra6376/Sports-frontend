import React from "react";

export default function About() {
  return (
    <section
      className="min-h-screen bg-gradient-to-b from-white to-gray-100 py-24 px-6"
      style={{ fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif' }}
    >
      <div className="max-w-5xl mx-auto text-center">
      <h1 className="text-4xl font-extrabold text-blue-800 mb-6">
  About Sports Utility System
</h1>


        <p className="text-gray-600 text-lg mb-12 max-w-3xl mx-auto leading-relaxed">
          The Sports Utility System is an all-in-one platform built to simplify
          and digitize sports management. Whether you’re a Coach, Athletes, or
          Admin — manage your teams, organize events,request equipment and
          monitor equipment effortlessly.
        </p>

        <div className="bg-white shadow-md rounded-2xl p-8 mb-12 text-left">
          <h2 className="text-4xl font-semibold text-gray-800 mb-4">
            Our Mission
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Mission Statement of Sports Utility Web Application

Our mission is to simplify and digitalize sports management in educational and organizational institutions by providing an integrated platform to manage sports equipment, teams, players, events, and scoreboards efficiently.

The Sports Utility Web Application aims to promote active participation in sports by offering a user-friendly system that enables administrators to organize, update, and monitor sports-related activities in real time, while giving users convenient access to information about equipment, rules, and ongoing matches.

Through automation and transparency, our goal is to enhance coordination, save time, reduce manual effort, and contribute to the growth of a structured sports culture within the institution.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {[
            {
              title: "Team Management",
              desc: "Create and manage teams seamlessly with player assignments.",
            },
            {
              title: "Issue Record",
              desc: "keeps track of all issued and returned equipment with date and user details."
            },
            {
              title: "Equipment Request",
              desc: "Allows users to request specific equipment and enables admins to approve or reject requests"
            },
            {
              title: "Events",
              desc: "Organizes and schedules sports events, matches, and tournaments within the institution.",
            },
            {
              title: "Scoreboard",
              desc: "Get real-time score updates during live matches.",
            },
             {
              title: "Equipment",
              desc: "Get all equipments check thier status.",
            },
            
          ].map((feature, index) => (
            <div
              key={index}
              className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition-all duration-300"
            >
              <h3 className="text-lg font-semibold text-blue-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
