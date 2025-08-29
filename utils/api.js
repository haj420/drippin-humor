// utils/api.js

export const fetchEngagementData = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        likes: Math.floor(Math.random() * 2000),
        comments: Math.floor(Math.random() * 500),
        shares: Math.floor(Math.random() * 150),
      });
    }, 1000); // Simulate network delay
  });
};

export const fetchFinancialData = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        revenue: `$${(Math.random() * 5000).toFixed(2)}`,
        expenses: `$${(Math.random() * 2000).toFixed(2)}`,
      });
    }, 1000);
  });
};
