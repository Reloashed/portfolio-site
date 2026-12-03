import { useTranslation } from "react-i18next"
import PageTitle from "@/components/page-title.tsx"

export type Service = { label: string; description: string }

export function ServiceList({ services }: { services: Service[] }) {
  return (
    <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2">
      {services.map((service) => (
        <li key={service.label} className="bg-background p-5">
          <p className="font-medium">{service.label}</p>
          <p className="mt-1 text-sm text-muted-foreground">{service.description}</p>
        </li>
      ))}
    </ul>
  )
}

export default function Services() {
  const { t } = useTranslation()
  const services = t("services", { returnObjects: true }) as Service[]

  return (
    <section>
      <PageTitle>{t("header.services")}</PageTitle>
      <ServiceList services={services} />
    </section>
  )
}
