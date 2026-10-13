"use client";

import { CheckCircle } from 'lucide-react';

interface CourseDetailsClientProps {
  courseId: string;
}

export function CourseDetailsClient({ courseId }: CourseDetailsClientProps) {
  const handleEnroll = () => {
    alert(`Fluxo de inscrição para o curso ${courseId} em desenvolvimento!`);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <button
        onClick={handleEnroll}
        className="flex-1 flex items-center justify-center gap-2 bg-brand-teal hover:bg-brand-teal/90 text-white font-semibold py-3 px-6 rounded-xl transition-all shadow-sm cursor-pointer"
      >
        <CheckCircle size={18} />
        Inscrever-se nesta Oficina
      </button>
    </div>
  );
}