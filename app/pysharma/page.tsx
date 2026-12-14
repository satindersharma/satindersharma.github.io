
import React from 'react'
import CourseGrid from './courses/CourseGrid';

export default function HomePage() {
  return (
      <div className="mx-auto px-4 py-8">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Courses</h1>
            <p className="text-slate-600 mt-1">Browse all available courses.</p>
          </div>
        </div>
  
        <CourseGrid />
      </div>
    );
}
