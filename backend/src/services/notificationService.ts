import nodemailer from "nodemailer";
import { randomUUID } from "node:crypto";
import type { NotificationRecord } from "../types/domain.js";

export class NotificationService {
  async send(input: { channel: "slack" | "jira" | "email"; message: string; recipient?: string; payload?: Record<string, unknown> }): Promise<NotificationRecord> {
    let status: NotificationRecord["status"] = "skipped";
    try {
      if (input.channel === "slack" && process.env.SLACK_WEBHOOK_URL) {
        await fetch(process.env.SLACK_WEBHOOK_URL, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ text: input.message, blocks: [{ type: "section", text: { type: "mrkdwn", text: input.message } }] })
        });
        status = "sent";
      }
      if (input.channel === "jira" && process.env.JIRA_BASE_URL && process.env.JIRA_EMAIL && process.env.JIRA_API_TOKEN) {
        await fetch(`${process.env.JIRA_BASE_URL}/rest/api/3/issue`, {
          method: "POST",
          headers: {
            "content-type": "application/json",
            authorization: `Basic ${Buffer.from(`${process.env.JIRA_EMAIL}:${process.env.JIRA_API_TOKEN}`).toString("base64")}`
          },
          body: JSON.stringify(input.payload ?? {})
        });
        status = "sent";
      }
      if (input.channel === "email" && process.env.SMTP_HOST && input.recipient) {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT ?? 587),
          auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined
        });
        await transporter.sendMail({ from: process.env.ALERT_FROM, to: input.recipient, subject: "AI Test Alert", text: input.message });
        status = "sent";
      }
    } catch {
      status = "failed";
    }
    return {
      id: randomUUID(),
      channel: input.channel,
      recipient: input.recipient,
      status,
      payload: { message: input.message, ...(input.payload ?? {}) },
      createdAt: new Date().toISOString()
    };
  }
}

export const notificationService = new NotificationService();
