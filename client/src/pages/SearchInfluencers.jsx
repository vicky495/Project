import InfluencerCard from "../components/InfluencerCard";

function SearchInfluencers() {
  return (
    <div className="p-10">

      <h1 className="text-4xl mb-10">
        Search Influencers
      </h1>

      <div className="grid md:grid-cols-3 gap-5">

        <InfluencerCard
          name="Vicky"
          niche="Food"
          followers="15K"
          city="Dehradun"
        />

      </div>
    </div>
  );
}

export default SearchInfluencers;