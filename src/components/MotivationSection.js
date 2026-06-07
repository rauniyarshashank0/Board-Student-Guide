import React, { useState, useEffect } from "react";
import axios from "axios";

function MotivationSection() {

  const [quote, setQuote] = useState("Loading quote...");

  const getQuotes = async () => {
    try {
      const response = await axios.get(
        "https://api.quotable.io/random"
      );

      setQuote(response.data.content);
    } catch (error) {
      console.log("Error fetching quote:", error);
      setQuote("Unable to load quote.");
    }
  };

  useEffect(() => {
    getQuotes();
  }, []);

  return (
    <div className="card">

      <h2>📚 Daily Motivation for Students</h2>

      <hr />

      <h3>
        "कठिन परिश्रम का कोई विकल्प नहीं।"
      </h3>

      <p>
        There is no substitute for hard work.
      </p>

      <hr />

      <h3>
        "जो गिरने से डरते हैं, वो कभी उड़ान नहीं भरते।"
      </h3>

      <p>
        Those who fear falling never learn to fly.
      </p>

      <hr />

      <h3>
        "सपने वो नहीं जो नींद में आते हैं,
        सपने वो हैं जो आपको सोने नहीं देते।"
      </h3>

      <p>
        Dreams are not what you see while sleeping;
        dreams are what keep you awake.
      </p>

      <hr />

      <h2>🌟 Today's Motivational Quote (API)</h2>

      <p>{quote}</p>

      <button onClick={getQuotes}>
        Get New Quote
      </button>

    </div>
  );
}

export default MotivationSection;