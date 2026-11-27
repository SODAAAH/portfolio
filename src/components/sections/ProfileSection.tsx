import { PROFILE } from '../../data/profile';

export function ProfileSection() {
  return (
    <section
      id="profile"
      aria-labelledby="profile-heading"
      className="border-b border-[#D4CEC0] bg-[#FAF8F3] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[17.5rem_1fr] lg:gap-16">
          <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
            <div className="border-t-2 border-[#171815] pt-4">
              <p className="font-mono text-xs text-[#9E4712]">Chapter I · Biography</p>
              <h2
                id="profile-heading"
                className="mt-2 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.022em] text-[#171815] text-balance"
              >
                The person behind the screen
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#52524B]">
                {PROFILE.degree} · {PROFILE.location}.
              </p>
            </div>

            <div className="border-t border-[#D4CEC0] pt-5">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#6B6A61]">
                How I approach work
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#171815]">
                {PROFILE.personalTraits.map((trait) => (
                  <li key={trait} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D96B27]"
                      aria-hidden="true"
                    />
                    <span>{trait}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#D4CEC0] pt-5">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#6B6A61]">
                Off-screen interests
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#52524B]">
                {PROFILE.offScreenInterests.join(' · ')}
              </p>
            </div>
          </aside>

          <div className="max-w-[65ch] space-y-5 text-base leading-[1.7] text-[#171815]">
            {PROFILE.storyParagraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={
                  index === 0
                    ? 'font-display text-2xl font-medium leading-[1.35] text-[#171815] sm:text-[1.75rem]'
                    : 'text-[#52524B]'
                }
              >
                {paragraph}
              </p>
            ))}

            <blockquote className="mt-8 border-l-2 border-[#D96B27] pl-5 font-display text-xl italic leading-relaxed text-[#171815]">
              “{PROFILE.closingThesis}”
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
