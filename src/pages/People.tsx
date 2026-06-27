import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { mockPeople } from '../data/mock';

export default function People() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'faculty' | 'admin'>('faculty');

  const filteredPeople = mockPeople.filter((p) => p.type === activeTab);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-gray-900">{t('people')}</h1>
        <p className="mt-4 text-xl text-gray-500">
          Meet our dedicated faculty and administrative staff.
        </p>
      </div>

      <div className="border-b border-gray-200 mb-8">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('faculty')}
            className={`${
              activeTab === 'faculty'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-lg`}
          >
            {t('faculty')}
          </button>
          <button
            onClick={() => setActiveTab('admin')}
            className={`${
              activeTab === 'admin'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-lg`}
          >
            {t('administration')}
          </button>
        </nav>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPeople.map((person) => (
          <div key={person.id} className="bg-white rounded-lg shadow overflow-hidden flex flex-col">
            <div className="aspect-w-3 aspect-h-4 bg-gray-200">
              <img
                src={person.avatar}
                alt={person.name}
                className="object-cover w-full h-64"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-xl font-bold text-gray-900 mb-1">{person.name}</h3>
              <p className="text-sm font-medium text-blue-600 mb-1">{person.title}</p>
              <p className="text-xs text-gray-500 mb-4 uppercase tracking-wider">{person.department}</p>
              <p className="text-gray-600 text-sm flex-1">{person.bio}</p>
              <button className="mt-4 w-full bg-gray-50 text-gray-900 py-2 rounded-md border border-gray-200 text-sm font-medium hover:bg-gray-100 transition-colors">
                View Profile
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
