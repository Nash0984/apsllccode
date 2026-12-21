import {
  RecipientBudget, type BudgetStorage, type RecipientBudgetNamespace,
} from "../src/recipientBudget.ts";
import type { Env } from "../src/index.ts";

/** Serial, rollback-capable fake of the durable transaction contract.
 * Each stub constructs a NEW object; only this storage outlives requests.
 * Runtime SQLite behavior is tested separately in workerd.
 */
export class FakeStorage implements BudgetStorage {
  data = new Map<string, unknown>();
  failRead = false;
  failWrite = false;
  failCommit = false;
  failAlarm = false;
  alarmAt: number | null = null;
  private pending: Promise<unknown> = Promise.resolve();

  transaction<T>(closure: Parameters<BudgetStorage["transaction"]>[0]): Promise<T> {
    const result = this.pending.then(async () => {
      const data = structuredClone(this.data);
      let alarmAt = this.alarmAt;
      const value = await closure({
        get: async <V>(key: string) => {
          if (this.failRead) throw new Error("private read failure");
          return data.get(key) as V | undefined;
        },
        put: async <V>(key: string, value: V) => {
          if (this.failWrite) throw new Error("private write failure");
          data.set(key, structuredClone(value));
        },
        delete: async (key: string) => {
          if (this.failWrite) throw new Error("private delete failure");
          return data.delete(key);
        },
        setAlarm: async (time: number) => {
          if (this.failAlarm) throw new Error("private alarm failure");
          alarmAt = time;
        },
        deleteAlarm: async () => {
          if (this.failAlarm) throw new Error("private alarm failure");
          alarmAt = null;
        },
      });
      if (this.failCommit) throw new Error("private commit failure");
      this.data = data;
      this.alarmAt = alarmAt;
      return value as T;
    });
    this.pending = result.catch(() => {});
    return result;
  }
}

export function namespace(storage: FakeStorage, names: string[] = []): RecipientBudgetNamespace {
  return {
    idFromName: (name) => { names.push(name); return name; },
    get: () => ({ fetch: (req) => new RecipientBudget({ storage }).fetch(req) }),
  };
}

export function fakeEnv(storage: FakeStorage, send: Env["EMAIL"]["send"], names: string[] = []): Env {
  return {
    EMAIL: { send },
    CONTACT_SEND_LIMITER: { limit: async () => ({ success: true }) },
    RECIPIENT_BUDGET_MODE: "enforce",
    CONTACT_RECIPIENT: "inbox@example.org",
    RECIPIENT_BUDGET: namespace(storage, names),
  };
}

export function mailRequest(i = 0): Request {
  return new Request("https://aps-mailer/send", {
    method: "POST",
    headers: { "CF-Connecting-IP": `192.0.2.${i % 255}`, "CF-Ray": `${i}-fake-region` },
    body: JSON.stringify({
      subject: `Fake inquiry ${i}`, text: `Fake ${i}`, html: `<p>Fake ${i}</p>`,
      replyTo: `sender${i}@example.org`, to: `override${i}@example.org`,
    }),
  });
}
