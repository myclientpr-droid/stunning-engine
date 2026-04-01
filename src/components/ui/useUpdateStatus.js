"use client";
import { useEffect, useState } from "react";

const useUpdateStatus = (startDate, endDate) => {
  const calculateStatus = () => {
    const now = new Date();
    const start = new Date(startDate);
    const end = new Date(endDate);

    // Update not started → show countdown
    if (now < start) {
      const diff = start - now;

      return {
        status: "upcoming",
        timeLeft: {
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / (1000 * 60)) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        },
      };
    }

    // Update running
    if (now >= start && now <= end) {
      return { status: "live" };
    }

    // Update ended
    return { status: "ended" };
  };

  const [updateState, setUpdateState] = useState(calculateStatus());

  useEffect(() => {
    const interval = setInterval(() => {
      setUpdateState(calculateStatus());
    }, 1000);

    return () => clearInterval(interval);
  }, [startDate, endDate]);

  return updateState;
};

export default useUpdateStatus;