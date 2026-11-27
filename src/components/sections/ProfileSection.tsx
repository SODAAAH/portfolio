import { MapPin, Sparkles, Tv, User } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../../data/profile';

export function ProfileSection() {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  return (
    <section
      id="profile"
      aria-labelledby="profile-heading"
      className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 border-b border-slate-800/80 pb-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#60A5FA]">
            JM.OS // PROFILE
          </span>
          <h2
            id="profile-heading"
            className="mt-1 font-display text-3xl font-bold tracking-tight text-[#E8EEF7] sm:text-4xl"
          >
            The person behind the screen
          </h2>
        </div>
        <span className="font-mono text-xs text-[#9FB0CA]">01 / IDENTITY & STORY</span>
      </div>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[19rem_1fr] lg:gap-12">
        <div className="space-y-4">
          <div className="overflow-hidden rounded-lg border border-slate-800 bg-[#0B1120]">
            <div className="relative aspect-[4/5] w-full bg-[#111A2E]">
              {!imageUnavailable ? (
                <img
                  src={PROFILE.profileImagePath}
                  alt="JM Aquino portrait"
                  onError={() => setImageUnavailable(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-between p-6 text-center">
                  <div className="flex w-full items-center justify-between font-mono text-[11px] text-[#6F82A1]">
                    <span>PROFILE SLOT</span>
                    <span>4:5</span>
                  </div>
                  <div className="space-y-3">
                    <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-[#3B82F6]/40 bg-[#060913]">
                      <span className="font-display text-3xl font-bold tracking-tight text-[#E8EEF7]">
                        {PROFILE.initials}
                      </span>
                    </div>
                    <p className="font-mono text-xs text-[#9FB0CA]">/public/images/profile.jpg</p>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#6F82A1]">
                    <User className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                    <span>{PROFILE.shortInitials} · Photo placeholder</span>
                  </div>
                </div>
              )}
            </div>
            <div className="border-t border-slate-800 px-4 py-3">
              <div className="font-display text-base font-semibold text-[#E8EEF7]">{PROFILE.name}</div>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs text-[#9FB0CA]">
                <MapPin className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-800/90 bg-[#0B1120] p-4">
            <div className="flex items-center gap-2 font-mono text-xs text-[#9FB0CA]">
              <Tv className="h-3.5 w-3.5 text-[#8B7CF6]" aria-hidden="true" />
              <span>OFF-SCREEN INTERESTS</span>
            </div>
            <ul className="mt-3 flex flex-wrap gap-2">
              {PROFILE.offScreenInterests.map((interest) => (
                <li
                  key={interest}
                  className="rounded-md border border-slate-800 bg-[#060913] px-2.5 py-1 text-xs text-[#E8EEF7]"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          <div className="max-w-prose space-y-4 text-left text-base leading-relaxed text-[#E8EEF7]/90">
            {PROFILE.storyParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? 'font-display text-xl font-medium leading-snug text-[#E8EEF7]'
                    : undefined
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="max-w-prose rounded-lg border border-slate-800 bg-[#0B1120] p-5">
            <div className="flex items-center gap-2 font-mono text-xs text-[#60A5FA]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>HOW I WORK & LEARN</span>
            </div>
            <ul className="mt-3 space-y-2.5 text-sm text-[#9FB0CA]">
              {PROFILE.personalTraits.map((trait) => (
                <li key={trait} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]"
                    aria-hidden="true"
                  />
                  <span className="text-[#E8EEF7]/90">{trait}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
