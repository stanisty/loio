export const getBadgeCount = (count: unknown) => {
  if (typeof count !== "number" || isNaN(+count)) return 0;

  return count > 99 ? "99+" : count;
};
