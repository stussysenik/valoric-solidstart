import process from 'node:process';globalThis._importMeta_={url:import.meta.url,env:process.env};import destr from 'file:///data/valoric-solidstart/node_modules/.pnpm/destr@2.0.5/node_modules/destr/dist/index.mjs';
import { defineEventHandler, handleCacheHeaders, splitCookiesString, createEvent, fetchWithEvent, isEvent, eventHandler, setHeaders, createError, sendRedirect, proxyRequest, getRequestURL, setResponseStatus, getResponseHeader, setResponseHeaders, send, getRequestHeader, removeResponseHeader, appendResponseHeader, setResponseHeader, H3Event, getRequestIP, parseCookies, getResponseStatus, getResponseStatusText, getCookie, setCookie, getResponseHeaders, getRequestWebStream, setHeader, createApp, createRouter as createRouter$1, toNodeListener, lazyEventHandler } from 'file:///data/valoric-solidstart/node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index.mjs';
import { createHooks } from 'file:///data/valoric-solidstart/node_modules/.pnpm/hookable@5.5.3/node_modules/hookable/dist/index.mjs';
import { createFetch, Headers as Headers$1 } from 'file:///data/valoric-solidstart/node_modules/.pnpm/ofetch@1.5.1/node_modules/ofetch/dist/node.mjs';
import { fetchNodeRequestHandler, callNodeRequestHandler } from 'file:///data/valoric-solidstart/node_modules/.pnpm/node-mock-http@1.0.5/node_modules/node-mock-http/dist/index.mjs';
import { parseURL, withoutBase, joinURL, getQuery, withQuery, decodePath, withLeadingSlash, withoutTrailingSlash } from 'file:///data/valoric-solidstart/node_modules/.pnpm/ufo@1.6.4/node_modules/ufo/dist/index.mjs';
import { createStorage, prefixStorage } from 'file:///data/valoric-solidstart/node_modules/.pnpm/unstorage@1.17.5_db0@0.3.4_better-sqlite3@11.10.0_drizzle-orm@0.38.4_@types+better-sqli_e4ae7fa3940876b787bd9504d91f72f8/node_modules/unstorage/dist/index.mjs';
import unstorage_47drivers_47fs from 'file:///data/valoric-solidstart/node_modules/.pnpm/unstorage@1.17.5_db0@0.3.4_better-sqlite3@11.10.0_drizzle-orm@0.38.4_@types+better-sqli_e4ae7fa3940876b787bd9504d91f72f8/node_modules/unstorage/drivers/fs.mjs';
import unstorage_47drivers_47fs_45lite from 'file:///data/valoric-solidstart/node_modules/.pnpm/unstorage@1.17.5_db0@0.3.4_better-sqlite3@11.10.0_drizzle-orm@0.38.4_@types+better-sqli_e4ae7fa3940876b787bd9504d91f72f8/node_modules/unstorage/drivers/fs-lite.mjs';
import { digest } from 'file:///data/valoric-solidstart/node_modules/.pnpm/ohash@2.0.12/node_modules/ohash/dist/index.mjs';
import { klona } from 'file:///data/valoric-solidstart/node_modules/.pnpm/klona@2.0.6/node_modules/klona/dist/index.mjs';
import defu, { defuFn } from 'file:///data/valoric-solidstart/node_modules/.pnpm/defu@6.1.7/node_modules/defu/dist/defu.mjs';
import { snakeCase } from 'file:///data/valoric-solidstart/node_modules/.pnpm/scule@1.3.0/node_modules/scule/dist/index.mjs';
import { AsyncLocalStorage } from 'node:async_hooks';
import { getContext } from 'file:///data/valoric-solidstart/node_modules/.pnpm/unctx@2.5.0/node_modules/unctx/dist/index.mjs';
import { toRouteMatcher, createRouter } from 'file:///data/valoric-solidstart/node_modules/.pnpm/radix3@1.1.2/node_modules/radix3/dist/index.mjs';
import _65hsDGyoDAPjOkj47tL3roPTRhtacwJjnrQpE42A8o from 'file:///data/valoric-solidstart/node_modules/.pnpm/vinxi@0.5.11_@parcel+watcher@2.6.0_@types+node@26.2.0_better-sqlite3@11.10.0_db0@0.3.4__30707ebba31c876562c9778b6aae376a/node_modules/vinxi/lib/app-fetch.js';
import _gXca1lFCIFckRJn84UwPbVJgtTTEUMLa2XbY7E9yp4 from 'file:///data/valoric-solidstart/node_modules/.pnpm/vinxi@0.5.11_@parcel+watcher@2.6.0_@types+node@26.2.0_better-sqlite3@11.10.0_db0@0.3.4__30707ebba31c876562c9778b6aae376a/node_modules/vinxi/lib/app-manifest.js';
import { promises } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'file:///data/valoric-solidstart/node_modules/.pnpm/pathe@2.0.3/node_modules/pathe/dist/index.mjs';
import { sharedConfig, lazy, createComponent, catchError, onCleanup } from 'file:///data/valoric-solidstart/node_modules/.pnpm/solid-js@1.9.15/node_modules/solid-js/dist/server.js';
import { renderToString, ssrElement, escape, mergeProps, ssr, createComponent as createComponent$1, ssrHydrationKey, getRequestEvent, NoHydration, ssrAttribute, isServer } from 'file:///data/valoric-solidstart/node_modules/.pnpm/solid-js@1.9.15/node_modules/solid-js/web/dist/server.js';
import { provideRequestEvent } from 'file:///data/valoric-solidstart/node_modules/.pnpm/solid-js@1.9.15/node_modules/solid-js/web/storage/dist/storage.js';

const serverAssets = [{"baseName":"server","dir":"/data/valoric-solidstart/assets"}];

const assets$1 = createStorage();

for (const asset of serverAssets) {
  assets$1.mount(asset.baseName, unstorage_47drivers_47fs({ base: asset.dir, ignore: (asset?.ignore || []) }));
}

const storage = createStorage({});

storage.mount('/assets', assets$1);

storage.mount('data', unstorage_47drivers_47fs_45lite({"driver":"fsLite","base":"./.data/kv"}));
storage.mount('root', unstorage_47drivers_47fs({"driver":"fs","readOnly":true,"base":"/data/valoric-solidstart"}));
storage.mount('src', unstorage_47drivers_47fs({"driver":"fs","readOnly":true,"base":"/data/valoric-solidstart"}));
storage.mount('build', unstorage_47drivers_47fs({"driver":"fs","readOnly":false,"base":"/data/valoric-solidstart/.vinxi"}));
storage.mount('cache', unstorage_47drivers_47fs({"driver":"fs","readOnly":false,"base":"/data/valoric-solidstart/.vinxi/cache"}));

function useStorage(base = "") {
  return base ? prefixStorage(storage, base) : storage;
}

const Hasher = /* @__PURE__ */ (() => {
  class Hasher2 {
    buff = "";
    #context = /* @__PURE__ */ new Map();
    write(str) {
      this.buff += str;
    }
    dispatch(value) {
      const type = value === null ? "null" : typeof value;
      return this[type](value);
    }
    object(object) {
      if (object && typeof object.toJSON === "function") {
        return this.object(object.toJSON());
      }
      const objString = Object.prototype.toString.call(object);
      let objType = "";
      const objectLength = objString.length;
      objType = objectLength < 10 ? "unknown:[" + objString + "]" : objString.slice(8, objectLength - 1);
      objType = objType.toLowerCase();
      let objectNumber = null;
      if ((objectNumber = this.#context.get(object)) === void 0) {
        this.#context.set(object, this.#context.size);
      } else {
        return this.dispatch("[CIRCULAR:" + objectNumber + "]");
      }
      if (typeof Buffer !== "undefined" && Buffer.isBuffer && Buffer.isBuffer(object)) {
        this.write("buffer:");
        return this.write(object.toString("utf8"));
      }
      if (objType !== "object" && objType !== "function" && objType !== "asyncfunction") {
        if (this[objType]) {
          this[objType](object);
        } else {
          this.unknown(object, objType);
        }
      } else {
        const keys = Object.keys(object).sort();
        const extraKeys = [];
        this.write("object:" + (keys.length + extraKeys.length) + ":");
        const dispatchForKey = (key) => {
          this.dispatch(key);
          this.write(":");
          this.dispatch(object[key]);
          this.write(",");
        };
        for (const key of keys) {
          dispatchForKey(key);
        }
        for (const key of extraKeys) {
          dispatchForKey(key);
        }
      }
    }
    array(arr, unordered) {
      unordered = unordered === void 0 ? false : unordered;
      this.write("array:" + arr.length + ":");
      if (!unordered || arr.length <= 1) {
        for (const entry of arr) {
          this.dispatch(entry);
        }
        return;
      }
      const contextAdditions = /* @__PURE__ */ new Map();
      const entries = arr.map((entry) => {
        const hasher = new Hasher2();
        hasher.dispatch(entry);
        for (const [key, value] of hasher.#context) {
          contextAdditions.set(key, value);
        }
        return hasher.toString();
      });
      this.#context = contextAdditions;
      entries.sort();
      return this.array(entries, false);
    }
    date(date) {
      return this.write("date:" + date.toJSON());
    }
    symbol(sym) {
      return this.write("symbol:" + sym.toString());
    }
    unknown(value, type) {
      this.write(type);
      if (!value) {
        return;
      }
      this.write(":");
      if (value && typeof value.entries === "function") {
        return this.array(
          [...value.entries()],
          true
          /* ordered */
        );
      }
    }
    error(err) {
      return this.write("error:" + err.toString());
    }
    boolean(bool) {
      return this.write("bool:" + bool);
    }
    string(string) {
      this.write("string:" + string.length + ":");
      this.write(string);
    }
    function(fn) {
      this.write("fn:");
      if (isNativeFunction(fn)) {
        this.dispatch("[native]");
      } else {
        this.dispatch(fn.toString());
      }
    }
    number(number) {
      return this.write("number:" + number);
    }
    null() {
      return this.write("Null");
    }
    undefined() {
      return this.write("Undefined");
    }
    regexp(regex) {
      return this.write("regex:" + regex.toString());
    }
    arraybuffer(arr) {
      this.write("arraybuffer:");
      return this.dispatch(new Uint8Array(arr));
    }
    url(url) {
      return this.write("url:" + url.toString());
    }
    map(map) {
      this.write("map:");
      const arr = [...map];
      return this.array(arr, false);
    }
    set(set) {
      this.write("set:");
      const arr = [...set];
      return this.array(arr, false);
    }
    bigint(number) {
      return this.write("bigint:" + number.toString());
    }
  }
  for (const type of [
    "uint8array",
    "uint8clampedarray",
    "unt8array",
    "uint16array",
    "unt16array",
    "uint32array",
    "unt32array",
    "float32array",
    "float64array"
  ]) {
    Hasher2.prototype[type] = function(arr) {
      this.write(type + ":");
      return this.array([...arr], false);
    };
  }
  function isNativeFunction(f) {
    if (typeof f !== "function") {
      return false;
    }
    return Function.prototype.toString.call(f).slice(
      -15
      /* "[native code] }".length */
    ) === "[native code] }";
  }
  return Hasher2;
})();
function serialize(object) {
  const hasher = new Hasher();
  hasher.dispatch(object);
  return hasher.buff;
}
function hash(value) {
  return digest(typeof value === "string" ? value : serialize(value)).replace(/[-_]/g, "").slice(0, 10);
}

function defaultCacheOptions() {
  return {
    name: "_",
    base: "/cache",
    swr: true,
    maxAge: 1
  };
}
function defineCachedFunction(fn, opts = {}) {
  opts = { ...defaultCacheOptions(), ...opts };
  const pending = {};
  const group = opts.group || "nitro/functions";
  const name = opts.name || fn.name || "_";
  const integrity = opts.integrity || hash([fn, opts]);
  const validate = opts.validate || ((entry) => entry.value !== void 0);
  async function get(key, resolver, shouldInvalidateCache, event) {
    const cacheKey = [opts.base, group, name, key + ".json"].filter(Boolean).join(":").replace(/:\/$/, ":index");
    let entry = await useStorage().getItem(cacheKey).catch((error) => {
      console.error(`[cache] Cache read error.`, error);
      useNitroApp().captureError(error, { event, tags: ["cache"] });
    }) || {};
    if (typeof entry !== "object") {
      entry = {};
      const error = new Error("Malformed data read from cache.");
      console.error("[cache]", error);
      useNitroApp().captureError(error, { event, tags: ["cache"] });
    }
    const ttl = (opts.maxAge ?? 0) * 1e3;
    if (ttl) {
      entry.expires = Date.now() + ttl;
    }
    const expired = shouldInvalidateCache || entry.integrity !== integrity || ttl && Date.now() - (entry.mtime || 0) > ttl || validate(entry) === false;
    const _resolve = async () => {
      const isPending = pending[key];
      if (!isPending) {
        if (entry.value !== void 0 && (opts.staleMaxAge || 0) >= 0 && opts.swr === false) {
          entry.value = void 0;
          entry.integrity = void 0;
          entry.mtime = void 0;
          entry.expires = void 0;
        }
        pending[key] = Promise.resolve(resolver());
      }
      try {
        entry.value = await pending[key];
      } catch (error) {
        if (!isPending) {
          delete pending[key];
        }
        throw error;
      }
      if (!isPending) {
        entry.mtime = Date.now();
        entry.integrity = integrity;
        delete pending[key];
        if (validate(entry) !== false) {
          let setOpts;
          if (opts.maxAge && !opts.swr) {
            setOpts = { ttl: opts.maxAge };
          }
          const promise = useStorage().setItem(cacheKey, entry, setOpts).catch((error) => {
            console.error(`[cache] Cache write error.`, error);
            useNitroApp().captureError(error, { event, tags: ["cache"] });
          });
          if (event?.waitUntil) {
            event.waitUntil(promise);
          }
        }
      }
    };
    const _resolvePromise = expired ? _resolve() : Promise.resolve();
    if (entry.value === void 0) {
      await _resolvePromise;
    } else if (expired && event && event.waitUntil) {
      event.waitUntil(_resolvePromise);
    }
    if (opts.swr && validate(entry) !== false) {
      _resolvePromise.catch((error) => {
        console.error(`[cache] SWR handler error.`, error);
        useNitroApp().captureError(error, { event, tags: ["cache"] });
      });
      return entry;
    }
    return _resolvePromise.then(() => entry);
  }
  return async (...args) => {
    const shouldBypassCache = await opts.shouldBypassCache?.(...args);
    if (shouldBypassCache) {
      return fn(...args);
    }
    const key = await (opts.getKey || getKey)(...args);
    const shouldInvalidateCache = await opts.shouldInvalidateCache?.(...args);
    const entry = await get(
      key,
      () => fn(...args),
      shouldInvalidateCache,
      args[0] && isEvent(args[0]) ? args[0] : void 0
    );
    let value = entry.value;
    if (opts.transform) {
      value = await opts.transform(entry, ...args) || value;
    }
    return value;
  };
}
function cachedFunction(fn, opts = {}) {
  return defineCachedFunction(fn, opts);
}
function getKey(...args) {
  return args.length > 0 ? hash(args) : "";
}
function escapeKey(key) {
  return String(key).replace(/\W/g, "");
}
function defineCachedEventHandler(handler, opts = defaultCacheOptions()) {
  const variableHeaderNames = (opts.varies || []).filter(Boolean).map((h) => h.toLowerCase()).sort();
  const _opts = {
    ...opts,
    getKey: async (event) => {
      const customKey = await opts.getKey?.(event);
      if (customKey) {
        return escapeKey(customKey);
      }
      const _path = event.node.req.originalUrl || event.node.req.url || event.path;
      let _pathname;
      try {
        _pathname = escapeKey(decodeURI(parseURL(_path).pathname)).slice(0, 16) || "index";
      } catch {
        _pathname = "-";
      }
      const _hashedPath = `${_pathname}.${hash(_path)}`;
      const _headers = variableHeaderNames.map((header) => [header, event.node.req.headers[header]]).map(([name, value]) => `${escapeKey(name)}.${hash(value)}`);
      return [_hashedPath, ..._headers].join(":");
    },
    validate: (entry) => {
      if (!entry.value) {
        return false;
      }
      if (entry.value.code >= 400) {
        return false;
      }
      if (entry.value.body === void 0) {
        return false;
      }
      if (entry.value.headers.etag === "undefined" || entry.value.headers["last-modified"] === "undefined") {
        return false;
      }
      return true;
    },
    group: opts.group || "nitro/handlers",
    integrity: opts.integrity || hash([handler, opts])
  };
  const _cachedHandler = cachedFunction(
    async (incomingEvent) => {
      const variableHeaders = {};
      for (const header of variableHeaderNames) {
        const value = incomingEvent.node.req.headers[header];
        if (value !== void 0) {
          variableHeaders[header] = value;
        }
      }
      const reqProxy = cloneWithProxy(incomingEvent.node.req, {
        headers: variableHeaders
      });
      const resHeaders = {};
      let _resSendBody;
      const resProxy = cloneWithProxy(incomingEvent.node.res, {
        statusCode: 200,
        writableEnded: false,
        writableFinished: false,
        headersSent: false,
        closed: false,
        getHeader(name) {
          return resHeaders[name];
        },
        setHeader(name, value) {
          resHeaders[name] = value;
          return this;
        },
        getHeaderNames() {
          return Object.keys(resHeaders);
        },
        hasHeader(name) {
          return name in resHeaders;
        },
        removeHeader(name) {
          delete resHeaders[name];
        },
        getHeaders() {
          return resHeaders;
        },
        end(chunk, arg2, arg3) {
          if (typeof chunk === "string") {
            _resSendBody = chunk;
          }
          if (typeof arg2 === "function") {
            arg2();
          }
          if (typeof arg3 === "function") {
            arg3();
          }
          return this;
        },
        write(chunk, arg2, arg3) {
          if (typeof chunk === "string") {
            _resSendBody = chunk;
          }
          if (typeof arg2 === "function") {
            arg2(void 0);
          }
          if (typeof arg3 === "function") {
            arg3();
          }
          return true;
        },
        writeHead(statusCode, headers2) {
          this.statusCode = statusCode;
          if (headers2) {
            if (Array.isArray(headers2) || typeof headers2 === "string") {
              throw new TypeError("Raw headers  is not supported.");
            }
            for (const header in headers2) {
              const value = headers2[header];
              if (value !== void 0) {
                this.setHeader(
                  header,
                  value
                );
              }
            }
          }
          return this;
        }
      });
      const event = createEvent(reqProxy, resProxy);
      event.fetch = (url, fetchOptions) => fetchWithEvent(event, url, fetchOptions, {
        fetch: useNitroApp().localFetch
      });
      event.$fetch = (url, fetchOptions) => fetchWithEvent(event, url, fetchOptions, {
        fetch: globalThis.$fetch
      });
      event.waitUntil = incomingEvent.waitUntil;
      event.context = incomingEvent.context;
      event.context.cache = {
        options: _opts
      };
      const body = await handler(event) || _resSendBody;
      const headers = event.node.res.getHeaders();
      headers.etag = String(
        headers.Etag || headers.etag || `W/"${hash(body)}"`
      );
      headers["last-modified"] = String(
        headers["Last-Modified"] || headers["last-modified"] || (/* @__PURE__ */ new Date()).toUTCString()
      );
      const cacheControl = [];
      if (opts.swr) {
        if (opts.maxAge) {
          cacheControl.push(`s-maxage=${opts.maxAge}`);
        }
        if (opts.staleMaxAge) {
          cacheControl.push(`stale-while-revalidate=${opts.staleMaxAge}`);
        } else {
          cacheControl.push("stale-while-revalidate");
        }
      } else if (opts.maxAge) {
        cacheControl.push(`max-age=${opts.maxAge}`);
      }
      if (cacheControl.length > 0) {
        headers["cache-control"] = cacheControl.join(", ");
      }
      const cacheEntry = {
        code: event.node.res.statusCode,
        headers,
        body
      };
      return cacheEntry;
    },
    _opts
  );
  return defineEventHandler(async (event) => {
    if (opts.headersOnly) {
      if (handleCacheHeaders(event, { maxAge: opts.maxAge })) {
        return;
      }
      return handler(event);
    }
    const response = await _cachedHandler(
      event
    );
    if (event.node.res.headersSent || event.node.res.writableEnded) {
      return response.body;
    }
    if (handleCacheHeaders(event, {
      modifiedTime: new Date(response.headers["last-modified"]),
      etag: response.headers.etag,
      maxAge: opts.maxAge
    })) {
      return;
    }
    event.node.res.statusCode = response.code;
    for (const name in response.headers) {
      const value = response.headers[name];
      if (name === "set-cookie") {
        event.node.res.appendHeader(
          name,
          splitCookiesString(value)
        );
      } else {
        if (value !== void 0) {
          event.node.res.setHeader(name, value);
        }
      }
    }
    return response.body;
  });
}
function cloneWithProxy(obj, overrides) {
  return new Proxy(obj, {
    get(target, property, receiver) {
      if (property in overrides) {
        return overrides[property];
      }
      return Reflect.get(target, property, receiver);
    },
    set(target, property, value, receiver) {
      if (property in overrides) {
        overrides[property] = value;
        return true;
      }
      return Reflect.set(target, property, value, receiver);
    }
  });
}
const cachedEventHandler = defineCachedEventHandler;

const inlineAppConfig = {};



const appConfig$1 = defuFn(inlineAppConfig);

function getEnv(key, opts) {
  const envKey = snakeCase(key).toUpperCase();
  return destr(
    process.env[opts.prefix + envKey] ?? process.env[opts.altPrefix + envKey]
  );
}
function _isObject(input) {
  return typeof input === "object" && !Array.isArray(input);
}
function applyEnv(obj, opts, parentKey = "") {
  for (const key in obj) {
    const subKey = parentKey ? `${parentKey}_${key}` : key;
    const envValue = getEnv(subKey, opts);
    if (_isObject(obj[key])) {
      if (_isObject(envValue)) {
        obj[key] = { ...obj[key], ...envValue };
        applyEnv(obj[key], opts, subKey);
      } else if (envValue === void 0) {
        applyEnv(obj[key], opts, subKey);
      } else {
        obj[key] = envValue ?? obj[key];
      }
    } else {
      obj[key] = envValue ?? obj[key];
    }
    if (opts.envExpansion && typeof obj[key] === "string") {
      obj[key] = _expandFromEnv(obj[key]);
    }
  }
  return obj;
}
const envExpandRx = /\{\{([^{}]*)\}\}/g;
function _expandFromEnv(value) {
  return value.replace(envExpandRx, (match, key) => {
    return process.env[key] || match;
  });
}

const _inlineRuntimeConfig = {
  "app": {
    "baseURL": "/"
  },
  "nitro": {
    "routeRules": {
      "/_build/assets/**": {
        "headers": {
          "cache-control": "public, immutable, max-age=31536000"
        }
      }
    }
  }
};
const envOptions = {
  prefix: "NITRO_",
  altPrefix: _inlineRuntimeConfig.nitro.envPrefix ?? process.env.NITRO_ENV_PREFIX ?? "_",
  envExpansion: _inlineRuntimeConfig.nitro.envExpansion ?? process.env.NITRO_ENV_EXPANSION ?? false
};
const _sharedRuntimeConfig = _deepFreeze(
  applyEnv(klona(_inlineRuntimeConfig), envOptions)
);
function useRuntimeConfig(event) {
  {
    return _sharedRuntimeConfig;
  }
}
_deepFreeze(klona(appConfig$1));
function _deepFreeze(object) {
  const propNames = Object.getOwnPropertyNames(object);
  for (const name of propNames) {
    const value = object[name];
    if (value && typeof value === "object") {
      _deepFreeze(value);
    }
  }
  return Object.freeze(object);
}
new Proxy(/* @__PURE__ */ Object.create(null), {
  get: (_, prop) => {
    console.warn(
      "Please use `useRuntimeConfig()` instead of accessing config directly."
    );
    const runtimeConfig = useRuntimeConfig();
    if (prop in runtimeConfig) {
      return runtimeConfig[prop];
    }
    return void 0;
  }
});

const nitroAsyncContext = getContext("nitro-app", {
  asyncContext: true,
  AsyncLocalStorage: AsyncLocalStorage 
});

function isPathInScope(pathname, base) {
  let canonical;
  try {
    const pre = pathname.replace(/%2f/gi, "/").replace(/%5c/gi, "\\");
    canonical = new URL(pre, "http://_").pathname;
  } catch {
    return false;
  }
  return !base || canonical === base || canonical.startsWith(base + "/");
}

const config = useRuntimeConfig();
const _routeRulesMatcher = toRouteMatcher(
  createRouter({ routes: config.nitro.routeRules })
);
function createRouteRulesHandler(ctx) {
  return eventHandler((event) => {
    const routeRules = getRouteRules(event);
    if (routeRules.headers) {
      setHeaders(event, routeRules.headers);
    }
    if (routeRules.redirect) {
      let target = routeRules.redirect.to;
      if (target.endsWith("/**")) {
        let targetPath = event.path;
        const strpBase = routeRules.redirect._redirectStripBase;
        if (strpBase) {
          if (!isPathInScope(event.path.split("?")[0], strpBase)) {
            throw createError({ statusCode: 400 });
          }
          targetPath = withoutBase(targetPath, strpBase);
        } else if (targetPath.startsWith("//")) {
          targetPath = targetPath.replace(/^\/+/, "/");
        }
        target = joinURL(target.slice(0, -3), targetPath);
      } else if (event.path.includes("?")) {
        const query = getQuery(event.path);
        target = withQuery(target, query);
      }
      return sendRedirect(event, target, routeRules.redirect.statusCode);
    }
    if (routeRules.proxy) {
      let target = routeRules.proxy.to;
      if (target.endsWith("/**")) {
        let targetPath = event.path;
        const strpBase = routeRules.proxy._proxyStripBase;
        if (strpBase) {
          if (!isPathInScope(event.path.split("?")[0], strpBase)) {
            throw createError({ statusCode: 400 });
          }
          targetPath = withoutBase(targetPath, strpBase);
        } else if (targetPath.startsWith("//")) {
          targetPath = targetPath.replace(/^\/+/, "/");
        }
        target = joinURL(target.slice(0, -3), targetPath);
      } else if (event.path.includes("?")) {
        const query = getQuery(event.path);
        target = withQuery(target, query);
      }
      return proxyRequest(event, target, {
        fetch: ctx.localFetch,
        ...routeRules.proxy
      });
    }
  });
}
function getRouteRules(event) {
  event.context._nitro = event.context._nitro || {};
  if (!event.context._nitro.routeRules) {
    event.context._nitro.routeRules = getRouteRulesForPath(
      withoutBase(event.path.split("?")[0], useRuntimeConfig().app.baseURL)
    );
  }
  return event.context._nitro.routeRules;
}
function getRouteRulesForPath(path) {
  return defu({}, ..._routeRulesMatcher.matchAll(path).reverse());
}

function _captureError(error, type) {
  console.error(`[${type}]`, error);
  useNitroApp().captureError(error, { tags: [type] });
}
function trapUnhandledNodeErrors() {
  process.on(
    "unhandledRejection",
    (error) => _captureError(error, "unhandledRejection")
  );
  process.on(
    "uncaughtException",
    (error) => _captureError(error, "uncaughtException")
  );
}
function joinHeaders(value) {
  return Array.isArray(value) ? value.join(", ") : String(value);
}
function normalizeFetchResponse(response) {
  if (!response.headers.has("set-cookie")) {
    return response;
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: normalizeCookieHeaders(response.headers)
  });
}
function normalizeCookieHeader(header = "") {
  return splitCookiesString(joinHeaders(header));
}
function normalizeCookieHeaders(headers) {
  const outgoingHeaders = new Headers();
  for (const [name, header] of headers) {
    if (name === "set-cookie") {
      for (const cookie of normalizeCookieHeader(header)) {
        outgoingHeaders.append("set-cookie", cookie);
      }
    } else {
      outgoingHeaders.set(name, joinHeaders(header));
    }
  }
  return outgoingHeaders;
}

function defineNitroErrorHandler(handler) {
  return handler;
}

const errorHandler$0 = defineNitroErrorHandler(
  function defaultNitroErrorHandler(error, event) {
    const res = defaultHandler(error, event);
    setResponseHeaders(event, res.headers);
    setResponseStatus(event, res.status, res.statusText);
    return send(event, JSON.stringify(res.body, null, 2));
  }
);
function defaultHandler(error, event, opts) {
  const isSensitive = error.unhandled || error.fatal;
  const statusCode = error.statusCode || 500;
  const statusMessage = error.statusMessage || "Server Error";
  const url = getRequestURL(event, { xForwardedHost: true, xForwardedProto: true });
  if (statusCode === 404) {
    const baseURL = "/";
    if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) {
      const redirectTo = `${baseURL}${url.pathname.slice(1)}${url.search}`;
      return {
        status: 302,
        statusText: "Found",
        headers: { location: redirectTo },
        body: `Redirecting...`
      };
    }
  }
  if (isSensitive && !opts?.silent) {
    const tags = [error.unhandled && "[unhandled]", error.fatal && "[fatal]"].filter(Boolean).join(" ");
    console.error(`[request error] ${tags} [${event.method}] ${url}
`, error);
  }
  const headers = {
    "content-type": "application/json",
    // Prevent browser from guessing the MIME types of resources.
    "x-content-type-options": "nosniff",
    // Prevent error page from being embedded in an iframe
    "x-frame-options": "DENY",
    // Prevent browsers from sending the Referer header
    "referrer-policy": "no-referrer",
    // Disable the execution of any js
    "content-security-policy": "script-src 'none'; frame-ancestors 'none';"
  };
  setResponseStatus(event, statusCode, statusMessage);
  if (statusCode === 404 || !getResponseHeader(event, "cache-control")) {
    headers["cache-control"] = "no-cache";
  }
  const body = {
    error: true,
    url: url.href,
    statusCode,
    statusMessage,
    message: isSensitive ? "Server Error" : error.message,
    data: isSensitive ? void 0 : error.data
  };
  return {
    status: statusCode,
    statusText: statusMessage,
    headers,
    body
  };
}

const errorHandlers = [errorHandler$0];

async function errorHandler(error, event) {
  for (const handler of errorHandlers) {
    try {
      await handler(error, event, { defaultHandler });
      if (event.handled) {
        return; // Response handled
      }
    } catch(error) {
      // Handler itself thrown, log and continue
      console.error(error);
    }
  }
  // H3 will handle fallback
}

const appConfig = {"name":"vinxi","routers":[{"name":"public","type":"static","base":"/","dir":"./public","root":"/data/valoric-solidstart","order":0,"outDir":"/data/valoric-solidstart/.vinxi/build/public"},{"name":"ssr","type":"http","link":{"client":"client"},"handler":"src/entry-server.tsx","extensions":["js","jsx","ts","tsx"],"target":"server","root":"/data/valoric-solidstart","base":"/","outDir":"/data/valoric-solidstart/.vinxi/build/ssr","order":1},{"name":"client","type":"client","base":"/_build","handler":"src/entry-client.tsx","extensions":["js","jsx","ts","tsx"],"target":"browser","root":"/data/valoric-solidstart","outDir":"/data/valoric-solidstart/.vinxi/build/client","order":2},{"name":"server-fns","type":"http","base":"/_server","handler":"node_modules/.pnpm/@solidjs+start@1.3.2_solid-js@1.9.15_vinxi@0.5.11_@parcel+watcher@2.6.0_@types+node@26._c81e4336c013521cc49887eb48cac484/node_modules/@solidjs/start/dist/runtime/server-handler.js","target":"server","root":"/data/valoric-solidstart","outDir":"/data/valoric-solidstart/.vinxi/build/server-fns","order":3}],"server":{"compressPublicAssets":{"brotli":true},"routeRules":{"/_build/assets/**":{"headers":{"cache-control":"public, immutable, max-age=31536000"}}},"experimental":{"asyncContext":true},"prerender":{}},"root":"/data/valoric-solidstart"};
					const buildManifest = {"ssr":{"virtual:$vinxi/handler/ssr":{"file":"ssr.js","name":"ssr","src":"virtual:$vinxi/handler/ssr","isEntry":true}},"client":{"_StatusStrip-DgnnfcAA.js":{"file":"assets/StatusStrip-DgnnfcAA.js","name":"StatusStrip","imports":["_web-DR2wqybp.js"]},"_web-DR2wqybp.js":{"file":"assets/web-DR2wqybp.js","name":"web"},"src/routes/[...404].tsx?pick=default&pick=$css":{"file":"assets/_...404_-D4dB_LAi.js","name":"_...404_","src":"src/routes/[...404].tsx?pick=default&pick=$css","isEntry":true,"imports":["_web-DR2wqybp.js"]},"src/routes/index.tsx?pick=default&pick=$css":{"file":"assets/index-BoWxqO4W.js","name":"index","src":"src/routes/index.tsx?pick=default&pick=$css","isEntry":true,"imports":["_web-DR2wqybp.js","_StatusStrip-DgnnfcAA.js"]},"virtual:$vinxi/handler/client":{"file":"assets/client-CtIOrgmB.js","name":"client","src":"virtual:$vinxi/handler/client","isEntry":true,"imports":["_web-DR2wqybp.js","_StatusStrip-DgnnfcAA.js"],"css":["assets/client-BwcikGqN.css"]}},"server-fns":{"src/app.tsx":{"file":"assets/app-LPsrh7rD.js","name":"app","src":"src/app.tsx","isDynamicEntry":true,"css":["assets/app-BwcikGqN.css"]},"virtual:$vinxi/handler/server-fns":{"file":"server-fns.js","name":"server-fns","src":"virtual:$vinxi/handler/server-fns","isEntry":true,"dynamicImports":["src/app.tsx"]}}};

					const routeManifest = {"ssr":{},"client":{},"server-fns":{}};

        function createProdApp(appConfig) {
          return {
            config: { ...appConfig, buildManifest, routeManifest },
            getRouter(name) {
              return appConfig.routers.find(router => router.name === name)
            }
          }
        }

        function plugin(app) {
          const prodApp = createProdApp(appConfig);
          globalThis.app = prodApp;
        }

const chunks = {};
			 



			 function app() {
				 globalThis.$$chunks = chunks;
			 }

const plugins = [
  plugin,
_65hsDGyoDAPjOkj47tL3roPTRhtacwJjnrQpE42A8o,
_gXca1lFCIFckRJn84UwPbVJgtTTEUMLa2XbY7E9yp4,
app
];

const assets = {
  "/_build/.vite/manifest.json.br": {
    "type": "application/json",
    "encoding": "br",
    "etag": "\"121-UrYBzhVlzzEhzjZgaK9w01nUDc4\"",
    "mtime": "2026-08-24T00:32:22.115Z",
    "size": 289,
    "path": "../../.output/public/_build/.vite/manifest.json.br"
  },
  "/_build/.vite/manifest.json": {
    "type": "application/json",
    "encoding": null,
    "etag": "\"43e-ezEUcq3sqy6ahZ1dzyOilU7dn7c\"",
    "mtime": "2026-08-24T00:32:22.075Z",
    "size": 1086,
    "path": "../../.output/public/_build/.vite/manifest.json"
  },
  "/_build/.vite/manifest.json.gz": {
    "type": "application/json",
    "encoding": "gzip",
    "etag": "\"149-M+yygXFOI6/X1VwkO4zpZSY6N1o\"",
    "mtime": "2026-08-24T00:32:22.114Z",
    "size": 329,
    "path": "../../.output/public/_build/.vite/manifest.json.gz"
  },
  "/_build/assets/StatusStrip-DgnnfcAA.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1a0b-TKfyMb7AeR6cYt2AZt91tcFUDdY\"",
    "mtime": "2026-08-24T00:32:22.075Z",
    "size": 6667,
    "path": "../../.output/public/_build/assets/StatusStrip-DgnnfcAA.js"
  },
  "/_build/assets/StatusStrip-DgnnfcAA.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"975-Otf9bMdbQtNGvVfAyRBBQvAPJys\"",
    "mtime": "2026-08-24T00:32:22.115Z",
    "size": 2421,
    "path": "../../.output/public/_build/assets/StatusStrip-DgnnfcAA.js.br"
  },
  "/_build/assets/StatusStrip-DgnnfcAA.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"a94-JolfchaKSCgIX9w9MfAuuT585mY\"",
    "mtime": "2026-08-24T00:32:22.115Z",
    "size": 2708,
    "path": "../../.output/public/_build/assets/StatusStrip-DgnnfcAA.js.gz"
  },
  "/_build/assets/_...404_-D4dB_LAi.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"fd-R+J2LVG+5JvzEZI61KWFo8BEVLU\"",
    "mtime": "2026-08-24T00:32:22.075Z",
    "size": 253,
    "path": "../../.output/public/_build/assets/_...404_-D4dB_LAi.js"
  },
  "/_build/assets/client-BwcikGqN.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"127e6-0RYczOhfgGRMVwMp5fW3OPibVEE\"",
    "mtime": "2026-08-24T00:32:22.075Z",
    "size": 75750,
    "path": "../../.output/public/_build/assets/client-BwcikGqN.css"
  },
  "/_build/assets/client-BwcikGqN.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"210b-BMh1h4YvWtdOYT6FTcp1+WnRRQ4\"",
    "mtime": "2026-08-24T00:32:22.214Z",
    "size": 8459,
    "path": "../../.output/public/_build/assets/client-BwcikGqN.css.br"
  },
  "/_build/assets/client-BwcikGqN.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"37a7-pndjtxfWaG/r90ImrYd6udd8p7M\"",
    "mtime": "2026-08-24T00:32:22.116Z",
    "size": 14247,
    "path": "../../.output/public/_build/assets/client-BwcikGqN.css.gz"
  },
  "/_build/assets/client-CtIOrgmB.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"14a0-oR6UkMQubkeMURYbeLZC5M3Szps\"",
    "mtime": "2026-08-24T00:32:22.075Z",
    "size": 5280,
    "path": "../../.output/public/_build/assets/client-CtIOrgmB.js"
  },
  "/_build/assets/client-CtIOrgmB.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"7fc-eCij5Cp5PbBi912qLLoKqWEZb/g\"",
    "mtime": "2026-08-24T00:32:22.115Z",
    "size": 2044,
    "path": "../../.output/public/_build/assets/client-CtIOrgmB.js.br"
  },
  "/_build/assets/client-CtIOrgmB.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"8fc-bdyaAv4n6RCLI6xPDqn0JDuoxzc\"",
    "mtime": "2026-08-24T00:32:22.115Z",
    "size": 2300,
    "path": "../../.output/public/_build/assets/client-CtIOrgmB.js.gz"
  },
  "/_build/assets/index-BoWxqO4W.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"932-7Gy+xN8SXclPKKxmPN5onouWVPY\"",
    "mtime": "2026-08-24T00:32:22.075Z",
    "size": 2354,
    "path": "../../.output/public/_build/assets/index-BoWxqO4W.js"
  },
  "/_build/assets/index-BoWxqO4W.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"33b-XPcCMmefrrMa6oeCH92kMB94Qnw\"",
    "mtime": "2026-08-24T00:32:22.115Z",
    "size": 827,
    "path": "../../.output/public/_build/assets/index-BoWxqO4W.js.br"
  },
  "/_build/assets/index-BoWxqO4W.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3b1-82/y5pSdLS9yJnKOF6cv35w/2EI\"",
    "mtime": "2026-08-24T00:32:22.115Z",
    "size": 945,
    "path": "../../.output/public/_build/assets/index-BoWxqO4W.js.gz"
  },
  "/_build/assets/web-DR2wqybp.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"279a-cjT2NXXmWFw7Jho6rt/4X/WD6T4\"",
    "mtime": "2026-08-24T00:32:22.075Z",
    "size": 10138,
    "path": "../../.output/public/_build/assets/web-DR2wqybp.js"
  },
  "/_build/assets/web-DR2wqybp.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"ee1-GAO6agO7pmVs3ppLpaDMHC56gWY\"",
    "mtime": "2026-08-24T00:32:22.115Z",
    "size": 3809,
    "path": "../../.output/public/_build/assets/web-DR2wqybp.js.br"
  },
  "/_build/assets/web-DR2wqybp.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1048-Pyr928MmCfwH7D6M4Vv/+kbpAd4\"",
    "mtime": "2026-08-24T00:32:22.115Z",
    "size": 4168,
    "path": "../../.output/public/_build/assets/web-DR2wqybp.js.gz"
  },
  "/_server/assets/app-BwcikGqN.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"127e6-0RYczOhfgGRMVwMp5fW3OPibVEE\"",
    "mtime": "2026-08-24T00:32:22.077Z",
    "size": 75750,
    "path": "../../.output/public/_server/assets/app-BwcikGqN.css"
  },
  "/_server/assets/app-BwcikGqN.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"210b-BMh1h4YvWtdOYT6FTcp1+WnRRQ4\"",
    "mtime": "2026-08-24T00:32:22.227Z",
    "size": 8459,
    "path": "../../.output/public/_server/assets/app-BwcikGqN.css.br"
  },
  "/_server/assets/app-BwcikGqN.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"37a7-pndjtxfWaG/r90ImrYd6udd8p7M\"",
    "mtime": "2026-08-24T00:32:22.116Z",
    "size": 14247,
    "path": "../../.output/public/_server/assets/app-BwcikGqN.css.gz"
  }
};

function readAsset (id) {
  const serverDir = dirname(fileURLToPath(globalThis._importMeta_.url));
  return promises.readFile(resolve(serverDir, assets[id].path))
}

const publicAssetBases = {};

function isPublicAssetURL(id = '') {
  if (assets[id]) {
    return true
  }
  for (const base in publicAssetBases) {
    if (id.startsWith(base)) { return true }
  }
  return false
}

function getAsset (id) {
  return assets[id]
}

const METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
const EncodingMap = { gzip: ".gz", br: ".br" };
const _w0931w = eventHandler((event) => {
  if (event.method && !METHODS.has(event.method)) {
    return;
  }
  let id = decodePath(
    withLeadingSlash(withoutTrailingSlash(parseURL(event.path).pathname))
  );
  let asset;
  const encodingHeader = String(
    getRequestHeader(event, "accept-encoding") || ""
  );
  const encodings = [
    ...encodingHeader.split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(),
    ""
  ];
  for (const encoding of encodings) {
    for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
      const _asset = getAsset(_id);
      if (_asset) {
        asset = _asset;
        id = _id;
        break;
      }
    }
  }
  if (!asset) {
    if (isPublicAssetURL(id)) {
      removeResponseHeader(event, "Cache-Control");
      throw createError({ statusCode: 404 });
    }
    return;
  }
  if (asset.encoding !== void 0) {
    appendResponseHeader(event, "Vary", "Accept-Encoding");
  }
  const ifNotMatch = getRequestHeader(event, "if-none-match") === asset.etag;
  if (ifNotMatch) {
    setResponseStatus(event, 304, "Not Modified");
    return "";
  }
  const ifModifiedSinceH = getRequestHeader(event, "if-modified-since");
  const mtimeDate = new Date(asset.mtime);
  if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
    setResponseStatus(event, 304, "Not Modified");
    return "";
  }
  if (asset.type && !getResponseHeader(event, "Content-Type")) {
    setResponseHeader(event, "Content-Type", asset.type);
  }
  if (asset.etag && !getResponseHeader(event, "ETag")) {
    setResponseHeader(event, "ETag", asset.etag);
  }
  if (asset.mtime && !getResponseHeader(event, "Last-Modified")) {
    setResponseHeader(event, "Last-Modified", mtimeDate.toUTCString());
  }
  if (asset.encoding && !getResponseHeader(event, "Content-Encoding")) {
    setResponseHeader(event, "Content-Encoding", asset.encoding);
  }
  if (asset.size > 0 && !getResponseHeader(event, "Content-Length")) {
    setResponseHeader(event, "Content-Length", asset.size);
  }
  return readAsset(id);
});

var __defProp$1 = Object.defineProperty;
var __defNormalProp$1 = (obj, key, value) => key in obj ? __defProp$1(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField$1 = (obj, key, value) => __defNormalProp$1(obj, typeof key !== "symbol" ? key + "" : key, value);
function Bt(e, r) {
  const t = (e || "").split(";").filter((u) => typeof u == "string" && !!u.trim()), n = t.shift() || "", s = Vt(n), i = s.name;
  let a = s.value;
  try {
    a = (r == null ? void 0 : r.decode) === false ? a : ((r == null ? void 0 : r.decode) || decodeURIComponent)(a);
  } catch {
  }
  const o = { name: i, value: a };
  for (const u of t) {
    const c = u.split("="), f = (c.shift() || "").trimStart().toLowerCase(), v = c.join("=");
    switch (f) {
      case "expires": {
        o.expires = new Date(v);
        break;
      }
      case "max-age": {
        o.maxAge = Number.parseInt(v, 10);
        break;
      }
      case "secure": {
        o.secure = true;
        break;
      }
      case "httponly": {
        o.httpOnly = true;
        break;
      }
      case "samesite": {
        o.sameSite = v;
        break;
      }
      default:
        o[f] = v;
    }
  }
  return o;
}
function Vt(e) {
  let r = "", t = "";
  const n = e.split("=");
  return n.length > 1 ? (r = n.shift(), t = n.join("=")) : t = e, { name: r, value: t };
}
function Yt(e = {}) {
  let r, t = false;
  const n = (a) => {
    if (r && r !== a) throw new Error("Context conflict");
  };
  let s;
  if (e.asyncContext) {
    const a = e.AsyncLocalStorage || globalThis.AsyncLocalStorage;
    a ? s = new a() : console.warn("[unctx] `AsyncLocalStorage` is not provided.");
  }
  const i = () => {
    if (s) {
      const a = s.getStore();
      if (a !== void 0) return a;
    }
    return r;
  };
  return { use: () => {
    const a = i();
    if (a === void 0) throw new Error("Context is not available");
    return a;
  }, tryUse: () => i(), set: (a, o) => {
    o || n(a), r = a, t = true;
  }, unset: () => {
    r = void 0, t = false;
  }, call: (a, o) => {
    n(a), r = a;
    try {
      return s ? s.run(a, o) : o();
    } finally {
      t || (r = void 0);
    }
  }, async callAsync(a, o) {
    r = a;
    const u = () => {
      r = a;
    }, c = () => r === a ? u : void 0;
    Ye$1.add(c);
    try {
      const f = s ? s.run(a, o) : o();
      return t || (r = void 0), await f;
    } finally {
      Ye$1.delete(c);
    }
  } };
}
function Gt(e = {}) {
  const r = {};
  return { get(t, n = {}) {
    return r[t] || (r[t] = Yt({ ...e, ...n })), r[t];
  } };
}
const ie = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof global < "u" ? global : {}, Be$1 = "__unctx__", Wt = ie[Be$1] || (ie[Be$1] = Gt()), Xt = (e, r = {}) => Wt.get(e, r), Ve$1 = "__unctx_async_handlers__", Ye$1 = ie[Ve$1] || (ie[Ve$1] = /* @__PURE__ */ new Set());
function Zt(e) {
  let r;
  const t = br(e), n = { duplex: "half", method: e.method, headers: e.headers };
  return e.node.req.body instanceof ArrayBuffer ? new Request(t, { ...n, body: e.node.req.body }) : new Request(t, { ...n, get body() {
    return r || (r = an(e), r);
  } });
}
function Jt(e) {
  var _a2;
  return (_a2 = e.web) != null ? _a2 : e.web = { request: Zt(e), url: br(e) }, e.web.request;
}
function Kt() {
  return cn();
}
const yr = /* @__PURE__ */ Symbol("$HTTPEvent");
function Qt(e) {
  return typeof e == "object" && (e instanceof H3Event || (e == null ? void 0 : e[yr]) instanceof H3Event || (e == null ? void 0 : e.__is_event__) === true);
}
function S$1(e) {
  return function(...r) {
    var _a2;
    let t = r[0];
    if (Qt(t)) r[0] = t instanceof H3Event || t.__is_event__ ? t : t[yr];
    else {
      if (!((_a2 = globalThis.app.config.server.experimental) == null ? void 0 : _a2.asyncContext)) throw new Error("AsyncLocalStorage was not enabled. Use the `server.experimental.asyncContext: true` option in your app configuration to enable it. Or, pass the instance of HTTPEvent that you have as the first argument to the function.");
      if (t = Kt(), !t) throw new Error("No HTTPEvent found in AsyncLocalStorage. Make sure you are using the function within the server runtime.");
      r.unshift(t);
    }
    return e(...r);
  };
}
const br = S$1(getRequestURL), xt = S$1(getRequestIP), ae = S$1(setResponseStatus), Ge$1 = S$1(getResponseStatus), en = S$1(getResponseStatusText), te = S$1(getResponseHeaders), We$1 = S$1(getResponseHeader), rn = S$1(setResponseHeader), Sr = S$1(appendResponseHeader), tn = S$1(parseCookies), nn = S$1(getCookie), sn = S$1(setCookie), j = S$1(setHeader), an = S$1(getRequestWebStream), on = S$1(removeResponseHeader), un = S$1(Jt);
function ln() {
  var _a2;
  return Xt("nitro-app", { asyncContext: !!((_a2 = globalThis.app.config.server.experimental) == null ? void 0 : _a2.asyncContext), AsyncLocalStorage: AsyncLocalStorage });
}
function cn() {
  return ln().use().event;
}
const de$1 = "Invariant Violation", { setPrototypeOf: fn = function(e, r) {
  return e.__proto__ = r, e;
} } = Object;
let _e$1 = class _e extends Error {
  constructor(r = de$1) {
    super(typeof r == "number" ? `${de$1}: ${r} (see https://github.com/apollographql/invariant-packages)` : r);
    __publicField$1(this, "framesToPop", 1);
    __publicField$1(this, "name", de$1);
    fn(this, _e.prototype);
  }
};
function dn(e, r) {
  if (!e) throw new _e$1(r);
}
const pe$1 = "solidFetchEvent";
function pn(e) {
  return { request: un(e), response: mn(e), clientAddress: xt(e), locals: {}, nativeEvent: e };
}
function gn(e) {
  return { ...e };
}
function vn(e) {
  if (!e.context[pe$1]) {
    const r = pn(e);
    e.context[pe$1] = r;
  }
  return e.context[pe$1];
}
function Xe(e, r) {
  for (const [t, n] of r.entries()) Sr(e, t, n);
}
class hn {
  constructor(r) {
    __publicField$1(this, "event");
    this.event = r;
  }
  get(r) {
    const t = We$1(this.event, r);
    return Array.isArray(t) ? t.join(", ") : t || null;
  }
  has(r) {
    return this.get(r) !== null;
  }
  set(r, t) {
    return rn(this.event, r, t);
  }
  delete(r) {
    return on(this.event, r);
  }
  append(r, t) {
    Sr(this.event, r, t);
  }
  getSetCookie() {
    const r = We$1(this.event, "Set-Cookie");
    return Array.isArray(r) ? r : [r];
  }
  forEach(r) {
    return Object.entries(te(this.event)).forEach(([t, n]) => r(Array.isArray(n) ? n.join(", ") : n, t, this));
  }
  entries() {
    return Object.entries(te(this.event)).map(([r, t]) => [r, Array.isArray(t) ? t.join(", ") : t])[Symbol.iterator]();
  }
  keys() {
    return Object.keys(te(this.event))[Symbol.iterator]();
  }
  values() {
    return Object.values(te(this.event)).map((r) => Array.isArray(r) ? r.join(", ") : r)[Symbol.iterator]();
  }
  [Symbol.iterator]() {
    return this.entries()[Symbol.iterator]();
  }
}
function mn(e) {
  return { get status() {
    return Ge$1(e);
  }, set status(r) {
    ae(e, r);
  }, get statusText() {
    return en(e);
  }, set statusText(r) {
    ae(e, Ge$1(e), r);
  }, headers: new hn(e) };
}
const B = { NORMAL: 0, WILDCARD: 1, PLACEHOLDER: 2 };
function yn(e = {}) {
  const r = { options: e, rootNode: Rr(), staticRoutesMap: {} }, t = (n) => e.strictTrailingSlash ? n : n.replace(/\/$/, "") || "/";
  if (e.routes) for (const n in e.routes) Ze(r, t(n), e.routes[n]);
  return { ctx: r, lookup: (n) => bn(r, t(n)), insert: (n, s) => Ze(r, t(n), s), remove: (n) => Sn(r, t(n)) };
}
function bn(e, r) {
  const t = e.staticRoutesMap[r];
  if (t) return t.data;
  const n = r.split("/"), s = {};
  let i = false, a = null, o = e.rootNode, u = null;
  for (let c = 0; c < n.length; c++) {
    const f = n[c];
    o.wildcardChildNode !== null && (a = o.wildcardChildNode, u = n.slice(c).join("/"));
    const v = o.children.get(f);
    if (v === void 0) {
      if (o && o.placeholderChildren.length > 1) {
        const y = n.length - c;
        o = o.placeholderChildren.find((l) => l.maxDepth === y) || null;
      } else o = o.placeholderChildren[0] || null;
      if (!o) break;
      o.paramName && (s[o.paramName] = f), i = true;
    } else o = v;
  }
  return (o === null || o.data === null) && a !== null && (o = a, s[o.paramName || "_"] = u, i = true), o ? i ? { ...o.data, params: i ? s : void 0 } : o.data : null;
}
function Ze(e, r, t) {
  let n = true;
  const s = r.split("/");
  let i = e.rootNode, a = 0;
  const o = [i];
  for (const u of s) {
    let c;
    if (c = i.children.get(u)) i = c;
    else {
      const f = Rn(u);
      c = Rr({ type: f, parent: i }), i.children.set(u, c), f === B.PLACEHOLDER ? (c.paramName = u === "*" ? `_${a++}` : u.slice(1), i.placeholderChildren.push(c), n = false) : f === B.WILDCARD && (i.wildcardChildNode = c, c.paramName = u.slice(3) || "_", n = false), o.push(c), i = c;
    }
  }
  for (const [u, c] of o.entries()) c.maxDepth = Math.max(o.length - u, c.maxDepth || 0);
  return i.data = t, n === true && (e.staticRoutesMap[r] = i), i;
}
function Sn(e, r) {
  let t = false;
  const n = r.split("/");
  let s = e.rootNode;
  for (const i of n) if (s = s.children.get(i), !s) return t;
  if (s.data) {
    const i = n.at(-1) || "";
    s.data = null, Object.keys(s.children).length === 0 && s.parent && (s.parent.children.delete(i), s.parent.wildcardChildNode = null, s.parent.placeholderChildren = []), t = true;
  }
  return t;
}
function Rr(e = {}) {
  return { type: e.type || B.NORMAL, maxDepth: 0, parent: e.parent || null, children: /* @__PURE__ */ new Map(), data: e.data || null, paramName: e.paramName || null, wildcardChildNode: null, placeholderChildren: [] };
}
function Rn(e) {
  return e.startsWith("**") ? B.WILDCARD : e[0] === ":" || e === "*" ? B.PLACEHOLDER : B.NORMAL;
}
const wr = [{ page: true, path: "/*404", filePath: "/data/valoric-solidstart/src/routes/[...404].tsx" }, { page: true, path: "/", filePath: "/data/valoric-solidstart/src/routes/index.tsx" }], wn = En(wr.filter((e) => e.page));
function En(e) {
  function r(t, n, s, i) {
    const a = Object.values(t).find((o) => s.startsWith(o.id + "/"));
    return a ? (r(a.children || (a.children = []), n, s.slice(a.id.length)), t) : (t.push({ ...n, id: s, path: s.replace(/\([^)/]+\)/g, "").replace(/\/+/g, "/") }), t);
  }
  return e.sort((t, n) => t.path.length - n.path.length).reduce((t, n) => r(t, n, n.path, n.path), []);
}
function An(e) {
  return e.$HEAD || e.$GET || e.$POST || e.$PUT || e.$PATCH || e.$DELETE;
}
yn({ routes: wr.reduce((e, r) => {
  if (!An(r)) return e;
  let t = r.path.replace(/\([^)/]+\)/g, "").replace(/\/+/g, "/").replace(/\*([^/]*)/g, (n, s) => `**:${s}`).split("/").map((n) => n.startsWith(":") || n.startsWith("*") ? n : encodeURIComponent(n)).join("/");
  if (/:[^/]*\?/g.test(t)) throw new Error(`Optional parameters are not supported in API routes: ${t}`);
  if (e[t]) throw new Error(`Duplicate API routes for "${t}" found at "${e[t].route.path}" and "${r.path}"`);
  return e[t] = { route: r }, e;
}, {}) });
var Tn = " ";
const In = { style: (e) => ssrElement("style", e.attrs, () => e.children, true), link: (e) => ssrElement("link", e.attrs, void 0, true), script: (e) => e.attrs.src ? ssrElement("script", mergeProps(() => e.attrs, { get id() {
  return e.key;
} }), () => ssr(Tn), true) : null, noscript: (e) => ssrElement("noscript", e.attrs, () => escape(e.children), true) };
function On(e, r) {
  let { tag: t, attrs: { key: n, ...s } = { key: void 0 }, children: i } = e;
  return In[t]({ attrs: { ...s, nonce: r }, key: n, children: i });
}
function zn(e, r, t, n = "default") {
  return lazy(async () => {
    var _a2;
    {
      const i = (await e.import())[n], o = (await ((_a2 = r.inputs) == null ? void 0 : _a2[e.src].assets())).filter((c) => c.tag === "style" || c.attrs.rel === "stylesheet");
      return { default: (c) => [...o.map((f) => On(f)), createComponent(i, c)] };
    }
  });
}
function Nn() {
  function e(t) {
    return { ...t, ...t.$$route ? t.$$route.require().route : void 0, info: { ...t.$$route ? t.$$route.require().route.info : {}, filesystem: true }, component: t.$component && zn(t.$component, globalThis.MANIFEST.client, globalThis.MANIFEST.ssr), children: t.children ? t.children.map(e) : void 0 };
  }
  return wn.map(e);
}
function Cn(e) {
  const r = nn(e.nativeEvent, "flash");
  if (r) try {
    let t = JSON.parse(r);
    if (!t || !t.result) return;
    const n = [...t.input.slice(0, -1), new Map(t.input[t.input.length - 1])], s = t.error ? new Error(t.result) : t.result;
    return { input: n, url: t.url, pending: false, result: t.thrown ? void 0 : s, error: t.thrown ? s : void 0 };
  } catch (t) {
    console.error(t);
  } finally {
    sn(e.nativeEvent, "flash", "", { maxAge: 0 });
  }
}
async function Pn(e) {
  const r = globalThis.MANIFEST.client;
  return globalThis.MANIFEST.ssr, e.response.headers.set("Content-Type", "text/html"), Object.assign(e, { manifest: await r.json(), assets: [...await r.inputs[r.handler].assets()], router: { submission: Cn(e) }, routes: Nn(), complete: false, $islands: /* @__PURE__ */ new Set() });
}
const Ln = /* @__PURE__ */ new Set([301, 302, 303, 307, 308]);
function Dn(e) {
  return e.status && Ln.has(e.status) ? e.status : 302;
}
const Fn = {};
let kn = (function(e) {
  return e[e.AggregateError = 1] = "AggregateError", e[e.ArrowFunction = 2] = "ArrowFunction", e[e.ErrorPrototypeStack = 4] = "ErrorPrototypeStack", e[e.ObjectAssign = 8] = "ObjectAssign", e[e.BigIntTypedArray = 16] = "BigIntTypedArray", e[e.RegExp = 32] = "RegExp", e[e.Temporal = 64] = "Temporal", e;
})({});
const I$1 = Symbol.asyncIterator, Er = Symbol.hasInstance, V = Symbol.isConcatSpreadable, O$1 = Symbol.iterator, Ar = Symbol.match, _r = Symbol.matchAll, Tr = Symbol.replace, Ir = Symbol.search, Or = Symbol.species, zr = Symbol.split, Nr = Symbol.toPrimitive, Y = Symbol.toStringTag, Cr = Symbol.unscopables, Mn = { 0: "Symbol.asyncIterator", 1: "Symbol.hasInstance", 2: "Symbol.isConcatSpreadable", 3: "Symbol.iterator", 4: "Symbol.match", 5: "Symbol.matchAll", 6: "Symbol.replace", 7: "Symbol.search", 8: "Symbol.species", 9: "Symbol.split", 10: "Symbol.toPrimitive", 11: "Symbol.toStringTag", 12: "Symbol.unscopables" }, Pr = { [I$1]: 0, [Er]: 1, [V]: 2, [O$1]: 3, [Ar]: 4, [_r]: 5, [Tr]: 6, [Ir]: 7, [Or]: 8, [zr]: 9, [Nr]: 10, [Y]: 11, [Cr]: 12 }, Un = { 0: I$1, 1: Er, 2: V, 3: O$1, 4: Ar, 5: _r, 6: Tr, 7: Ir, 8: Or, 9: zr, 10: Nr, 11: Y, 12: Cr }, $n = { 2: "!0", 3: "!1", 1: "void 0", 0: "null", 4: "-0", 5: "1/0", 6: "-1/0", 7: "0/0" }, Hn = { 2: true, 3: false, 1: void 0, 0: null, 4: -0, 5: Number.POSITIVE_INFINITY, 6: Number.NEGATIVE_INFINITY, 7: NaN }, Lr = { 0: "Error", 1: "EvalError", 2: "RangeError", 3: "ReferenceError", 4: "SyntaxError", 5: "TypeError", 6: "URIError" }, jn = { 0: Error, 1: EvalError, 2: RangeError, 3: ReferenceError, 4: SyntaxError, 5: TypeError, 6: URIError };
function p(e, r, t, n, s, i, a, o, u, c, f, v) {
  return { t: e, i: r, s: t, c: n, m: s, p: i, e: a, a: o, f: u, b: c, o: f, l: v };
}
function F(e) {
  return p(2, void 0, e, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
const Dr = F(2), Fr = F(3), qn = F(1), Bn = F(0), Vn = F(4), Yn = F(5), Gn = F(6), Wn = F(7);
function Xn(e) {
  switch (e) {
    case '"':
      return '\\"';
    case "\\":
      return "\\\\";
    case `
`:
      return "\\n";
    case "\r":
      return "\\r";
    case "\b":
      return "\\b";
    case "	":
      return "\\t";
    case "\f":
      return "\\f";
    case "<":
      return "\\x3C";
    case "\u2028":
      return "\\u2028";
    case "\u2029":
      return "\\u2029";
    default:
      return;
  }
}
function A$1(e) {
  let r = "", t = 0, n;
  for (let s = 0, i = e.length; s < i; s++) n = Xn(e[s]), n && (r += e.slice(t, s) + n, t = s + 1);
  return t === 0 ? r = e : r += e.slice(t), r;
}
function Zn(e) {
  switch (e) {
    case "\\\\":
      return "\\";
    case '\\"':
      return '"';
    case "\\n":
      return `
`;
    case "\\r":
      return "\r";
    case "\\b":
      return "\b";
    case "\\t":
      return "	";
    case "\\f":
      return "\f";
    case "\\x3C":
      return "<";
    case "\\u2028":
      return "\u2028";
    case "\\u2029":
      return "\u2029";
    default:
      return e;
  }
}
function z(e) {
  return e.replace(/(\\\\|\\"|\\n|\\r|\\b|\\t|\\f|\\u2028|\\u2029|\\x3C)/g, Zn);
}
const Jn = { parsing: 1, serialization: 2, deserialization: 3 };
function Kn(e) {
  return `Seroval Error (step: ${Jn[e]})`;
}
const Qn = (e, r) => Kn(e);
var kr = class extends Error {
  constructor(e, r) {
    super(Qn(e)), this.cause = r;
  }
}, Je$1 = class Je extends kr {
  constructor(e) {
    super("parsing", e);
  }
}, xn = class extends kr {
  constructor(e) {
    super("deserialization", e);
  }
};
function N$1(e) {
  return `Seroval Error (specific: ${e})`;
}
var U = class extends Error {
  constructor(e) {
    super(N$1(1)), this.value = e;
  }
}, C$1 = class C extends Error {
  constructor(e) {
    super(N$1(2));
  }
}, Mr = class extends Error {
  constructor(e) {
    super(N$1(3));
  }
}, oe = class extends Error {
  constructor(e) {
    super(N$1(4));
  }
}, es = class extends Error {
  constructor(e) {
    super(N$1(5)), this.value = e;
  }
}, rs = class extends Error {
  constructor(e) {
    super(N$1(6));
  }
}, ts = class extends Error {
  constructor(e) {
    super(N$1(7));
  }
}, w = class extends Error {
  constructor(e) {
    super(N$1(8));
  }
}, Ur = class extends Error {
  constructor(e) {
    super(N$1(9));
  }
};
const ne = "__SEROVAL_REFS__", se = "self.$R";
function ns(e) {
  return e == null ? `${se}=${se}||[]` : `(${se}=${se}||{})["${A$1(e)}"]=[]`;
}
const $r = /* @__PURE__ */ new Map(), q = /* @__PURE__ */ new Map();
function Hr(e) {
  return $r.has(e);
}
function ss(e) {
  return q.has(e);
}
function is(e) {
  if (Hr(e)) return $r.get(e);
  throw new es(e);
}
function as(e) {
  if (ss(e)) return q.get(e);
  throw new rs(e);
}
typeof globalThis < "u" ? Object.defineProperty(globalThis, ne, { value: q, configurable: true, writable: false, enumerable: false }) : typeof self < "u" ? Object.defineProperty(self, ne, { value: q, configurable: true, writable: false, enumerable: false }) : typeof global < "u" && Object.defineProperty(global, ne, { value: q, configurable: true, writable: false, enumerable: false });
function Te$1(e) {
  return e instanceof EvalError ? 1 : e instanceof RangeError ? 2 : e instanceof ReferenceError ? 3 : e instanceof SyntaxError ? 4 : e instanceof TypeError ? 5 : e instanceof URIError ? 6 : 0;
}
function os(e) {
  const r = Lr[Te$1(e)];
  return e.name !== r ? { name: e.name } : e.constructor.name !== r ? { name: e.constructor.name } : {};
}
function jr(e, r) {
  let t = os(e);
  const n = Object.getOwnPropertyNames(e);
  for (let s = 0, i = n.length, a; s < i; s++) a = n[s], a !== "name" && a !== "message" && (a === "stack" ? r & 4 && (t = t || {}, t[a] = e[a]) : (t = t || {}, t[a] = e[a]));
  return t;
}
function qr(e) {
  return Object.isFrozen(e) ? 3 : Object.isSealed(e) ? 2 : Object.isExtensible(e) ? 0 : 1;
}
function us(e) {
  switch (e) {
    case Number.POSITIVE_INFINITY:
      return Yn;
    case Number.NEGATIVE_INFINITY:
      return Gn;
  }
  return e !== e ? Wn : Object.is(e, -0) ? Vn : p(0, void 0, e, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function Br(e) {
  return p(1, void 0, A$1(e), void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function ls(e) {
  return p(3, void 0, "" + e, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function cs(e) {
  return p(4, e, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function fs(e, r) {
  const t = r.valueOf();
  return p(5, e, t !== t ? "" : r.toISOString(), void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function P$1(e, r, t) {
  return p(36, e, t.toString(), r, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function ds(e, r) {
  return p(6, e, void 0, A$1(r.source), r.flags, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function ps(e, r) {
  return p(17, e, Pr[r], void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function gs(e, r) {
  return p(18, e, A$1(is(r)), void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function Vr(e, r, t) {
  return p(25, e, t, A$1(r), void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function vs(e, r, t) {
  return p(9, e, void 0, void 0, void 0, void 0, void 0, t, void 0, void 0, qr(r), void 0);
}
function hs(e, r) {
  return p(21, e, void 0, void 0, void 0, void 0, void 0, void 0, r, void 0, void 0, void 0);
}
const Ie$1 = 1e6;
function ms(e, r, t) {
  if (r.length > Ie$1) throw new U(r);
  return p(15, e, void 0, r.constructor.name, void 0, void 0, void 0, void 0, t, r.byteOffset, void 0, r.length);
}
function ys(e, r, t) {
  if (r.length > Ie$1) throw new U(r);
  return p(16, e, void 0, r.constructor.name, void 0, void 0, void 0, void 0, t, r.byteOffset, void 0, r.length);
}
function bs(e, r, t) {
  if (r.byteLength > Ie$1) throw new U(r);
  return p(20, e, void 0, void 0, void 0, void 0, void 0, void 0, t, r.byteOffset, void 0, r.byteLength);
}
function Ss(e, r, t) {
  return p(13, e, Te$1(r), void 0, A$1(r.message), t, void 0, void 0, void 0, void 0, void 0, void 0);
}
function Rs(e, r, t) {
  return p(14, e, Te$1(r), void 0, A$1(r.message), t, void 0, void 0, void 0, void 0, void 0, void 0);
}
function ws(e, r) {
  return p(7, e, void 0, void 0, void 0, void 0, void 0, r, void 0, void 0, void 0, void 0);
}
function Es(e, r) {
  return p(28, void 0, void 0, void 0, void 0, void 0, void 0, [e, r], void 0, void 0, void 0, void 0);
}
function As(e, r) {
  return p(30, void 0, void 0, void 0, void 0, void 0, void 0, [e, r], void 0, void 0, void 0, void 0);
}
function _s(e, r, t) {
  return p(31, e, void 0, void 0, void 0, void 0, void 0, t, r, void 0, void 0, void 0);
}
function Ts(e, r) {
  return p(32, e, void 0, void 0, void 0, void 0, void 0, void 0, r, void 0, void 0, void 0);
}
function Is(e, r) {
  return p(33, e, void 0, void 0, void 0, void 0, void 0, void 0, r, void 0, void 0, void 0);
}
function Os(e, r) {
  return p(34, e, void 0, void 0, void 0, void 0, void 0, void 0, r, void 0, void 0, void 0);
}
function zs(e, r, t, n) {
  return p(35, e, t, void 0, void 0, void 0, void 0, r, void 0, void 0, void 0, n);
}
var Ns = class {
  constructor(e, r) {
    this.value = e, this.replacement = r;
  }
};
const ue$1 = () => {
  const e = { p: 0, s: 0, f: 0 };
  return e.p = new Promise((r, t) => {
    e.s = r, e.f = t;
  }), e;
}, Cs = (e, r) => {
  e.s(r), e.p.s = 1, e.p.v = r;
}, Ps = (e, r) => {
  e.f(r), e.p.s = 2, e.p.v = r;
}, Ls = ue$1.toString(), Ds = Cs.toString(), Fs = Ps.toString(), Yr = () => {
  const e = [], r = [];
  let t = true, n = false, s = 0;
  const i = { flush(a, o, u) {
    for (u = 0; u < s; u++) r[u] && r[u][o](a);
  }, up(a, o, u, c) {
    for (o = 0, u = e.length; o < u; o++) c = e[o], !t && o === u - 1 ? a[n ? "return" : "throw"](c) : a.next(c);
  }, on(a, o) {
    return t && (o = s++, r[o] = a), i.up(a), () => {
      t && (r[o] = r[s], r[s--] = void 0);
    };
  } };
  return { __SEROVAL_STREAM__: true, on(a) {
    return i.on(a);
  }, next(a) {
    t && (e.push(a), i.flush(a, "next"));
  }, throw(a) {
    t && (e.push(a), i.flush(a, "throw"), t = false, n = false, r.length = 0);
  }, return(a) {
    t && (e.push(a), i.flush(a, "return"), t = false, n = true, r.length = 0);
  } };
}, ks = Yr.toString(), Gr = (e) => (r) => () => {
  let t = 0;
  const n = { [e]() {
    return n;
  }, next() {
    if (t > r.d) return { done: true, value: void 0 };
    const s = t++, i = r.v[s];
    if (s === r.t) throw i;
    return { done: s === r.d, value: i };
  } };
  return n;
}, Ms = Gr.toString(), Wr = (e, r) => (t) => () => {
  let n = 0, s = -1, i = false;
  const a = [], o = [], u = { finalize(f = 0, v = o.length) {
    for (; f < v; f++) o[f].s({ done: true, value: void 0 });
  } };
  t.on({ next(f) {
    const v = o.shift();
    v && v.s({ done: false, value: f }), a.push(f);
  }, throw(f) {
    const v = o.shift();
    v && v.f(f), u.finalize(), s = a.length, i = true, a.push(f);
  }, return(f) {
    const v = o.shift();
    v && v.s({ done: true, value: f }), u.finalize(), s = a.length, a.push(f);
  } });
  const c = { [e]() {
    return c;
  }, next() {
    if (s === -1) {
      const y = n++;
      if (y >= a.length) {
        const l = r();
        return o.push(l), l.p;
      }
      return { done: false, value: a[y] };
    }
    if (n > s) return { done: true, value: void 0 };
    const f = n++, v = a[f];
    if (f !== s) return { done: false, value: v };
    if (i) throw v;
    return { done: true, value: v };
  } };
  return c;
}, Us = Wr.toString(), Xr = (e) => {
  const r = atob(e), t = r.length, n = new Uint8Array(t);
  for (let s = 0; s < t; s++) n[s] = r.charCodeAt(s);
  return n.buffer;
}, $s = Xr.toString();
function Hs(e) {
  return "__SEROVAL_SEQUENCE__" in e;
}
function Zr(e, r, t) {
  return { __SEROVAL_SEQUENCE__: true, v: e, t: r, d: t };
}
function js(e) {
  const r = [];
  let t = -1, n = -1;
  const s = e[O$1]();
  for (; ; ) try {
    const i = s.next();
    if (r.push(i.value), i.done) {
      n = r.length - 1;
      break;
    }
  } catch (i) {
    t = r.length, r.push(i);
  }
  return Zr(r, t, n);
}
const qs = Gr(O$1);
function Bs(e) {
  return qs(e);
}
const Vs = {}, Ys = {}, Gs = { 0: {}, 1: {}, 2: {}, 3: {}, 4: {}, 5: {} }, Ws = { 0: "[]", 1: Ls, 2: Ds, 3: Fs, 4: ks, 5: $s };
function Xs(e) {
  return "__SEROVAL_STREAM__" in e;
}
function x() {
  return Yr();
}
function Zs(e) {
  const r = x(), t = e[I$1]();
  async function n() {
    try {
      const s = await t.next();
      s.done ? r.return(s.value) : (r.next(s.value), await n());
    } catch (s) {
      r.throw(s);
    }
  }
  return n().catch(() => {
  }), r;
}
const Js = Wr(I$1, ue$1);
function Ks(e) {
  return Js(e);
}
function Qs(e, r) {
  return { plugins: r.plugins, mode: e, marked: /* @__PURE__ */ new Set(), features: 127 ^ (r.disabledFeatures || 0), refs: r.refs || /* @__PURE__ */ new Map(), depthLimit: r.depthLimit || 1e3 };
}
function xs(e, r) {
  e.marked.add(r);
}
function Jr(e, r) {
  const t = e.refs.size;
  return e.refs.set(r, t), t;
}
function le$1(e, r) {
  const t = e.refs.get(r);
  return t != null ? (xs(e, t), { type: 1, value: cs(t) }) : { type: 0, value: Jr(e, r) };
}
function Oe$1(e, r) {
  const t = le$1(e, r);
  return t.type === 1 ? t : Hr(r) ? { type: 2, value: gs(t.value, r) } : t;
}
function k(e, r) {
  const t = Oe$1(e, r);
  if (t.type !== 0) return t.value;
  if (r in Pr) return ps(t.value, r);
  throw new U(r);
}
function $$1(e, r) {
  const t = le$1(e, Gs[r]);
  return t.type === 1 ? t.value : p(26, t.value, r, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function ei(e) {
  const r = le$1(e, Vs);
  return r.type === 1 ? r.value : p(27, r.value, void 0, void 0, void 0, void 0, void 0, void 0, k(e, O$1), void 0, void 0, void 0);
}
function ri(e) {
  const r = le$1(e, Ys);
  return r.type === 1 ? r.value : p(29, r.value, void 0, void 0, void 0, void 0, void 0, [$$1(e, 1), k(e, I$1)], void 0, void 0, void 0, void 0);
}
function ti(e, r, t, n) {
  return p(t ? 11 : 10, e, void 0, void 0, void 0, n, void 0, void 0, void 0, void 0, qr(r), void 0);
}
function ni(e, r, t, n) {
  return p(8, r, void 0, void 0, void 0, void 0, { k: t, v: n }, void 0, $$1(e, 0), void 0, void 0, void 0);
}
function si(e, r, t) {
  return p(22, r, t, void 0, void 0, void 0, void 0, void 0, $$1(e, 1), void 0, void 0, void 0);
}
function ii(e, r, t) {
  const n = new Uint8Array(t);
  let s = "";
  for (let i = 0, a = n.length; i < a; i++) s += String.fromCharCode(n[i]);
  return p(19, r, A$1(btoa(s)), void 0, void 0, void 0, void 0, void 0, $$1(e, 5), void 0, void 0, void 0);
}
function Kr(e, r) {
  for (let t = 0, n = r.length; t < n; t++) {
    const s = r[t];
    e.has(s) || (e.add(s), s.extends && Kr(e, s.extends));
  }
}
function ze$1(e) {
  if (e) {
    const r = /* @__PURE__ */ new Set();
    return Kr(r, e), [...r];
  }
}
function ai(e) {
  switch (e) {
    case "Int8Array":
      return Int8Array;
    case "Int16Array":
      return Int16Array;
    case "Int32Array":
      return Int32Array;
    case "Uint8Array":
      return Uint8Array;
    case "Uint16Array":
      return Uint16Array;
    case "Uint32Array":
      return Uint32Array;
    case "Uint8ClampedArray":
      return Uint8ClampedArray;
    case "Float32Array":
      return Float32Array;
    case "Float64Array":
      return Float64Array;
    case "BigInt64Array":
      return BigInt64Array;
    case "BigUint64Array":
      return BigUint64Array;
    default:
      throw new ts(e);
  }
}
function Ne$1(e) {
  switch (e) {
    case "constructor":
    case "__proto__":
    case "prototype":
    case "__defineGetter__":
    case "__defineSetter__":
    case "__lookupGetter__":
    case "__lookupSetter__":
      return false;
    default:
      return true;
  }
}
function oi(e) {
  switch (e) {
    case I$1:
    case V:
    case Y:
    case O$1:
      return true;
    default:
      return false;
  }
}
const Ce$1 = 1e6, ui = 1e4, li = 2e4;
function Qr(e, r) {
  switch (r) {
    case 3:
      return Object.freeze(e);
    case 1:
      return Object.preventExtensions(e);
    case 2:
      return Object.seal(e);
    default:
      return e;
  }
}
const ci = 1e3;
function fi(e, r) {
  var t;
  const n = r.refs || /* @__PURE__ */ new Map();
  return "types" in n || Object.assign(n, { types: /* @__PURE__ */ new Map() }), { mode: e, plugins: r.plugins, refs: n, features: (t = r.features) !== null && t !== void 0 ? t : 127 ^ (r.disabledFeatures || 0), depthLimit: r.depthLimit || ci };
}
function di(e) {
  return { mode: 1, base: fi(1, e), child: void 0, state: { marked: new Set(e.markedRefs) } };
}
var pi = class {
  constructor(e, r) {
    this._p = e, this.depth = r;
  }
  deserialize(e) {
    return h$1(this._p, this.depth, e);
  }
};
function xr(e, r) {
  if (r < 0 || !Number.isFinite(r) || !Number.isInteger(r)) throw new w({ t: 4, i: r });
  if (e.refs.has(r)) throw new Error("Conflicted ref id: " + r);
}
function et(e) {
  return !!e && typeof e == "object" && "then" in e && typeof e.then == "function";
}
function gi(e, r, t) {
  return xr(e.base, r), e.state.marked.has(r) && e.base.refs.set(r, t), t;
}
function vi(e, r, t) {
  return xr(e.base, r), e.base.refs.set(r, t), t;
}
function m(e, r, t) {
  return e.mode === 1 ? gi(e, r, t) : vi(e, r, t);
}
function we$1(e, r, t) {
  if (Object.hasOwn(r, t)) return r[t];
  throw new w(e);
}
function hi(e, r) {
  return m(e, r.i, as(z(r.s)));
}
function mi(e, r, t) {
  const n = t.a, s = n.length, i = m(e, t.i, new Array(s));
  for (let a = 0, o; a < s; a++) o = n[a], o && (i[a] = h$1(e, r, o));
  return Qr(i, t.o), i;
}
function Ke$1(e, r, t) {
  Ne$1(r) ? e[r] = t : Object.defineProperty(e, r, { value: t, configurable: true, enumerable: true, writable: true });
}
function yi(e, r, t, n, s) {
  if (typeof n == "string") Ke$1(t, z(n), h$1(e, r, s));
  else {
    const i = h$1(e, r, n);
    switch (typeof i) {
      case "string":
        Ke$1(t, i, h$1(e, r, s));
        break;
      case "symbol":
        oi(i) && (t[i] = h$1(e, r, s));
        break;
      default:
        throw new w(n);
    }
  }
}
function rt$1(e, r, t) {
  e.base.refs.types.set(r, t);
}
function ce$1(e, r, t, n) {
  if (e.base.refs.types.get(t) !== n) throw new w(r);
}
function tt(e, r, t, n) {
  const s = t.k;
  if (s.length > 0) for (let i = 0, a = t.v, o = s.length; i < o; i++) yi(e, r, n, s[i], a[i]);
  return n;
}
function bi(e, r, t) {
  const n = m(e, t.i, t.t === 10 ? {} : /* @__PURE__ */ Object.create(null));
  return tt(e, r, t.p, n), Qr(n, t.o), n;
}
function Si(e, r) {
  return m(e, r.i, new Date(r.s));
}
function Ri(e, r) {
  if (!(e.base.features & 64)) throw new C$1(r);
  let t;
  switch (r.c) {
    case 0:
      t = Temporal.Instant.from(r.s);
      break;
    case 1:
      t = Temporal.Duration.from(r.s);
      break;
    case 2:
      t = Temporal.PlainDate.from(r.s);
      break;
    case 3:
      t = Temporal.PlainDateTime.from(r.s);
      break;
    case 4:
      t = Temporal.PlainMonthDay.from(r.s);
      break;
    case 5:
      t = Temporal.PlainTime.from(r.s);
      break;
    case 6:
      t = Temporal.PlainYearMonth.from(r.s);
      break;
    case 7:
      t = Temporal.ZonedDateTime.from(r.s);
      break;
    default:
      throw new w(r);
  }
  return m(e, r.i, t);
}
function wi(e, r) {
  if (e.base.features & 32) {
    const t = z(r.c);
    if (t.length > li) throw new w(r);
    return m(e, r.i, new RegExp(t, r.m));
  }
  throw new C$1(r);
}
function Ei(e, r, t) {
  const n = m(e, t.i, /* @__PURE__ */ new Set());
  for (let s = 0, i = t.a, a = i.length; s < a; s++) n.add(h$1(e, r, i[s]));
  return n;
}
function Ai(e, r, t) {
  const n = m(e, t.i, /* @__PURE__ */ new Map());
  for (let s = 0, i = t.e.k, a = t.e.v, o = i.length; s < o; s++) n.set(h$1(e, r, i[s]), h$1(e, r, a[s]));
  return n;
}
function _i(e, r) {
  if (r.s.length > Ce$1) throw new w(r);
  return m(e, r.i, Xr(z(r.s)));
}
function Ti(e, r, t) {
  var n;
  const s = ai(t.c), i = h$1(e, r, t.f), a = (n = t.b) !== null && n !== void 0 ? n : 0;
  if (a < 0 || a > i.byteLength || t.l > Ce$1) throw new w(t);
  return m(e, t.i, new s(i, a, t.l));
}
function Ii(e, r, t) {
  var n;
  const s = h$1(e, r, t.f), i = (n = t.b) !== null && n !== void 0 ? n : 0;
  if (i < 0 || i > s.byteLength || t.l > Ce$1) throw new w(t);
  return m(e, t.i, new DataView(s, i, t.l));
}
function nt(e, r, t, n) {
  if (t.p) {
    const s = tt(e, r, t.p, {});
    Object.defineProperties(n, Object.getOwnPropertyDescriptors(s));
  }
  return n;
}
function Oi(e, r, t) {
  return nt(e, r, t, m(e, t.i, new AggregateError([], z(t.m))));
}
function zi(e, r, t) {
  const n = we$1(t, jn, t.s);
  return nt(e, r, t, m(e, t.i, new n(z(t.m))));
}
function Ni(e, r, t) {
  const n = ue$1(), s = m(e, t.i, n.p), i = h$1(e, r, t.f);
  if (et(i)) throw new w(t.f);
  return t.s ? n.s(i) : n.f(i), s;
}
function Ci(e, r, t) {
  return m(e, t.i, Object(h$1(e, r, t.f)));
}
function Pi(e, r, t) {
  const n = e.base.plugins;
  if (n) {
    const s = z(t.c);
    for (let i = 0, a = n.length; i < a; i++) {
      const o = n[i];
      if (o.tag === s) return m(e, t.i, o.deserialize(t.s, new pi(e, r), { id: t.i }));
    }
  }
  throw new Mr(t.c);
}
function Li(e, r) {
  const t = m(e, r.i, m(e, r.s, ue$1()).p);
  return rt$1(e, r.s, 22), t;
}
function Di(e, r, t) {
  const n = e.base.refs.get(t.i);
  if (n) {
    ce$1(e, t, t.i, 22);
    const s = h$1(e, r, t.a[1]);
    if (et(s)) throw new w(t.a[1]);
    t.t === 23 ? n.s(s) : n.f(s);
    return;
  }
  throw new oe("Promise");
}
function Fi(e, r, t) {
  return h$1(e, r, t.a[0]), Bs(h$1(e, r, t.a[1]));
}
function ki(e, r, t) {
  return h$1(e, r, t.a[0]), Ks(h$1(e, r, t.a[1]));
}
function Mi(e, r, t) {
  const n = m(e, t.i, x());
  rt$1(e, t.i, 31);
  const s = t.a, i = s.length;
  if (i) for (let a = 0; a < i; a++) h$1(e, r, s[a]);
  return n;
}
function Ui(e, r, t) {
  const n = e.base.refs.get(t.i);
  if (n) {
    ce$1(e, t, t.i, 31), n.next(h$1(e, r, t.f));
    return;
  }
  throw new oe("Stream");
}
function $i(e, r, t) {
  const n = e.base.refs.get(t.i);
  if (n) {
    ce$1(e, t, t.i, 31), n.throw(h$1(e, r, t.f));
    return;
  }
  throw new oe("Stream");
}
function Hi(e, r, t) {
  const n = e.base.refs.get(t.i);
  if (n) {
    ce$1(e, t, t.i, 31), n.return(h$1(e, r, t.f));
    return;
  }
  throw new oe("Stream");
}
function ji(e, r, t) {
  h$1(e, r, t.f);
}
function qi(e, r, t) {
  h$1(e, r, t.a[1]);
}
function Bi(e, r, t) {
  const n = m(e, t.i, Zr([], t.s, t.l));
  for (let s = 0, i = t.a.length; s < i; s++) n.v[s] = h$1(e, r, t.a[s]);
  return n;
}
function h$1(e, r, t) {
  if (r > e.base.depthLimit) throw new Ur(e.base.depthLimit);
  switch (r += 1, t.t) {
    case 2:
      return we$1(t, Hn, t.s);
    case 0:
      return Number(t.s);
    case 1:
      return z(String(t.s));
    case 3:
      if (String(t.s).length > ui) throw new w(t);
      return BigInt(t.s);
    case 4:
      return e.base.refs.get(t.i);
    case 18:
      return hi(e, t);
    case 9:
      return mi(e, r, t);
    case 10:
    case 11:
      return bi(e, r, t);
    case 5:
      return Si(e, t);
    case 6:
      return wi(e, t);
    case 7:
      return Ei(e, r, t);
    case 8:
      return Ai(e, r, t);
    case 19:
      return _i(e, t);
    case 16:
    case 15:
      return Ti(e, r, t);
    case 20:
      return Ii(e, r, t);
    case 14:
      return Oi(e, r, t);
    case 13:
      return zi(e, r, t);
    case 12:
      return Ni(e, r, t);
    case 17:
      return we$1(t, Un, t.s);
    case 21:
      return Ci(e, r, t);
    case 25:
      return Pi(e, r, t);
    case 22:
      return Li(e, t);
    case 23:
    case 24:
      return Di(e, r, t);
    case 28:
      return Fi(e, r, t);
    case 30:
      return ki(e, r, t);
    case 31:
      return Mi(e, r, t);
    case 32:
      return Ui(e, r, t);
    case 33:
      return $i(e, r, t);
    case 34:
      return Hi(e, r, t);
    case 27:
      return ji(e, r, t);
    case 29:
      return qi(e, r, t);
    case 35:
      return Bi(e, r, t);
    case 36:
      return Ri(e, t);
    default:
      throw new C$1(t);
  }
}
function Vi(e, r) {
  try {
    return h$1(e, 0, r);
  } catch (t) {
    throw new xn(t);
  }
}
const Yi = () => T, Gi = Yi.toString(), st = /=>/.test(Gi);
function it(e, r) {
  return st ? (e.length === 1 ? e[0] : "(" + e.join(",") + ")") + "=>" + (r.startsWith("{") ? "(" + r + ")" : r) : "function(" + e.join(",") + "){return " + r + "}";
}
function Wi(e, r) {
  return st ? (e.length === 1 ? e[0] : "(" + e.join(",") + ")") + "=>{" + r + "}" : "function(" + e.join(",") + "){" + r + "}";
}
const Xi = "hjkmoquxzABCDEFGHIJKLNPQRTUVWXYZ$_", Qe$1 = 34, Zi = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$_", xe$1 = 64;
function Ji(e) {
  let r = e % Qe$1, t = Xi[r];
  for (e = (e - r) / Qe$1; e > 0; ) r = e % xe$1, t += Zi[r], e = (e - r) / xe$1;
  return t;
}
const Ki = /^[$A-Z_][0-9A-Z_$]*$/i;
function at(e) {
  const r = e[0];
  return (r === "$" || r === "_" || r >= "A" && r <= "Z" || r >= "a" && r <= "z") && Ki.test(e);
}
function J(e) {
  switch (e.t) {
    case 0:
      return e.s + "=" + e.v;
    case 2:
      return e.s + ".set(" + e.k + "," + e.v + ")";
    case 1:
      return e.s + ".add(" + e.v + ")";
    case 3:
      return e.s + ".delete(" + e.k + ")";
    case 4:
      return "Object.defineProperty(" + e.s + ',"__proto__",{value:' + e.k + ",configurable:!0,enumerable:!0,writable:!0})";
  }
}
function Qi(e) {
  const r = [];
  let t = e[0];
  for (let n = 1, s = e.length, i, a = t; n < s; n++) i = e[n], i.t === 0 && i.v === a.v ? t = { t: 0, s: i.s, k: void 0, v: J(t) } : i.t === 2 && i.s === a.s ? t = { t: 2, s: J(t), k: i.k, v: i.v } : i.t === 1 && i.s === a.s ? t = { t: 1, s: J(t), k: void 0, v: i.v } : i.t === 3 && i.s === a.s ? t = { t: 3, s: J(t), k: i.k, v: void 0 } : (r.push(t), t = i), a = i;
  return r.push(t), r;
}
function ot(e) {
  if (e.length) {
    let r = "";
    const t = Qi(e);
    for (let n = 0, s = t.length; n < s; n++) r += J(t[n]) + ",";
    return r;
  }
}
const xi = "Object.create(null)", ea = "new Set", ra = "new Map", ta = "Promise.resolve", na = "Promise.reject", sa = { 3: "Object.freeze", 2: "Object.seal", 1: "Object.preventExtensions", 0: void 0 };
function ia(e, r) {
  return { mode: e, plugins: r.plugins, features: r.features, marked: new Set(r.markedRefs), stack: [], flags: [], assignments: [] };
}
function aa(e) {
  return { mode: 2, base: ia(2, e), state: e, child: void 0 };
}
var oa = class {
  constructor(e) {
    this._p = e;
  }
  serialize(e) {
    return d(this._p, e);
  }
};
function ua(e, r) {
  let t = e.valid.get(r);
  t == null && (t = e.valid.size, e.valid.set(r, t));
  let n = e.vars[t];
  return n == null && (n = Ji(t), e.vars[t] = n), n;
}
function la(e) {
  return "$R[" + e + "]";
}
function g(e, r) {
  return e.mode === 1 ? ua(e.state, r) : la(r);
}
function R$1(e, r) {
  e.marked.add(r);
}
function Ee$1(e, r) {
  return e.marked.has(r);
}
function Pe$1(e, r, t) {
  r !== 0 && (R$1(e.base, t), e.base.flags.push({ type: r, value: g(e, t) }));
}
function ca(e) {
  let r = "";
  for (let t = 0, n = e.flags, s = n.length; t < s; t++) {
    const i = n[t];
    r += sa[i.type] + "(" + i.value + "),";
  }
  return r;
}
function fa(e) {
  const r = ot(e.assignments), t = ca(e);
  return r ? t ? r + t : r : t;
}
function Le$1(e, r, t) {
  e.assignments.push({ t: 0, s: r, k: void 0, v: t });
}
function da(e, r, t) {
  e.base.assignments.push({ t: 1, s: g(e, r), k: void 0, v: t });
}
function X(e, r, t, n) {
  e.base.assignments.push({ t: 2, s: g(e, r), k: t, v: n });
}
function er(e, r, t) {
  e.base.assignments.push({ t: 3, s: g(e, r), k: t, v: void 0 });
}
function K(e, r, t, n) {
  Le$1(e.base, g(e, r) + "[" + t + "]", n);
}
function Ae$1(e, r, t, n) {
  if (!Ne$1(t)) {
    e.base.assignments.push({ t: 4, s: g(e, r), k: n, v: void 0 });
    return;
  }
  Le$1(e.base, g(e, r) + "." + t, n);
}
function pa(e, r, t, n) {
  Le$1(e.base, g(e, r) + ".v[" + t + "]", n);
}
function _$1(e, r) {
  return r.t === 4 && e.stack.includes(r.i);
}
function W(e, r, t) {
  return e.mode === 1 && !Ee$1(e.base, r) ? t : g(e, r) + "=" + t;
}
function ga(e) {
  return '__SEROVAL_REFS__.get("' + e.s + '")';
}
function rr(e, r, t, n) {
  return t ? _$1(e.base, t) ? (R$1(e.base, r), K(e, r, n, g(e, t.i)), "") : d(e, t) : "";
}
function va(e, r) {
  const t = r.i, n = r.a, s = n.length;
  if (s > 0) {
    e.base.stack.push(t);
    let i = rr(e, t, n[0], 0), a = i === "";
    for (let o = 1, u; o < s; o++) u = rr(e, t, n[o], o), i += "," + u, a = u === "";
    return e.base.stack.pop(), Pe$1(e, r.o, r.i), "[" + i + (a ? ",]" : "]");
  }
  return "[]";
}
function tr(e, r, t, n) {
  if (typeof t == "string") {
    const s = Number(t), i = s >= 0 && s.toString() === t || at(t);
    if (_$1(e.base, n)) {
      const a = g(e, n.i);
      return R$1(e.base, r.i), i && s !== s ? Ae$1(e, r.i, t, a) : K(e, r.i, i ? t : '"' + t + '"', a), "";
    }
    return Ne$1(t) ? (i ? t : '"' + t + '"') + ":" + d(e, n) : '["' + t + '"]:' + d(e, n);
  }
  return "[" + d(e, t) + "]:" + d(e, n);
}
function ut(e, r, t) {
  const n = t.k, s = n.length;
  if (s > 0) {
    const i = t.v;
    e.base.stack.push(r.i);
    let a = tr(e, r, n[0], i[0]);
    for (let o = 1, u = a; o < s; o++) u = tr(e, r, n[o], i[o]), a += (u && a && ",") + u;
    return e.base.stack.pop(), "{" + a + "}";
  }
  return "{}";
}
function ha(e, r) {
  return Pe$1(e, r.o, r.i), ut(e, r, r.p);
}
function ma(e, r, t, n) {
  const s = ut(e, r, t);
  return s !== "{}" ? "Object.assign(" + n + "," + s + ")" : n;
}
function ya(e, r, t, n, s) {
  const i = e.base, a = d(e, s), o = Number(n), u = o >= 0 && o.toString() === n || at(n);
  if (_$1(i, s)) u && o !== o ? Ae$1(e, r.i, n, a) : K(e, r.i, u ? n : '"' + n + '"', a);
  else {
    const c = i.assignments;
    i.assignments = t, u && o !== o ? Ae$1(e, r.i, n, a) : K(e, r.i, u ? n : '"' + n + '"', a), i.assignments = c;
  }
}
function ba(e, r, t, n, s) {
  if (typeof n == "string") ya(e, r, t, n, s);
  else {
    const i = e.base, a = i.stack;
    i.stack = [];
    const o = d(e, s);
    i.stack = a;
    const u = i.assignments;
    i.assignments = t, K(e, r.i, d(e, n), o), i.assignments = u;
  }
}
function Sa(e, r, t) {
  const n = t.k, s = n.length;
  if (s > 0) {
    const i = [], a = t.v;
    e.base.stack.push(r.i);
    for (let o = 0; o < s; o++) ba(e, r, i, n[o], a[o]);
    return e.base.stack.pop(), ot(i);
  }
}
function De$1(e, r, t) {
  if (r.p) {
    const n = e.base;
    if (n.features & 8) t = ma(e, r, r.p, t);
    else {
      R$1(n, r.i);
      const s = Sa(e, r, r.p);
      if (s) return "(" + W(e, r.i, t) + "," + s + g(e, r.i) + ")";
    }
  }
  return t;
}
function Ra(e, r) {
  return Pe$1(e, r.o, r.i), De$1(e, r, xi);
}
function wa(e) {
  return 'new Date("' + e.s + '")';
}
const Ea = { 0: "Temporal.Instant", 1: "Temporal.Duration", 2: "Temporal.PlainDate", 3: "Temporal.PlainDateTime", 4: "Temporal.PlainMonthDay", 5: "Temporal.PlainTime", 6: "Temporal.PlainYearMonth", 7: "Temporal.ZonedDateTime" };
function Aa(e, r) {
  if (e.base.features & 64) return Ea[r.c] + '.from("' + r.s + '")';
  throw new C$1(r);
}
function _a(e, r) {
  if (e.base.features & 32) return "/" + z(r.c) + "/" + r.m;
  throw new C$1(r);
}
function nr(e, r, t) {
  const n = e.base;
  return _$1(n, t) ? (R$1(n, r), da(e, r, g(e, t.i)), "") : d(e, t);
}
function Ta(e, r) {
  let t = ea;
  const n = r.a, s = n.length, i = r.i;
  if (s > 0) {
    e.base.stack.push(i);
    let a = nr(e, i, n[0]);
    for (let o = 1, u = a; o < s; o++) u = nr(e, i, n[o]), a += (u && a && ",") + u;
    e.base.stack.pop(), a && (t += "([" + a + "])");
  }
  return t;
}
function sr(e, r, t, n, s) {
  const i = e.base;
  if (_$1(i, t)) {
    const a = g(e, t.i);
    if (R$1(i, r), _$1(i, n)) return X(e, r, a, g(e, n.i)), "";
    if (n.t !== 4 && n.i != null && Ee$1(i, n.i)) {
      const u = "(" + d(e, n) + ",[" + s + "," + s + "])";
      return X(e, r, a, g(e, n.i)), er(e, r, s), u;
    }
    const o = i.stack;
    return i.stack = [], X(e, r, a, d(e, n)), i.stack = o, "";
  }
  if (_$1(i, n)) {
    const a = g(e, n.i);
    if (R$1(i, r), t.t !== 4 && t.i != null && Ee$1(i, t.i)) {
      const u = "(" + d(e, t) + ",[" + s + "," + s + "])";
      return X(e, r, g(e, t.i), a), er(e, r, s), u;
    }
    const o = i.stack;
    return i.stack = [], X(e, r, d(e, t), a), i.stack = o, "";
  }
  return "[" + d(e, t) + "," + d(e, n) + "]";
}
function Ia(e, r) {
  let t = ra;
  const n = r.e.k, s = n.length, i = r.i, a = r.f, o = g(e, a.i), u = e.base;
  if (s > 0) {
    const c = r.e.v;
    u.stack.push(i);
    let f = sr(e, i, n[0], c[0], o);
    for (let v = 1, y = f; v < s; v++) y = sr(e, i, n[v], c[v], o), f += (y && f && ",") + y;
    u.stack.pop(), f && (t += "([" + f + "])");
  }
  return a.t === 26 && (R$1(u, a.i), t = "(" + d(e, a) + "," + t + ")"), t;
}
function Oa(e, r) {
  return H$1(e, r.f) + '("' + r.s + '")';
}
function za(e, r) {
  return "new " + r.c + "(" + d(e, r.f) + "," + r.b + "," + r.l + ")";
}
function Na(e, r) {
  return "new DataView(" + d(e, r.f) + "," + r.b + "," + r.l + ")";
}
function Ca(e, r) {
  const t = r.i;
  e.base.stack.push(t);
  const n = De$1(e, r, 'new AggregateError([],"' + r.m + '")');
  return e.base.stack.pop(), n;
}
function Pa(e, r) {
  return De$1(e, r, "new " + Lr[r.s] + '("' + r.m + '")');
}
function La(e, r) {
  let t;
  const n = r.f, s = r.i, i = r.s ? ta : na, a = e.base;
  if (_$1(a, n)) {
    const o = g(e, n.i);
    t = i + (r.s ? "().then(" + it([], o) + ")" : "().catch(" + Wi([], "throw " + o) + ")");
  } else {
    a.stack.push(s);
    const o = d(e, n);
    a.stack.pop(), t = i + "(" + o + ")";
  }
  return t;
}
function Da(e, r) {
  return "Object(" + d(e, r.f) + ")";
}
function H$1(e, r) {
  const t = d(e, r);
  return r.t === 4 ? t : "(" + t + ")";
}
function Fa(e, r) {
  if (e.mode === 1) throw new C$1(r);
  return "(" + W(e, r.s, H$1(e, r.f) + "()") + ").p";
}
function ka(e, r) {
  if (e.mode === 1) throw new C$1(r);
  return H$1(e, r.a[0]) + "(" + g(e, r.i) + "," + d(e, r.a[1]) + ")";
}
function Ma(e, r) {
  if (e.mode === 1) throw new C$1(r);
  return H$1(e, r.a[0]) + "(" + g(e, r.i) + "," + d(e, r.a[1]) + ")";
}
function Ua(e, r) {
  const t = e.base.plugins;
  if (t) for (let n = 0, s = t.length; n < s; n++) {
    const i = t[n];
    if (i.tag === r.c) return e.child == null && (e.child = new oa(e)), i.serialize(r.s, e.child, { id: r.i });
  }
  throw new Mr(r.c);
}
function $a(e, r) {
  let t = "", n = false;
  return r.f.t !== 4 && (R$1(e.base, r.f.i), t = "(" + d(e, r.f) + ",", n = true), t += W(e, r.i, "(" + Ms + ")(" + g(e, r.f.i) + ")"), n && (t += ")"), t;
}
function Ha(e, r) {
  return H$1(e, r.a[0]) + "(" + d(e, r.a[1]) + ")";
}
function ja(e, r) {
  const t = r.a[0], n = r.a[1], s = e.base;
  let i = "";
  t.t !== 4 && (R$1(s, t.i), i += "(" + d(e, t)), n.t !== 4 && (R$1(s, n.i), i += (i ? "," : "(") + d(e, n)), i && (i += ",");
  const a = W(e, r.i, "(" + Us + ")(" + g(e, n.i) + "," + g(e, t.i) + ")");
  return i ? i + a + ")" : a;
}
function qa(e, r) {
  return H$1(e, r.a[0]) + "(" + d(e, r.a[1]) + ")";
}
function Ba(e, r) {
  const t = W(e, r.i, H$1(e, r.f) + "()"), n = r.a.length;
  if (n) {
    let s = d(e, r.a[0]);
    for (let i = 1; i < n; i++) s += "," + d(e, r.a[i]);
    return "(" + t + "," + s + "," + g(e, r.i) + ")";
  }
  return t;
}
function Va(e, r) {
  return g(e, r.i) + ".next(" + d(e, r.f) + ")";
}
function Ya(e, r) {
  return g(e, r.i) + ".throw(" + d(e, r.f) + ")";
}
function Ga(e, r) {
  return g(e, r.i) + ".return(" + d(e, r.f) + ")";
}
function ir(e, r, t, n) {
  const s = e.base;
  return _$1(s, n) ? (R$1(s, r), pa(e, r, t, g(e, n.i)), "") : d(e, n);
}
function Wa(e, r) {
  const t = r.a, n = t.length, s = r.i;
  if (n > 0) {
    e.base.stack.push(s);
    let i = ir(e, s, 0, t[0]);
    for (let a = 1, o = i; a < n; a++) o = ir(e, s, a, t[a]), i += (o && i && ",") + o;
    if (e.base.stack.pop(), i) return "{__SEROVAL_SEQUENCE__:!0,v:[" + i + "],t:" + r.s + ",d:" + r.l + "}";
  }
  return "{__SEROVAL_SEQUENCE__:!0,v:[],t:-1,d:0}";
}
function Xa(e, r) {
  switch (r.t) {
    case 17:
      return Mn[r.s];
    case 18:
      return ga(r);
    case 9:
      return va(e, r);
    case 10:
      return ha(e, r);
    case 11:
      return Ra(e, r);
    case 5:
      return wa(r);
    case 6:
      return _a(e, r);
    case 7:
      return Ta(e, r);
    case 8:
      return Ia(e, r);
    case 19:
      return Oa(e, r);
    case 16:
    case 15:
      return za(e, r);
    case 20:
      return Na(e, r);
    case 14:
      return Ca(e, r);
    case 13:
      return Pa(e, r);
    case 12:
      return La(e, r);
    case 21:
      return Da(e, r);
    case 22:
      return Fa(e, r);
    case 25:
      return Ua(e, r);
    case 26:
      return Ws[r.s];
    case 35:
      return Wa(e, r);
    case 36:
      return Aa(e, r);
    default:
      throw new C$1(r);
  }
}
function d(e, r) {
  switch (r.t) {
    case 2:
      return $n[r.s];
    case 0:
      return "" + r.s;
    case 1:
      return '"' + r.s + '"';
    case 3:
      return r.s + "n";
    case 4:
      return g(e, r.i);
    case 23:
      return ka(e, r);
    case 24:
      return Ma(e, r);
    case 27:
      return $a(e, r);
    case 28:
      return Ha(e, r);
    case 29:
      return ja(e, r);
    case 30:
      return qa(e, r);
    case 31:
      return Ba(e, r);
    case 32:
      return Va(e, r);
    case 33:
      return Ya(e, r);
    case 34:
      return Ga(e, r);
    default:
      return W(e, r.i, Xa(e, r));
  }
}
function Za(e, r) {
  const t = d(e, r), n = r.i;
  if (n == null) return t;
  const s = fa(e.base), i = g(e, n), a = e.state.scopeId, o = a == null ? "" : "$R", u = s ? "(" + t + "," + s + i + ")" : t;
  if (o === "") return r.t === 10 && !s ? "(" + u + ")" : u;
  const c = a == null ? "()" : '($R["' + A$1(a) + '"])';
  return "(" + it([o], u) + ")" + c;
}
var Ja = class {
  constructor(e, r) {
    this._p = e, this.depth = r;
  }
  parse(e) {
    return b$1(this._p, this.depth, e);
  }
}, Ka = class {
  constructor(e, r) {
    this._p = e, this.depth = r;
  }
  parse(e) {
    return b$1(this._p, this.depth, e);
  }
  parseWithError(e) {
    return M$1(this._p, this.depth, e);
  }
  isAlive() {
    return this._p.state.alive;
  }
  pushPendingState() {
    Ue$1(this._p);
  }
  popPendingState() {
    Q(this._p);
  }
  onParse(e) {
    G(this._p, e);
  }
  onError(e) {
    ke$1(this._p, e);
  }
  addCleanup(e) {
    this._p.state.cleanups.push(e);
  }
};
function Qa(e) {
  return { alive: true, pending: 0, initial: true, buffer: [], onParse: e.onParse, onError: e.onError, onDone: e.onDone, cleanups: [] };
}
function lt(e) {
  return { type: 2, base: Qs(2, e), state: Qa(e) };
}
function xa(e, r, t) {
  const n = [];
  for (let s = 0, i = t.length; s < i; s++) s in t ? n[s] = b$1(e, r, t[s]) : n[s] = 0;
  return n;
}
function eo(e, r, t, n) {
  return vs(t, n, xa(e, r, n));
}
function Fe$1(e, r, t) {
  const n = Object.entries(t), s = [], i = [];
  for (let a = 0, o = n.length; a < o; a++) s.push(A$1(n[a][0])), i.push(b$1(e, r, n[a][1]));
  return O$1 in t && (s.push(k(e.base, O$1)), i.push(Es(ei(e.base), b$1(e, r, js(t))))), I$1 in t && (s.push(k(e.base, I$1)), i.push(As(ri(e.base), b$1(e, r, e.type === 1 ? x() : Zs(t))))), Y in t && (s.push(k(e.base, Y)), i.push(Br(t[Y]))), V in t && (s.push(k(e.base, V)), i.push(t[V] ? Dr : Fr)), { k: s, v: i };
}
function ge$1(e, r, t, n, s) {
  return ti(t, n, s, Fe$1(e, r, n));
}
function ro(e, r, t, n) {
  return hs(t, b$1(e, r, n.valueOf()));
}
function to(e, r, t, n) {
  return ms(t, n, b$1(e, r, n.buffer));
}
function no(e, r, t, n) {
  return ys(t, n, b$1(e, r, n.buffer));
}
function so(e, r, t, n) {
  return bs(t, n, b$1(e, r, n.buffer));
}
function ar(e, r, t, n) {
  const s = jr(n, e.base.features);
  return Ss(t, n, s ? Fe$1(e, r, s) : void 0);
}
function io(e, r, t, n) {
  const s = jr(n, e.base.features);
  return Rs(t, n, s ? Fe$1(e, r, s) : void 0);
}
function ao(e, r, t, n) {
  const s = [], i = [];
  for (const [a, o] of n.entries()) s.push(b$1(e, r, a)), i.push(b$1(e, r, o));
  return ni(e.base, t, s, i);
}
function oo(e, r, t, n) {
  const s = [];
  for (const i of n.keys()) s.push(b$1(e, r, i));
  return ws(t, s);
}
function uo(e, r, t, n) {
  const s = _s(t, $$1(e.base, 4), []);
  return e.type === 1 || (Ue$1(e), n.on({ next: (i) => {
    if (e.state.alive) {
      const a = M$1(e, r, i);
      a && G(e, Ts(t, a));
    }
  }, throw: (i) => {
    if (e.state.alive) {
      const a = M$1(e, r, i);
      a && G(e, Is(t, a));
    }
    Q(e);
  }, return: (i) => {
    if (e.state.alive) {
      const a = M$1(e, r, i);
      a && G(e, Os(t, a));
    }
    Q(e);
  } })), s;
}
function lo(e, r, t) {
  if (this.state.alive) {
    const n = M$1(this, r, t);
    n && G(this, p(23, e, void 0, void 0, void 0, void 0, void 0, [$$1(this.base, 2), n], void 0, void 0, void 0, void 0)), Q(this);
  }
}
function co(e, r, t) {
  if (this.state.alive) {
    const n = M$1(this, r, t);
    n && G(this, p(24, e, void 0, void 0, void 0, void 0, void 0, [$$1(this.base, 3), n], void 0, void 0, void 0, void 0));
  }
  Q(this);
}
function fo(e, r, t, n) {
  const s = Jr(e.base, {});
  return e.type === 2 && (Ue$1(e), n.then(lo.bind(e, s, r), co.bind(e, s, r))), si(e.base, t, s);
}
function po(e, r, t, n, s) {
  for (let i = 0, a = s.length; i < a; i++) {
    const o = s[i];
    if (o.parse.sync && o.test(n)) return Vr(t, o.tag, o.parse.sync(n, new Ja(e, r), { id: t }));
  }
}
function go(e, r, t, n, s) {
  for (let i = 0, a = s.length; i < a; i++) {
    const o = s[i];
    if (o.parse.stream && o.test(n)) return Vr(t, o.tag, o.parse.stream(n, new Ka(e, r), { id: t }));
  }
}
function ct(e, r, t, n) {
  const s = e.base.plugins;
  if (s) return e.type === 1 ? po(e, r, t, n, s) : go(e, r, t, n, s);
}
function vo(e, r, t, n) {
  const s = [];
  for (let i = 0, a = n.v.length; i < a; i++) s[i] = b$1(e, r, n.v[i]);
  return zs(t, s, n.t, n.d);
}
function ho(e, r, t, n, s) {
  switch (s) {
    case Object:
      return ge$1(e, r, t, n, false);
    case void 0:
      return ge$1(e, r, t, n, true);
    case Date:
      return fs(t, n);
    case Error:
    case EvalError:
    case RangeError:
    case ReferenceError:
    case SyntaxError:
    case TypeError:
    case URIError:
      return ar(e, r, t, n);
    case Number:
    case Boolean:
    case String:
    case BigInt:
      return ro(e, r, t, n);
    case ArrayBuffer:
      return ii(e.base, t, n);
    case Int8Array:
    case Int16Array:
    case Int32Array:
    case Uint8Array:
    case Uint16Array:
    case Uint32Array:
    case Uint8ClampedArray:
    case Float32Array:
    case Float64Array:
      return to(e, r, t, n);
    case DataView:
      return so(e, r, t, n);
    case Map:
      return ao(e, r, t, n);
    case Set:
      return oo(e, r, t, n);
  }
  if (s === Promise || n instanceof Promise) return fo(e, r, t, n);
  const i = e.base.features;
  if (i & 32 && s === RegExp) return ds(t, n);
  if (i & 16) switch (s) {
    case BigInt64Array:
    case BigUint64Array:
      return no(e, r, t, n);
  }
  if (i & 1 && typeof AggregateError < "u" && (s === AggregateError || n instanceof AggregateError)) return io(e, r, t, n);
  if (i & 64 && typeof Temporal < "u") switch (s) {
    case Temporal.Instant:
      return P$1(t, 0, n);
    case Temporal.Duration:
      return P$1(t, 1, n);
    case Temporal.PlainDate:
      return P$1(t, 2, n);
    case Temporal.PlainDateTime:
      return P$1(t, 3, n);
    case Temporal.PlainMonthDay:
      return P$1(t, 4, n);
    case Temporal.PlainTime:
      return P$1(t, 5, n);
    case Temporal.PlainYearMonth:
      return P$1(t, 6, n);
    case Temporal.ZonedDateTime:
      return P$1(t, 7, n);
  }
  if (n instanceof Error) return ar(e, r, t, n);
  if (O$1 in n || I$1 in n) return ge$1(e, r, t, n, !!s);
  throw new U(n);
}
function mo(e, r, t, n) {
  if (Array.isArray(n)) return eo(e, r, t, n);
  if (Xs(n)) return uo(e, r, t, n);
  if (Hs(n)) return vo(e, r, t, n);
  let s = n.constructor;
  if (s !== void 0 && typeof s != "function") {
    const a = Object.getPrototypeOf(n);
    s = a === null ? void 0 : a.constructor;
  }
  if (s === Ns) return b$1(e, r, n.replacement);
  const i = ct(e, r, t, n);
  return i || ho(e, r, t, n, s);
}
function yo(e, r, t) {
  const n = Oe$1(e.base, t);
  if (n.type !== 0) return n.value;
  const s = ct(e, r, n.value, t);
  if (s) return s;
  throw new U(t);
}
function b$1(e, r, t) {
  if (r >= e.base.depthLimit) throw new Ur(e.base.depthLimit);
  switch (typeof t) {
    case "boolean":
      return t ? Dr : Fr;
    case "undefined":
      return qn;
    case "string":
      return Br(t);
    case "number":
      return us(t);
    case "bigint":
      return ls(t);
    case "object":
      if (t) {
        const n = Oe$1(e.base, t);
        return n.type === 0 ? mo(e, r + 1, n.value, t) : n.value;
      }
      return Bn;
    case "symbol":
      return k(e.base, t);
    case "function":
      return yo(e, r, t);
    default:
      throw new U(t);
  }
}
function G(e, r) {
  e.state.initial ? e.state.buffer.push(r) : Me$1(e, r, false);
}
function ke$1(e, r) {
  if (e.state.onError) e.state.onError(r);
  else throw r instanceof Je$1 ? r : new Je$1(r);
}
function ft(e) {
  e.state.onDone && e.state.onDone();
  for (let r = 0, t = e.state.cleanups.length; r < t; r++) e.state.cleanups[r]();
}
function Me$1(e, r, t) {
  try {
    e.state.onParse(r, t);
  } catch (n) {
    ke$1(e, n);
  }
}
function Ue$1(e) {
  e.state.pending++;
}
function Q(e) {
  --e.state.pending <= 0 && ft(e);
}
function M$1(e, r, t) {
  try {
    return b$1(e, r, t);
  } catch (n) {
    ke$1(e, n);
    return;
  }
}
function dt(e, r) {
  const t = M$1(e, 0, r);
  t && (Me$1(e, t, true), e.state.initial = false, bo(e, e.state), e.state.pending <= 0 && $e$1(e));
}
function bo(e, r) {
  for (let t = 0, n = r.buffer.length; t < n; t++) Me$1(e, r.buffer[t], false);
}
function $e$1(e) {
  e.state.alive && (ft(e), e.state.alive = false);
}
function So(e, r) {
  const t = ze$1(r.plugins), n = lt({ plugins: t, refs: r.refs, disabledFeatures: r.disabledFeatures, onParse(s, i) {
    const a = aa({ plugins: t, features: n.base.features, scopeId: r.scopeId, markedRefs: n.base.marked });
    let o;
    try {
      o = Za(a, s);
    } catch (u) {
      r.onError && r.onError(u);
      return;
    }
    r.onSerialize(o, i);
  }, onError: r.onError, onDone: r.onDone });
  return dt(n, e), $e$1.bind(null, n);
}
function Ro(e, r) {
  const t = lt({ plugins: ze$1(r.plugins), refs: r.refs, disabledFeatures: r.disabledFeatures, depthLimit: r.depthLimit, onParse: r.onParse, onError: r.onError, onDone: r.onDone });
  return dt(t, e), $e$1.bind(null, t);
}
function wo(e, r = {}) {
  var t;
  const n = ze$1(r.plugins), s = r.disabledFeatures || 0, i = (t = e.f) !== null && t !== void 0 ? t : 127;
  return Vi(di({ plugins: n, markedRefs: e.m, features: i & ~s, disabledFeatures: s }), e.t);
}
const ve$1 = (e) => {
  const r = new AbortController(), t = r.abort.bind(r);
  return e.then(t, t), r;
};
function Eo(e) {
  e(this.reason);
}
function Ao(e) {
  this.addEventListener("abort", Eo.bind(this, e), { once: true });
}
function or(e) {
  return new Promise(Ao.bind(e));
}
const Z = {}, _o = { tag: "seroval-plugins/web/AbortSignal", extends: [{ tag: "seroval-plugins/web/AbortControllerFactoryPlugin", test(e) {
  return e === Z;
}, parse: { sync() {
  return Z;
}, async async() {
  return await Promise.resolve(Z);
}, stream() {
  return Z;
} }, serialize() {
  return ve$1.toString();
}, deserialize() {
  return ve$1;
} }], test(e) {
  return typeof AbortSignal > "u" ? false : e instanceof AbortSignal;
}, parse: { sync(e, r) {
  return e.aborted ? { reason: r.parse(e.reason) } : {};
}, async async(e, r) {
  if (e.aborted) return { reason: await r.parse(e.reason) };
  const t = await or(e);
  return { reason: await r.parse(t) };
}, stream(e, r) {
  if (e.aborted) return { reason: r.parse(e.reason) };
  const t = or(e);
  return { factory: r.parse(Z), controller: r.parse(t) };
} }, serialize(e, r) {
  return e.reason ? "AbortSignal.abort(" + r.serialize(e.reason) + ")" : e.controller && e.factory ? "(" + r.serialize(e.factory) + ")(" + r.serialize(e.controller) + ").signal" : "(new AbortController).signal";
}, deserialize(e, r) {
  return e.reason ? AbortSignal.abort(r.deserialize(e.reason)) : e.controller ? ve$1(r.deserialize(e.controller)).signal : new AbortController().signal;
} };
function he$1(e) {
  return { detail: e.detail, bubbles: e.bubbles, cancelable: e.cancelable, composed: e.composed };
}
const To = { tag: "seroval-plugins/web/CustomEvent", test(e) {
  return typeof CustomEvent > "u" ? false : e instanceof CustomEvent;
}, parse: { sync(e, r) {
  return { type: r.parse(e.type), options: r.parse(he$1(e)) };
}, async async(e, r) {
  return { type: await r.parse(e.type), options: await r.parse(he$1(e)) };
}, stream(e, r) {
  return { type: r.parse(e.type), options: r.parse(he$1(e)) };
} }, serialize(e, r) {
  return "new CustomEvent(" + r.serialize(e.type) + "," + r.serialize(e.options) + ")";
}, deserialize(e, r) {
  return new CustomEvent(r.deserialize(e.type), r.deserialize(e.options));
} }, Io = { tag: "seroval-plugins/web/DOMException", test(e) {
  return typeof DOMException > "u" ? false : e instanceof DOMException;
}, parse: { sync(e, r) {
  return { name: r.parse(e.name), message: r.parse(e.message) };
}, async async(e, r) {
  return { name: await r.parse(e.name), message: await r.parse(e.message) };
}, stream(e, r) {
  return { name: r.parse(e.name), message: r.parse(e.message) };
} }, serialize(e, r) {
  return "new DOMException(" + r.serialize(e.message) + "," + r.serialize(e.name) + ")";
}, deserialize(e, r) {
  return new DOMException(r.deserialize(e.message), r.deserialize(e.name));
} };
function me$1(e) {
  return { bubbles: e.bubbles, cancelable: e.cancelable, composed: e.composed };
}
const Oo = { tag: "seroval-plugins/web/Event", test(e) {
  return typeof Event > "u" ? false : e instanceof Event;
}, parse: { sync(e, r) {
  return { type: r.parse(e.type), options: r.parse(me$1(e)) };
}, async async(e, r) {
  return { type: await r.parse(e.type), options: await r.parse(me$1(e)) };
}, stream(e, r) {
  return { type: r.parse(e.type), options: r.parse(me$1(e)) };
} }, serialize(e, r) {
  return "new Event(" + r.serialize(e.type) + "," + r.serialize(e.options) + ")";
}, deserialize(e, r) {
  return new Event(r.deserialize(e.type), r.deserialize(e.options));
} }, zo = { tag: "seroval-plugins/web/File", test(e) {
  return typeof File > "u" ? false : e instanceof File;
}, parse: { async async(e, r) {
  return { name: await r.parse(e.name), options: await r.parse({ type: e.type, lastModified: e.lastModified }), buffer: await r.parse(await e.arrayBuffer()) };
} }, serialize(e, r) {
  return "new File([" + r.serialize(e.buffer) + "]," + r.serialize(e.name) + "," + r.serialize(e.options) + ")";
}, deserialize(e, r) {
  return new File([r.deserialize(e.buffer)], r.deserialize(e.name), r.deserialize(e.options));
} };
function ye$1(e) {
  const r = [];
  return e.forEach((t, n) => {
    r.push([n, t]);
  }), r;
}
const L$1 = {}, ur = (e, r = new FormData(), t = 0, n = e.length, s) => {
  for (; t < n; t++) s = e[t], r.append(s[0], s[1]);
  return r;
}, No = { tag: "seroval-plugins/web/FormData", extends: [zo, { tag: "seroval-plugins/web/FormDataFactory", test(e) {
  return e === L$1;
}, parse: { sync() {
  return L$1;
}, async async() {
  return await Promise.resolve(L$1);
}, stream() {
  return L$1;
} }, serialize() {
  return ur.toString();
}, deserialize() {
  return L$1;
} }], test(e) {
  return typeof FormData > "u" ? false : e instanceof FormData;
}, parse: { sync(e, r) {
  return { factory: r.parse(L$1), entries: r.parse(ye$1(e)) };
}, async async(e, r) {
  return { factory: await r.parse(L$1), entries: await r.parse(ye$1(e)) };
}, stream(e, r) {
  return { factory: r.parse(L$1), entries: r.parse(ye$1(e)) };
} }, serialize(e, r) {
  return "(" + r.serialize(e.factory) + ")(" + r.serialize(e.entries) + ")";
}, deserialize(e, r) {
  return ur(r.deserialize(e.entries));
} };
function be$1(e) {
  const r = [];
  return e.forEach((t, n) => {
    r.push([n, t]);
  }), r;
}
const He$1 = { tag: "seroval-plugins/web/Headers", test(e) {
  return typeof Headers > "u" ? false : e instanceof Headers;
}, parse: { sync(e, r) {
  return { value: r.parse(be$1(e)) };
}, async async(e, r) {
  return { value: await r.parse(be$1(e)) };
}, stream(e, r) {
  return { value: r.parse(be$1(e)) };
} }, serialize(e, r) {
  return "new Headers(" + r.serialize(e.value) + ")";
}, deserialize(e, r) {
  return new Headers(r.deserialize(e.value));
} }, D$1 = {}, pt = (e) => new ReadableStream({ start(r) {
  e.on({ next(t) {
    try {
      r.enqueue(t);
    } catch {
    }
  }, throw(t) {
    r.error(t);
  }, return() {
    try {
      r.close();
    } catch {
    }
  } });
} }), Co = { tag: "seroval-plugins/web/ReadableStreamFactory", test(e) {
  return e === D$1;
}, parse: { sync() {
  return D$1;
}, async async() {
  return await Promise.resolve(D$1);
}, stream() {
  return D$1;
} }, serialize() {
  return pt.toString();
}, deserialize() {
  return D$1;
} };
async function gt(e, r) {
  try {
    const t = await r.read();
    t.done ? (e.return(t.value), r.releaseLock()) : (e.next(t.value), await gt(e, r));
  } catch (t) {
    e.throw(t);
  }
}
function Po(e) {
  e.cancel().catch(() => {
  }), e.releaseLock();
}
function lr(e) {
  const r = x(), t = e.getReader(), n = Po.bind(null, t);
  return gt(r, t).catch(n), [r, n];
}
const je$1 = { tag: "seroval/plugins/web/ReadableStream", extends: [Co], test(e) {
  return typeof ReadableStream > "u" ? false : e instanceof ReadableStream;
}, parse: { sync(e, r) {
  return { factory: r.parse(D$1), stream: r.parse(x()) };
}, async async(e, r) {
  return { factory: await r.parse(D$1), stream: await r.parse(lr(e)[0]) };
}, stream(e, r) {
  const [t, n] = lr(e);
  return r.addCleanup(n), { factory: r.parse(D$1), stream: r.parse(t) };
} }, serialize(e, r) {
  return "(" + r.serialize(e.factory) + ")(" + r.serialize(e.stream) + ")";
}, deserialize(e, r) {
  const t = r.deserialize(e.stream);
  return pt(t);
} };
function cr(e, r) {
  return { body: r, cache: e.cache, credentials: e.credentials, headers: e.headers, integrity: e.integrity, keepalive: e.keepalive, method: e.method, mode: e.mode, redirect: e.redirect, referrer: e.referrer, referrerPolicy: e.referrerPolicy };
}
const Lo = { tag: "seroval-plugins/web/Request", extends: [je$1, He$1], test(e) {
  return typeof Request > "u" ? false : e instanceof Request;
}, parse: { async async(e, r) {
  return { url: await r.parse(e.url), options: await r.parse(cr(e, e.body && !e.bodyUsed ? await e.clone().arrayBuffer() : null)) };
}, stream(e, r) {
  return { url: r.parse(e.url), options: r.parse(cr(e, e.body && !e.bodyUsed ? e.clone().body : null)) };
} }, serialize(e, r) {
  return "new Request(" + r.serialize(e.url) + "," + r.serialize(e.options) + ")";
}, deserialize(e, r) {
  return new Request(r.deserialize(e.url), r.deserialize(e.options));
} };
function fr(e) {
  return { headers: e.headers, status: e.status, statusText: e.statusText };
}
const Do = { tag: "seroval-plugins/web/Response", extends: [je$1, He$1], test(e) {
  return typeof Response > "u" ? false : e instanceof Response;
}, parse: { async async(e, r) {
  return { body: await r.parse(e.body && !e.bodyUsed ? await e.clone().arrayBuffer() : null), options: await r.parse(fr(e)) };
}, stream(e, r) {
  return { body: r.parse(e.body && !e.bodyUsed ? e.clone().body : null), options: r.parse(fr(e)) };
} }, serialize(e, r) {
  return "new Response(" + r.serialize(e.body) + "," + r.serialize(e.options) + ")";
}, deserialize(e, r) {
  return new Response(r.deserialize(e.body), r.deserialize(e.options));
} }, Fo = { tag: "seroval-plugins/web/URL", test(e) {
  return typeof URL > "u" ? false : e instanceof URL;
}, parse: { sync(e, r) {
  return { value: r.parse(e.href) };
}, async async(e, r) {
  return { value: await r.parse(e.href) };
}, stream(e, r) {
  return { value: r.parse(e.href) };
} }, serialize(e, r) {
  return "new URL(" + r.serialize(e.value) + ")";
}, deserialize(e, r) {
  return new URL(r.deserialize(e.value));
} }, ko = { tag: "seroval-plugins/web/URLSearchParams", test(e) {
  return typeof URLSearchParams > "u" ? false : e instanceof URLSearchParams;
}, parse: { sync(e, r) {
  return { value: r.parse(e.toString()) };
}, async async(e, r) {
  return { value: await r.parse(e.toString()) };
}, stream(e, r) {
  return { value: r.parse(e.toString()) };
} }, serialize(e, r) {
  return "new URLSearchParams(" + r.serialize(e.value) + ")";
}, deserialize(e, r) {
  return new URLSearchParams(r.deserialize(e.value));
} }, qe$1 = [_o, To, Io, Oo, No, He$1, je$1, Lo, Do, ko, Fo], Mo = 64, vt = kn.RegExp;
function ht(e) {
  const r = new TextEncoder().encode(e), t = r.length, n = t.toString(16), s = "00000000".substring(0, 8 - n.length) + n, i = new TextEncoder().encode(`;0x${s};`), a = new Uint8Array(12 + t);
  return a.set(i), a.set(r, 12), a;
}
function dr(e, r) {
  return new ReadableStream({ start(t) {
    So(r, { scopeId: e, plugins: qe$1, onSerialize(n, s) {
      t.enqueue(ht(s ? `(${ns(e)},${n})` : n));
    }, onDone() {
      t.close();
    }, onError(n) {
      t.error(n);
    } });
  } });
}
function Uo(e) {
  return new ReadableStream({ start(r) {
    Ro(e, { disabledFeatures: vt, depthLimit: Mo, plugins: qe$1, onParse(t) {
      r.enqueue(ht(JSON.stringify(t)));
    }, onDone() {
      r.close();
    }, onError(t) {
      r.error(t);
    } });
  } });
}
async function pr(e) {
  return wo(JSON.parse(e), { plugins: qe$1, disabledFeatures: vt });
}
async function $o(e) {
  const r = vn(e), t = r.request, n = t.headers.get("X-Server-Id"), s = t.headers.get("X-Server-Instance"), i = t.headers.has("X-Single-Flight"), a = new URL(t.url);
  let o, u;
  if (n) dn(typeof n == "string", "Invalid server function"), [o, u] = decodeURIComponent(n).split("#");
  else if (o = a.searchParams.get("id"), u = a.searchParams.get("name"), !o || !u) return new Response(null, { status: 404 });
  const c = Fn[o];
  let f;
  if (!c) return new Response(null, { status: 404 });
  f = await c.importer();
  const v = f[c.functionName];
  let y = [];
  if (!s || e.method === "GET") {
    const l = a.searchParams.get("args");
    if (l) {
      const E = await pr(l);
      for (const ee of E) y.push(ee);
    }
  }
  if (e.method === "POST") {
    const l = t.headers.get("content-type"), E = e.node.req, ee = E instanceof ReadableStream, mt = E.body instanceof ReadableStream, yt = ee && E.locked || mt && E.body.locked, bt = ee ? E : E.body, fe = yt ? t : new Request(t, { ...t, body: bt });
    t.headers.get("x-serialized") ? y = await pr(await fe.text()) : (l == null ? void 0 : l.startsWith("multipart/form-data")) || (l == null ? void 0 : l.startsWith("application/x-www-form-urlencoded")) ? y.push(await fe.formData()) : (l == null ? void 0 : l.startsWith("application/json")) && (y = await fe.json());
  }
  try {
    let l = await provideRequestEvent(r, async () => (sharedConfig.context = { event: r }, r.locals.serverFunctionMeta = { id: o + "#" + u }, v(...y)));
    if (i && s && (l = await vr(r, l)), l instanceof Response) {
      if (l.headers && l.headers.has("X-Content-Raw")) return l;
      s && (l.headers && Xe(e, l.headers), l.status && (l.status < 300 || l.status >= 400) && ae(e, l.status), l.customBody ? l = await l.customBody() : l.body == null && (l = null));
    }
    if (!s) return gr(l, t, y);
    return j(e, "x-serialized", "true"), j(e, "content-type", "text/javascript"), dr(s, l);
    return Uo(l);
  } catch (l) {
    if (l instanceof Response) i && s && (l = await vr(r, l)), l.headers && Xe(e, l.headers), l.status && (!s || l.status < 300 || l.status >= 400) && ae(e, l.status), l.customBody ? l = l.customBody() : l.body == null && (l = null), j(e, "X-Error", "true");
    else if (s) {
      const E = l instanceof Error ? l.message : typeof l == "string" ? l : "true";
      j(e, "X-Error", E.replace(/[\r\n]+/g, ""));
    } else l = gr(l, t, y, true);
    return s ? (j(e, "x-serialized", "true"), j(e, "content-type", "text/javascript"), dr(s, l)) : l;
  }
}
function gr(e, r, t, n) {
  const s = new URL(r.url), i = e instanceof Error;
  let a = 302, o;
  return e instanceof Response ? (o = new Headers(e.headers), e.headers.has("Location") && (o.set("Location", new URL(e.headers.get("Location"), s.origin + "").toString()), a = Dn(e))) : o = new Headers({ Location: new URL(r.headers.get("referer")).toString() }), e && o.append("Set-Cookie", `flash=${encodeURIComponent(JSON.stringify({ url: s.pathname + s.search, result: i ? e.message : e, thrown: n, error: i, input: [...t.slice(0, -1), [...t[t.length - 1].entries()]] }))}; Secure; HttpOnly;`), new Response(null, { status: a, headers: o });
}
let Se$1;
function Ho(e) {
  var _a2;
  const r = new Headers(e.request.headers), t = tn(e.nativeEvent), n = e.response.headers.getSetCookie();
  r.delete("cookie");
  let s = false;
  return ((_a2 = e.nativeEvent.node) == null ? void 0 : _a2.req) && (s = true, e.nativeEvent.node.req.headers.cookie = ""), n.forEach((i) => {
    if (!i) return;
    const { maxAge: a, expires: o, name: u, value: c } = Bt(i);
    if (a != null && a <= 0) {
      delete t[u];
      return;
    }
    if (o != null && o.getTime() <= Date.now()) {
      delete t[u];
      return;
    }
    t[u] = c;
  }), Object.entries(t).forEach(([i, a]) => {
    r.append("cookie", `${i}=${a}`), s && (e.nativeEvent.node.req.headers.cookie += `${i}=${a};`);
  }), r;
}
async function vr(e, r) {
  let t, n = new URL(e.request.headers.get("referer")).toString();
  r instanceof Response && (r.headers.has("X-Revalidate") && (t = r.headers.get("X-Revalidate").split(",")), r.headers.has("Location") && (n = new URL(r.headers.get("Location"), new URL(e.request.url).origin + "").toString()));
  const s = gn(e);
  return s.request = new Request(n, { headers: Ho(e) }), await provideRequestEvent(s, async () => {
    await Pn(s), Se$1 || (Se$1 = (await import('./chunks/build/app-LPsrh7rD.mjs')).default), s.router.dataOnly = t || true, s.router.previousUrl = e.request.headers.get("referer");
    try {
      renderToString(() => {
        sharedConfig.context.event = s, Se$1();
      });
    } catch (o) {
      console.log(o);
    }
    const i = s.router.data;
    if (!i) return r;
    let a = false;
    for (const o in i) i[o] === void 0 ? delete i[o] : a = true;
    return a && (r instanceof Response ? r.customBody && (i._$value = r.customBody()) : (i._$value = r, r = new Response(null, { status: 200 })), r.customBody = () => i, r.headers.set("X-Single-Flight", "true")), r;
  });
}
const Go = eventHandler($o);

var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, key + "" , value);
const ce = isServer ? (e) => {
  const t = getRequestEvent();
  return t.response.status = e.code, t.response.statusText = e.text, onCleanup(() => !t.nativeEvent.handled && !t.complete && (t.response.status = 200)), null;
} : (e) => null;
var le = ["<span", ' style="font-size:1.5em;text-align:center;position:fixed;left:0px;bottom:55%;width:100%;">500 | Internal Server Error</span>'];
const ue = (e) => {
  let t = false;
  const n = catchError(() => e.children, (r) => {
    console.error(r), t = !!r;
  });
  return t ? [ssr(le, ssrHydrationKey()), createComponent$1(ce, { code: 500 })] : n;
};
var de = " ";
const pe = { style: (e) => ssrElement("style", e.attrs, () => e.children, true), link: (e) => ssrElement("link", e.attrs, void 0, true), script: (e) => e.attrs.src ? ssrElement("script", mergeProps(() => e.attrs, { get id() {
  return e.key;
} }), () => ssr(de), true) : null, noscript: (e) => ssrElement("noscript", e.attrs, () => escape(e.children), true) };
function fe(e, t) {
  let { tag: n, attrs: { key: r, ...o } = { key: void 0 }, children: a } = e;
  return pe[n]({ attrs: { ...o, nonce: t }, key: r, children: a });
}
var A = ["<script", ">", "<\/script>"], b = ["<script", ' type="module"', "><\/script>"];
const he = ssr("<!DOCTYPE html>");
function ge(e) {
  const t = getRequestEvent(), n = t.nonce;
  return createComponent$1(NoHydration, { get children() {
    return [he, createComponent$1(ue, { get children() {
      return createComponent$1(e.document, { get assets() {
        return t.assets.map((r) => fe(r));
      }, get scripts() {
        return n ? [ssr(A, ssrHydrationKey() + ssrAttribute("nonce", escape(n, true), false), `window.manifest = ${JSON.stringify(t.manifest)}`), ssr(b, ssrHydrationKey(), ssrAttribute("src", escape(globalThis.MANIFEST.client.inputs[globalThis.MANIFEST.client.handler].output.path, true), false))] : [ssr(A, ssrHydrationKey(), `window.manifest = ${JSON.stringify(t.manifest)}`), ssr(b, ssrHydrationKey(), ssrAttribute("src", escape(globalThis.MANIFEST.client.inputs[globalThis.MANIFEST.client.handler].output.path, true), false))];
      } });
    } })];
  } });
}
function me(e = {}) {
  let t, n = false;
  const r = (i) => {
    if (t && t !== i) throw new Error("Context conflict");
  };
  let o;
  if (e.asyncContext) {
    const i = e.AsyncLocalStorage || globalThis.AsyncLocalStorage;
    i ? o = new i() : console.warn("[unctx] `AsyncLocalStorage` is not provided.");
  }
  const a = () => {
    if (o) {
      const i = o.getStore();
      if (i !== void 0) return i;
    }
    return t;
  };
  return { use: () => {
    const i = a();
    if (i === void 0) throw new Error("Context is not available");
    return i;
  }, tryUse: () => a(), set: (i, s) => {
    s || r(i), t = i, n = true;
  }, unset: () => {
    t = void 0, n = false;
  }, call: (i, s) => {
    r(i), t = i;
    try {
      return o ? o.run(i, s) : s();
    } finally {
      n || (t = void 0);
    }
  }, async callAsync(i, s) {
    t = i;
    const l = () => {
      t = i;
    }, c = () => t === i ? l : void 0;
    H.add(c);
    try {
      const d = o ? o.run(i, s) : s();
      return n || (t = void 0), await d;
    } finally {
      H.delete(c);
    }
  } };
}
function ye(e = {}) {
  const t = {};
  return { get(n, r = {}) {
    return t[n] || (t[n] = me({ ...e, ...r })), t[n];
  } };
}
const E = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof global < "u" ? global : {}, $ = "__unctx__", Re = E[$] || (E[$] = ye()), ve = (e, t = {}) => Re.get(e, t), C = "__unctx_async_handlers__", H = E[C] || (E[C] = /* @__PURE__ */ new Set());
function Ee(e) {
  let t;
  const n = O(e), r = { duplex: "half", method: e.method, headers: e.headers };
  return e.node.req.body instanceof ArrayBuffer ? new Request(n, { ...r, body: e.node.req.body }) : new Request(n, { ...r, get body() {
    return t || (t = He(e), t);
  } });
}
function we(e) {
  var _a;
  return (_a = e.web) != null ? _a : e.web = { request: Ee(e), url: O(e) }, e.web.request;
}
function Se() {
  return Le();
}
const D = /* @__PURE__ */ Symbol("$HTTPEvent");
function xe(e) {
  return typeof e == "object" && (e instanceof H3Event || (e == null ? void 0 : e[D]) instanceof H3Event || (e == null ? void 0 : e.__is_event__) === true);
}
function u(e) {
  return function(...t) {
    var _a;
    let n = t[0];
    if (xe(n)) t[0] = n instanceof H3Event || n.__is_event__ ? n : n[D];
    else {
      if (!((_a = globalThis.app.config.server.experimental) == null ? void 0 : _a.asyncContext)) throw new Error("AsyncLocalStorage was not enabled. Use the `server.experimental.asyncContext: true` option in your app configuration to enable it. Or, pass the instance of HTTPEvent that you have as the first argument to the function.");
      if (n = Se(), !n) throw new Error("No HTTPEvent found in AsyncLocalStorage. Make sure you are using the function within the server runtime.");
      t.unshift(n);
    }
    return e(...t);
  };
}
const O = u(getRequestURL), Te = u(getRequestIP), N = u(setResponseStatus), _ = u(getResponseStatus), Ae = u(getResponseStatusText), R = u(getResponseHeaders), P = u(getResponseHeader), be = u(setResponseHeader), $e = u(appendResponseHeader), Ce = u(sendRedirect), He = u(getRequestWebStream), Ne = u(removeResponseHeader), _e = u(we);
function Pe() {
  var _a;
  return ve("nitro-app", { asyncContext: !!((_a = globalThis.app.config.server.experimental) == null ? void 0 : _a.asyncContext), AsyncLocalStorage: AsyncLocalStorage });
}
function Le() {
  return Pe().use().event;
}
const h = { NORMAL: 0, WILDCARD: 1, PLACEHOLDER: 2 };
function qe(e = {}) {
  const t = { options: e, rootNode: I(), staticRoutesMap: {} }, n = (r) => e.strictTrailingSlash ? r : r.replace(/\/$/, "") || "/";
  if (e.routes) for (const r in e.routes) L(t, n(r), e.routes[r]);
  return { ctx: t, lookup: (r) => De(t, n(r)), insert: (r, o) => L(t, n(r), o), remove: (r) => Oe(t, n(r)) };
}
function De(e, t) {
  const n = e.staticRoutesMap[t];
  if (n) return n.data;
  const r = t.split("/"), o = {};
  let a = false, i = null, s = e.rootNode, l = null;
  for (let c = 0; c < r.length; c++) {
    const d = r[c];
    s.wildcardChildNode !== null && (i = s.wildcardChildNode, l = r.slice(c).join("/"));
    const g = s.children.get(d);
    if (g === void 0) {
      if (s && s.placeholderChildren.length > 1) {
        const k = r.length - c;
        s = s.placeholderChildren.find((W) => W.maxDepth === k) || null;
      } else s = s.placeholderChildren[0] || null;
      if (!s) break;
      s.paramName && (o[s.paramName] = d), a = true;
    } else s = g;
  }
  return (s === null || s.data === null) && i !== null && (s = i, o[s.paramName || "_"] = l, a = true), s ? a ? { ...s.data, params: a ? o : void 0 } : s.data : null;
}
function L(e, t, n) {
  let r = true;
  const o = t.split("/");
  let a = e.rootNode, i = 0;
  const s = [a];
  for (const l of o) {
    let c;
    if (c = a.children.get(l)) a = c;
    else {
      const d = Ie(l);
      c = I({ type: d, parent: a }), a.children.set(l, c), d === h.PLACEHOLDER ? (c.paramName = l === "*" ? `_${i++}` : l.slice(1), a.placeholderChildren.push(c), r = false) : d === h.WILDCARD && (a.wildcardChildNode = c, c.paramName = l.slice(3) || "_", r = false), s.push(c), a = c;
    }
  }
  for (const [l, c] of s.entries()) c.maxDepth = Math.max(s.length - l, c.maxDepth || 0);
  return a.data = n, r === true && (e.staticRoutesMap[t] = a), a;
}
function Oe(e, t) {
  let n = false;
  const r = t.split("/");
  let o = e.rootNode;
  for (const a of r) if (o = o.children.get(a), !o) return n;
  if (o.data) {
    const a = r.at(-1) || "";
    o.data = null, Object.keys(o.children).length === 0 && o.parent && (o.parent.children.delete(a), o.parent.wildcardChildNode = null, o.parent.placeholderChildren = []), n = true;
  }
  return n;
}
function I(e = {}) {
  return { type: e.type || h.NORMAL, maxDepth: 0, parent: e.parent || null, children: /* @__PURE__ */ new Map(), data: e.data || null, paramName: e.paramName || null, wildcardChildNode: null, placeholderChildren: [] };
}
function Ie(e) {
  return e.startsWith("**") ? h.WILDCARD : e[0] === ":" || e === "*" ? h.PLACEHOLDER : h.NORMAL;
}
const M = [{ page: true, path: "/*404", filePath: "/data/valoric-solidstart/src/routes/[...404].tsx" }, { page: true, path: "/", filePath: "/data/valoric-solidstart/src/routes/index.tsx" }];
Me(M.filter((e) => e.page));
function Me(e) {
  function t(n, r, o, a) {
    const i = Object.values(n).find((s) => o.startsWith(s.id + "/"));
    return i ? (t(i.children || (i.children = []), r, o.slice(i.id.length)), n) : (n.push({ ...r, id: o, path: o.replace(/\([^)/]+\)/g, "").replace(/\/+/g, "/") }), n);
  }
  return e.sort((n, r) => n.path.length - r.path.length).reduce((n, r) => t(n, r, r.path, r.path), []);
}
function ke(e, t) {
  const n = je.lookup(e);
  if (n && n.route) {
    const r = n.route, o = t === "HEAD" ? r.$HEAD || r.$GET : r[`$${t}`];
    if (o === void 0) return;
    const a = r.page === true && r.$component !== void 0;
    return { handler: o, params: n.params, isPage: a };
  }
}
function We(e) {
  return e.$HEAD || e.$GET || e.$POST || e.$PUT || e.$PATCH || e.$DELETE;
}
const je = qe({ routes: M.reduce((e, t) => {
  if (!We(t)) return e;
  let n = t.path.replace(/\([^)/]+\)/g, "").replace(/\/+/g, "/").replace(/\*([^/]*)/g, (r, o) => `**:${o}`).split("/").map((r) => r.startsWith(":") || r.startsWith("*") ? r : encodeURIComponent(r)).join("/");
  if (/:[^/]*\?/g.test(n)) throw new Error(`Optional parameters are not supported in API routes: ${n}`);
  if (e[n]) throw new Error(`Duplicate API routes for "${n}" found at "${e[n].route.path}" and "${t.path}"`);
  return e[n] = { route: t }, e;
}, {}) }), S = "solidFetchEvent";
function Fe(e) {
  return { request: _e(e), response: Ge(e), clientAddress: Te(e), locals: {}, nativeEvent: e };
}
function Ue(e) {
  if (!e.context[S]) {
    const t = Fe(e);
    e.context[S] = t;
  }
  return e.context[S];
}
class Be {
  constructor(t) {
    __publicField(this, "event");
    this.event = t;
  }
  get(t) {
    const n = P(this.event, t);
    return Array.isArray(n) ? n.join(", ") : n || null;
  }
  has(t) {
    return this.get(t) !== null;
  }
  set(t, n) {
    return be(this.event, t, n);
  }
  delete(t) {
    return Ne(this.event, t);
  }
  append(t, n) {
    $e(this.event, t, n);
  }
  getSetCookie() {
    const t = P(this.event, "Set-Cookie");
    return Array.isArray(t) ? t : [t];
  }
  forEach(t) {
    return Object.entries(R(this.event)).forEach(([n, r]) => t(Array.isArray(r) ? r.join(", ") : r, n, this));
  }
  entries() {
    return Object.entries(R(this.event)).map(([t, n]) => [t, Array.isArray(n) ? n.join(", ") : n])[Symbol.iterator]();
  }
  keys() {
    return Object.keys(R(this.event))[Symbol.iterator]();
  }
  values() {
    return Object.values(R(this.event)).map((t) => Array.isArray(t) ? t.join(", ") : t)[Symbol.iterator]();
  }
  [Symbol.iterator]() {
    return this.entries()[Symbol.iterator]();
  }
}
function Ge(e) {
  return { get status() {
    return _(e);
  }, set status(t) {
    N(e, t);
  }, get statusText() {
    return Ae(e);
  }, set statusText(t) {
    N(e, _(e), t);
  }, headers: new Be(e) };
}
const ze = /* @__PURE__ */ new Set([301, 302, 303, 307, 308]);
function Ke(e) {
  return e.status && ze.has(e.status) ? e.status : 302;
}
function Je(e, t, n = {}, r) {
  return eventHandler({ handler: (o) => {
    const a = Ue(o);
    return provideRequestEvent(a, async () => {
      const i = ke(new URL(a.request.url).pathname, a.request.method);
      if (i) {
        const c = await i.handler.import(), d = a.request.method === "HEAD" ? c.HEAD || c.GET : c[a.request.method];
        a.params = i.params || {}, sharedConfig.context = { event: a };
        const g = await d(a);
        if (g !== void 0) return g;
        if (a.request.method !== "GET") throw new Error(`API handler for ${a.request.method} "${a.request.url}" did not return a response.`);
        if (!i.isPage) return;
      }
      const s = await t(a), l = typeof n == "function" ? await n(s) : { ...n };
      l.mode, l.nonce && (s.nonce = l.nonce);
      {
        const c = renderToString(() => (sharedConfig.context.event = s, e(s)), l);
        if (s.complete = true, s.response && s.response.headers.get("Location")) {
          const d = Ke(s.response);
          return Ce(o, s.response.headers.get("Location"), d);
        }
        return c;
      }
    });
  } });
}
function Ye(e, t, n) {
  return Je(e, Qe, t);
}
async function Qe(e) {
  const t = globalThis.MANIFEST.client;
  return Object.assign(e, { manifest: await t.json(), assets: [...await t.inputs[t.handler].assets()], routes: [], complete: false, $islands: /* @__PURE__ */ new Set() });
}
var Ve = ["<link", ` rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>\u25C6</text></svg>">`];
const rt = Ye(() => createComponent$1(ge, { get document() {
  return { assets: [ssr(Ve, ssrHydrationKey())] };
} }));

const handlers = [
  { route: '', handler: _w0931w, lazy: false, middleware: true, method: undefined },
  { route: '/_server', handler: Go, lazy: false, middleware: true, method: undefined },
  { route: '/', handler: rt, lazy: false, middleware: true, method: undefined }
];

function createNitroApp() {
  const config = useRuntimeConfig();
  const hooks = createHooks();
  const captureError = (error, context = {}) => {
    const promise = hooks.callHookParallel("error", error, context).catch((error_) => {
      console.error("Error while capturing another error", error_);
    });
    if (context.event && isEvent(context.event)) {
      const errors = context.event.context.nitro?.errors;
      if (errors) {
        errors.push({ error, context });
      }
      if (context.event.waitUntil) {
        context.event.waitUntil(promise);
      }
    }
  };
  const h3App = createApp({
    debug: destr(false),
    onError: (error, event) => {
      captureError(error, { event, tags: ["request"] });
      return errorHandler(error, event);
    },
    onRequest: async (event) => {
      event.context.nitro = event.context.nitro || { errors: [] };
      const fetchContext = event.node.req?.__unenv__;
      if (fetchContext?._platform) {
        event.context = {
          _platform: fetchContext?._platform,
          // #3335
          ...fetchContext._platform,
          ...event.context
        };
      }
      if (!event.context.waitUntil && fetchContext?.waitUntil) {
        event.context.waitUntil = fetchContext.waitUntil;
      }
      event.fetch = (req, init) => fetchWithEvent(event, req, init, { fetch: localFetch });
      event.$fetch = (req, init) => fetchWithEvent(event, req, init, {
        fetch: $fetch
      });
      event.waitUntil = (promise) => {
        if (!event.context.nitro._waitUntilPromises) {
          event.context.nitro._waitUntilPromises = [];
        }
        event.context.nitro._waitUntilPromises.push(promise);
        if (event.context.waitUntil) {
          event.context.waitUntil(promise);
        }
      };
      event.captureError = (error, context) => {
        captureError(error, { event, ...context });
      };
      await nitroApp$1.hooks.callHook("request", event).catch((error) => {
        captureError(error, { event, tags: ["request"] });
      });
    },
    onBeforeResponse: async (event, response) => {
      await nitroApp$1.hooks.callHook("beforeResponse", event, response).catch((error) => {
        captureError(error, { event, tags: ["request", "response"] });
      });
    },
    onAfterResponse: async (event, response) => {
      await nitroApp$1.hooks.callHook("afterResponse", event, response).catch((error) => {
        captureError(error, { event, tags: ["request", "response"] });
      });
    }
  });
  const router = createRouter$1({
    preemptive: true
  });
  const nodeHandler = toNodeListener(h3App);
  const localCall = (aRequest) => callNodeRequestHandler(
    nodeHandler,
    aRequest
  );
  const localFetch = (input, init) => {
    if (!input.toString().startsWith("/")) {
      return globalThis.fetch(input, init);
    }
    return fetchNodeRequestHandler(
      nodeHandler,
      input,
      init
    ).then((response) => normalizeFetchResponse(response));
  };
  const $fetch = createFetch({
    fetch: localFetch,
    Headers: Headers$1,
    defaults: { baseURL: config.app.baseURL }
  });
  globalThis.$fetch = $fetch;
  h3App.use(createRouteRulesHandler({ localFetch }));
  for (const h of handlers) {
    let handler = h.lazy ? lazyEventHandler(h.handler) : h.handler;
    if (h.middleware || !h.route) {
      const middlewareBase = (config.app.baseURL + (h.route || "/")).replace(
        /\/+/g,
        "/"
      );
      h3App.use(middlewareBase, handler);
    } else {
      const routeRules = getRouteRulesForPath(
        h.route.replace(/:\w+|\*\*/g, "_")
      );
      if (routeRules.cache) {
        handler = cachedEventHandler(handler, {
          group: "nitro/routes",
          ...routeRules.cache
        });
      }
      router.use(h.route, handler, h.method);
    }
  }
  h3App.use(config.app.baseURL, router.handler);
  {
    const _handler = h3App.handler;
    h3App.handler = (event) => {
      const ctx = { event };
      return nitroAsyncContext.callAsync(ctx, () => _handler(event));
    };
  }
  const app = {
    hooks,
    h3App,
    router,
    localCall,
    localFetch,
    captureError
  };
  return app;
}
function runNitroPlugins(nitroApp2) {
  for (const plugin of plugins) {
    try {
      plugin(nitroApp2);
    } catch (error) {
      nitroApp2.captureError(error, { tags: ["plugin"] });
      throw error;
    }
  }
}
const nitroApp$1 = createNitroApp();
function useNitroApp() {
  return nitroApp$1;
}
runNitroPlugins(nitroApp$1);

const nitroApp = useNitroApp();
const localFetch = nitroApp.localFetch;
const closePrerenderer = () => nitroApp.hooks.callHook("close");
trapUnhandledNodeErrors();

export { closePrerenderer, localFetch };
//# sourceMappingURL=index.mjs.map
