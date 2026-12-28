export const goToStory = (path: string) => {
  const parentWindow = window.parent ?? window;
  const url = new URL(parentWindow.location.href);
  url.searchParams.set('path', path);
  parentWindow.location.assign(url.toString());
};
