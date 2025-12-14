import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { languages } from '../data/mockData';

const LanguageSelector = () => {
  const [languageDropdownOpen, setLanguageDropdownOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState({
    flag: '🇺🇸',
    name: 'English',
    icon: 'assets/icons/us.jpg',
  });

  const toggleLanguageDropdown = () => {
    setLanguageDropdownOpen(!languageDropdownOpen);
  };

  const closeLanguageDropdown = () => {
    setLanguageDropdownOpen(false);
  };

  const handleLanguageSelect = (lang) => {
    setSelectedLanguage(lang);
    setLanguageDropdownOpen(false);
  };

  return (
    <div className="relative hidden lg:flex">
      <button
        onClick={toggleLanguageDropdown}
        className="hidden sm:flex items-center text-black dark:text-[#ffffffb3] min-w-[100px]"
      >
        <img
          src={selectedLanguage.icon}
          alt={selectedLanguage.name}
          className="w-6 h-4 object-cover rounded-sm mr-2"
        />
        <span className="text-sm">{selectedLanguage.name}</span>
        <ChevronDown size={12} className="ml-1 opacity-70" />
      </button>

      {/* Dropdown Menu */}
      {languageDropdownOpen && (
        <>
          {/* Overlay to close dropdown */}
          <div
            className="fixed inset-0 z-40"
            onClick={closeLanguageDropdown}
          ></div>

          <div className="absolute top-full left-0 mt-2 w-36 bg-gray-800 dark:bg-[#2a2f3f] rounded-md shadow-xl border border-gray-700 overflow-hidden z-50">
            {languages.map((lang, index) => (
              <button
                key={index}
                onClick={() => handleLanguageSelect(lang)}
                className={`w-full flex items-center space-x-2.5 px-4 py-2.5 text-sm transition-colors ${
                  selectedLanguage.name === lang.name
                    ? 'bg-primary text-white'
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
              >
                <img
                  src={lang.icon}
                  alt={lang.name}
                  className="w-5 h-3.5 object-cover rounded-sm"
                />
                <span className="text-sm">{lang.name}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default LanguageSelector;
