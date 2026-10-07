type ApiModule = typeof import("./api");

const originalFetch = globalThis.fetch;

function load(baseUrl = "https://api.test"): ApiModule {
  process.env.EXPO_PUBLIC_API_URL = baseUrl;
  let mod!: ApiModule;
  jest.isolateModules(() => {
    mod = require("./api");
  });
  return mod;
}

function mockFetch(status: number, body: unknown) {
  const fn = jest.fn().mockResolvedValue({
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body),
  });
  globalThis.fetch = fn as unknown as typeof fetch;
  return fn;
}

afterEach(() => {
  globalThis.fetch = originalFetch;
  jest.restoreAllMocks();
});

describe("api client", () => {
  it("sends JSON bodies to the configured base URL", async () => {
    const { api } = load();
    const fetchMock = mockFetch(200, { ok: true });

    await expect(api.post("/auth/login", { a: 1 })).resolves.toEqual({
      ok: true,
    });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.test/auth/login");
    expect(init.method).toBe("POST");
    expect(init.body).toBe(JSON.stringify({ a: 1 }));
  });

  it("adds the bearer token once set", async () => {
    const { api, setAuthToken } = load();
    const fetchMock = mockFetch(200, {});
    setAuthToken("abc");

    await api.get("/me");

    expect(fetchMock.mock.calls[0][1].headers.Authorization).toBe("Bearer abc");
  });

  it("uses a string message from the error body", async () => {
    const { api } = load();
    mockFetch(400, { message: "Bad input" });
    await expect(api.get("/x")).rejects.toMatchObject({
      message: "Bad input",
      status: 400,
    });
  });

  it("uses the first item of an array message", async () => {
    const { api } = load();
    mockFetch(422, { message: ["first", "second"] });
    await expect(api.get("/x")).rejects.toMatchObject({ message: "first" });
  });

  it("falls back when the message is not usable", async () => {
    const { api } = load();
    mockFetch(500, { message: { nested: true } });
    await expect(api.get("/x")).rejects.toMatchObject({
      message: "Request failed",
    });
  });

  it("calls the unauthorized handler on 401 only when a token is set", async () => {
    const { api, setAuthToken, setUnauthorizedHandler } = load();
    const handler = jest.fn();
    setUnauthorizedHandler(handler);
    mockFetch(401, { message: "nope" });

    await expect(api.get("/x")).rejects.toBeDefined();
    expect(handler).not.toHaveBeenCalled();

    setAuthToken("abc");
    await expect(api.get("/x")).rejects.toBeDefined();
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("reports network failures", async () => {
    const { api } = load();
    globalThis.fetch = jest.fn().mockRejectedValue(new Error("offline"));
    await expect(api.get("/x")).rejects.toMatchObject({
      message: "Network request failed",
    });
  });

  it("refuses to call out without a configured URL", async () => {
    jest.spyOn(console, "warn").mockImplementation(() => {});
    const { api } = load("");
    const fetchMock = mockFetch(200, {});
    await expect(api.get("/x")).rejects.toMatchObject({
      message: "API URL is not configured",
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
