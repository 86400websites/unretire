import "@/app/webinar-area.css";

/** The copied webinar pages get their styles here: see webinar-area.css. */
export default function ConversationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="webinar-area">{children}</div>;
}
