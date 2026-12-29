import { IconDroplet, IconPaw, IconRubberStamp, IconWalk } from '@tabler/icons-react';
import logoMark from '@/assets/logo-mark.png';
import { Button } from '@/shared/components/ui/Button';

export function Welcome({ onStart, onJoin }: { onStart: () => void; onJoin: () => void }) {
  const perks = [
    { Icon: IconDroplet, title: 'La propreté', text: "Chaque besoin noté, jusqu'aux nuits au sec" },
    { Icon: IconWalk, title: 'Les balades', text: 'Durée, lieu et notes' },
    { Icon: IconPaw, title: 'Le dressage', text: 'Commandes et solitude, pas à pas' },
    { Icon: IconRubberStamp, title: 'Les tampons', text: 'Tes victoires à débloquer' },
  ];
  return (
    <main className="mx-auto grid min-h-dvh w-full max-w-5xl content-center gap-6 px-[26px] py-6 lg:grid-cols-2 lg:gap-8 lg:py-8">
      <header className="flex flex-col items-center justify-center text-center">
        <img src={logoMark} alt="" className="size-32" />
        <h1 className="title mt-5">
          Bienvenue sur <em>PupHub</em>
        </h1>
        <p className="lead max-w-xs">Le carnet de ton chiot, de son arrivée à ses premiers exploits.</p>
      </header>
      <section className="mx-auto w-full max-w-md self-center">
        <h2 className="heading max-lg:sr-only">Dans ce carnet, on suit</h2>
        <ul>
          {perks.map(({ Icon, title, text }) => (
            <li key={title} className="line min-h-16">
              <Icon aria-hidden className="shrink-0 text-ochre" />
              <div>
                <b className="block">{title}</b>
                <span className="detail">{text}</span>
              </div>
            </li>
          ))}
        </ul>
        <Button className="mt-7 w-full" onClick={onStart}>Commencer</Button>
        <Button variant="outline" className="mt-3.5 w-full" onClick={onJoin}>On m'a partagé un chiot</Button>
      </section>
    </main>
  );
}
