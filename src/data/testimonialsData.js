// No testimonials are published yet: the sample quotes and the /testimonials page were taken down.
// Add an entry only when a client has written the quote and approved its use, for example:
// { id: 1, quote: '...', name: '...', role: '...', company: '...', category: 'Websites', featured: true, placeholder: false }
// Entries with `placeholder: false` appear on the home page. Before adding one, restore the /testimonials
// route (App.jsx), its links (Navigation.jsx, Footer.jsx) and its metadata (SEO.jsx).
export const testimonials = [
].map((item) => ({ placeholder: true, ...item }));
export const realTestimonials = testimonials.filter((item) => !item.placeholder);
export const testimonialCategories = ['All', ...new Set(testimonials.map((item) => item.category))];
