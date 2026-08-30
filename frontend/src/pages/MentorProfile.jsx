import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import api from "../api/axios";

function MentorProfile() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [mentor, setMentor] = useState(null);
  const [reviews, setReviews] = useState([]);

  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");

  useEffect(() => {
    loadMentor();
    loadReviews();
  }, []);

  const loadMentor = async () => {
    try {
      const res = await api.get(`mentors/${id}/`);
      setMentor(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const loadReviews = async () => {
    try {
      const res = await api.get(`reviews/mentor/${id}/`);
      setReviews(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const submitReview = async () => {

    try {

      await api.post("reviews/create/", {
        booking: 1, // Testing
        rating: Number(rating),
        review: review,
      });

      alert("⭐ Review Submitted Successfully");

      setReview("");
      setRating(5);

      loadReviews();
      loadMentor();

    } catch (err) {

      console.log(err.response?.data);
      alert("Review Failed");

    }

  };

  if (!mentor) {
    return (
      <div className="text-center mt-20 text-xl">
        Loading...
      </div>
    );
  }

  return (

    <div className="max-w-5xl mx-auto py-10 px-5">

      <div className="bg-white shadow-xl rounded-xl p-8">

        <div className="flex flex-col md:flex-row gap-8">

          <div className="w-44 h-44 rounded-full overflow-hidden border-4 border-blue-600 bg-gray-100 flex-shrink-0">
  <img
    src={
      mentor?.profile_image
        ? mentor.profile_image.startsWith("http")
          ? mentor.profile_image
          : `https://mentora-backend-rl2k.onrender.com${mentor.profile_image}`
        : "/mentor-placeholder.png"
    }
    alt={mentor?.name || "Mentor"}
    onError={(e) => {
      console.log("Mentor image failed:", e.currentTarget.src);
      e.currentTarget.src = "/mentor-placeholder.png";
    }}
    className="w-full h-full object-contain"
  />
</div>

          <div>

            <h1 className="text-4xl font-bold">
              {mentor.name}
            </h1>

            <div className="flex items-center gap-2 mt-3">

              <FaStar className="text-yellow-500" />

              <span className="font-bold">
                {mentor.average_rating}
              </span>

              <span className="text-gray-500">
                ({mentor.total_reviews} Reviews)
              </span>

            </div>

            <p className="mt-3">
              <strong>Expertise :</strong> {mentor.expertise}
            </p>

            <p>
              <strong>Experience :</strong> {mentor.experience} Years
            </p>

            <p>
              <strong>College :</strong> {mentor.college}
            </p>

            <p className="text-green-600 text-2xl font-bold mt-3">
              ₹ {mentor.hourly_fee}
            </p>

          </div>

        </div>

        <hr className="my-8" />

        <h2 className="text-2xl font-bold mb-3">
          About Mentor
        </h2>

        <p>
          {mentor.about || "No description available."}
        </p>

        <button
  type="button"
  onClick={() => {
    console.log("Book Now clicked, Mentor ID:", mentor.id);
    navigate(`/booking?mentor=${mentor.id}`);
  }}
  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg mt-8"
>
  Book Now
</button>

        <hr className="my-10" />

        <h2 className="text-3xl font-bold mb-6">
          ⭐ Student Reviews
        </h2>

        {reviews.length === 0 ? (

          <div className="bg-gray-100 rounded-lg p-5 text-center">
            No Reviews Yet
          </div>

        ) : (

          reviews.map((item) => (

            <div
              key={item.id}
              className="border rounded-xl p-5 mb-5"
            >

              <div className="flex mb-2">

                {[...Array(item.rating)].map((_, index) => (

                  <FaStar
                    key={index}
                    className="text-yellow-500 mr-1"
                  />

                ))}

              </div>

              <p>
                {item.review}
              </p>

              <p className="text-gray-500 text-sm mt-2">
                — {item.student_name}
              </p>

            </div>

          ))

        )}

        <hr className="my-10" />

        <h2 className="text-2xl font-bold mb-5">
          Write Review
        </h2>

        <div className="bg-gray-100 rounded-xl p-6">

          <label className="font-semibold">
            Rating
          </label>

          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="border w-full p-3 rounded mt-2 mb-5"
          >
            <option value="5">⭐⭐⭐⭐⭐</option>
            <option value="4">⭐⭐⭐⭐</option>
            <option value="3">⭐⭐⭐</option>
            <option value="2">⭐⭐</option>
            <option value="1">⭐</option>
          </select>

          <label className="font-semibold">
            Review
          </label>

          <textarea
            rows="4"
            value={review}
            onChange={(e) => setReview(e.target.value)}
            className="border w-full p-3 rounded mt-2"
            placeholder="Write your review..."
          />

          <button
            onClick={submitReview}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg mt-5"
          >
            Submit Review
          </button>

        </div>

      </div>

    </div>

  );

}

export default MentorProfile;