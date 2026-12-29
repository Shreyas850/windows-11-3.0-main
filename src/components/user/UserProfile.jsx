import React from "react";

function generateInitials(name) {
  if (!name || typeof name !== "string") return "U";

  const initials = name
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();

  return initials || "U";
}

function UserProfile({ name }) {
  return (
    <div className="flex h-full w-28 items-center justify-center rounded-full bg-blue-500 text-white select-none">
      {name ? (
        <span className="text-2xl font-normal">{generateInitials(name)}</span>
      ) : (
        <img
          src="/profile.jpg"
          alt="Profile"
          className="h-full w-full rounded-full object-cover"
        />
      )}
    </div>
  );
}

export { UserProfile, generateInitials };
export default UserProfile;
