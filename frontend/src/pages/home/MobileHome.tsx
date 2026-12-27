import { IconBellRinging, IconPlus } from '@tabler/icons-react';
import { Link } from 'react-router';
import { useAchievements, useDashboard, useDaySteps, usePuppy } from '../../api/queries';
import logoMark from '../../assets/logo-mark.png';
import { useQuickActions, type QuickAction } from '../../components/quickActionContext';
import { stepIcons } from '../../components/StepList';
import { Loading, QueryError } from '../../components/ui';
import { formatDuration, formatLongDate, toIsoDate } from '../../lib/format';

const actions: { action: QuickAction; label: string }[] = [
  { action: 'need', label: 'Besoin' },
  { action: 'walk', label: 'Balade' },
  { action: 'exercise', label: 'Exercice' },
];

export function MobileHome() {
  const today = toIsoDate(new Date());
  const { openAction } = useQuickActions();
  const { data: puppy } = usePuppy();
  const { data: dashboard, isError } = useDashboard(today);
  const { data: steps = [] } = useDaySteps(today);
  const { data: achievements = [] } = useAchievements();

  if (isError) return <QueryError />;
  if (!dashboard || !puppy) return <Loading />;

  const upcomingSteps = steps.filter((step) => step.status === 'TODO');
  const nextWalk = upcomingSteps.find((step) => step.type === 'WALK');
  const cleanliness = dashboard.cleanlinessTotal ? (dashboard.cleanlinessSuccess / dashboard.cleanlinessTotal) * 100 : 0;
  const main = achievements.filter((achievement) => achievement.category !== 'OBEDIENCE');
  // The two oldest trophies, then the one being worked on.
  const highlighted = [
    ...main.filter((achievement) => achievement.status === 'UNLOCKED').slice(0, 2),
    ...main.filter((achievement) => achievement.status === 'IN_PROGRESS').slice(0, 1),
  ];

  return (
    <div className="flex flex-col gap-5">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold">{formatLongDate(today)}</p>
          <h1 className="text-[26px] font-extrabold">Bonjour, {puppy.name}</h1>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/reminders" aria-label="Rappels" className="grid size-11 place-items-center rounded-full bg-sand text-ochre">
            <IconBellRinging size={22} aria-hidden />
          </Link>
          <Link to="/profile" aria-label={`Profil de ${puppy.name}`}>
            <img src={puppy.photoUrl ?? logoMark} alt="" className="size-12 rounded-full bg-night object-cover p-1.5" />
          </Link>
        </div>
      </header>

      <section className="bg-brand rounded-[20px] p-5">
        <div className="text-sm font-bold">Prochaine sortie</div>
        <div className="text-3xl font-extrabold">{nextWalk?.plannedTime ?? 'Aucune'}</div>
        {nextWalk && <div className="text-sm">{nextWalk.title}{nextWalk.place && ` · ${nextWalk.place}`}</div>}
        <div aria-hidden className="mt-4 h-2 rounded-full bg-cream/30">
          <div className="h-2 rounded-full bg-cream" style={{ width: `${cleanliness}%` }} />
        </div>
        <div className="mt-1.5 text-[13px] font-semibold">
          Propreté du jour : {dashboard.cleanlinessSuccess} / {dashboard.cleanlinessTotal} · Solitude : {formatDuration(dashboard.currentSolitudeMinutes)}
        </div>
      </section>

      <div className="flex gap-2.5">
        {actions.map(({ action, label }) => (
          <button
            key={action}
            type="button"
            onClick={() => openAction(action)}
            className={`flex flex-1 items-center justify-center gap-1 rounded-2xl border py-3.5 text-sm font-bold ${action === 'exercise' ? 'border-ochre bg-ochre text-cream' : 'border-caramel bg-milk'}`}
          >
            <IconPlus size={14} aria-hidden />
            {label}
          </button>
        ))}
      </div>

      <section>
        <h2 className="mb-2.5 text-lg font-extrabold">Succès</h2>
        <ul className="grid grid-cols-3 gap-2.5">
          {highlighted.map((achievement) => (
            <li
              key={achievement.id}
              className={`rounded-2xl p-3 ${achievement.status === 'UNLOCKED' ? 'bg-brand' : 'border-2 border-dashed border-caramel'}`}
            >
              <div className="font-extrabold">{achievement.title}</div>
              <div className="mt-1 text-xs">{achievement.status === 'UNLOCKED' ? 'Débloqué' : `En cours · ${achievement.progress} %`}</div>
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
            const Icon = stepIcons[step.type];
            return (
              <li key={step.id} className="flex items-center gap-3 rounded-2xl border border-caramel bg-milk px-3.5 py-3">
                <Icon size={22} aria-hidden className="shrink-0 text-ochre" />
                <span className="min-w-14 font-extrabold">{step.plannedTime}</span>
                <span>{step.title}</span>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
