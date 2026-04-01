"use client";

import { useUser } from "@/contexts/UserContext";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function EditProfile() {
  const { session, status, user } = useUser();
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    profession: "",
    bio: "",
    location: "",
    website: ""
  });

  const [loading, setLoading] = useState(false);

  // Protect page + load user data
  useEffect(() => {
    if (status === "loading") return;

    if (!session) {
      router.push("/");
      return;
    }

    if (user) {
      setFormData({
        name: user.name || "",
        profession: user.profession || "",
        bio: user.bio || "",
        location: user.location || "",
        website: user.website || ""
      });
    }
  }, [session, status, user, router]);

  // handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await axios.put("/api/profile", formData);

      router.push("/auth/user/profile");

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-48 flex justify-center items-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto py-10 px-4">

      <h1 className="text-2xl font-semibold mb-6">
        Edit Profile
      </h1>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 bg-white p-6 rounded-lg shadow"
      >
        
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium">Email</label>
          <input
            type="text"
            value={user?.email}
            disabled
            className="border rounded-md px-3 py-2 bg-gray-100"
          />
        </div>
        
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium">Username</label>
          <input
            type="text"
            value={user?.username}
            disabled
            className="border rounded-md px-3 py-2 bg-gray-100"
          />
        </div>

        {/* Name */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="border rounded-md px-3 py-2"
          />
        </div>

        {/* Profession */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium">Profession</label>
          <input
            type="text"
            name="profession"
            value={formData.profession}
            onChange={handleChange}
            className="border rounded-md px-3 py-2"
          />
        </div>

        {/* Bio */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium">Bio</label>
          <textarea
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            rows="3"
            className="border rounded-md px-3 py-2"
          />
        </div>

        {/* Location */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium">Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="border rounded-md px-3 py-2"
          />
        </div>

        {/* Website */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium">Website</label>
          <input
            type="text"
            name="website"
            value={formData.website}
            onChange={handleChange}
            className="border rounded-md px-3 py-2"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="bg-black text-white py-2 rounded-md hover:bg-gray-800 transition"
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>

      </form>
    </div>
  );
}