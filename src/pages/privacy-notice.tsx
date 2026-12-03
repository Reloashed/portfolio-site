import { useTranslation } from "react-i18next"

export default function PrivacyNotice() {
  const { t } = useTranslation()

  return (
    <div className="flex w-full max-w-3xl flex-col gap-8">
      <div>
        <h1 className="mb-1 text-3xl font-semibold tracking-tight sm:text-4xl">{t("footer.privacyNotice")}</h1>
        <p className="text-sm text-muted-foreground">
          This privacy notice is only available in german
        </p>
      </div>
      <ul className="flex flex-col gap-2 self-start text-base leading-7 text-muted-foreground">
        <li>
          <strong>Verantwortlicher</strong>
        </li>
        <li>
          Remo Scherrer (resh.video), Rebbergweg 1, 8196 Wil ZH
          <br />
          contact@resh.video
        </li>
      </ul>
      <ul className="flex flex-col gap-2 self-start text-base leading-7 text-muted-foreground">
        <li>
          <strong>Bearbeitete Daten</strong>
        </li>
        <li>
          Diese Website kann ohne das preisgeben von persönlichen Daten genutzt
          werden.
          <br />
          Wenn Sie das Kontaktformular benutzen werden folgende Daten gesammelt:
          <br />
          <br />
          - Name
          <br />
          - Email Addresse
          <br />
          - Inhalt Ihrer Nachricht
          <br />
          - Sonstige Informationen welche Sie preisgeben
          <br />
          <br />
          Diese Daten werden nur genutzt um auf Ihre Anfrage zu antworten und
          werden nicht an Dritte weitergegeben.
        </li>
      </ul>
      <ul className="flex flex-col gap-2 self-start text-base leading-7 text-muted-foreground">
        <li>
          <strong>Website Hosting</strong>
        </li>
        <li>
          Diese Webseite wird von Vercel gehostet.
          <br />
          <br />
          Wenn Sie auf unsere Website zugreifen, können durch unseren
          Hosting-Anbieter technische Informationen verarbeitet werden. Dazu
          können beispielsweise Ihre IP-Adresse, Informationen über Ihren
          Browser und Ihr Gerät, Zeitstempel, aufgerufene Seiten sowie weitere
          technische Informationen gehören, die für den Betrieb, die Sicherheit
          und die Zuverlässigkeit der Website erforderlich sind.
          <br />
          <br />
          Vercel kann bestimmte Informationen im Rahmen der Bereitstellung
          seiner Hosting- und damit verbundenen Dienstleistungen verarbeiten.
          <br />
          <br />
          Weitere Informationen zu den Datenschutzpraktiken von Vercel finden
          Sie in der Datenschutzerklärung von Vercel.
        </li>
      </ul>
      <ul className="flex flex-col gap-2 self-start text-base leading-7 text-muted-foreground">
        <li>
          <strong>Deine Rechte</strong>
        </li>
        <li>
          Auskunft, Berichtigung und Löschung deiner Daten nach revDSG. Kontakt: contact@resh.video.
        </li>
      </ul>
    </div>
  )
}