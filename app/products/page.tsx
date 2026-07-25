import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ProductSearchFilter from "@/components/ProductSearchFilter";

export const metadata: Metadata = {
  title: "Products",
  description: "Nine elevator categories engineered by Vizag Elevators — home, passenger, hospital, capsule, hydraulic, MRL, commercial, glass, and fully customised elevators.",
};

export default function ProductsPage() {
  return (
    <section className="px-5 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow mb-6">Floor 2</p>
        <SectionHeading
          eyebrow="Products"
          title="Nine elevator categories. Every one engineered to the building it serves."
          description="Search or filter by category to find the right fit for your building."
        />
        <div className="mt-14">
          <ProductSearchFilter />
        </div>
      </div>
    </section>
  );
}
