import InstructorGrid from "./InstructorGrid";

export default function InstructorsPage() {
  return (
    <div className="mx-auto px-4 py-8">
      <h1 className="text-2xl md:text-3xl font-bold">Instructors</h1>
      <p className="text-slate-600 mt-1">
        Meet the team behind the courses.
      </p>

      <div className="mt-6">
        <InstructorGrid />
      </div>
    </div>
  );
}
