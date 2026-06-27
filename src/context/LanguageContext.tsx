import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'zh';

interface Translations {
  [key: string]: {
    en: string;
    zh: string;
  };
}

const translations: Translations = {
  home: { en: 'Home', zh: '首页' },
  research: { en: 'Research', zh: '研究方向' },
  people: { en: 'People', zh: '人员' },
  students: { en: 'Students', zh: '学生档案' },
  news: { en: 'News & Events', zh: '新闻与活动' },
  login: { en: 'Login', zh: '登录' },
  logout: { en: 'Logout', zh: '登出' },
  heroTitle: { en: 'Connect with Leading Research', zh: '连接顶尖科研项目' },
  heroSubtitle: { en: 'A platform bridging ambitious students with expert mentors and cutting-edge projects.', zh: '连接雄心勃勃的学生与专业导师及前沿项目的平台。' },
  exploreResearch: { en: 'Explore Research', zh: '探索研究方向' },
  findMentor: { en: 'Find a Mentor', zh: '寻找导师' },
  researchDirections: { en: 'Research Directions', zh: '研究方向' },
  faculty: { en: 'Faculty', zh: '教师' },
  administration: { en: 'Administration', zh: '行政人员' },
  studentProfiles: { en: 'Student Profiles', zh: '学生档案' },
  loginRequired: { en: 'Login required to view student profiles.', zh: '查看学生档案需要登录。' },
};

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: keyof typeof translations) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'zh' : 'en'));
  };

  const t = (key: keyof typeof translations) => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
