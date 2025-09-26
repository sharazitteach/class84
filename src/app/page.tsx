import Image from "next/image";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="hero py-20">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Welcome to TechStartup</h1>
          <p className="text-xl mb-8">Innovating the future, one line of code at a time.</p>
          <Image
            src="/shari.jpg"
            alt="Hero Image"
            width={600}
            height={400}
            className="rounded-xl shadow-lg border border-gray-200 mx-auto"
          />
        </div>
      </section>
    </div>
  );
};

export default Home;
