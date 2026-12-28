import { IconBellRinging } from '@tabler/icons-react';
import { Link } from 'react-router';
import { useDashboard } from '@/api/dashboard/queries';
import { usePhoto } from '@/api/puppyPhoto/queries';
import logoMark from '@/assets/logo-mark.png';
import { QuickActionBar } from '@/pages/home/components/QuickActionBar';
import { Loading, QueryError } from '@/shared/components/ui/Feedback';
import { getAchievementKey, getAchievementTitle } from '@/shared/achievements';
import { getStepTitle, stepIcons } from '@/shared/dayStep';
import { formatDuration, formatLongDate } from '@/shared/lib/format';
import { usePuppy } from '@/shared/puppy/puppyContext';

export function MobileHome() {
  const puppy = usePuppy();
  const photo = usePhoto(puppy);
  const { data: dashboard, isError } = useDashboard();

  if (isError) return <QueryError />;
  if (!dashboard) return <Loading />;

  const { upcomingSteps, cleanliness, solitude } = dashboard;
  const nextWalk = upcomingSteps.find((step) => step.category === 'WALK');
  const cleanlinessRate = cleanliness.totalToday ? (cleanliness.outdoorToday / cleanliness.totalToday) * 100 : 0;
  const main = dashboard.achievements.filter(
    (achievement) => achievement.category === 'CLEANLINESS' || achievement.category === 'SOLITUDE',
  );
  // The two oldest trophies, then the one being worked on.
  const highlighted = [
    ...main.filter((achievement) => achievement.status === 'UNLOCKED').slice(0, 2),
    ...main.filter((achievement) => achievement.status === 'IN_PROGRESS').slice(0, 1),
  ];

  return (
    <div className="flex flex-col gap-5">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold">{formatLongDate(dashboard.date)}</p>
          <h1 className="text-[26px] font-extrabold">Bonjour, {puppy.name}</h1>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/reminders" aria-label="Rappels" className="grid size-11 place-items-center rounded-full bg-sand text-ochre">
            <IconBellRinging size={22} aria-hidden />
          </Link>
          <Link to="/profile" aria-label={`Profil de ${puppy.name}`}>
            <img src={photo ?? logoMark} alt="" className="size-12 rounded-full bg-night object-cover p-1.5" />
          </Link>
        </div>
      </header>

      <section className="rounded-[20px] bg-caramel p-5">
        <div className="text-sm font-bold">Prochaine sortie</div>
        <div className="text-3xl font-extrabold">{nextWalk?.plannedTime ?? 'Aucune'}</div>
        {nextWalk && <div className="text-sm">{getStepTitle(nextWalk)}{nextWalk.location && ` · ${nextWalk.location}`}</div>}
        <div aria-hidden className="mt-4 h-2 rounded-full bg-ink/20">
          <div className="h-2 rounded-full bg-ink" style={{ width: `${cleanlinessRate}%` }} />
        </div>
        <div className="mt-1.5 text-[13px] font-semibold">
          Propreté du jour : {cleanliness.outdoorToday} / {cleanliness.totalToday} · Solitude : {formatDuration(solitude.reachedMinutes ?? 0)}
        </div>
      </section>

      <QuickActionBar />

      <section>
        <h2 className="mb-2.5 text-lg font-extrabold">Succès</h2>
        <ul className="grid grid-cols-3 gap-2.5">
          {highlighted.map((achievement) => (
            <li
              key={getAchievementKey(achievement)}
              className={`rounded-2xl p-3 ${achievement.status === 'UNLOCKED' ? 'bg-caramel' : 'border-2 border-dashed border-caramel'}`}
            >
              <div className="font-extrabold">{getAchievementTitle(achievement)}</div>
              <div className="mt-1 text-xs">{achievement.status === 'UNLOCKED' ? 'Débloqué' : `En cours · ${achievement.progressPercent} %`}</div>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="flex items-center gap-2 text-lg font-extrabold">
          <IconBellRinging size={20} aria-hidden className="text-ochre" />
          Rappels à venir
        </h2>
        <Link to="/day" className="text-sm font-bold text-ochre underline">Voir et modifier ma journée</Link>
        <ul className="flex flex-col gap-2">
          {upcomingSteps.slice(0, 3).map((step) => {
            const Icon = stepIcons[step.category];
            return (
              <li key={step.id} className="flex items-center gap-3 rounded-2xl border border-caramel bg-milk px-3.5 py-3">
                <Icon size={22} aria-hidden className="shrink-0 text-ochre" />
                <span className="min-w-14 font-extrabold">{step.plannedTime}</span>
                <span>{getStepTitle(step)}</span>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
