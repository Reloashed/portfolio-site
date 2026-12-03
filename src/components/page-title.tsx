export default function PageTitle({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="mb-8 text-3xl font-semibold tracking-tight sm:mb-10 sm:text-4xl">
      {children}
    </h1>
  )
}
