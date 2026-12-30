"use client";

import { useEffect, useState } from "react";

function completedYears(startMonth, today) {
  const [year, month] = startMonth.split("-").map(Number);
  const beforeAnniversary = today.getUTCMonth() + 1 < month;
  return Math.max(0, today.getUTCFullYear() - year - (beforeAnniversary ? 1 : 0));
}

export default function SkillTenure({ startMonths, initialDate }) {
  const [today, setToday] = useState(initialDate);

  useEffect(() => {
    // Refresh the static page's build date on load and at each UTC midnight.
    let timer;
    function refresh() {
      const now = new Date();
      setToday(now);
      const midnight = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1);
      timer = setTimeout(refresh, midnight - now.getTime());
    }
    refresh();
    return () => clearTimeout(timer);
  }, []);

  const labels = Object.entries(startMonths).map(([skill, start]) => {
    const years = completedYears(start, today);
    return `${years} ${years === 1 ? "year" : "years"} with ${skill}`;
  });

  return <p>{labels.join(" · ")}</p>;
}
