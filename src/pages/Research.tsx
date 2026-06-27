import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { mockDirections, mockProjects } from '../data/mock';
import { ChevronRight, Search } from 'lucide-react';

export default function Research() {
  const { t } = useLanguage();
  const [selectedDirection, setSelectedDirection] = useState<string | null>(null);

  const filteredProjects = selectedDirection
    ? mockProjects.filter((p) => p.directionId === selectedDirection)
    : mockProjects;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-gray-900">{t('researchDirections')}</h1>
        <p className="mt-4 text-xl text-gray-500">
          Explore our primary research areas and discover ongoing projects.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {mockDirections.map((dir) => (
          <div
            key={dir.id}
            onClick={() => setSelectedDirection(dir.id === selectedDirection ? null : dir.id)}
            className={`cursor-pointer rounded-xl overflow-hidden border-2 transition-all duration-200 ${
              selectedDirection === dir.id
                ? 'border-blue-500 shadow-md transform scale-[1.02]'
                : 'border-transparent shadow hover:shadow-md'
            } bg-white`}
          >
            <div className="h-48 overflow-hidden">
              <img src={dir.image} alt={dir.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{dir.title}</h3>
              <p className="text-gray-600 text-sm">{dir.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div>
        <div className="flex justify-between items-end mb-6 border-b border-gray-200 pb-4">
          <h2 className="text-2xl font-bold text-gray-900">
            {selectedDirection
              ? `Projects in ${mockDirections.find((d) => d.id === selectedDirection)?.title}`
              : 'All Projects'}
          </h2>
          <div className="relative text-gray-400 focus-within:text-gray-600 hidden sm:block">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5" />
            <input
              type="text"
              placeholder="Search projects..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="bg-white shadow overflow-hidden sm:rounded-md">
          <ul className="divide-y divide-gray-200">
            {filteredProjects.map((project) => (
              <li key={project.id}>
                <div className="px-4 py-4 sm:px-6 hover:bg-gray-50 transition-colors cursor-pointer flex items-center justify-between group">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-lg font-medium text-blue-600 truncate">{project.title}</p>
                      <div className="ml-2 flex-shrink-0 flex">
                        <p
                          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            project.status === 'recruiting'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {project.status.replace('-', ' ')}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 mb-2">{project.description}</p>
                    <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                      <p>
                        Direction:{' '}
                        <span className="font-medium">
                          {mockDirections.find((d) => d.id === project.directionId)?.title}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="ml-5 flex-shrink-0">
                    <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-blue-500" />
                  </div>
                </div>
              </li>
            ))}
            {filteredProjects.length === 0 && (
              <li className="px-4 py-8 text-center text-gray-500">
                No projects found for this direction.
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
