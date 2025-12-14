import { Search } from 'lucide-react';
import { useState } from 'react';

const SearchBar = () => {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <>
      {/* Search - Desktop */}
      <div className="hidden lg:flex items-center bg-[#ffffff1a] rounded-full">
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent border-none outline-none text-sm placeholder-black dark:placeholder-gray-400  placeholder-text w-56 h-[38px] pl-5 text-[#adb5bd]"
        />
        <Search
          size={18}
          className="text-black dark:text-white text-opacity-60 mr-5"
        />
      </div>

      {/* Search Icon - Mobile */}
      <button
        onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
        className="lg:hidden text-black dark:text-white"
      >
        <Search size={20} />
      </button>

      {/* Mobile Search Dropdown */}
      {mobileSearchOpen && (
        <div className="lg:hidden bg-white dark:bg-secondary absolute top-[71px] right-0 z-50 p-4  left-auto w-full sm:w-[230px]  shadow-lg">
          <div className="flex items-center border border-gray-600 rounded-md overflow-hidden">
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent border-none outline-none text-sm placeholder-gray-400 w-full h-[42px] pl-5 text-white"
              autoFocus
            />
            <button className="bg-primary h-[42px] px-3 flex items-center justify-center">
              <Search size={14} className="text-white" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default SearchBar;
