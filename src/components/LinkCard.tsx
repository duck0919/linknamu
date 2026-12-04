"use client";

type Props = {
  id: string;
  title: string;
  url: string;
};

function recordClick(id: string) {
  const endpoint = `/api/clicks/${encodeURIComponent(id)}`;
  // sendBeacon은 페이지를 떠나는 중에도 요청이 끝까지 전송됩니다.
  if (navigator.sendBeacon?.(endpoint)) return;
  fetch(endpoint, { method: "POST", keepalive: true }).catch(() => {});
}

export default function LinkCard({ id, title, url }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => recordClick(id)}
      onAuxClick={(e) => {
        // 마우스 가운데 버튼(새 탭 열기) 클릭도 집계
        if (e.button === 1) recordClick(id);
      }}
      className="block w-full rounded-2xl border border-zinc-200 bg-white px-5 py-4 text-center font-semibold shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 active:translate-y-0 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-emerald-400"
    >
      {title}
    </a>
  );
}
