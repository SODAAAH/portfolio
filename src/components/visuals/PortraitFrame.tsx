import { useState } from 'react';
import { PROFILE } from '../../data/profile';

export function PortraitFrame() {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  return (
    <figure className="w-40 overflow-hidden rounded border border-[#D4CEC0] bg-[#F5F2EB] sm:w-44">
      <div className="relative aspect-[4/5] w-full bg-[#EAE5DA]">
        {!imageUnavailable ? (
          <img
            src={PROFILE.profileImagePath}
            alt="JM Aquino portrait"
            width={1529}
            height={2048}
            fetchPriority="high"
            onError={() => setImageUnavailable(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between p-3.5">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-wide text-[#6B6A61]">
              <span>PORTRAIT</span>
              <span>4:5</span>
            </div>
            <div className="flex flex-col items-center justify-center py-1">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D96B27]/45 bg-[#FAF8F3]">
                <span className="font-display text-xl font-semibold tracking-tight text-[#171815]">
                  {PROFILE.initials}
                </span>
              </div>
            </div>
            <div className="border-t border-[#D4CEC0] pt-2 text-center font-mono text-[10px] text-[#6B6A61]">
              {PROFILE.handle} · {PROFILE.location.split(',')[0]}
            </div>
          </div>
        )}
      </div>
      <figcaption className="flex items-center justify-between border-t border-[#D4CEC0] bg-[#FAF8F3] px-3 py-1.5 text-[11px] text-[#52524B]">
        <span className="font-medium text-[#171815]">{PROFILE.name}</span>
        <span className="font-mono text-[#9E4712]">{PROFILE.initials}</span>
      </figcaption>
    </figure>
  );
}
