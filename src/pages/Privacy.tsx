import { Card, SectionTitle } from "../components/ui";

export default function Privacy() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Privacy, Safety &amp; FERPA</h1>
        <p className="text-sm text-slate-500">How your information is handled in this workbook.</p>
      </div>

      <Card>
        <SectionTitle>🔒 Your data stays on your device</SectionTitle>
        <p className="text-sm text-slate-700">
          This workbook has no accounts and no server. Everything you enter is saved only in your own web browser (its
          local storage) on the device you're using. <strong>Nothing is uploaded or transmitted to us or anyone
          else.</strong> The people who built this workbook cannot see your entries. To keep, move, or submit your work,
          you export a file yourself from the <strong>My Data</strong> page.
        </p>
      </Card>

      <Card className="border-rose-300 bg-rose-50">
        <SectionTitle>⚠️ Never share sensitive personal information</SectionTitle>
        <p className="mb-2 text-sm text-slate-700">
          You do <strong>not</strong> need any of the following to use this workbook — and you should never type or paste
          them here, into your exported file, or into any AI tool:
        </p>
        <ul className="mb-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
          <li>Social Security number, ITIN, or any government ID number</li>
          <li>Full bank account, debit, or credit card numbers</li>
          <li>Bank routing numbers</li>
          <li>Passwords, PINs, or login credentials</li>
          <li>Anything else that could be used to access your money or identity</li>
        </ul>
        <p className="text-sm text-slate-700">
          The workbook only needs <strong>amounts and goals</strong> — never account details. Use round numbers, ranges,
          and nicknames (e.g., "Card A") instead of real account numbers.
        </p>
      </Card>

      <Card className="border-amber-200 bg-amber-50">
        <SectionTitle>🤖 Using AI safely</SectionTitle>
        <p className="text-sm text-slate-700">
          The AI prompts in this workbook are meant for your own AI tool (ChatGPT, Claude, Gemini, or Copilot). An AI is
          not a human and not a licensed professional. Its responses are for general educational purposes only, may be
          inaccurate or incomplete, and are <strong>not</strong> a substitute for professional financial, tax, legal, or
          career advice. Results cannot be guaranteed — always verify important decisions with a qualified professional.
          And, as above, never paste sensitive identifiers into an AI tool.
        </p>
      </Card>

      <Card>
        <SectionTitle>🎓 FERPA</SectionTitle>
        <p className="mb-2 text-sm text-slate-700">
          FERPA (the Family Educational Rights and Privacy Act) protects the privacy of student education records held by
          a school. This workbook is designed to be FERPA-friendly by keeping you in control of your own data:
        </p>
        <ul className="mb-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
          <li>It stores your work only on your device and transmits nothing to a server, so it does not create education records held through this app.</li>
          <li>Sharing is always an action you take — when you export your file and submit it to your instructor (for example, through Canvas), that submission is handled by your college's normal, FERPA-governed systems.</li>
          <li>An instructor who reviews an imported file does so locally in their own browser; the file isn't uploaded anywhere by the workbook.</li>
        </ul>
        <p className="text-sm text-slate-500">
          This is a plain-language summary, not legal advice. For questions about your records, contact your college's
          registrar or admissions &amp; records office.
        </p>
      </Card>

      <p className="text-xs text-slate-400">Educational use only — not professional financial or legal advice.</p>
    </div>
  );
}
