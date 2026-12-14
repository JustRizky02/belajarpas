import '@testing-library/jest-dom/vitest';

// jsdom belum mengimplementasikan scrollTo
window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
