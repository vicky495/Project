function InfluencerCard({ name, niche, followers, city }) {
  return (
    <div className="bg-slate-800 p-5 rounded-xl">

      <img
        src="https://via.placeholder.com/300"
        alt=""
        className="rounded-lg"
      />

      <h2 className="text-2xl mt-3">{name}</h2>

      <p>{niche}</p>

      <p>{followers} Followers</p>

      <p>{city}</p>

      <button className="bg-pink-500 px-4 py-2 rounded mt-3">
        View Profile
      </button>

    </div>
  );
}

export default InfluencerCard;