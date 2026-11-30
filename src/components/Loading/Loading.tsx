export function Loading() {
  return (
    <div className="w-full flex-1 min-h-[400px] flex items-center justify-center bg-transparent select-none pointer-events-none">
      <div className="ball-pulse-sync">
        <div />
        <div />
        <div />
      </div>
    </div>
  );
}