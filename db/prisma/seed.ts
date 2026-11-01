import { prisma } from "../src";

const svgToUri = (svg: string) => `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;

const TRIGGERS = [
  {
    id: "webhook",
    name: "Webhook",
    image: svgToUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#FF5722" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2"/>
        <path d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06l3.19 5.86"/>
        <circle cx="12" cy="12" r="2"/>
      </svg>
    `),
  },
  {
    id: "github-webhook",
    name: "GitHub",
    image: svgToUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#24292F">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
      </svg>
    `),
  },
  {
    id: "rss-poll",
    name: "RSS Feed",
    image: svgToUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#FFA500">
        <circle cx="6.18" cy="17.82" r="2.18"/>
        <path d="M4 4.44v2.83c7.03 0 12.73 5.7 12.73 12.73h2.83c0-8.59-6.97-15.56-15.56-15.56zm0 5.66v2.83c3.9 0 7.07 3.17 7.07 7.07h2.83c0-5.47-4.43-9.9-9.9-9.9z"/>
      </svg>
    `),
  },
  {
    id: "crypto-price",
    name: "Crypto Price",
    image: svgToUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 3v18h18"/>
        <path d="m19 9-5 5-4-4-3 3"/>
        <circle cx="19" cy="9" r="1.5" fill="#10B981"/>
      </svg>
    `),
  },
];

const ACTIONS = [
  {
    id: "send-email",
    name: "Send Email",
    image: svgToUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#2563EB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    `),
  },
  {
    id: "send-solana",
    name: "Solana",
    image: svgToUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <defs>
          <linearGradient id="solGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#9945FF" />
            <stop offset="100%" stop-color="#14F195" />
          </linearGradient>
        </defs>
        <path fill="url(#solGrad)" d="M4.5 17.5h12.8c.4 0 .7.2.9.5l2 2c.4.4.1 1-.5 1H6.9c-.4 0-.7-.2-.9-.5l-2-2c-.4-.4-.1-1 .5-1zm0-7h12.8c.4 0 .7.2.9.5l2 2c.4.4.1 1-.5 1H6.9c-.4 0-.7-.2-.9-.5l-2-2c-.4-.4-.1-1 .5-1zm2.4-7h12.8c.4 0 .7.2.9.5l2 2c.4.4.1 1-.5 1H9.3c-.4 0-.7-.2-.9-.5l-2-2c-.4-.4-.1-1 .5-1z"/>
      </svg>
    `),
  },
  {
    id: "telegram",
    name: "Telegram",
    image: svgToUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#24A1DE">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
      </svg>
    `),
  },
  {
    id: "discord",
    name: "Discord",
    image: svgToUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#5865F2">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
      </svg>
    `),
  },
  {
    id: "slack",
    name: "Slack",
    image: svgToUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path fill="#E01E5A" d="M5.042 15.165a2.528 2.528 0 0 1-2.52-2.523 2.52 2.52 0 0 1 2.52-2.52h2.52v2.52c0 1.394-1.126 2.523-2.52 2.523zm3.784 0a2.528 2.528 0 0 1 2.523 2.52 2.52 2.52 0 0 1-2.523 2.52 2.52 2.52 0 0 1-2.52-2.52v-2.52h2.52z"/>
        <path fill="#36C5F0" d="M8.826 5.042a2.528 2.528 0 0 1 2.52-2.52 2.52 2.52 0 0 1 2.52 2.52v2.52h-2.52a2.528 2.528 0 0 1-2.52-2.52zm0 3.784a2.528 2.528 0 0 1-2.523 2.523 2.52 2.52 0 0 1-2.52-2.523 2.52 2.52 0 0 1 2.52-2.52h2.523v2.52z"/>
        <path fill="#2EB67D" d="M18.958 8.826a2.528 2.528 0 0 1 2.52 2.523 2.52 2.52 0 0 1-2.52 2.52h-2.52v-2.52c0-1.395 1.125-2.523 2.52-2.523zm-3.784 0a2.528 2.528 0 0 1-2.523-2.52 2.52 2.52 0 0 1 2.523-2.52 2.52 2.52 0 0 1 2.52 2.52v2.52h-2.52z"/>
        <path fill="#ECB22E" d="M15.174 18.958a2.528 2.528 0 0 1-2.52 2.52 2.52 2.52 0 0 1-2.52-2.52v-2.52h2.52a2.528 2.528 0 0 1 2.52 2.52zm0-3.784a2.528 2.528 0 0 1 2.523-2.523 2.52 2.52 0 0 1 2.52 2.523 2.52 2.52 0 0 1-2.52 2.52h-2.523v-2.52z"/>
      </svg>
    `),
  },
  {
    id: "ntfy",
    name: "ntfy",
    image: svgToUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#3B82F6">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
        <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
      </svg>
    `),
  },
];

async function main() {
  console.log("Starting idempotent database seed with upsert...");

  for (const trigger of TRIGGERS) {
    await prisma.availableTriggers.upsert({
      where: { id: trigger.id },
      update: { name: trigger.name, image: trigger.image },
      create: trigger,
    });
    console.log(`  ✓ Trigger seeded: ${trigger.name} (${trigger.id})`);
  }

  for (const action of ACTIONS) {
    await prisma.availableActions.upsert({
      where: { id: action.id },
      update: { name: action.name, image: action.image },
      create: action,
    });
    console.log(`  ✓ Action seeded: ${action.name} (${action.id})`);
  }

  const totalTriggers = await prisma.availableTriggers.count();
  const totalActions = await prisma.availableActions.count();
  console.log(`DB state: ${totalTriggers} triggers, ${totalActions} actions available in database.`);
  console.log("Seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
