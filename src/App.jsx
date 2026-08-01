import { useEffect } from "react";
import "./App.css";

export default function App() {
  useEffect(() => {
    const form = document.getElementById("razorpay-payment-button");

    if (!form) return;

    form.innerHTML = "";

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/payment-button.js";
    script.async = true;
    script.setAttribute(
      "data-payment_button_id",
      "pl_TKTl89tHPqY92R"
    );

    form.appendChild(script);

    return () => {
      form.innerHTML = "";
    };
  }, []);

  return (
    <div className="container">

      {/* HERO */}

      <section className="hero">

        <h1>
          Master the <span>30 DSA Patterns</span>
        </h1>

        <p className="subtitle">
          Stop memorizing LeetCode questions.
          <br />
          Learn the patterns behind them.
        </p>

        <div className="trust">
          ⭐⭐⭐⭐⭐ Designed for Coding Interviews
          <br />
          30 Patterns • Flowcharts • Cheat Sheets • Python Code
        </div>

        <div className="heroContent">

          <img
            className="book"
            src="/book.png"
            alt="DSA Handbook"
          />

          <div className="pricing">

            <div className="offerTag">
              🎉 Launch Offer • 16% OFF
            </div>

            <div className="oldPrice">
              MRP <s>₹299</s>
            </div>

            <div className="newPrice">
              ₹250
            </div>

            <div className="save">
              Save ₹49
            </div>

            {/* Razorpay Payment Button */}
           <div className="paymentBox">

  <form id="razorpay-payment-button"></form>

</div>

            <div className="delivery">
              📩 Delivered within 24 hours via email
            </div>

          </div>

        </div>

      </section>

      {/* FEATURES */}

      <section className="features">

        <h3>What's Inside?</h3>

        <div className="grid">

          <div className="card">
            <div className="icon">⚡</div>
            <h4>30 DSA Patterns</h4>
            <ul>
              <li>Golden Rules</li>
              <li>Pattern Radar</li>
              <li>Interview Examples</li>
            </ul>
          </div>

          <div className="card">
            <div className="icon">🌊</div>
            <h4>Decision Flowcharts</h4>
            <ul>
              <li>Know when to use</li>
              <li>Avoid wrong approaches</li>
              <li>Visual decisions</li>
            </ul>
          </div>

          <div className="card">
            <div className="icon">🎨</div>
            <h4>Visual Intuition</h4>
            <ul>
              <li>Step-by-step diagrams</li>
              <li>Easy understanding</li>
              <li>Animated thinking</li>
            </ul>
          </div>

          <div className="card">
            <div className="icon">💻</div>
            <h4>Python Code</h4>
            <ul>
              <li>Clean syntax</li>
              <li>Interview Ready</li>
              <li>Optimized solutions</li>
            </ul>
          </div>

          <div className="card">
            <div className="icon">📄</div>
            <h4>Cheat Sheets</h4>
            <ul>
              <li>Quick revision</li>
              <li>Time Complexity</li>
              <li>Space Complexity</li>
            </ul>
          </div>

          <div className="card">
            <div className="icon">🚀</div>
            <h4>Case Studies</h4>
            <ul>
              <li>LeetCode Problems</li>
              <li>Interview Scenarios</li>
              <li>Deep Dive Analysis</li>
            </ul>
          </div>

        </div>

      </section>

      {/* INSIDE EVERY PATTERN */}

      <section className="inside">

        <h3>Every Pattern Includes</h3>

        <div className="insideGrid">

          <div>🌊 Decision Flowchart</div>
          <div>🎨 Visual Intuition</div>
          <div>🚦 Pattern Recognition Radar</div>
          <div>🧠 Mental Checklist</div>
          <div>💻 Python Implementation</div>
          <div>📄 Quick Revision Cheat Sheet</div>
          <div>💼 Real Interview Case Studies</div>
          <div>⚡ Time & Space Complexity</div>

        </div>

      </section>

    </div>
  );
}