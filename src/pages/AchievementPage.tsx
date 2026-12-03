import { useEffect, useState } from 'react';
import { Award, X, ZoomIn } from 'lucide-react';
import { COURSE_INFO, TEAM_MEMBERS, type TeamMember } from '../data/marblyData';
import ResilientImage from '../components/ResilientImage';

interface AchievementPageProps {
  selectedMemberId: string | null;
  onSelectMember: (memberId: string | null) => void;
}

export default function AchievementPage({
  selectedMemberId,
  onSelectMember,
}: AchievementPageProps) {
  const [boardOpen, setBoardOpen] = useState(false);

  const activeMember: TeamMember | null =
    TEAM_MEMBERS.find((m) => m.id === selectedMemberId) || null;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onSelectMember(null);
        setBoardOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSelectMember]);

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Header & Cohort Overview */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5DDD5]">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-medium text-[#8B4513]">
              Personal Achievement · {COURSE_INFO.courseCode} {COURSE_INFO.section} ({COURSE_INFO.group})
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1E1916]">
              Group 1 Founding Members & Achievements
            </h1>
            <p className="text-sm sm:text-base text-[#574B44]">
              Seven Universiti Malaysia Sabah undergraduates leading Marbly Danza across executive
              strategy, finance, documentation, logistics, multimedia, and customer outreach.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 bg-white border border-[#E5DDD5] rounded-xl px-5 py-4 shrink-0">
            <div>
              <div className="text-xs text-[#78685E]">Team Size</div>
              <div className="font-mono text-lg font-semibold text-[#1E1916] tabular-nums">
                7 Members
              </div>
            </div>
            <div>
              <div className="text-xs text-[#78685E]">Individual Quota</div>
              <div className="font-mono text-lg font-semibold text-[#8B4513] tabular-nums">
                RM 150 / person
              </div>
            </div>
            <div>
              <div className="text-xs text-[#78685E]">Total Target</div>
              <div className="font-mono text-lg font-semibold text-[#1E1916] tabular-nums">
                RM 1,050
              </div>
            </div>
          </div>
        </div>

        {/* 3-Column Student Achievement Grid with Real Portraits */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM_MEMBERS.map((member, index) => (
            <div
              key={member.id}
              className="bg-white border border-[#E5DDD5] rounded-2xl p-6 flex flex-col justify-between space-y-5 hover:-translate-y-0.5 hover:shadow-lg hover:border-[#C9B7A8] transition-all duration-150"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="w-20 h-20 rounded-xl overflow-hidden border border-[#E5DDD5] bg-[#F3EFEA] shrink-0">
                    <ResilientImage
                      src={member.avatarSrc}
                      alt={`${member.name} portrait`}
                      fallbackTitle={member.shortName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-mono text-[#78685E] tabular-nums">
                      {member.matricNo}
                    </div>
                    <div className="text-xs text-[#8B4513] font-medium mt-0.5">
                      Founder 0{index + 1}
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="font-display text-xl font-semibold text-[#1E1916] leading-snug">
                    {member.name}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#574B44] mt-1">
                    <span className="font-semibold text-[#8B4513]">{member.role}</span>
                    <span aria-hidden="true">·</span>
                    <span>{member.department}</span>
                  </div>
                </div>

                <p className="text-sm text-[#574B44] leading-relaxed">
                  {member.contributionHighlight}
                </p>
              </div>

              <div className="pt-4 border-t border-[#F3EFEA] flex items-center justify-between gap-3">
                <div className="text-xs text-[#78685E] font-mono tabular-nums">
                  Quota: RM{member.targetRevenueRm} · ~{member.targetBoxes} boxes
                </div>
                <button
                  type="button"
                  onClick={() => onSelectMember(member.id)}
                  className="text-xs font-semibold text-[#8B4513] hover:text-[#68320C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  View Profile →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Official Organization Board */}
        <div className="bg-white border border-[#E5DDD5] rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#8B4513]">
              <Award className="w-4 h-4" />
              <span>Group 1 Visual Roster</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E1916]">
              Official Marbly Danza Organization Chart
            </h2>
            <p className="text-sm text-[#574B44] leading-relaxed">
              Every team member contributes equally to Marbly Danza’s RM1,050 sales objective while
              leading specialized operational duties balanced around UMS lecture timetables.
            </p>
            <button
              type="button"
              onClick={() => setBoardOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#1E1916] bg-[#F3EFEA] rounded-md hover:bg-[#E7DFD5] transition-colors cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
              <span>Inspect Full Roster Poster</span>
            </button>
          </div>

          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() => setBoardOpen(true)}
              className="w-full rounded-xl overflow-hidden border border-[#E5DDD5] block cursor-zoom-in group"
            >
              <ResilientImage
                src="/images/team-poster.jpg"
                alt="Official Marbly Danza Group 1 team member poster"
                className="w-full max-h-[460px] object-cover object-top group-hover:scale-[1.01] transition-transform duration-200"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Member Achievement Detail Modal */}
      {activeMember && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => onSelectMember(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="member-modal-title"
        >
          <div
            className="bg-white border border-[#E5DDD5] rounded-2xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5DDD5]">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl overflow-hidden border border-[#E5DDD5] bg-[#F3EFEA] shrink-0">
                  <ResilientImage
                    src={activeMember.avatarSrc}
                    alt={`${activeMember.name} portrait`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#78685E] tabular-nums">
                    <span>{activeMember.matricNo}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {COURSE_INFO.courseCode} {COURSE_INFO.section}
                    </span>
                  </div>
                  <h2
                    id="member-modal-title"
                    className="font-display text-2xl font-semibold text-[#1E1916] mt-0.5"
                  >
                    {activeMember.name}
                  </h2>
                  <div className="text-sm font-medium text-[#8B4513]">
                    {activeMember.role} · {activeMember.department}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectMember(null)}
                aria-label="Close member profile"
                className="w-9 h-9 rounded-md flex items-center justify-center text-[#574B44] hover:bg-[#F3EFEA] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 bg-[#FAF8F5] border border-[#E5DDD5] rounded-lg p-4">
              <div>
                <div className="text-xs text-[#78685E]">Personal Sales Target</div>
                <div className="font-mono text-lg font-semibold text-[#1E1916] tabular-nums">
                  RM {activeMember.targetRevenueRm.toFixed(2)}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#78685E]">Box Distribution Goal</div>
                <div className="font-mono text-lg font-semibold text-[#8B4513] tabular-nums">
                  ~{activeMember.targetBoxes} boxes
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-[#1E1916] font-sans">
                Assigned Responsibilities
              </h3>
              <ul className="space-y-2 text-sm text-[#574B44]">
                {activeMember.responsibilities.map((task) => (
                  <li key={task} className="leading-relaxed">
                    • {task}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-1.5 pt-3 border-t border-[#F3EFEA]">
              <h3 className="text-sm font-semibold text-[#1E1916] font-sans">
                Key Achievement & Milestone
              </h3>
              <p className="text-sm text-[#574B44] leading-relaxed">
                {activeMember.keyMilestone} {activeMember.contributionHighlight}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Team Poster Lightbox */}
      {boardOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setBoardOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setBoardOpen(false)}
            aria-label="Close lightbox"
            className="fixed top-4 right-4 w-10 h-10 rounded-full bg-white/15 text-white hover:bg-white/25 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="max-w-3xl max-h-[90vh] overflow-auto rounded-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <ResilientImage
              src="/images/team-poster.jpg"
              alt="Official Marbly Danza Group 1 team member poster"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
}
