import { useTranslation } from "react-i18next"

export default function LegalNotice() {
  const { t } = useTranslation()

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <h1 className="mb-4 text-3xl font-semibold tracking-tight sm:text-4xl">{t("footer.legalNotice")}</h1>
      <ul className="flex flex-col gap-2 text-base leading-7 text-muted-foreground">
        <li>
          <strong>Remo Scherrer</strong>
        </li>
        <li>
          <strong>
            Rebbergweg 1<br />
            8196 Wil ZH, Schweiz
          </strong>
        </li>
        <li>E-Mail: <strong>contact@resh.video</strong></li>
      </ul>
    </div>
  )
}