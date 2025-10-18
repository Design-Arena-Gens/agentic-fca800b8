import Image from 'next/image';

const stylists = [
  {
    name: 'Jessica',
    bio: 'Jessica is a master stylist with over 15 years of experience. She specializes in color and loves to create beautiful, natural-looking hair.',
    image: '/images/stylist1.jpg',
  },
  {
    name: 'Emily',
    bio: 'Emily is a talented stylist who is passionate about cutting and styling. She is always up-to-date on the latest trends and techniques.',
    image: '/images/stylist2.jpg',
  },
  {
    name: 'Sarah',
    bio: 'Sarah is a creative and artistic stylist who loves to think outside the box. She is an expert in updos and special occasion hair.',
    image: '/images/stylist3.jpg',
  },
];

const StylistsPage = () => {
  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">Our Stylists</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {stylists.map((stylist, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="relative h-48 w-48 mx-auto mb-4">
              <Image
                src={stylist.image}
                alt={stylist.name}
                layout="fill"
                objectFit="cover"
                className="rounded-full"
              />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{stylist.name}</h3>
            <p className="text-gray-600">{stylist.bio}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StylistsPage;
