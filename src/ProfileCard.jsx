import { useState } from "react";

export default function ProfileCard() {
  // State for tabs
  const [activeTab, setActiveTab] = useState("Posts");

  const tabs = ["Posts", "Comments", "Videos", "Saved Posts"]

  // Example user data (could come from props or API)
  const user = {
    name: "Cristiano Ronaldo",
    username: "@7Ronaldo",
    bio: "Ronaldo Always! Living and breathing football. Ronaldo's biggest supporter.",
    followers: 559000,
    following: 109,
    posts: 245,
    favorite: "Ronaldo",
    club: "Dortmund since 2004",
    badge: "Veteran",
  };

  return (
    <div className="max-w-md mx-auto my-5 bg-white shadow rounded-lg overflow-hidden">
      {/* Banner */}
      <div className="relative">
        <img
          src="https://via.placeholder.com/600x200"
          alt="cover"
          className="w-full h-32 object-cover border"
        />
        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
          <img
            src="https://via.placeholder.com/100"
            alt="profile"
            className="w-24 h-24 rounded-full border-4 bg-white"
          />
        </div>
      </div>

      {/* Profile Info */}
      <div className="pt-16 text-center px-4">
        <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
        <p className="text-gray-500">{user.username}</p>

        {/* Actions */}
        <div className="flex justify-center gap-4 mt-3">
          <button className="px-4 py-1 bg-yellow-400 text-black rounded-lg font-medium hover:bg-yellow-500">
            Follow
          </button>
          <button className="px-4 py-1 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300">
            Message
          </button>
        </div>

        {/* Bio */}
        <p className="mt-3 text-gray-600 text-sm italic">{user.bio}</p>

        {/* Stats */}
        <div className="flex justify-around text-sm mt-4 border-t pt-3">
          <div>
            <span className="font-bold">{user.followers.toLocaleString()}</span>
            <p className="text-gray-500">Followers</p>
          </div>
          <div>
            <span className="font-bold">{user.following}</span>
            <p className="text-gray-500">Following</p>
          </div>
          <div>
            <span className="font-bold">{user.posts}</span>
            <p className="text-gray-500">Posts</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 border-t">
        <div className="flex">
          {tabs.map((tab, index) => (
            <button key={index} onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 text-sm font-medium ${
                activeTab === tab
                  ? "text-green-600 border-b-2 border-green-600"
                  : "text-gray-600"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="p-4 text-center text-gray-600">
        {activeTab === "Posts" && <p>You haven't posted anything yet.</p>}
        {activeTab === "Comments" && <p>No comments available.</p>}
        {activeTab === "Videos" && <p>No videos uploaded yet.</p>}
        {activeTab === "Saved Posts" && <p>No saved posts yet.</p>}
      </div>
    </div>
  );
}
