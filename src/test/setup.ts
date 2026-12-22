import "@testing-library/jest-dom/vitest";

window.matchMedia = ((query: string) => ({ matches: false, media: query, addEventListener() {}, removeEventListener() {} })) as unknown as typeof window.matchMedia;
class Observer { observe() {} unobserve() {} disconnect() {} }
window.IntersectionObserver = Observer as unknown as typeof IntersectionObserver;
// jsdom has no canvas. Returning null is what a browser without WebGL does.
HTMLCanvasElement.prototype.getContext = (() => null) as unknown as typeof HTMLCanvasElement.prototype.getContext;
