import { IconPencil } from '@tabler/icons-react';

interface LogLineProps {
  title: string;
  detail?: string;
  time?: string;
  /** Accessible name of the pencil; without `onEdit` there is none. */
  editLabel?: string;
  onEdit?: () => void;
}

/** A recorded event, written on its own line. */
export function LogLine({ title, detail, time, editLabel, onEdit }: LogLineProps) {
  return (
    <li className="line">
      {time && <span className="time w-12 flex-none">{time}</span>}
      <div className="min-w-0 flex-1">
        <b className="block">{title}</b>
        {detail && <span className="detail">{detail}</span>}
      </div>
      {onEdit && (
        <button type="button" aria-label={editLabel} onClick={onEdit} className="icon-button">
          <IconPencil size={18} aria-hidden />
        </button>
      )}
    </li>
  );
}
