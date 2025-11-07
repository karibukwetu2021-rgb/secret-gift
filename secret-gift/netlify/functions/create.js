export async function handler(event) {
  try {
    const { participants } = JSON.parse(event.body);
    if (!participants || participants.length < 2) {
      return { statusCode: 400, body: "Need at least 2 participants." };
    }

    // Shuffle participants randomly
    const shuffled = [...participants].sort(() => Math.random() - 0.5);

    // Assign each participant a receiver
    const assignments = participants.map((p, i) => ({
      name: p.name,
      phone: p.phone,
      receiver: shuffled[(i + 1) % shuffled.length].name
    }));

    // Generate WhatsApp-safe links (receiver partially hidden)
    const data = assignments.map(p => ({
      name: p.name,
      link: `https://wa.me/${p.phone}?text=${encodeURIComponent(
        `Hi ${p.name}! 🎁 You've been chosen as a Secret Gifter for someone special! Keep it secret 🤫`
      )}`,
    }));

    return {
      statusCode: 200,
      body: JSON.stringify(data)
    };
  } catch (err) {
    return { statusCode: 500, body: err.message };
  }
}
