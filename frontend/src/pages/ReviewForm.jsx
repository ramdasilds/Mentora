import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import api from "../api/axios";

function ReviewForm() {

  const { bookingId } = useParams();
  const navigate = useNavigate();

  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);

  const submitReview = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      await api.post("reviews/create/", {
        booking: bookingId,
        rating: Number(rating),
        review: review,
      });

      alert("⭐ Review Submitted Successfully");

      navigate("/my-bookings");

    } catch (err) {

      console.log(err.response?.data);

      alert(
        err.response?.data?.detail ||
        "Review Submission Failed"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="max-w-xl mx-auto py-10">

      <div className="bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold mb-8">
          ⭐ Rate Your Mentor
        </h1>

        <label className="font-semibold">
          Rating
        </label>

        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="border w-full p-3 rounded mt-2 mb-5"
        >
          <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
          <option value="4">⭐⭐⭐⭐ Very Good</option>
          <option value="3">⭐⭐⭐ Good</option>
          <option value="2">⭐⭐ Average</option>
          <option value="1">⭐ Poor</option>
        </select>

        <label className="font-semibold">
          Review
        </label>

        <textarea
          rows="5"
          value={review}
          onChange={(e) => setReview(e.target.value)}
          className="border w-full p-3 rounded mt-2"
          placeholder="Write your experience with this mentor..."
          required
        />

        <button
          onClick={submitReview}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white w-full py-3 rounded-lg mt-6"
        >
          {loading ? "Submitting..." : "Submit Review"}
        </button>

      </div>

    </div>

  );

}

export default ReviewForm;