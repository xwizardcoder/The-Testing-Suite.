"use client";

import { useEffect, useState } from "react";

export default function User() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch("/api/user")
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, []);

  return (
    <p className="text-gray-700">
      {user ? user.name : "Loading..."}
    </p>
  );
}