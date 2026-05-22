export const MAIN_CATEGORIES = {
  academic_work: 'Academic & Work',
  personal_dev: 'Personal Development'
};

export const SUB_CATEGORIES = {
  academic_work: [
    { id: 'dsa', label: 'DSA' },
    { id: 'web_dev', label: 'Web development' },
    { id: 'english', label: 'English speaking' },
    { id: 'personal_project', label: 'My personal project' },
    { id: 'typing', label: 'Keyboard typing speed improvement' },
    { id: 'mtp', label: 'MTP and academic work' },
    { id: 'freelance', label: 'Freelance work for money' }
  ],
  personal_dev: [
    { id: 'fashion', label: 'Fashion and clothing style' },
    { id: 'photos', label: 'Photos and style' },
    { id: 'workout', label: 'Body workout' },
    { id: 'meditation', label: 'Meditation and yoga' },
    { id: 'food', label: 'Food' },
    { id: 'mindset', label: 'Mindset, aura farming and psychology' },
    { id: 'skincare', label: 'Hair, face and skin care' }
  ]
};

// Map legacy 'work' and 'personal' to the new structure or generic tags.
export const getCategoryLabel = (type) => {
  if (type === 'academic_work') return MAIN_CATEGORIES.academic_work;
  if (type === 'personal_dev') return MAIN_CATEGORIES.personal_dev;
  if (type === 'work') return 'Legacy Work';
  if (type === 'personal') return 'Legacy Personal';
  return 'Other';
};

export const getSubCategoryLabel = (mainType, subId) => {
  if (!mainType || !subId || !SUB_CATEGORIES[mainType]) return null;
  const sub = SUB_CATEGORIES[mainType].find(s => s.id === subId);
  return sub ? sub.label : null;
};
