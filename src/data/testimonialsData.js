// Client reviews. The home page shows a "Client reviews" section as soon as this list has an entry.
// Add an entry only when a client has written the review and approved its use, for example:
// { id: 1, quote: '...', name: '...', role: '...', company: '...', category: 'Websites', featured: true, placeholder: false }
// The /testimonials page is switched off. To use it again, restore its route in App.jsx, its links in
// Navigation.jsx and Footer.jsx, and its metadata in SEO.jsx.
export const testimonials = [
].map((item) => ({ placeholder: true, ...item }));
export const realTestimonials = testimonials.filter((item) => !item.placeholder);
export const testimonialCategories = ['All', ...new Set(testimonials.map((item) => item.category))];
