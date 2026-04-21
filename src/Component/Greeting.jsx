import React from "react";
import { useContext } from "react";
import { LanguageContext } from "../Context/LanguageContext";

export default function Greeting() {
  const { language } = useContext(LanguageContext);

 const messages = {
  en: "Welcome to our application. This platform is designed to help you manage your daily tasks more efficiently and stay organized. You can easily switch between languages, explore different features, and enjoy a smooth user experience.",
  fr: "Bienvenue dans notre application. Cette plateforme est conçue pour vous aider à gérer vos tâches quotidiennes plus efficacement et à rester organisé. Vous pouvez facilement changer de langue, explorer différentes fonctionnalités et profiter d’une expérience utilisateur fluide."
};

  return (
    <h1 className="flex items-center justify-center min-h-screen bg-gray-100 p-5">
      {messages[language]}
    </h1>
  );
}
