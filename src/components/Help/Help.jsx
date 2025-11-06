
import React, { useState } from "react";
import { Search, ChevronDown, ChevronUp } from "lucide-react";
import "./Help.css";

const faqData = [
  {
    category: "⚙ General Questions",
    questions: [
      {
        q: "What is the Sports Utility Web Application?",
        a: "It is a platform for managing sports activities like equipment management, player registration, scheduling, and score tracking.",
      },
      {
        q: "Who can use this application?",
        a: "Both Admins (sports coordinators, staff) and Users (students, players) can access it.",
      },
      {
        q: "Do I need to create an account to access it?",
        a: "Yes, all users must have a valid account created by the admin.",
      },
      {
        q: "Can I use it on mobile?",
        a: "Yes, it’s fully responsive and accessible on any device.",
      },
      {
        q: "Is my data secure?",
        a: "Absolutely. The platform uses secure authentication and protected access roles.",
      },
    ],
  },
  {
    category: "🧑 Admin-Side Questions",
    questions: [
      { q: "How can I add a new sport?", a: "Go to Sports → Add Sport → Fill details → Save." },
      {
        q: "How can I assign players to a team?",
        a: "Open Teams → Select a team → Add Player → Choose from list.",
      },
      {
        q: "How do I update match scores?",
        a: "Go to Scoreboard → Select event → Update scores.",
      },
      {
        q: "Can I delete old matches?",
        a: "Yes, from the Events section under management options.",
      },
      {
        q: "Can I check equipment status?",
        a: "Yes, Equipment section shows issued and available items.",
      },
    ],
  },
  {
    category: "🧑‍🎓 User-Side Questions",
    questions: [
      {
        q: "How to check upcoming matches?",
        a: "Go to Events or My Team section for scheduled matches.",
      },
      { q: "Can I view sport rules?", a: "Yes, open the Rules section to see details." },
      {
        q: "How to check available equipment?",
        a: "Go to Equipment page to view availability status.",
      },
      {
        q: "Forgot password?",
        a: "Contact the admin or coordinator to reset it.",
      },
      { q: "Can I request new equipment?", a: "Yes, if enabled by admin." },
    ],
  },
  {
    category: "💻 Technical Help",
    questions: [
      {
        q: "Why is data not loading?",
        a: "Check your internet connection and refresh. If issue persists, clear cache.",
      },
      {
        q: "Why can’t I log in?",
        a: "Ensure caps lock is off and your user role is correctly assigned.",
      },
      {
        q: "The page layout looks broken.",
        a: "Use Chrome or Edge and clear browser cookies.",
      },
      {
        q: "Can multiple users share one account?",
        a: "No, each user should have their own account for security.",
      },
      {
        q: "How to report a bug?",
        a: "Go to Contact Us or email support@sportsutility.com.",
      },
    ],
  },
];

export default function Help() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [search, setSearch] = useState("");

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const filteredData = faqData.map((cat) => ({
    ...cat,
    questions: cat.questions.filter((item) =>
      item.q.toLowerCase().includes(search.toLowerCase())
    ),
  }));

  return (
    <div className="help-page">
      {/* Header Section */}
      <header className="help-hero">
        <div className="overlay">
          <h1>Help & Support</h1>
          <p>Your guide to getting the most out of the Sports Utility System</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="help-content">
        {/* Search Bar */}
        <div className="help-search">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search your question..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* FAQ Section */}
        <div className="faq-container">
          {filteredData.map((category, catIndex) => (
            <div key={catIndex} className="faq-category">
              <h2>{category.category}</h2>
              {category.questions.length === 0 ? (
                <p className="no-results">No matching questions found.</p>
              ) : (
                category.questions.map((item, index) => {
                  const globalIndex = `${catIndex}-${index}`;
                  const isOpen = activeIndex === globalIndex;
                  return (
                    <div
                      key={index}
                      className={`faq-item ${isOpen ? "open" : ""}`}
                    >
                      <button
                        onClick={() => toggleFAQ(globalIndex)}
                        className="faq-question"
                      >
                        {item.q}
                        {isOpen ? (
                          <ChevronUp className="icon" />
                        ) : (
                          <ChevronDown className="icon" />
                        )}
                      </button>
                      {isOpen && <p className="faq-answer">{item.a}</p>}
                    </div>
                  );
                })
              )}
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <section className="help-contact">
          <h2>📞 Need More Assistance?</h2>
          <p>
            For further help, contact our support team anytime during working
            hours.
          </p>
          <div className="contact-info">
            <p>
              <strong>Email:</strong> support@sportsutility.com
            </p>
            <p>
              <strong>Phone:</strong> +91-987654321
            </p>
            <p>
              <strong>Support Hours:</strong> Mon – Sat, 9:00 AM – 6:00 PM
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="help-footer">
        <p>
          © {new Date().getFullYear()} <strong>Sports Utility Web App</strong> —
          Making sports management smart and seamless.
        </p>
      </footer>
    </div>
  );
}
