import { SKILL_CATEGORIES } from '../../data/profile';

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[#D4CEC0] bg-[#F5F2EB] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#D4CEC0] pb-6">
          <div>
            <p className="font-mono text-xs text-[#9E4712]">Technical Toolkit</p>
            <h2
              id="skills-heading"
              className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.02em] text-[#171815] sm:text-3xl"
            >
              Technologies &amp; tools worked with
            </h2>
          </div>
          <p className="font-mono text-xs text-[#6B6A61]">
            Grouped by usage, without arbitrary percentages
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((group) => (
            <div key={group.id} className="border-t border-[#D4CEC0] pt-4">
              <h3 className="font-display text-lg font-semibold text-[#171815]">
                {group.category}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#52524B]">{group.summary}</p>
              <ul className="mt-3.5 space-y-1 font-mono text-xs text-[#171815]">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-[#D96B27]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
