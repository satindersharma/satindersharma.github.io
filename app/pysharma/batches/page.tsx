import BatchFilters from "./BatchFilters";

export default function BatchesPage() {
  return (
    <div className="mx-auto px-4 py-8">
      <h1 className="text-2xl md:text-3xl font-bold">Batches</h1>
      <p className="text-slate-600 mt-1">
        Morning and evening batches for each course.
      </p>

      <div className="mt-6">
        <BatchFilters />
      </div>
    </div>
  );
}
