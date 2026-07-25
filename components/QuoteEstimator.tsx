"use client";

import { useMemo, useState } from "react";
import { company } from "@/data/company";

type BuildingType = "Independent House" | "Apartment Block" | "Commercial / Office" | "Hospital";

const BASE_PRICE: Record<BuildingType, number> = {
  "Independent House": 450000,
  "Apartment Block": 900000,
  "Commercial / Office": 1100000,
  Hospital: 1600000,
};

const PER_FLOOR: Record<BuildingType, number> = {
  "Independent House": 60000,
  "Apartment Block": 90000,
  "Commercial / Office": 110000,
  Hospital: 150000,
};

function formatINR(n: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function QuoteEstimator() {
  const [buildingType, setBuildingType] = useState<BuildingType>("Apartment Block");
  const [floors, setFloors] = useState(4);

  const { low, high } = useMemo(() => {
    const base = BASE_PRICE[buildingType] + PER_FLOOR[buildingType] * Math.max(floors - 2, 0);
    return { low: Math.round((base * 0.9) / 1000) * 1000, high: Math.round((base * 1.15) / 1000) * 1000 };
  }, [buildingType, floors]);

  return (
    <div className="panel-brushed p-7 sm:p-9">
      <p className="eyebrow mb-2">Instant Estimate</p>
      <h3 className="font-display text-2xl text-ivory">
        Get a rough budget in seconds
      </h3>
      <p className="mt-2 text-sm text-steel-300">
        A ballpark range based on typical installs — a site survey gives you an exact quote.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="buildingType" className="mb-2 block text-xs eyebrow">
            Building type
          </label>
          <select
            id="buildingType"
            value={buildingType}
            onChange={(e) => setBuildingType(e.target.value as BuildingType)}
            className="focus-ring w-full border border-shaft-line bg-shaft-panel px-4 py-3 text-sm text-ivory"
          >
            {(Object.keys(BASE_PRICE) as BuildingType[]).map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="floors" className="mb-2 block text-xs eyebrow">
            Number of floors: <span className="text-brass">{floors}</span>
          </label>
          <input
            id="floors"
            type="range"
            min={2}
            max={20}
            value={floors}
            onChange={(e) => setFloors(Number(e.target.value))}
            className="focus-ring w-full accent-brass"
            aria-valuemin={2}
            aria-valuemax={20}
            aria-valuenow={floors}
          />
          <div className="mt-1 flex justify-between text-xs text-steel-500">
            <span>2</span>
            <span>20</span>
          </div>
        </div>
      </div>

      <div className="mt-8 border-t border-shaft-line pt-6">
        <p className="text-xs text-steel-500">Estimated range</p>
        <p className="mt-1 font-display text-3xl text-brass">
          {formatINR(low)} – {formatINR(high)}
        </p>
        <p className="mt-3 text-xs text-steel-500">
          Excludes civil work, custom finishes, and site-specific factors. Not a final quote.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-4">
        <a href="#enquiry" className="btn-primary">
          Get an exact quote →
        </a>
        <a href={`tel:${company.phonesRaw[0]}`} className="btn-outline">
          Call {company.phones[0]}
        </a>
      </div>
    </div>
  );
}
