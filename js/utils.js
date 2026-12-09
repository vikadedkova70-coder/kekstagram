export const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

export const getRandomItem = (array) => array[getRandomInt(0, array.length - 1)];

export function debounce (callback, timeoutDelay = 500) {
  let timeoutId;

  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback.apply(this, args), timeoutDelay);
  };
}

export function throttle (callback, delayBetweenFrames) {
  let lastTime = -Infinity;

  return function (...args) {
    const now = Date.now();
    if (now - lastTime >= delayBetweenFrames) {
      lastTime = now;
      callback.apply(this, args);
    }
  };
}
