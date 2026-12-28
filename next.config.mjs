const to = (source, destination) => ({ source, destination, permanent: true });
export default {
  async redirects() {
    return [
      to('/about', '/#team'), to('/services', '/#services'), to('/products', '/#work'),
      to('/portfolio', '/#work'), to('/contact', '/#contact'),
      to('/academic-solutions', '/student-projects'), to('/final-year-projects', '/student-projects'), to('/join-us', '/affiliate'),
    ];
  },
};
