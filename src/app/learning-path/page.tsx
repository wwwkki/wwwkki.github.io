import SectionHeading from "@/components/legacy/SectionHeading";
import TimelineItem from "@/components/legacy/TimelineItem";
import { learningPath } from "@/data/learning-path";

export default function LearningPathPage() {
  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Learning Path"
          description="Sample learning milestones from the original site template"
        />

        <div className="mt-8">
          {learningPath.map((milestone, index) => (
            <TimelineItem
              key={milestone.id}
              milestone={milestone}
              isLast={index === learningPath.length - 1}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
