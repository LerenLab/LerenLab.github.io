import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex justify-center md:justify-start space-x-6 md:order-2">
            <span className="text-gray-400 hover:text-gray-500 text-sm">
              Powered by Notion
            </span>
          </div>
          <div className="mt-8 md:mt-0 md:order-1 flex flex-col items-center md:items-start">
            <p className="text-center md:text-left text-base text-gray-400">
              &copy; {new Date().getFullYear()} ResearchConnect. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
