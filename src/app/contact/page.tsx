const ContactPage = () => {
  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">Contact Us</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Get in Touch</h2>
          <form>
            <div className="mb-4">
              <label htmlFor="name" className="block text-gray-600 mb-2">Name</label>
              <input type="text" id="name" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500" />
            </div>
            <div className="mb-4">
              <label htmlFor="email" className="block text-gray-600 mb-2">Email</label>
              <input type="email" id="email" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500" />
            </div>
            <div className="mb-4">
              <label htmlFor="message" className="block text-gray-600 mb-2">Message</label>
              <textarea id="message" rows={5} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"></textarea>
            </div>
            <button type="submit" className="bg-pink-500 text-white px-6 py-2 rounded-lg hover:bg-pink-600">Send Message</button>
          </form>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Location</h2>
          <p className="text-gray-600 mb-4">
            123 Main Street<br />
            Anytown, USA 12345
          </p>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact Info</h2>
          <p className="text-gray-600 mb-4">
            Phone: (123) 456-7890<br />
            Email: info@shearelegance.com
          </p>
          <div className="h-64 bg-gray-200 rounded-lg">
            {/* Placeholder for map */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
