export const weddingData = {
  siteTitle: "Malchalam Family Wedding Invitation",
  familyName: "MALCHALAM'S FAMILY",
  auspiciousWords: ["SRIRASTHU", "SUBHAMASTHU", "AVIGHNAMASTHU"],
  welcomeAuspiciousWords: ["శ్రీరస్తు", "శుభమస్తు", "అవిఘ్నమస్తు"],
  ganeshaImage: {
    src: "/images/ganesha-outline.png",
    alt: "Intricately detailed Lord Ganpati illustration inside a floral ornamental frame",
  },
  welcomeBlessing: "With the blessings of God and our elders",
  openingInvite: "CORDIALLY INVITES YOU",
  occasionLine: "To celebrate a beautiful wedding occasion",
  invitationTitle: "WEDDING INVITATION",
  closingMessage: "With love and blessings,",
  invitationMessage:
    "We solicit your gracious presence with family & friends on the auspicious occasion of the marriage of our younger daughter.",
  bride: "Chi. La. Sow. Swapna",
  groom: "Chi. Raj Kumar",
  groomParents: "(Only S/o. Smt. & Sri Vasala Rajeshwari - Ravi)",
  coupleImage: {
    src: "/images/elegant-wedding-couple-silhouette-clipart-featuring-bride-and-groom-in-shadi-mandap-for-invitation-card-design-free-vector.png",
    alt: "Bride and groom holding hands beneath a traditional wedding mandap",
  },
  wedding: {
    isoDate: "2026-12-10T10:52:00+05:30",
    dateLabel: "Thursday, 10th December 2026",
    timeLabel: "At 10:52 AM",
    lagnam: "Makara Lagnam",
    timeZone: "Asia/Kolkata",
  },
  venue: {
    name: "Athidhi Convention",
    location: "Shamshabad, R.R. Dist.",
    mapsUrl: "https://maps.app.goo.gl/piZjk9YfZakQbLoZ8?g_st=ic",
    image: {
      src: "/images/c1be89d3c97a73a2f473b28d0d628718.png",
      alt: "Traditional wedding mandap decorated with flowers and golden ornaments",
    },
  },
  invitedBy: ["Smt. Malchalam Aruna", "Sri Malchalam Shankar"],
  contactNumber: "9640343134",
  additionalEvents: [] as {
    title: string;
    dateLabel?: string;
    timeLabel?: string;
    venue?: string;
  }[],
  additionalFamilyMessages: [] as string[],
  galleryImages: [] as { src: string; alt: string; caption?: string }[],
  musicSrc: null as string | null,
};

export function getWeddingDescription() {
  return `Join ${weddingData.familyName.toLowerCase()} to celebrate ${weddingData.bride} and ${weddingData.groom}'s wedding on ${weddingData.wedding.dateLabel} in ${weddingData.venue.location}.`;
}
