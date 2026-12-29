import { IconBellRinging, IconChevronRight } from '@tabler/icons-react';
import { Link } from 'react-router';
import type { Dashboard } from '@/api/dashboard/types';
import { usePhoto } from '@/api/puppyPhoto/queries';
import logo from '@/assets/logo.png';
import { BlankNotebook } from '@/pages/home/components/BlankNotebook';
import { HomeHeader } from '@/pages/home/components/HomeHeader';
import { TodayThread } from '@/pages/home/components/TodayThread';
import { isBlank } from '@/pages/home/isBlank';
import { PullToRefresh } from '@/shared/components/sections/PullToRefresh';
import { QuickActionBar } from '@/shared/components/sections/QuickActionBar';
import { ButtonLink } from '@/shared/components/ui/Button';
import { usePuppy } from '@/shared/puppy/puppyContext';

const circled = 'grid h-11 w-[46px] place-items-center overflow-hidden border-2 border-ink rounded-(--hand)';

export function MobileHome({ dashboard }: { dashboard: Dashboard }) {
  const puppy = usePuppy();
  const photo = usePhoto(puppy);

  return (
    <PullToRefresh>
      <div className="flex items-center justify-between">
        <img src={logo} alt="PupHub" className="h-[30px]" />
        <div className="flex gap-2">
          <Link to="/reminders" aria-label="Rappels" className={`${circled} -rotate-4`}>
            <IconBellRinging size={20} aria-hidden />
          </Link>
          <Link to="/profile" aria-label={`Profil de ${puppy.name}`} className={`${circled} rotate-3`}>
            {photo ? (
              <img src={photo} alt="" className="size-full object-cover" />
            ) : (
              <span aria-hidden className="text-[21px] font-extrabold">
                {puppy.name.charAt(0).toUpperCase()}
              </span>
            )}
          </Link>
        </div>
      </div>
      <div className="mt-6">
        <HomeHeader dashboard={dashboard} />
      </div>
      {isBlank(dashboard) ? (
        <BlankNotebook />
      ) : (
        <>
          <div className="mb-7">
            <QuickActionBar />
          </div>
          <TodayThread />
          <ButtonLink to="/day" variant="outline" className="mt-4">
            Voir et modifier toute la journée
            <IconChevronRight size={18} aria-hidden />
          </ButtonLink>
        </>
      )}
    </PullToRefresh>
  );
}
