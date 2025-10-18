import Image from 'next/image';
import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      <section className="relative h-[500px] w-full">
        <Image
          src="/images/hero.jpg"
          alt="Salon interior"
          layout="fill"
          objectFit="cover"
          className="brightness-50"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center">
          <h1 className="text-5xl font-bold mb-4">Shear Elegance</h1>
          <p className="text-xl mb-8">A modern hair salon for all your styling needs.</p>
          <Link href="/contact" className="bg-pink-500 text-white px-6 py-3 rounded-lg text-lg hover:bg-pink-600">
            Book an Appointment
          </Link>
        </div>
      </section>

      <section className="container mx-auto px-6 py-12">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Welcome to Shear Elegance</h2>
          <p className="text-lg text-gray-600">
            At Shear Elegance, we believe that your hair is your best accessory. Our talented team of stylists is dedicated to providing you with the highest quality services in a warm and welcoming environment. Whether you&apos;re looking for a fresh new cut, a bold new color, or a stunning style for a special occasion, we&apos;re here to help you look and feel your best.
          </p>
        </div>
      </section>
    </>
  );
}