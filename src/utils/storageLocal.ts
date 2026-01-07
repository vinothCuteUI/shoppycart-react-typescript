
export const getFromStorage = (name: string) => {
  const stored = localStorage.getItem(name);
  return stored ? JSON.parse(stored) : [];
};

export const saveToStorage = <T,>(name:string, items: T) => {
  localStorage.setItem(name, JSON.stringify(items));
};
export const clearToStorage = (name: string) => {
  localStorage.removeItem(name);
};