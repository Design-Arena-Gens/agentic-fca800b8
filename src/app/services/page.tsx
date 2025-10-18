import ServiceCard from '@/components/ServiceCard';

const services = [
  {
    title: 'Haircut & Style',
    description: 'A classic haircut and style, tailored to your preferences.',
    price: '$50',
  },
  {
    title: 'Color & Highlights',
    description: 'Full color, partial, or full highlights to brighten up your look.',
    price: '$120',
  },
  {
    title: 'Balayage',
    description: 'A beautiful, natural-looking hair coloring technique.',
    price: '$180',
  },
  {
    title: 'Updo & Styling',
    description: 'Perfect for special occasions, weddings, or a night out.',
    price: '$75',
  },
  {
    title: 'Deep Conditioning Treatment',
    description: 'A revitalizing treatment to nourish and restore your hair.',
    price: '$40',
  },
  {
    title: 'Keratin Treatment',
    description: 'Smooth and straighten your hair for a frizz-free look.',
    price: '$250',
  },
];

const ServicesPage = () => {
  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">Our Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <ServiceCard key={index} {...service} />
        ))}
      </div>
    </div>
  );
};

export default ServicesPage;
