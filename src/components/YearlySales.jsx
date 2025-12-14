import { colorGradients, useTheme } from '../context/ThemeContext';

const YearlySales = () => {
  const { customColor } = useTheme();

  return (
    <div className="bg-white dark:bg-dark-card rounded-md shadow-lg overflow-hidden">
      {/* Quote Section */}
      <div className={`${colorGradients[customColor]} p-6 relative`}>
        {/* Quote icon */}
        <div className="flex justify-center mb-2">
          <svg
            className="w-12 h-12 text-white opacity-50 rotate-180"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
          </svg>
        </div>

        <blockquote className="text-white text-center text-[13px] leading-relaxed">
          The European languages are members of the same family. Their separate
          existence is a myth. For science, music, sport, etc, Europe the same
          vocabulary. The languages only differ in their grammar.
        </blockquote>

        {/* Speech bubble tail */}
        <div
          className={`absolute -bottom-5 left-4 w-10 h-10 ${colorGradients[customColor]}`}
          style={{
            clipPath: 'polygon(0 18px, 66% 0px, 65% 100%, 65% 100%)',
          }}
        />
      </div>

      {/* Avatar and Name Section */}
      <div className="p-6 bg-white dark:bg-dark-card">
        <div className="flex items-center">
          <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 flex-shrink-0 mt-2 mr-4">
            <img
              src="/assets/images/inbox/avatar_1.jpg"
              alt="Marie Minnick"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="font-semibold text-base text-gray-800 dark:text-white mt-2 mb-1">
              Marie Minnick
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 ">
              Marketing Manager
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default YearlySales;
