// Single place for business details that appear on the site and in structured data.
// Only add values that are real: empty fields are simply left out everywhere.

export const siteInfo = {
  // Fill in the business address once it is confirmed (it is also emitted in the schema).
  address: { street: '', locality: '', region: '', postalCode: '', country: 'India' },
};

// Public BrandPixo profiles. Listed in the structured data; Instagram is also linked in the footer.
// Add LinkedIn and Facebook here once their exact page links are confirmed.
export const socialProfiles = {
  instagram: 'https://www.instagram.com/brandpixo/',
};

// "City, State, India" with whatever is known.
export const locationLabel = () => {
  const { locality, region, country } = siteInfo.address;
  return [locality, region, country].filter(Boolean).join(', ');
};
