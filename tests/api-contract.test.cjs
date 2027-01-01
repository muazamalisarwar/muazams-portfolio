const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const ts = require("typescript");
const ai = require("ai");

// Exercise the actual route handlers with controlled provider responses.
// No real API keys or outbound email are used.
function route(file, { env = {}, generateText, send } = {}) {
  const exports = {};
  const source = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;
  vm.runInNewContext(source, {
    exports,
    process: { env },
    Request,
    Response,
    AbortSignal,
    console,
    require(id) {
      if (id === "@ai-sdk/google") return { google: (model) => ({ model }) };
      if (id === "@ai-sdk/groq") return { groq: (model) => ({ model, provider: "groq" }) };
      if (id === "ai") return { ...ai, generateText };
      if (id === "@/data/portfolio")
        return { PORTFOLIO_DATA: { name: "Muazam Ali", skills: ["Python"] } };
      if (id === "resend")
        return {
          Resend: class {
            emails = { send };
          },
        };
      return require(id);
    },
  });
  return exports.POST;
}
const chatFile = "src/app/api/chat/route.ts";
const contactFile = "src/app/api/contact/route.ts";
const request = (body) =>
  new Request("http://localhost/api", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
const question = {
  messages: [
    {
      id: "one",
      role: "user",
      parts: [{ type: "text", text: "What are Muazam’s skills?" }],
    },
  ],
};
const form = {
  name: "Portfolio check",
  email: "check@example.com",
  message: "A normal contact message.",
};

test("chat rejects an empty conversation with a useful 400", async () => {
  const result = await route(chatFile)(request({ messages: [] }));
  assert.equal(result.status, 400);
});
test("chat reports missing configuration without starting an empty stream", async () => {
  const result = await route(chatFile)(request(question));
  assert.equal(result.status, 503);
  assert.match(await result.text(), /temporarily unavailable/);
});
test("chat converts UI messages and returns readable SDK text events", async () => {
  const handler = route(chatFile, {
    env: {
      GOOGLE_GENERATIVE_AI_API_KEY: "unit-test",
      GOOGLE_AI_MODEL: "configured-model",
    },
    generateText: async (options) => {
      assert.equal(options.messages[0].content, "What are Muazam’s skills?");
      assert.equal(options.model.model, "configured-model");
      assert.ok(options.abortSignal);
      return { text: "Muazam works with Python." };
    },
  });
  const response = await handler(request(question));
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /text\/event-stream/);
  const text = await response.text();
  assert.match(text, /text-delta/);
  assert.match(text, /Muazam works with Python/);
  assert.match(text, /finish/);
});
test("chat prefers Groq when both provider keys are configured", async () => {
  const response = await route(chatFile, {
    env: { GROQ_API_KEY: "unit-test", GOOGLE_GENERATIVE_AI_API_KEY: "legacy-test" },
    generateText: async (options) => {
      assert.equal(options.model.provider, "groq");
      assert.equal(options.model.model, "llama-3.3-70b-versatile");
      return { text: "Muazam builds AI applications." };
    },
  })(request(question));
  assert.equal(response.status, 200);
  assert.match(await response.text(), /Muazam builds AI applications/);
});
test("chat respects the Groq model override", async () => {
  const response = await route(chatFile, {
    env: { GROQ_API_KEY: "unit-test", GROQ_MODEL: "configured-groq-model" },
    generateText: async (options) => {
      assert.equal(options.model.model, "configured-groq-model");
      return { text: "Muazam works with Python." };
    },
  })(request(question));
  assert.equal(response.status, 200);
});
test("chat identifies provider failures without exposing upstream secrets", async () => {
  const response = await route(chatFile, {
    env: { GROQ_API_KEY: "unit-test" },
    generateText: async () => {
      throw new ai.APICallError({
        message: "sensitive upstream details",
        url: "https://api.groq.com/openai/v1/chat/completions",
        requestBodyValues: {}, statusCode: 400,
        responseBody: "sensitive upstream details",
      });
    },
  })(request(question));
  assert.equal(response.status, 503);
  assert.equal(response.headers.get("X-Assistant-Provider"), "groq");
  assert.equal(response.headers.get("X-Assistant-Upstream-Status"), "400");
  assert.doesNotMatch(await response.text(), /sensitive upstream/);
});
test("chat falls back when the configured Groq model is unavailable", async () => {
  let calls = 0;
  const response = await route(chatFile, {
    env: { GROQ_API_KEY: "unit-test", GROQ_MODEL: "retired-model" },
    generateText: async (options) => {
      calls++;
      if (calls === 1) throw new ai.APICallError({
        message: "Model not found", url: "https://api.groq.com/openai/v1/chat/completions",
        requestBodyValues: {}, statusCode: 404,
      });
      assert.equal(options.model.model, "llama-3.1-8b-instant");
      return { text: "Muazam builds AI applications." };
    },
  })(request(question));
  assert.equal(calls, 2);
  assert.equal(response.status, 200);
});
test("chat returns 503 when the provider returns no text", async () => {
  const response = await route(chatFile, {
    env: { GOOGLE_GENERATIVE_AI_API_KEY: "unit-test" },
    generateText: async () => ({ text: "" }),
  })(request(question));
  assert.equal(response.status, 503);
});
test("chat converts provider timeout into a recoverable service error", async () => {
  const response = await route(chatFile, {
    env: { GOOGLE_GENERATIVE_AI_API_KEY: "unit-test" },
    generateText: async () => {
      throw new Error("Provider timeout");
    },
  })(request(question));
  assert.equal(response.status, 503);
  assert.doesNotMatch(await response.text(), /Provider timeout/);
});
test("contact validates fields before contacting the mail provider", async () => {
  const response = await route(contactFile)(
    request({ ...form, email: "not-an-email" }),
  );
  assert.equal(response.status, 400);
});
test("contact offers direct email when configuration is missing", async () => {
  const response = await route(contactFile)(request(form));
  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /email.*directly/);
});
test("contact sends text and reports success only after provider acceptance", async () => {
  let sent;
  const response = await route(contactFile, {
    env: { RESEND_API_KEY: "unit-test" },
    send: async (payload) => {
      sent = payload;
      return { error: null };
    },
  })(request(form));
  assert.equal(response.status, 200);
  assert.equal(sent.replyTo, form.email);
  assert.match(sent.text, /A normal contact message/);
  assert.equal(sent.html, undefined);
  assert.equal((await response.json()).success, true);
});
test("contact reports provider failure rather than claiming delivery", async () => {
  const response = await route(contactFile, {
    env: { RESEND_API_KEY: "unit-test" },
    send: async () => ({ error: { message: "Failed" } }),
  })(request(form));
  assert.equal(response.status, 502);
});
