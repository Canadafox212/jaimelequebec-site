import RootDocument from '@/components/RootDocument'

export default function NotFound() {
  return (
    <RootDocument lang="fr">
      <div className="flex-1 flex items-center justify-center gap-5 px-6 text-center">
        <h1 className="text-2xl font-medium border-r border-slate-300 pr-5">404</h1>
        <p className="text-sm">This page could not be found.</p>
      </div>
    </RootDocument>
  )
}
