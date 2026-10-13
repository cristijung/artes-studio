import { Suspense } from 'react';
import { CoursesList } from '../../features/components/courses/CoursesList';

export default function CoursesPage() {
  return (
    <Suspense fallback={<div className="text-center py-12 text-muted">A carregar oficinas...</div>}>
      <CoursesList />
    </Suspense>
  );
}