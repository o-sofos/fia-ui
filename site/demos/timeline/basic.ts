import { div } from "@fia/core";
import { Timeline, TimelineItem } from "@fia/ui";

export default function Basic() {
  return div({ class: "stack" }, () => {
    Timeline({ label: "Your parcel" }, () => {
      TimelineItem({ label: "Delivered", time: "2 April, 11:05", dateTime: "2027-04-02T11:05", color: "success" });
      TimelineItem({ label: "On its way", time: "2 April, 07:40", dateTime: "2027-04-02T07:40", text: "It left the depot in Ghent." });
      TimelineItem({ label: "Sent", time: "1 April, 16:20", dateTime: "2027-04-01T16:20" });
    });
  });
}
