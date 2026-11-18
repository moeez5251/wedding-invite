import { weddingConfig } from "@/config/wedding";

export function generateICS(eventKey: "barat" | "walima"): string {
  const event = weddingConfig.events[eventKey];
  const startTime = new Date(event.date);
  // Add 4 hours for end time
  const endTime = new Date(startTime.getTime() + 4 * 60 * 60 * 1000);

  const formatICSDate = (date: Date) => {
    return date
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}/, "");
  };

  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Ayesha & Muhammad Wedding//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${eventKey}-wedding-${Date.now()}@ayesha-ahmed.com`,
    `DTSTAMP:${formatICSDate(new Date())}`,
    `DTSTART:${formatICSDate(startTime)}`,
    `DTEND:${formatICSDate(endTime)}`,
    `SUMMARY:${weddingConfig.bride.name} & ${weddingConfig.groom.name} — ${event.title}`,
    `DESCRIPTION:${event.subTitle}.${event.tagline ? ` ${event.tagline}` : ""}${event.dressCode ? ` Dress code: ${event.dressCode}` : ""}`,
    `LOCATION:${event.venue ? `${event.hall ? `${event.hall}, ` : ""}${event.venue}, ${event.address ? `${event.address}, ` : ""}${event.city}` : ""}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return icsLines.join("\r\n");
}

export function downloadCalendarEvent(eventKey: "barat" | "walima") {
  const icsData = generateICS(eventKey);
  const blob = new Blob([icsData], { type: "text/calendar;charset=utf-8" });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", `${eventKey}-ayesha-and-muhammad.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
}

