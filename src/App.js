import React from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import RegistrationForm from "./components/RegistrationForm";
import MotivationSection from "./components/MotivationSection";
import BookRecommendation from "./components/BookRecommendation";
import FeedbackForm from "./components/FeedbackForm";
import SuggestionForm from "./components/SuggestionForm";

function App() {
  return (
    <div>
      <Navbar />
      <RegistrationForm />
      <MotivationSection />
      <BookRecommendation />
      <FeedbackForm />
      <SuggestionForm />
    </div>
  );
}

export default App;