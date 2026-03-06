import { config } from './config';

export async function notify(message: string) {
  if (config.discordWebhookUrl) {
    await fetch(config.discordWebhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        content: message,
      }),
    });
  }

  process.stdout.write('\x07');
}
