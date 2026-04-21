import { useContext } from "react";
import { LanguageContext } from "../Context/LanguageContext";

export default function LanguageSwitcher() {
  const { language, toggleLanguage } = useContext(LanguageContext);

  return (
    <div className="flex justify-center mt-6">
      <button
        onClick={toggleLanguage}
        className="px-6 py-2 bg-blue-400 text-white text-sm rounded-xl"
      >
        Switch Language (Current: {language})
      </button>
    </div>
  );
}