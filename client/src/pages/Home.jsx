import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import InfluencerCard from "../components/InfluencerCard";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <div className="p-10">

        <h1 className="text-3xl font-bold mb-8">
          Top Influencers
        </h1>

        <div className="grid md:grid-cols-3 gap-5">

          <InfluencerCard
            name="Vicky"
            niche="Food Blogger"
            followers="12K"
            city="Dehradun"
          />

          <InfluencerCard
            name="Rahul"
            niche="Fitness"
            followers="20K"
            city="Delhi"
          />

          <InfluencerCard
            name="Aman"
            niche="Tech"
            followers="35K"
            city="Mumbai"
          />

        </div>
      </div>

      <Footer />
    </>
  );
}

export default Home;