import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { mockNews } from '../data/mock';
import { Calendar as CalendarIcon, FileText } from 'lucide-react';

export default function News() {
  const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-gray-900">{t('news')}</h1>
        <p className="mt-4 text-xl text-gray-500">
          Stay updated with announcements and upcoming events.
        </p>
      </div>

      <div className="space-y-8">
        {mockNews.map((item) => (
          <div key={item.id} className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
            <div className="p-6 flex-1">
              <div className="flex items-center gap-2 mb-3">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  item.type === 'event' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                }`}>
                  {item.type === 'event' ? <CalendarIcon className="w-3 h-3 mr-1" /> : <FileText className="w-3 h-3 mr-1" />}
                  {item.type.toUpperCase()}
                </span>
                <span className="text-sm text-gray-500">{new Date(item.date).toLocaleDateString()}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.summary}</p>
              <div className="mt-4">
                <button className="text-blue-600 font-medium text-sm hover:text-blue-800 flex items-center">
                  Read more
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
