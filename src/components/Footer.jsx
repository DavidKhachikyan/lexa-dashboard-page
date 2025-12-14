const Footer = () => {
  return (
    <footer className="bg-white dark:bg-dark-card py-5 px-3">
      <div className="text-center">
        <p className="text-sm text-gray-600 dark:text-gray-200 flex items-center justify-center gap-1">
          © 2025 Lexa
          <span className="hidden sm:flex">
            {' '}
            - Crafted with{' '}
            <svg
              className="w-4 h-4 text-red-500 inline-block"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                clipRule="evenodd"
              />
            </svg>{' '}
            by Themesbrand.
          </span>{' '}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
