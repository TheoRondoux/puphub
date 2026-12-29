import { SplitLayout } from '@/layouts/SplitLayout';
import logo from '@/assets/logo.png';
import { Loading } from '@/shared/components/ui/Feedback';

/** The title, date and quick actions of the home page, in pencil. */
function HeaderBones() {
  return (
    <>
      <i className="bone pill mb-3 h-8! w-[88%]" />
      <i className="bone pill w-2/3" />
    </>
  );
}

function ActionBones() {
  return (
    <div className="mt-[18px] mb-7 flex gap-2.5">
      {[1, 2, 3].map((key) => (
        <i key={key} className="bone button-bone flex-1" />
      ))}
    </div>
  );
}

export function HomeLoading({ isDesktop }: { isDesktop: boolean }) {
  if (isDesktop) {
    return (
      <SplitLayout
        left={
          <>
            <HeaderBones />
            <div className="mt-8">
              <Loading shape="thread" />
            </div>
          </>
        }
        right={
          <>
            <ActionBones />
            <Loading heading />
          </>
        }
      />
    );
  }
  return (
    <>
      <div className="flex items-center justify-between">
        <img src={logo} alt="PupHub" className="h-[30px]" />
        <div className="flex gap-2">
          <i className="bone h-11 w-[46px]" />
          <i className="bone h-11 w-[46px]" />
        </div>
      </div>
      <div className="mt-[30px]">
        <HeaderBones />
      </div>
      <ActionBones />
      <Loading shape="thread" />
    </>
  );
}
