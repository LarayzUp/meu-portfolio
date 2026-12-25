import Link from 'next/link';

const url = 'https://curva-studio.vercel.app/';

export default function CurvaStudioPage() {
  return (
    <main className="flex h-dvh flex-col bg-white">
      <div className="flex items-center justify-between border-b border-line px-4 py-2 text-sm font-semibold">
        <Link href="/projects" className="underline">Voltar ao portfólio</Link>
        <a href={url} target="_blank" rel="noopener noreferrer" className="underline">Abrir em nova aba</a>
      </div>
      <iframe src={url} title="Site Curva Studio" className="w-full flex-1 border-0" />
    </main>
  );
}