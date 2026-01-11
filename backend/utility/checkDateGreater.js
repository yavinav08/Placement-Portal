export const checkGreaterThanEqualToday = (date) => {
  let diff = date.getTime() - new Date().getTime();
  diff = diff / 1000;
  diff = diff / (24 * 60 * 60);
  return diff > -1;
};
