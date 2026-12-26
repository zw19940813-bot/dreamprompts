import { Breadcrumbs } from './structured-data'

export function InfoPage({ title, path, children }: { title: string; path: string; children: React.ReactNode }) {
  return (
    <div className="container-shell py-10 md:py-16">
      <Breadcrumbs items={[{ name: title, path }]} />
      <div className="max-w-3xl">
        <h1 className="serif text-balance text-4xl font-bold tracking-tight md:text-6xl">{title}</h1>
        <div className="prose-dp mt-5">{children}</div>
      </div>
    </div>
  )
}
