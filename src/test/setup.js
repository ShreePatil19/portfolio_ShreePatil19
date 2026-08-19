import '@testing-library/jest-dom/vitest';

// jsdom has no IntersectionObserver. Provide a stub that records instances so
// tests can trigger intersection manually when they need to.
class IntersectionObserverStub {
  constructor(callback) {
    this.callback = callback;
    IntersectionObserverStub.instances.push(this);
  }

  observe(el) {
    this.el = el;
  }

  unobserve() {}

  disconnect() {}

  trigger() {
    this.callback([{ isIntersecting: true, target: this.el }], this);
  }
}
IntersectionObserverStub.instances = [];
globalThis.IntersectionObserver = IntersectionObserverStub;

if (!window.matchMedia) {
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    addEventListener() {},
    removeEventListener() {},
  });
}

if (!window.scrollTo) {
  window.scrollTo = () => {};
}
