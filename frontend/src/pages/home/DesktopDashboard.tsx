import { IconBellRinging, IconPlus, IconTrophy, IconWalk } from '@tabler/icons-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { useAchievements, useDashboard, useDaySteps, useNeeds, usePuppy, useWalks } from '../../api/queries';
import { describeAchievement } from '../../components/AchievementCard';
import { useQuickActions, type QuickAction } from '../../components/quickActionContext';
import { stepIcons } from '../../components/StepList';
import { Loading, QueryError } from '../../components/ui';
import { formatDuration, formatLongDate, toIsoDate } from '../../lib/format';

const actions: { action: QuickAction; label: string }[] = [
  { action: 'need', label: 'Besoin' },
  { action: 'walk', label: 'Balade' },
  { action: 'exercise', label: 'Exercice' },
];

function Stat({ label, value, detail, highlighted = false }: { label: string; value: ReactNode; detail: string; highlighted?: boolean }) {
  return (
    <div className={highlighted ? 'bg-brand rounded-[18px] p-5' : 'card p-5'}>
      <div className="text-sm font-semibold">{label}</div>
      <div className={`mt-1.5 text-[40px] leading-tight font-extrabold ${highlighted ? '' : 'text-ochre'}`}>{value}</div>
      <div className="text-sm">{detail}</div>
    </div>
  );
}

export function DesktopDashboard() {
  const today = toIsoDate(new Date());
  const { openAction } = useQuickActions();
  const { data: puppy } = usePuppy();
  const { data: dashboard, isError } = useDashboard(today);
  const { data: steps = [] } = useDaySteps(today);
  const { data: needs = [] } = useNeeds(today);
  const { data: walks = [] } = useWalks();
  const { data: achievements = [] } = useAchievements();

  if (isError) return <QueryError />;
  if (!dashboard || !puppy) return <Loading />;

  const upcomingSteps = steps.filter((step) => step.status === 'TODO').slice(0, 4);
  const highlighted = achievements.filter((achievement) => achievement.status !== 'LOCKED' && achievement.category !== 'OBEDIENCE').slice(0, 4);
  const lastWalk = walks[0];

  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[34px] font-extrabold">Bonjour ! {puppy.name} a bien travaillé</h1>
          <p>
            {formatLongDate(today)} · {dashboard.outingsToday} sortie{dashboard.outingsToday > 1 ? 's' : ''} aujourd'hui
          </p>
        </div>
        <div className="flex gap-2.5">
          {actions.map(({ action, label }) => (
            <button
              key={action}
              type="button"
              onClick={() => openAction(action)}
              className={`flex items-center gap-1.5 rounded-full border px-4 py-3 font-bold ${action === 'exercise' ? 'border-ochre bg-ochre text-cream' : 'border-caramel bg-milk'}`}
            >
              <IconPlus size={16} aria-hidden />
              {label}
            </button>
          ))}
        </div>
      </header>

      <section aria-label="Statistiques" className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <Stat label="Propreté du jour" value={`${dashboard.cleanlinessSuccess}/${dashboard.cleanlinessTotal}`} detail="pipis et cacas dehors" />
        <Stat label="Nuits sèches" value={`${dashboard.dryNights}/${dashboard.trackedNights}`} detail="cette semaine" />
        <Stat label="Balades cette semaine" value={dashboard.weeklyWalkCount} detail={`${formatDuration(dashboard.weeklyWalkMinutes)} au total`} />
        <Stat
          highlighted
          label="Solitude"
          value={formatDuration(dashboard.currentSolitudeMinutes)}
          detail={dashboard.nextSolitudeMinutes ? `prochain palier : ${formatDuration(dashboard.nextSolitudeMinutes)}` : 'tous les paliers sont franchis'}
        />
      </section>

      <section className="card flex flex-col gap-3 px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-xl font-extrabold">
            <IconBellRinging size={20} aria-hidden className="text-ochre" />
            Rappels du jour
          </h2>
          <span className="flex gap-4 text-sm font-bold text-ochre underline">
            <Link to="/day">Modifier ma journée</Link>
            <Link to="/profile">Gérer les rappels</Link>
          </span>
        </div>
        {upcomingSteps.length === 0 ? (
          <p>Tout est fait pour aujourd'hui.</p>
        ) : (
          <ul className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {upcomingSteps.map((step) => {
              const Icon = stepIcons[step.type];
              return (
                <li key={step.id} className="flex items-center gap-2.5 rounded-2xl bg-sand px-3.5 py-3">
                  <Icon size={20} aria-hidden className="shrink-0 text-ochre" />
                  <div>
                    <div className="font-extrabold">{step.plannedTime}</div>
                    <div className="text-[13px]">{step.title}</div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
        <section className="card flex flex-col gap-3 p-5">
          <h2 className="text-xl font-extrabold">Derniers besoins</h2>
          <ul className="flex flex-col gap-3">
            {needs.slice(-3).map((need) => (
              <li key={need.id} className="flex items-center gap-3.5 rounded-xl bg-sand p-3">
                <span className="min-w-13 font-extrabold">{need.time}</span>
                <span className="min-w-12 font-bold">{need.type === 'PEE' ? 'Pipi' : 'Caca'}</span>
                <span className="flex-1">{need.place}</span>
                <span className="text-sm">{need.note}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="card flex flex-col gap-3 p-5">
          <h2 className="flex items-center gap-2 text-xl font-extrabold">
            <IconTrophy size={20} aria-hidden className="text-ochre" />
            Succès
          </h2>
          <ul className="grid grid-cols-2 gap-3">
            {highlighted.map((achievement) => (
              <li
                key={achievement.id}
                className={`rounded-2xl p-3.5 ${achievement.status === 'UNLOCKED' ? 'bg-brand' : 'border-2 border-dashed border-caramel'}`}
              >
                <div className="font-extrabold">{achievement.title}</div>
                <div className="text-[13px]">{describeAchievement(achievement)}</div>
              </li>
            ))}
          </ul>
          {lastWalk && (
            <>
              <h2 className="mt-2 flex items-center gap-2 text-xl font-extrabold">
                <IconWalk size={20} aria-hidden className="text-ochre" />
                Dernière balade
              </h2>
              <div className="rounded-2xl bg-sand p-3.5">
                <div className="font-bold">{lastWalk.place} · {formatDuration(lastWalk.durationMinutes)}</div>
                {lastWalk.note && <div className="mt-1 text-sm">Note : {lastWalk.note}</div>}
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
