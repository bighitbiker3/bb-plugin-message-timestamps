import {
  definePluginApp,
  type ExperimentalMessageMetadataProps,
} from "@get-bb/plugin-sdk/app";
import {
  formatSentAt,
  formatSentAtIso,
  formatSentAtTitle,
  isUserInitiatedMessage,
} from "./timestamps";
import "./app.css";

function SentMessageTimestamp({ message }: ExperimentalMessageMetadataProps) {
  if (!isUserInitiatedMessage(message)) return null;

  const label = formatSentAt(message.createdAt);
  if (!label) return null;

  return (
    <time
      className="bb-msg-ts"
      dateTime={formatSentAtIso(message.createdAt)}
      title={formatSentAtTitle(message.createdAt)}
    >
      {label}
    </time>
  );
}

export default definePluginApp((app) => {
  app.slots.experimental_messageMetadata({
    id: "sent-at",
    placement: "above",
    component: SentMessageTimestamp,
  });
});
