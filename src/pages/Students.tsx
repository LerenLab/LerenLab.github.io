import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { mockUsers } from '../data/mock';
import { User, Mail, Book } from 'lucide-react';

export default function Students() {
  const { t } = useLanguage();

  const students = mockUsers.filter(u => u.role === 'student');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-gray-900">{t('studentProfiles')}</h1>
        <p className="mt-4 text-xl text-gray-500">
          View and connect with students on the platform.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {students.map((student) => (
          <div key={student.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6">
              <div className="flex items-center mb-4">
                <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xl mr-4">
                  {student.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{student.name}</h3>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Student
                  </span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start text-sm text-gray-600">
                  <Mail className="w-4 h-4 mr-2 mt-0.5 text-gray-400" />
                  <span>{student.email}</span>
                </div>
                {student.bio && (
                  <div className="flex items-start text-sm text-gray-600">
                    <Book className="w-4 h-4 mr-2 mt-0.5 text-gray-400" />
                    <span>{student.bio}</span>
                  </div>
                )}
              </div>
              <div className="mt-6 pt-4 border-t border-gray-100">
                <button className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
                  View Full Profile
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
