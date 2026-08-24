import http from 'node:http';
import https from 'node:https';
import { EventEmitter } from 'node:events';
import { Buffer as Buffer$1 } from 'node:buffer';
import { promises, existsSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { createHash } from 'node:crypto';
import { AsyncLocalStorage } from 'node:async_hooks';
import invariant from 'vinxi/lib/invariant';
import { virtualId, handlerModule, join as join$1 } from 'vinxi/lib/path';
import { pathToFileURL } from 'node:url';
import { sharedConfig, lazy, createComponent, createContext as createContext$1, catchError, ErrorBoundary, onCleanup, createSignal, children, createMemo, getOwner, createRenderEffect, on as on$2, useContext, runWithOwner, untrack, Show, createRoot, startTransition, resetErrorBoundaries, batch } from 'solid-js';
import { renderToString, isServer, getRequestEvent, ssrElement, escape, mergeProps, ssr, renderToStream, createComponent as createComponent$1, ssrHydrationKey, useAssets, NoHydration, Hydration, ssrAttribute, HydrationScript, delegateEvents } from 'solid-js/web';
import { provideRequestEvent } from 'solid-js/web/storage';
import { eventHandler as eventHandler$1, setResponseStatus as setResponseStatus$1, setHeader, appendResponseHeader, getRequestIP, getWebRequest, parseCookies, getResponseStatus, getResponseStatusText, getCookie, setCookie, getResponseHeader as getResponseHeader$1, setResponseHeader, removeResponseHeader, getResponseHeaders, sendRedirect as sendRedirect$1 } from 'vinxi/http';

const suspectProtoRx = /"(?:_|\\u0{2}5[Ff]){2}(?:p|\\u0{2}70)(?:r|\\u0{2}72)(?:o|\\u0{2}6[Ff])(?:t|\\u0{2}74)(?:o|\\u0{2}6[Ff])(?:_|\\u0{2}5[Ff]){2}"\s*:/;
const suspectConstructorRx = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;
const JsonSigRx = /^\s*["[{]|^\s*-?\d{1,16}(\.\d{1,17})?([Ee][+-]?\d+)?\s*$/;
function jsonParseTransform(key, value) {
  if (key === "__proto__" || key === "constructor" && value && typeof value === "object" && "prototype" in value) {
    warnKeyDropped(key);
    return;
  }
  return value;
}
function warnKeyDropped(key) {
  console.warn(`[destr] Dropping "${key}" key to prevent prototype pollution.`);
}
function destr(value, options = {}) {
  if (typeof value !== "string") {
    return value;
  }
  if (value[0] === '"' && value[value.length - 1] === '"' && value.indexOf("\\") === -1) {
    return value.slice(1, -1);
  }
  const _value = value.trim();
  if (_value.length <= 9) {
    switch (_value.toLowerCase()) {
      case "true": {
        return true;
      }
      case "false": {
        return false;
      }
      case "undefined": {
        return void 0;
      }
      case "null": {
        return null;
      }
      case "nan": {
        return Number.NaN;
      }
      case "infinity": {
        return Number.POSITIVE_INFINITY;
      }
      case "-infinity": {
        return Number.NEGATIVE_INFINITY;
      }
    }
  }
  if (!JsonSigRx.test(value)) {
    if (options.strict) {
      throw new SyntaxError("[destr] Invalid JSON");
    }
    return value;
  }
  try {
    if (suspectProtoRx.test(value) || suspectConstructorRx.test(value)) {
      if (options.strict) {
        throw new Error("[destr] Possible prototype pollution");
      }
      return JSON.parse(value, jsonParseTransform);
    }
    return JSON.parse(value);
  } catch (error) {
    if (options.strict) {
      throw error;
    }
    return value;
  }
}

const HASH_RE = /#/g;
const AMPERSAND_RE = /&/g;
const SLASH_RE = /\//g;
const EQUAL_RE = /=/g;
const PLUS_RE = /\+/g;
const ENC_CARET_RE = /%5e/gi;
const ENC_BACKTICK_RE = /%60/gi;
const ENC_PIPE_RE = /%7c/gi;
const ENC_SPACE_RE = /%20/gi;
const ENC_SLASH_RE = /%2f/gi;
function encode(text) {
  return encodeURI("" + text).replace(ENC_PIPE_RE, "|");
}
function encodeQueryValue(input) {
  return encode(typeof input === "string" ? input : JSON.stringify(input)).replace(PLUS_RE, "%2B").replace(ENC_SPACE_RE, "+").replace(HASH_RE, "%23").replace(AMPERSAND_RE, "%26").replace(ENC_BACKTICK_RE, "`").replace(ENC_CARET_RE, "^").replace(SLASH_RE, "%2F");
}
function encodeQueryKey(text) {
  return encodeQueryValue(text).replace(EQUAL_RE, "%3D");
}
function decode(text = "") {
  try {
    return decodeURIComponent("" + text);
  } catch {
    return "" + text;
  }
}
function decodePath(text) {
  return decode(text.replace(ENC_SLASH_RE, "%252F"));
}
function decodeQueryKey(text) {
  return decode(text.replace(PLUS_RE, " "));
}
function decodeQueryValue(text) {
  return decode(text.replace(PLUS_RE, " "));
}

function parseQuery(parametersString = "") {
  const object = /* @__PURE__ */ Object.create(null);
  if (parametersString[0] === "?") {
    parametersString = parametersString.slice(1);
  }
  for (const parameter of parametersString.split("&")) {
    const s = parameter.match(/([^=]+)=?(.*)/) || [];
    if (s.length < 2) {
      continue;
    }
    const key = decodeQueryKey(s[1]);
    if (key === "__proto__" || key === "constructor") {
      continue;
    }
    const value = decodeQueryValue(s[2] || "");
    if (object[key] === void 0) {
      object[key] = value;
    } else if (Array.isArray(object[key])) {
      object[key].push(value);
    } else {
      object[key] = [object[key], value];
    }
  }
  return object;
}
function encodeQueryItem(key, value) {
  if (typeof value === "number" || typeof value === "boolean") {
    value = String(value);
  }
  if (!value) {
    return encodeQueryKey(key);
  }
  if (Array.isArray(value)) {
    return value.map(
      (_value) => `${encodeQueryKey(key)}=${encodeQueryValue(_value)}`
    ).join("&");
  }
  return `${encodeQueryKey(key)}=${encodeQueryValue(value)}`;
}
function stringifyQuery(query) {
  return Object.keys(query).filter((k) => query[k] !== void 0).map((k) => encodeQueryItem(k, query[k])).filter(Boolean).join("&");
}

const PROTOCOL_STRICT_REGEX = /^[\s\w\0+.-]{2,}:([/\\]{1,2})/;
const PROTOCOL_REGEX = /^[\s\w\0+.-]{2,}:([/\\]{2})?/;
const PROTOCOL_RELATIVE_REGEX = /^([/\\]\s*){2,}[^/\\]/;
const JOIN_LEADING_SLASH_RE = /^\.?\//;
function hasProtocol(inputString, opts = {}) {
  if (typeof opts === "boolean") {
    opts = { acceptRelative: opts };
  }
  if (opts.strict) {
    return PROTOCOL_STRICT_REGEX.test(inputString);
  }
  return PROTOCOL_REGEX.test(inputString) || (opts.acceptRelative ? PROTOCOL_RELATIVE_REGEX.test(inputString) : false);
}
function hasTrailingSlash(input = "", respectQueryAndFragment) {
  {
    return input.endsWith("/");
  }
}
function withoutTrailingSlash(input = "", respectQueryAndFragment) {
  {
    return (hasTrailingSlash(input) ? input.slice(0, -1) : input) || "/";
  }
}
function withTrailingSlash(input = "", respectQueryAndFragment) {
  {
    return input.endsWith("/") ? input : input + "/";
  }
}
function hasLeadingSlash(input = "") {
  return input.startsWith("/");
}
function withLeadingSlash(input = "") {
  return hasLeadingSlash(input) ? input : "/" + input;
}
function withBase(input, base) {
  if (isEmptyURL(base) || hasProtocol(input)) {
    return input;
  }
  const _base = withoutTrailingSlash(base);
  if (input.startsWith(_base)) {
    const nextChar = input[_base.length];
    if (!nextChar || nextChar === "/" || nextChar === "?") {
      return input;
    }
  }
  return joinURL(_base, input);
}
function withoutBase(input, base) {
  if (isEmptyURL(base)) {
    return input;
  }
  const _base = withoutTrailingSlash(base);
  if (!input.startsWith(_base)) {
    return input;
  }
  const nextChar = input[_base.length];
  if (nextChar && nextChar !== "/" && nextChar !== "?") {
    return input;
  }
  const trimmed = input.slice(_base.length).replace(/^\/+/, "");
  return "/" + trimmed;
}
function withQuery(input, query) {
  const parsed = parseURL(input);
  const mergedQuery = { ...parseQuery(parsed.search), ...query };
  parsed.search = stringifyQuery(mergedQuery);
  return stringifyParsedURL(parsed);
}
function getQuery(input) {
  return parseQuery(parseURL(input).search);
}
function isEmptyURL(url) {
  return !url || url === "/";
}
function isNonEmptyURL(url) {
  return url && url !== "/";
}
function joinURL(base, ...input) {
  let url = base || "";
  for (const segment of input.filter((url2) => isNonEmptyURL(url2))) {
    if (url) {
      const _segment = segment.replace(JOIN_LEADING_SLASH_RE, "");
      url = withTrailingSlash(url) + _segment;
    } else {
      url = segment;
    }
  }
  return url;
}

const protocolRelative = Symbol.for("ufo:protocolRelative");
function parseURL(input = "", defaultProto) {
  const _specialProtoMatch = input.match(
    /^[\s\0]*(blob:|data:|javascript:|vbscript:)(.*)/i
  );
  if (_specialProtoMatch) {
    const [, _proto, _pathname = ""] = _specialProtoMatch;
    return {
      protocol: _proto.toLowerCase(),
      pathname: _pathname,
      href: _proto + _pathname,
      auth: "",
      host: "",
      search: "",
      hash: ""
    };
  }
  if (!hasProtocol(input, { acceptRelative: true })) {
    return parsePath(input);
  }
  const [, protocol = "", auth, hostAndPath = ""] = input.replace(/\\/g, "/").match(/^[\s\0]*([\w+.-]{2,}:)?\/\/([^/@]+@)?(.*)/) || [];
  let [, host = "", path = ""] = hostAndPath.match(/([^#/?]*)(.*)?/) || [];
  if (protocol === "file:") {
    path = path.replace(/\/(?=[A-Za-z]:)/, "");
  }
  const { pathname, search, hash } = parsePath(path);
  return {
    protocol: protocol.toLowerCase(),
    auth: auth ? auth.slice(0, Math.max(0, auth.length - 1)) : "",
    host,
    pathname,
    search,
    hash,
    [protocolRelative]: !protocol
  };
}
function parsePath(input = "") {
  const [pathname = "", search = "", hash = ""] = (input.match(/([^#?]*)(\?[^#]*)?(#.*)?/) || []).splice(1);
  return {
    pathname,
    search,
    hash
  };
}
function stringifyParsedURL(parsed) {
  const pathname = parsed.pathname || "";
  const search = parsed.search ? (parsed.search.startsWith("?") ? "" : "?") + parsed.search : "";
  const hash = parsed.hash || "";
  const auth = parsed.auth ? parsed.auth + "@" : "";
  const host = parsed.host || "";
  const proto = parsed.protocol || parsed[protocolRelative] ? (parsed.protocol || "") + "//" : "";
  return proto + auth + host + pathname + search + hash;
}

const NODE_TYPES = {
  NORMAL: 0,
  WILDCARD: 1,
  PLACEHOLDER: 2
};

function createRouter$1(options = {}) {
  const ctx = {
    options,
    rootNode: createRadixNode(),
    staticRoutesMap: {}
  };
  const normalizeTrailingSlash = (p) => options.strictTrailingSlash ? p : p.replace(/\/$/, "") || "/";
  if (options.routes) {
    for (const path in options.routes) {
      insert(ctx, normalizeTrailingSlash(path), options.routes[path]);
    }
  }
  return {
    ctx,
    lookup: (path) => lookup(ctx, normalizeTrailingSlash(path)),
    insert: (path, data) => insert(ctx, normalizeTrailingSlash(path), data),
    remove: (path) => remove(ctx, normalizeTrailingSlash(path))
  };
}
function lookup(ctx, path) {
  const staticPathNode = ctx.staticRoutesMap[path];
  if (staticPathNode) {
    return staticPathNode.data;
  }
  const sections = path.split("/");
  const params = {};
  let paramsFound = false;
  let wildcardNode = null;
  let node = ctx.rootNode;
  let wildCardParam = null;
  for (let i = 0; i < sections.length; i++) {
    const section = sections[i];
    if (node.wildcardChildNode !== null) {
      wildcardNode = node.wildcardChildNode;
      wildCardParam = sections.slice(i).join("/");
    }
    const nextNode = node.children.get(section);
    if (nextNode === void 0) {
      if (node && node.placeholderChildren.length > 1) {
        const remaining = sections.length - i;
        node = node.placeholderChildren.find((c) => c.maxDepth === remaining) || null;
      } else {
        node = node.placeholderChildren[0] || null;
      }
      if (!node) {
        break;
      }
      if (node.paramName) {
        params[node.paramName] = section;
      }
      paramsFound = true;
    } else {
      node = nextNode;
    }
  }
  if ((node === null || node.data === null) && wildcardNode !== null) {
    node = wildcardNode;
    params[node.paramName || "_"] = wildCardParam;
    paramsFound = true;
  }
  if (!node) {
    return null;
  }
  if (paramsFound) {
    return {
      ...node.data,
      params: paramsFound ? params : void 0
    };
  }
  return node.data;
}
function insert(ctx, path, data) {
  let isStaticRoute = true;
  const sections = path.split("/");
  let node = ctx.rootNode;
  let _unnamedPlaceholderCtr = 0;
  const matchedNodes = [node];
  for (const section of sections) {
    let childNode;
    if (childNode = node.children.get(section)) {
      node = childNode;
    } else {
      const type = getNodeType(section);
      childNode = createRadixNode({ type, parent: node });
      node.children.set(section, childNode);
      if (type === NODE_TYPES.PLACEHOLDER) {
        childNode.paramName = section === "*" ? `_${_unnamedPlaceholderCtr++}` : section.slice(1);
        node.placeholderChildren.push(childNode);
        isStaticRoute = false;
      } else if (type === NODE_TYPES.WILDCARD) {
        node.wildcardChildNode = childNode;
        childNode.paramName = section.slice(
          3
          /* "**:" */
        ) || "_";
        isStaticRoute = false;
      }
      matchedNodes.push(childNode);
      node = childNode;
    }
  }
  for (const [depth, node2] of matchedNodes.entries()) {
    node2.maxDepth = Math.max(matchedNodes.length - depth, node2.maxDepth || 0);
  }
  node.data = data;
  if (isStaticRoute === true) {
    ctx.staticRoutesMap[path] = node;
  }
  return node;
}
function remove(ctx, path) {
  let success = false;
  const sections = path.split("/");
  let node = ctx.rootNode;
  for (const section of sections) {
    node = node.children.get(section);
    if (!node) {
      return success;
    }
  }
  if (node.data) {
    const lastSection = sections.at(-1) || "";
    node.data = null;
    if (Object.keys(node.children).length === 0 && node.parent) {
      node.parent.children.delete(lastSection);
      node.parent.wildcardChildNode = null;
      node.parent.placeholderChildren = [];
    }
    success = true;
  }
  return success;
}
function createRadixNode(options = {}) {
  return {
    type: options.type || NODE_TYPES.NORMAL,
    maxDepth: 0,
    parent: options.parent || null,
    children: /* @__PURE__ */ new Map(),
    data: options.data || null,
    paramName: options.paramName || null,
    wildcardChildNode: null,
    placeholderChildren: []
  };
}
function getNodeType(str) {
  if (str.startsWith("**")) {
    return NODE_TYPES.WILDCARD;
  }
  if (str[0] === ":" || str === "*") {
    return NODE_TYPES.PLACEHOLDER;
  }
  return NODE_TYPES.NORMAL;
}

function toRouteMatcher(router) {
  const table = _routerNodeToTable("", router.ctx.rootNode);
  return _createMatcher(table, router.ctx.options.strictTrailingSlash);
}
function _createMatcher(table, strictTrailingSlash) {
  return {
    ctx: { table },
    matchAll: (path) => _matchRoutes(path, table, strictTrailingSlash)
  };
}
function _createRouteTable() {
  return {
    static: /* @__PURE__ */ new Map(),
    wildcard: /* @__PURE__ */ new Map(),
    dynamic: /* @__PURE__ */ new Map()
  };
}
function _matchRoutes(path, table, strictTrailingSlash) {
  if (strictTrailingSlash !== true && path.endsWith("/")) {
    path = path.slice(0, -1) || "/";
  }
  const matches = [];
  for (const [key, value] of _sortRoutesMap(table.wildcard)) {
    if (path === key || path.startsWith(key + "/")) {
      matches.push(value);
    }
  }
  for (const [key, value] of _sortRoutesMap(table.dynamic)) {
    if (path.startsWith(key + "/")) {
      const subPath = "/" + path.slice(key.length).split("/").splice(2).join("/");
      matches.push(..._matchRoutes(subPath, value));
    }
  }
  const staticMatch = table.static.get(path);
  if (staticMatch) {
    matches.push(staticMatch);
  }
  return matches.filter(Boolean);
}
function _sortRoutesMap(m) {
  return [...m.entries()].sort((a, b) => a[0].length - b[0].length);
}
function _routerNodeToTable(initialPath, initialNode) {
  const table = _createRouteTable();
  function _addNode(path, node) {
    if (path) {
      if (node.type === NODE_TYPES.NORMAL && !(path.includes("*") || path.includes(":"))) {
        if (node.data) {
          table.static.set(path, node.data);
        }
      } else if (node.type === NODE_TYPES.WILDCARD) {
        table.wildcard.set(path.replace("/**", ""), node.data);
      } else if (node.type === NODE_TYPES.PLACEHOLDER) {
        const subTable = _routerNodeToTable("", node);
        if (node.data) {
          subTable.static.set("/", node.data);
        }
        table.dynamic.set(path.replace(/\/\*|\/:\w+/, ""), subTable);
        return;
      }
    }
    for (const [childPath, child] of node.children.entries()) {
      _addNode(`${path}/${childPath}`.replace("//", "/"), child);
    }
  }
  _addNode(initialPath, initialNode);
  return table;
}

function isPlainObject(value) {
  if (value === null || typeof value !== "object") {
    return false;
  }
  const prototype = Object.getPrototypeOf(value);
  if (prototype !== null && prototype !== Object.prototype && Object.getPrototypeOf(prototype) !== null) {
    return false;
  }
  if (Symbol.iterator in value) {
    return false;
  }
  if (Symbol.toStringTag in value) {
    return Object.prototype.toString.call(value) === "[object Module]";
  }
  return true;
}

function _defu(baseObject, defaults, namespace = ".", merger) {
  if (!isPlainObject(defaults)) {
    return _defu(baseObject, {}, namespace, merger);
  }
  const object = { ...defaults };
  for (const key of Object.keys(baseObject)) {
    if (key === "__proto__" || key === "constructor") {
      continue;
    }
    const value = baseObject[key];
    if (value === null || value === void 0) {
      continue;
    }
    if (merger && merger(object, key, value, namespace)) {
      continue;
    }
    if (Array.isArray(value) && Array.isArray(object[key])) {
      object[key] = [...value, ...object[key]];
    } else if (isPlainObject(value) && isPlainObject(object[key])) {
      object[key] = _defu(
        value,
        object[key],
        (namespace ? `${namespace}.` : "") + key.toString(),
        merger
      );
    } else {
      object[key] = value;
    }
  }
  return object;
}
function createDefu(merger) {
  return (...arguments_) => (
    // eslint-disable-next-line unicorn/no-array-reduce
    arguments_.reduce((p, c) => _defu(p, c, "", merger), {})
  );
}
const defu = createDefu();
const defuFn = createDefu((object, key, currentValue) => {
  if (object[key] !== void 0 && typeof currentValue === "function") {
    object[key] = currentValue(object[key]);
    return true;
  }
});

function o(n){throw new Error(`${n} is not implemented yet!`)}let i$1 = class i extends EventEmitter{__unenv__={};readableEncoding=null;readableEnded=true;readableFlowing=false;readableHighWaterMark=0;readableLength=0;readableObjectMode=false;readableAborted=false;readableDidRead=false;closed=false;errored=null;readable=false;destroyed=false;static from(e,t){return new i(t)}constructor(e){super();}_read(e){}read(e){}setEncoding(e){return this}pause(){return this}resume(){return this}isPaused(){return  true}unpipe(e){return this}unshift(e,t){}wrap(e){return this}push(e,t){return  false}_destroy(e,t){this.removeAllListeners();}destroy(e){return this.destroyed=true,this._destroy(e),this}pipe(e,t){return {}}compose(e,t){throw new Error("Method not implemented.")}[Symbol.asyncDispose](){return this.destroy(),Promise.resolve()}async*[Symbol.asyncIterator](){throw o("Readable.asyncIterator")}iterator(e){throw o("Readable.iterator")}map(e,t){throw o("Readable.map")}filter(e,t){throw o("Readable.filter")}forEach(e,t){throw o("Readable.forEach")}reduce(e,t,r){throw o("Readable.reduce")}find(e,t){throw o("Readable.find")}findIndex(e,t){throw o("Readable.findIndex")}some(e,t){throw o("Readable.some")}toArray(e){throw o("Readable.toArray")}every(e,t){throw o("Readable.every")}flatMap(e,t){throw o("Readable.flatMap")}drop(e,t){throw o("Readable.drop")}take(e,t){throw o("Readable.take")}asIndexedPairs(e){throw o("Readable.asIndexedPairs")}};let l$1 = class l extends EventEmitter{__unenv__={};writable=true;writableEnded=false;writableFinished=false;writableHighWaterMark=0;writableLength=0;writableObjectMode=false;writableCorked=0;closed=false;errored=null;writableNeedDrain=false;writableAborted=false;destroyed=false;_data;_encoding="utf8";constructor(e){super();}pipe(e,t){return {}}_write(e,t,r){if(this.writableEnded){r&&r();return}if(this._data===void 0)this._data=e;else {const s=typeof this._data=="string"?Buffer$1.from(this._data,this._encoding||t||"utf8"):this._data,a=typeof e=="string"?Buffer$1.from(e,t||this._encoding||"utf8"):e;this._data=Buffer$1.concat([s,a]);}this._encoding=t,r&&r();}_writev(e,t){}_destroy(e,t){}_final(e){}write(e,t,r){const s=typeof t=="string"?this._encoding:"utf8",a=typeof t=="function"?t:typeof r=="function"?r:void 0;return this._write(e,s,a),true}setDefaultEncoding(e){return this}end(e,t,r){const s=typeof e=="function"?e:typeof t=="function"?t:typeof r=="function"?r:void 0;if(this.writableEnded)return s&&s(),this;const a=e===s?void 0:e;if(a){const u=t===s?void 0:t;this.write(a,u);}return this.writableEnded=true,this.writableFinished=true,this.emit("close"),this.emit("finish"),s&&s(),this}cork(){}uncork(){}destroy(e){return this.destroyed=true,delete this._data,this.removeAllListeners(),this}compose(e,t){throw new Error("Method not implemented.")}[Symbol.asyncDispose](){return Promise.resolve()}};const c=class{allowHalfOpen=true;_destroy;constructor(e=new i$1,t=new l$1){Object.assign(this,e),Object.assign(this,t),this._destroy=m$1(e._destroy,t._destroy);}};function _$1(){return Object.assign(c.prototype,i$1.prototype),Object.assign(c.prototype,l$1.prototype),c}function m$1(...n){return function(...e){for(const t of n)t(...e);}}const g=_$1();let A$1 = class A extends g{__unenv__={};bufferSize=0;bytesRead=0;bytesWritten=0;connecting=false;destroyed=false;pending=false;localAddress="";localPort=0;remoteAddress="";remoteFamily="";remotePort=0;autoSelectFamilyAttemptedAddresses=[];readyState="readOnly";constructor(e){super();}write(e,t,r){return  false}connect(e,t,r){return this}end(e,t,r){return this}setEncoding(e){return this}pause(){return this}resume(){return this}setTimeout(e,t){return this}setNoDelay(e){return this}setKeepAlive(e,t){return this}address(){return {}}unref(){return this}ref(){return this}destroySoon(){this.destroy();}resetAndDestroy(){const e=new Error("ERR_SOCKET_CLOSED");return e.code="ERR_SOCKET_CLOSED",this.destroy(e),this}};let y$1 = class y extends i$1{aborted=false;httpVersion="1.1";httpVersionMajor=1;httpVersionMinor=1;complete=true;connection;socket;headers={};trailers={};method="GET";url="/";statusCode=200;statusMessage="";closed=false;errored=null;readable=false;constructor(e){super(),this.socket=this.connection=e||new A$1;}get rawHeaders(){const e=this.headers,t=[];for(const r in e)if(Array.isArray(e[r]))for(const s of e[r])t.push(r,s);else t.push(r,e[r]);return t}get rawTrailers(){return []}setTimeout(e,t){return this}get headersDistinct(){return p$1(this.headers)}get trailersDistinct(){return p$1(this.trailers)}};function p$1(n){const e={};for(const[t,r]of Object.entries(n))t&&(e[t]=(Array.isArray(r)?r:[r]).filter(Boolean));return e}let w$1 = class w extends l$1{statusCode=200;statusMessage="";upgrading=false;chunkedEncoding=false;shouldKeepAlive=false;useChunkedEncodingByDefault=false;sendDate=false;finished=false;headersSent=false;strictContentLength=false;connection=null;socket=null;req;_headers={};constructor(e){super(),this.req=e;}assignSocket(e){e._httpMessage=this,this.socket=e,this.connection=e,this.emit("socket",e),this._flush();}_flush(){this.flushHeaders();}detachSocket(e){}writeContinue(e){}writeHead(e,t,r){e&&(this.statusCode=e),typeof t=="string"&&(this.statusMessage=t,t=void 0);const s=r||t;if(s&&!Array.isArray(s))for(const a in s)this.setHeader(a,s[a]);return this.headersSent=true,this}writeProcessing(){}setTimeout(e,t){return this}appendHeader(e,t){e=e.toLowerCase();const r=this._headers[e],s=[...Array.isArray(r)?r:[r],...Array.isArray(t)?t:[t]].filter(Boolean);return this._headers[e]=s.length>1?s:s[0],this}setHeader(e,t){return this._headers[e.toLowerCase()]=t,this}setHeaders(e){for(const[t,r]of Object.entries(e))this.setHeader(t,r);return this}getHeader(e){return this._headers[e.toLowerCase()]}getHeaders(){return this._headers}getHeaderNames(){return Object.keys(this._headers)}hasHeader(e){return e.toLowerCase()in this._headers}removeHeader(e){delete this._headers[e.toLowerCase()];}addTrailers(e){}flushHeaders(){}writeEarlyHints(e,t){typeof t=="function"&&t();}};const E=(()=>{const n=function(){};return n.prototype=Object.create(null),n})();function R$1(n={}){const e=new E,t=Array.isArray(n)||H$2(n)?n:Object.entries(n);for(const[r,s]of t)if(s){if(e[r]===void 0){e[r]=s;continue}e[r]=[...Array.isArray(e[r])?e[r]:[e[r]],...Array.isArray(s)?s:[s]];}return e}function H$2(n){return typeof n?.entries=="function"}function v$1(n={}){if(n instanceof Headers)return n;const e=new Headers;for(const[t,r]of Object.entries(n))if(r!==void 0){if(Array.isArray(r)){for(const s of r)e.append(t,String(s));continue}e.set(t,String(r));}return e}const S$1=new Set([101,204,205,304]);async function b(n,e){const t=new y$1,r=new w$1(t);t.url=e.url?.toString()||"/";let s;if(!t.url.startsWith("/")){const d=new URL(t.url);s=d.host,t.url=d.pathname+d.search+d.hash;}t.method=e.method||"GET",t.headers=R$1(e.headers||{}),t.headers.host||(t.headers.host=e.host||s||"localhost"),t.connection.encrypted=t.connection.encrypted||e.protocol==="https",t.body=e.body||null,t.__unenv__=e.context,await n(t,r);let a=r._data;(S$1.has(r.statusCode)||t.method.toUpperCase()==="HEAD")&&(a=null,delete r._headers["content-length"]);const u={status:r.statusCode,statusText:r.statusMessage,headers:r._headers,body:a};return t.destroy(),r.destroy(),u}async function C$1(n,e,t={}){try{const r=await b(n,{url:e,...t});return new Response(r.body,{status:r.status,statusText:r.statusText,headers:v$1(r.headers)})}catch(r){return new Response(r.toString(),{status:Number.parseInt(r.statusCode||r.code)||500,statusText:r.statusText})}}

function hasProp(obj, prop) {
  try {
    return prop in obj;
  } catch {
    return false;
  }
}

class H3Error extends Error {
  static __h3_error__ = true;
  statusCode = 500;
  fatal = false;
  unhandled = false;
  statusMessage;
  data;
  cause;
  constructor(message, opts = {}) {
    super(message, opts);
    if (opts.cause && !this.cause) {
      this.cause = opts.cause;
    }
  }
  toJSON() {
    const obj = {
      message: this.message,
      statusCode: sanitizeStatusCode(this.statusCode, 500)
    };
    if (this.statusMessage) {
      obj.statusMessage = sanitizeStatusMessage(this.statusMessage);
    }
    if (this.data !== void 0) {
      obj.data = this.data;
    }
    return obj;
  }
}
function createError$1(input) {
  if (typeof input === "string") {
    return new H3Error(input);
  }
  if (isError(input)) {
    return input;
  }
  const err = new H3Error(input.message ?? input.statusMessage ?? "", {
    cause: input.cause || input
  });
  if (hasProp(input, "stack")) {
    try {
      Object.defineProperty(err, "stack", {
        get() {
          return input.stack;
        }
      });
    } catch {
      try {
        err.stack = input.stack;
      } catch {
      }
    }
  }
  if (input.data) {
    err.data = input.data;
  }
  if (input.statusCode) {
    err.statusCode = sanitizeStatusCode(input.statusCode, err.statusCode);
  } else if (input.status) {
    err.statusCode = sanitizeStatusCode(input.status, err.statusCode);
  }
  if (input.statusMessage) {
    err.statusMessage = input.statusMessage;
  } else if (input.statusText) {
    err.statusMessage = input.statusText;
  }
  if (err.statusMessage) {
    const originalMessage = err.statusMessage;
    const sanitizedMessage = sanitizeStatusMessage(err.statusMessage);
    if (sanitizedMessage !== originalMessage) {
      console.warn(
        "[h3] Please prefer using `message` for longer error messages instead of `statusMessage`. In the future, `statusMessage` will be sanitized by default."
      );
    }
  }
  if (input.fatal !== void 0) {
    err.fatal = input.fatal;
  }
  if (input.unhandled !== void 0) {
    err.unhandled = input.unhandled;
  }
  return err;
}
function sendError(event, error, debug) {
  if (event.handled) {
    return;
  }
  const h3Error = isError(error) ? error : createError$1(error);
  const responseBody = {
    statusCode: h3Error.statusCode,
    statusMessage: h3Error.statusMessage,
    stack: [],
    data: h3Error.data
  };
  if (debug) {
    responseBody.stack = (h3Error.stack || "").split("\n").map((l) => l.trim());
  }
  if (event.handled) {
    return;
  }
  const _code = Number.parseInt(h3Error.statusCode);
  setResponseStatus(event, _code, h3Error.statusMessage);
  event.node.res.setHeader("content-type", MIMES.json);
  event.node.res.end(JSON.stringify(responseBody, void 0, 2));
}
function isError(input) {
  return input?.constructor?.__h3_error__ === true;
}
function isMethod(event, expected, allowHead) {
  if (typeof expected === "string") {
    if (event.method === expected) {
      return true;
    }
  } else if (expected.includes(event.method)) {
    return true;
  }
  return false;
}
function assertMethod(event, expected, allowHead) {
  if (!isMethod(event, expected)) {
    throw createError$1({
      statusCode: 405,
      statusMessage: "HTTP method is not allowed."
    });
  }
}
function getRequestHeaders(event) {
  const _headers = {};
  for (const key in event.node.req.headers) {
    const val = event.node.req.headers[key];
    _headers[key] = Array.isArray(val) ? val.filter(Boolean).join(", ") : val;
  }
  return _headers;
}
function getRequestHost(event, opts = {}) {
  if (opts.xForwardedHost) {
    const _header = event.node.req.headers["x-forwarded-host"];
    const xForwardedHost = (_header || "").split(",").shift()?.trim();
    if (xForwardedHost) {
      return xForwardedHost;
    }
  }
  return event.node.req.headers.host || "localhost";
}
function getRequestProtocol(event, opts = {}) {
  if (opts.xForwardedProto !== false && event.node.req.headers["x-forwarded-proto"] === "https") {
    return "https";
  }
  return event.node.req.connection?.encrypted ? "https" : "http";
}
function getRequestURL(event, opts = {}) {
  const host = getRequestHost(event, opts);
  const protocol = getRequestProtocol(event, opts);
  const path = (event.node.req.originalUrl || event.path).replace(
    /^[/\\]+/g,
    "/"
  );
  return new URL(path, `${protocol}://${host}`);
}

const RawBodySymbol = Symbol.for("h3RawBody");
const PayloadMethods$1 = ["PATCH", "POST", "PUT", "DELETE"];
function readRawBody(event, encoding = "utf8") {
  assertMethod(event, PayloadMethods$1);
  const _rawBody = event._requestBody || event.web?.request?.body || event.node.req[RawBodySymbol] || event.node.req.rawBody || event.node.req.body;
  if (_rawBody) {
    const promise2 = Promise.resolve(_rawBody).then((_resolved) => {
      if (Buffer.isBuffer(_resolved)) {
        return _resolved;
      }
      if (typeof _resolved.pipeTo === "function") {
        return new Promise((resolve, reject) => {
          const chunks = [];
          _resolved.pipeTo(
            new WritableStream({
              write(chunk) {
                chunks.push(chunk);
              },
              close() {
                resolve(Buffer.concat(chunks));
              },
              abort(reason) {
                reject(reason);
              }
            })
          ).catch(reject);
        });
      } else if (typeof _resolved.pipe === "function") {
        return new Promise((resolve, reject) => {
          const chunks = [];
          _resolved.on("data", (chunk) => {
            chunks.push(chunk);
          }).on("end", () => {
            resolve(Buffer.concat(chunks));
          }).on("error", reject);
        });
      }
      if (_resolved.constructor === Object) {
        return Buffer.from(JSON.stringify(_resolved));
      }
      if (_resolved instanceof URLSearchParams) {
        return Buffer.from(_resolved.toString());
      }
      if (_resolved instanceof FormData) {
        return new Response(_resolved).bytes().then((uint8arr) => Buffer.from(uint8arr));
      }
      return Buffer.from(_resolved);
    });
    return encoding ? promise2.then((buff) => buff.toString(encoding)) : promise2;
  }
  if (!Number.parseInt(event.node.req.headers["content-length"] || "") && !/\bchunked\b/i.test(
    String(event.node.req.headers["transfer-encoding"] ?? "")
  )) {
    return Promise.resolve(void 0);
  }
  const promise = event.node.req[RawBodySymbol] = new Promise(
    (resolve, reject) => {
      const bodyData = [];
      event.node.req.on("error", (err) => {
        reject(err);
      }).on("data", (chunk) => {
        bodyData.push(chunk);
      }).on("end", () => {
        resolve(Buffer.concat(bodyData));
      });
    }
  );
  const result = encoding ? promise.then((buff) => buff.toString(encoding)) : promise;
  return result;
}
function getRequestWebStream(event) {
  if (!PayloadMethods$1.includes(event.method)) {
    return;
  }
  const bodyStream = event.web?.request?.body || event._requestBody;
  if (bodyStream) {
    return bodyStream;
  }
  const _hasRawBody = RawBodySymbol in event.node.req || "rawBody" in event.node.req || "body" in event.node.req || "__unenv__" in event.node.req;
  if (_hasRawBody) {
    return new ReadableStream({
      async start(controller) {
        const _rawBody = await readRawBody(event, false);
        if (_rawBody) {
          controller.enqueue(_rawBody);
        }
        controller.close();
      }
    });
  }
  return new ReadableStream({
    start: (controller) => {
      event.node.req.on("data", (chunk) => {
        controller.enqueue(chunk);
      });
      event.node.req.on("end", () => {
        controller.close();
      });
      event.node.req.on("error", (err) => {
        controller.error(err);
      });
    }
  });
}

function handleCacheHeaders(event, opts) {
  const cacheControls = ["public", ...opts.cacheControls || []];
  let cacheMatched = false;
  if (opts.maxAge !== void 0) {
    cacheControls.push(`max-age=${+opts.maxAge}`, `s-maxage=${+opts.maxAge}`);
  }
  if (opts.modifiedTime) {
    const modifiedTime = new Date(opts.modifiedTime);
    const ifModifiedSince = event.node.req.headers["if-modified-since"];
    event.node.res.setHeader("last-modified", modifiedTime.toUTCString());
    if (ifModifiedSince && new Date(ifModifiedSince) >= modifiedTime) {
      cacheMatched = true;
    }
  }
  if (opts.etag) {
    event.node.res.setHeader("etag", opts.etag);
    const ifNonMatch = event.node.req.headers["if-none-match"];
    if (ifNonMatch === opts.etag) {
      cacheMatched = true;
    }
  }
  event.node.res.setHeader("cache-control", cacheControls.join(", "));
  if (cacheMatched) {
    event.node.res.statusCode = 304;
    if (!event.handled) {
      event.node.res.end();
    }
    return true;
  }
  return false;
}

const MIMES = {
  html: "text/html",
  json: "application/json"
};

const DISALLOWED_STATUS_CHARS = /[^\u0009\u0020-\u007E]/g;
function sanitizeStatusMessage(statusMessage = "") {
  return statusMessage.replace(DISALLOWED_STATUS_CHARS, "");
}
function sanitizeStatusCode(statusCode, defaultStatusCode = 200) {
  if (!statusCode) {
    return defaultStatusCode;
  }
  if (typeof statusCode === "string") {
    statusCode = Number.parseInt(statusCode, 10);
  }
  if (statusCode < 100 || statusCode > 999) {
    return defaultStatusCode;
  }
  return statusCode;
}
function splitCookiesString(cookiesString) {
  if (Array.isArray(cookiesString)) {
    return cookiesString.flatMap((c) => splitCookiesString(c));
  }
  if (typeof cookiesString !== "string") {
    return [];
  }
  const cookiesStrings = [];
  let pos = 0;
  let start;
  let ch;
  let lastComma;
  let nextStart;
  let cookiesSeparatorFound;
  const skipWhitespace = () => {
    while (pos < cookiesString.length && /\s/.test(cookiesString.charAt(pos))) {
      pos += 1;
    }
    return pos < cookiesString.length;
  };
  const notSpecialChar = () => {
    ch = cookiesString.charAt(pos);
    return ch !== "=" && ch !== ";" && ch !== ",";
  };
  while (pos < cookiesString.length) {
    start = pos;
    cookiesSeparatorFound = false;
    while (skipWhitespace()) {
      ch = cookiesString.charAt(pos);
      if (ch === ",") {
        lastComma = pos;
        pos += 1;
        skipWhitespace();
        nextStart = pos;
        while (pos < cookiesString.length && notSpecialChar()) {
          pos += 1;
        }
        if (pos < cookiesString.length && cookiesString.charAt(pos) === "=") {
          cookiesSeparatorFound = true;
          pos = nextStart;
          cookiesStrings.push(cookiesString.slice(start, lastComma));
          start = pos;
        } else {
          pos = lastComma + 1;
        }
      } else {
        pos += 1;
      }
    }
    if (!cookiesSeparatorFound || pos >= cookiesString.length) {
      cookiesStrings.push(cookiesString.slice(start));
    }
  }
  return cookiesStrings;
}

const defer = typeof setImmediate === "undefined" ? (fn) => fn() : setImmediate;
function send(event, data, type) {
  if (type) {
    defaultContentType(event, type);
  }
  return new Promise((resolve) => {
    defer(() => {
      if (!event.handled) {
        event.node.res.end(data);
      }
      resolve();
    });
  });
}
function sendNoContent(event, code) {
  if (event.handled) {
    return;
  }
  if (!code && event.node.res.statusCode !== 200) {
    code = event.node.res.statusCode;
  }
  const _code = sanitizeStatusCode(code, 204);
  if (_code === 204) {
    event.node.res.removeHeader("content-length");
  }
  event.node.res.writeHead(_code);
  event.node.res.end();
}
function setResponseStatus(event, code, text) {
  if (code) {
    event.node.res.statusCode = sanitizeStatusCode(
      code,
      event.node.res.statusCode
    );
  }
  if (text) {
    event.node.res.statusMessage = sanitizeStatusMessage(text);
  }
}
function defaultContentType(event, type) {
  if (type && event.node.res.statusCode !== 304 && !event.node.res.getHeader("content-type")) {
    event.node.res.setHeader("content-type", type);
  }
}
function sendRedirect(event, location, code = 302) {
  event.node.res.statusCode = sanitizeStatusCode(
    code,
    event.node.res.statusCode
  );
  event.node.res.setHeader("location", location);
  const encodedLoc = location.replace(/"/g, "%22");
  const html = `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0; url=${encodedLoc}"></head></html>`;
  return send(event, html, MIMES.html);
}
function getResponseHeader(event, name) {
  return event.node.res.getHeader(name);
}
function setResponseHeaders(event, headers) {
  for (const [name, value] of Object.entries(headers)) {
    event.node.res.setHeader(
      name,
      value
    );
  }
}
const setHeaders = setResponseHeaders;
function isStream(data) {
  if (!data || typeof data !== "object") {
    return false;
  }
  if (typeof data.pipe === "function") {
    if (typeof data._read === "function") {
      return true;
    }
    if (typeof data.abort === "function") {
      return true;
    }
  }
  if (typeof data.pipeTo === "function") {
    return true;
  }
  return false;
}
function isWebResponse(data) {
  return typeof Response !== "undefined" && data instanceof Response;
}
function sendStream(event, stream) {
  if (!stream || typeof stream !== "object") {
    throw new Error("[h3] Invalid stream provided.");
  }
  event.node.res._data = stream;
  if (!event.node.res.socket) {
    event._handled = true;
    return Promise.resolve();
  }
  if (hasProp(stream, "pipeTo") && typeof stream.pipeTo === "function") {
    return stream.pipeTo(
      new WritableStream({
        write(chunk) {
          event.node.res.write(chunk);
        }
      })
    ).then(() => {
      event.node.res.end();
    });
  }
  if (hasProp(stream, "pipe") && typeof stream.pipe === "function") {
    return new Promise((resolve, reject) => {
      stream.pipe(event.node.res);
      if (stream.on) {
        stream.on("end", () => {
          event.node.res.end();
          resolve();
        });
        stream.on("error", (error) => {
          reject(error);
        });
      }
      event.node.res.on("close", () => {
        if (stream.abort) {
          stream.abort();
        }
      });
    });
  }
  throw new Error("[h3] Invalid or incompatible stream provided.");
}
function sendWebResponse(event, response) {
  for (const [key, value] of response.headers) {
    if (key === "set-cookie") {
      event.node.res.appendHeader(key, splitCookiesString(value));
    } else {
      event.node.res.setHeader(key, value);
    }
  }
  if (response.status) {
    event.node.res.statusCode = sanitizeStatusCode(
      response.status,
      event.node.res.statusCode
    );
  }
  if (response.statusText) {
    event.node.res.statusMessage = sanitizeStatusMessage(response.statusText);
  }
  if (response.redirected) {
    event.node.res.setHeader("location", response.url);
  }
  if (!response.body) {
    event.node.res.end();
    return;
  }
  return sendStream(event, response.body);
}

const PayloadMethods = /* @__PURE__ */ new Set(["PATCH", "POST", "PUT", "DELETE"]);
const ignoredHeaders = /* @__PURE__ */ new Set([
  "transfer-encoding",
  "accept-encoding",
  "connection",
  "keep-alive",
  "upgrade",
  "expect",
  "host",
  "accept"
]);
async function proxyRequest(event, target, opts = {}) {
  let body;
  let duplex;
  if (PayloadMethods.has(event.method)) {
    if (opts.streamRequest) {
      body = getRequestWebStream(event);
      duplex = "half";
    } else {
      body = await readRawBody(event, false).catch(() => void 0);
    }
  }
  const method = opts.fetchOptions?.method || event.method;
  const fetchHeaders = mergeHeaders$1(
    getProxyRequestHeaders(event, { host: target.startsWith("/") }),
    opts.fetchOptions?.headers,
    opts.headers
  );
  return sendProxy(event, target, {
    ...opts,
    fetchOptions: {
      method,
      body,
      duplex,
      ...opts.fetchOptions,
      headers: fetchHeaders
    }
  });
}
async function sendProxy(event, target, opts = {}) {
  let response;
  try {
    response = await _getFetch(opts.fetch)(target, {
      headers: opts.headers,
      ignoreResponseError: true,
      // make $ofetch.raw transparent
      ...opts.fetchOptions
    });
  } catch (error) {
    throw createError$1({
      status: 502,
      statusMessage: "Bad Gateway",
      cause: error
    });
  }
  event.node.res.statusCode = sanitizeStatusCode(
    response.status,
    event.node.res.statusCode
  );
  event.node.res.statusMessage = sanitizeStatusMessage(response.statusText);
  const cookies = [];
  for (const [key, value] of response.headers.entries()) {
    if (key === "content-encoding") {
      continue;
    }
    if (key === "content-length") {
      continue;
    }
    if (key === "set-cookie") {
      cookies.push(...splitCookiesString(value));
      continue;
    }
    event.node.res.setHeader(key, value);
  }
  if (cookies.length > 0) {
    event.node.res.setHeader(
      "set-cookie",
      cookies.map((cookie) => {
        if (opts.cookieDomainRewrite) {
          cookie = rewriteCookieProperty(
            cookie,
            opts.cookieDomainRewrite,
            "domain"
          );
        }
        if (opts.cookiePathRewrite) {
          cookie = rewriteCookieProperty(
            cookie,
            opts.cookiePathRewrite,
            "path"
          );
        }
        return cookie;
      })
    );
  }
  if (opts.onResponse) {
    await opts.onResponse(event, response);
  }
  if (response._data !== void 0) {
    return response._data;
  }
  if (event.handled) {
    return;
  }
  if (opts.sendStream === false) {
    const data = new Uint8Array(await response.arrayBuffer());
    return event.node.res.end(data);
  }
  if (response.body) {
    for await (const chunk of response.body) {
      event.node.res.write(chunk);
    }
  }
  return event.node.res.end();
}
function getProxyRequestHeaders(event, opts) {
  const headers = /* @__PURE__ */ Object.create(null);
  const reqHeaders = getRequestHeaders(event);
  for (const name in reqHeaders) {
    if (!ignoredHeaders.has(name) || name === "host" && opts?.host) {
      headers[name] = reqHeaders[name];
    }
  }
  return headers;
}
function fetchWithEvent(event, req, init, options) {
  return _getFetch(options?.fetch)(req, {
    ...init,
    context: init?.context || event.context,
    headers: {
      ...getProxyRequestHeaders(event, {
        host: typeof req === "string" && req.startsWith("/")
      }),
      ...init?.headers
    }
  });
}
function _getFetch(_fetch) {
  if (_fetch) {
    return _fetch;
  }
  if (globalThis.fetch) {
    return globalThis.fetch;
  }
  throw new Error(
    "fetch is not available. Try importing `node-fetch-native/polyfill` for Node.js."
  );
}
function rewriteCookieProperty(header, map, property) {
  const _map = typeof map === "string" ? { "*": map } : map;
  return header.replace(
    new RegExp(`(;\\s*${property}=)([^;]+)`, "gi"),
    (match, prefix, previousValue) => {
      let newValue;
      if (previousValue in _map) {
        newValue = _map[previousValue];
      } else if ("*" in _map) {
        newValue = _map["*"];
      } else {
        return match;
      }
      return newValue ? prefix + newValue : "";
    }
  );
}
function mergeHeaders$1(defaults, ...inputs) {
  const _inputs = inputs.filter(Boolean);
  if (_inputs.length === 0) {
    return defaults;
  }
  const merged = new Headers(defaults);
  for (const input of _inputs) {
    const entries = Array.isArray(input) ? input : typeof input.entries === "function" ? input.entries() : Object.entries(input);
    for (const [key, value] of entries) {
      if (value !== void 0) {
        merged.set(key, value);
      }
    }
  }
  return merged;
}

class H3Event {
  "__is_event__" = true;
  // Context
  node;
  // Node
  web;
  // Web
  context = {};
  // Shared
  // Request
  _method;
  _path;
  _headers;
  _requestBody;
  // Response
  _handled = false;
  // Hooks
  _onBeforeResponseCalled;
  _onAfterResponseCalled;
  constructor(req, res) {
    this.node = { req, res };
  }
  // --- Request ---
  get method() {
    if (!this._method) {
      this._method = (this.node.req.method || "GET").toUpperCase();
    }
    return this._method;
  }
  get path() {
    return this._path || this.node.req.url || "/";
  }
  get headers() {
    if (!this._headers) {
      this._headers = _normalizeNodeHeaders(this.node.req.headers);
    }
    return this._headers;
  }
  // --- Respoonse ---
  get handled() {
    return this._handled || this.node.res.writableEnded || this.node.res.headersSent;
  }
  respondWith(response) {
    return Promise.resolve(response).then(
      (_response) => sendWebResponse(this, _response)
    );
  }
  // --- Utils ---
  toString() {
    return `[${this.method}] ${this.path}`;
  }
  toJSON() {
    return this.toString();
  }
  // --- Deprecated ---
  /** @deprecated Please use `event.node.req` instead. */
  get req() {
    return this.node.req;
  }
  /** @deprecated Please use `event.node.res` instead. */
  get res() {
    return this.node.res;
  }
}
function isEvent(input) {
  return hasProp(input, "__is_event__");
}
function createEvent(req, res) {
  return new H3Event(req, res);
}
function _normalizeNodeHeaders(nodeHeaders) {
  const headers = new Headers();
  for (const [name, value] of Object.entries(nodeHeaders)) {
    if (Array.isArray(value)) {
      for (const item of value) {
        headers.append(name, item);
      }
    } else if (value) {
      headers.set(name, value);
    }
  }
  return headers;
}

function defineEventHandler(handler) {
  if (typeof handler === "function") {
    handler.__is_handler__ = true;
    return handler;
  }
  const _hooks = {
    onRequest: _normalizeArray(handler.onRequest),
    onBeforeResponse: _normalizeArray(handler.onBeforeResponse)
  };
  const _handler = (event) => {
    return _callHandler(event, handler.handler, _hooks);
  };
  _handler.__is_handler__ = true;
  _handler.__resolve__ = handler.handler.__resolve__;
  _handler.__websocket__ = handler.websocket;
  return _handler;
}
function _normalizeArray(input) {
  return input ? Array.isArray(input) ? input : [input] : void 0;
}
async function _callHandler(event, handler, hooks) {
  if (hooks.onRequest) {
    for (const hook of hooks.onRequest) {
      await hook(event);
      if (event.handled) {
        return;
      }
    }
  }
  const body = await handler(event);
  const response = { body };
  if (hooks.onBeforeResponse) {
    for (const hook of hooks.onBeforeResponse) {
      await hook(event, response);
    }
  }
  return response.body;
}
const eventHandler = defineEventHandler;
function isEventHandler(input) {
  return hasProp(input, "__is_handler__");
}
function toEventHandler(input, _, _route) {
  return input;
}
function defineLazyEventHandler(factory) {
  let _promise;
  let _resolved;
  const resolveHandler = () => {
    if (_resolved) {
      return Promise.resolve(_resolved);
    }
    if (!_promise) {
      _promise = Promise.resolve(factory()).then((r) => {
        const handler2 = r.default || r;
        if (typeof handler2 !== "function") {
          throw new TypeError(
            "Invalid lazy handler result. It should be a function:",
            handler2
          );
        }
        _resolved = { handler: toEventHandler(r.default || r) };
        return _resolved;
      });
    }
    return _promise;
  };
  const handler = eventHandler((event) => {
    if (_resolved) {
      return _resolved.handler(event);
    }
    return resolveHandler().then((r) => r.handler(event));
  });
  handler.__resolve__ = resolveHandler;
  return handler;
}
const lazyEventHandler = defineLazyEventHandler;

function createApp(options = {}) {
  const stack = [];
  const handler = createAppEventHandler(stack, options);
  const resolve = createResolver(stack);
  handler.__resolve__ = resolve;
  const getWebsocket = cachedFn(() => websocketOptions(resolve, options));
  const app = {
    // @ts-expect-error
    use: (arg1, arg2, arg3) => use(app, arg1, arg2, arg3),
    resolve,
    handler,
    stack,
    options,
    get websocket() {
      return getWebsocket();
    }
  };
  return app;
}
function use(app, arg1, arg2, arg3) {
  if (Array.isArray(arg1)) {
    for (const i of arg1) {
      use(app, i, arg2, arg3);
    }
  } else if (Array.isArray(arg2)) {
    for (const i of arg2) {
      use(app, arg1, i, arg3);
    }
  } else if (typeof arg1 === "string") {
    app.stack.push(
      normalizeLayer({ ...arg3, route: arg1, handler: arg2 })
    );
  } else if (typeof arg1 === "function") {
    app.stack.push(normalizeLayer({ ...arg2, handler: arg1 }));
  } else {
    app.stack.push(normalizeLayer({ ...arg1 }));
  }
  return app;
}
function createAppEventHandler(stack, options) {
  const spacing = options.debug ? 2 : void 0;
  return eventHandler(async (event) => {
    event.node.req.originalUrl = event.node.req.originalUrl || event.node.req.url || "/";
    const _rawReqUrl = event.node.req.url || "/";
    const _reqPath = _decodePath(event._path || _rawReqUrl);
    event._path = _reqPath;
    const _needsRawUrl = _reqPath !== _rawReqUrl;
    let _layerPath;
    if (options.onRequest) {
      await options.onRequest(event);
    }
    for (const layer of stack) {
      if (layer.route.length > 1) {
        if (!_reqPath.startsWith(layer.route)) {
          continue;
        }
        _layerPath = _reqPath.slice(layer.route.length) || "/";
      } else {
        _layerPath = _reqPath;
      }
      if (layer.match && !layer.match(_layerPath, event)) {
        continue;
      }
      event._path = _layerPath;
      event.node.req.url = _needsRawUrl ? layer.route.length > 1 ? _rawReqUrl.slice(layer.route.length) || "/" : _rawReqUrl : _layerPath;
      const val = await layer.handler(event);
      const _body = val === void 0 ? void 0 : await val;
      if (_body !== void 0) {
        const _response = { body: _body };
        if (options.onBeforeResponse) {
          event._onBeforeResponseCalled = true;
          await options.onBeforeResponse(event, _response);
        }
        await handleHandlerResponse(event, _response.body, spacing);
        if (options.onAfterResponse) {
          event._onAfterResponseCalled = true;
          await options.onAfterResponse(event, _response);
        }
        return;
      }
      if (event.handled) {
        if (options.onAfterResponse) {
          event._onAfterResponseCalled = true;
          await options.onAfterResponse(event, void 0);
        }
        return;
      }
    }
    if (!event.handled) {
      throw createError$1({
        statusCode: 404,
        statusMessage: `Cannot find any path matching ${event.path || "/"}.`
      });
    }
    if (options.onAfterResponse) {
      event._onAfterResponseCalled = true;
      await options.onAfterResponse(event, void 0);
    }
  });
}
function createResolver(stack) {
  return async (path) => {
    let _layerPath;
    for (const layer of stack) {
      if (layer.route === "/" && !layer.handler.__resolve__) {
        continue;
      }
      if (!path.startsWith(layer.route)) {
        continue;
      }
      _layerPath = path.slice(layer.route.length) || "/";
      if (layer.match && !layer.match(_layerPath, void 0)) {
        continue;
      }
      let res = { route: layer.route, handler: layer.handler };
      if (res.handler.__resolve__) {
        const _res = await res.handler.__resolve__(_layerPath);
        if (!_res) {
          continue;
        }
        res = {
          ...res,
          ..._res,
          route: joinURL(res.route || "/", _res.route || "/")
        };
      }
      return res;
    }
  };
}
function normalizeLayer(input) {
  let handler = input.handler;
  if (handler.handler) {
    handler = handler.handler;
  }
  if (input.lazy) {
    handler = lazyEventHandler(handler);
  } else if (!isEventHandler(handler)) {
    handler = toEventHandler(handler, void 0, input.route);
  }
  return {
    route: withoutTrailingSlash(input.route),
    match: input.match,
    handler
  };
}
function handleHandlerResponse(event, val, jsonSpace) {
  if (val === null) {
    return sendNoContent(event);
  }
  if (val) {
    if (isWebResponse(val)) {
      return sendWebResponse(event, val);
    }
    if (isStream(val)) {
      return sendStream(event, val);
    }
    if (val.buffer) {
      return send(event, val);
    }
    if (val.arrayBuffer && typeof val.arrayBuffer === "function") {
      return val.arrayBuffer().then((arrayBuffer) => {
        return send(event, Buffer.from(arrayBuffer), val.type);
      });
    }
    if (val instanceof Error) {
      throw createError$1(val);
    }
    if (typeof val.end === "function") {
      return true;
    }
  }
  const valType = typeof val;
  if (valType === "string") {
    return send(event, val, MIMES.html);
  }
  if (valType === "object" || valType === "boolean" || valType === "number") {
    return send(event, JSON.stringify(val, void 0, jsonSpace), MIMES.json);
  }
  if (valType === "bigint") {
    return send(event, val.toString(), MIMES.json);
  }
  throw createError$1({
    statusCode: 500,
    statusMessage: `[h3] Cannot send ${valType} as response.`
  });
}
function cachedFn(fn) {
  let cache;
  return () => {
    if (!cache) {
      cache = fn();
    }
    return cache;
  };
}
function _decodePath(url) {
  const qIndex = url.indexOf("?");
  const path = qIndex === -1 ? url : url.slice(0, qIndex);
  const query = qIndex === -1 ? "" : url.slice(qIndex);
  const decodedPath = path.includes("%25") ? decodePath(path.replace(/%25/g, "%2525")) : decodePath(path);
  return decodedPath + query;
}
function websocketOptions(evResolver, appOptions) {
  return {
    ...appOptions.websocket,
    async resolve(info) {
      const url = info.request?.url || info.url || "/";
      const { pathname } = typeof url === "string" ? parseURL(url) : url;
      const resolved = await evResolver(pathname);
      return resolved?.handler?.__websocket__ || {};
    }
  };
}

const RouterMethods = [
  "connect",
  "delete",
  "get",
  "head",
  "options",
  "post",
  "put",
  "trace",
  "patch"
];
function createRouter(opts = {}) {
  const _router = createRouter$1({});
  const routes = {};
  let _matcher;
  const router = {};
  const addRoute = (path, handler, method) => {
    let route = routes[path];
    if (!route) {
      routes[path] = route = { path, handlers: {} };
      _router.insert(path, route);
    }
    if (Array.isArray(method)) {
      for (const m of method) {
        addRoute(path, handler, m);
      }
    } else {
      route.handlers[method] = toEventHandler(handler);
    }
    return router;
  };
  router.use = router.add = (path, handler, method) => addRoute(path, handler, method || "all");
  for (const method of RouterMethods) {
    router[method] = (path, handle) => router.add(path, handle, method);
  }
  const matchHandler = (path = "/", method = "get") => {
    const qIndex = path.indexOf("?");
    if (qIndex !== -1) {
      path = path.slice(0, Math.max(0, qIndex));
    }
    const matched = _router.lookup(path);
    if (!matched || !matched.handlers) {
      return {
        error: createError$1({
          statusCode: 404,
          name: "Not Found",
          statusMessage: `Cannot find any route matching ${path || "/"}.`
        })
      };
    }
    let handler = matched.handlers[method] || matched.handlers.all;
    if (!handler) {
      if (!_matcher) {
        _matcher = toRouteMatcher(_router);
      }
      const _matches = _matcher.matchAll(path).reverse();
      for (const _match of _matches) {
        if (_match.handlers[method]) {
          handler = _match.handlers[method];
          matched.handlers[method] = matched.handlers[method] || handler;
          break;
        }
        if (_match.handlers.all) {
          handler = _match.handlers.all;
          matched.handlers.all = matched.handlers.all || handler;
          break;
        }
      }
    }
    if (!handler) {
      return {
        error: createError$1({
          statusCode: 405,
          name: "Method Not Allowed",
          statusMessage: `Method ${method} is not allowed on this route.`
        })
      };
    }
    return { matched, handler };
  };
  const isPreemptive = opts.preemptive || opts.preemtive;
  router.handler = eventHandler((event) => {
    const match = matchHandler(
      event.path,
      event.method.toLowerCase()
    );
    if ("error" in match) {
      if (isPreemptive) {
        throw match.error;
      } else {
        return;
      }
    }
    event.context.matchedRoute = match.matched;
    const params = match.matched.params || {};
    event.context.params = params;
    return Promise.resolve(match.handler(event)).then((res) => {
      if (res === void 0 && isPreemptive) {
        return null;
      }
      return res;
    });
  });
  router.handler.__resolve__ = async (path) => {
    path = withLeadingSlash(path);
    const match = matchHandler(path);
    if ("error" in match) {
      return;
    }
    let res = {
      route: match.matched.path,
      handler: match.handler
    };
    if (match.handler.__resolve__) {
      const _res = await match.handler.__resolve__(path);
      if (!_res) {
        return;
      }
      res = { ...res, ..._res };
    }
    return res;
  };
  return router;
}
function toNodeListener(app) {
  const toNodeHandle = async function(req, res) {
    const event = createEvent(req, res);
    try {
      await app.handler(event);
    } catch (_error) {
      const error = createError$1(_error);
      if (!isError(_error)) {
        error.unhandled = true;
      }
      setResponseStatus(event, error.statusCode, error.statusMessage);
      if (app.options.onError) {
        await app.options.onError(error, event);
      }
      if (event.handled) {
        return;
      }
      if (error.unhandled || error.fatal) {
        console.error("[h3]", error.fatal ? "[fatal]" : "[unhandled]", error);
      }
      if (app.options.onBeforeResponse && !event._onBeforeResponseCalled) {
        await app.options.onBeforeResponse(event, { body: error });
      }
      await sendError(event, error, !!app.options.debug);
      if (app.options.onAfterResponse && !event._onAfterResponseCalled) {
        await app.options.onAfterResponse(event, { body: error });
      }
    }
  };
  return toNodeHandle;
}

function flatHooks(configHooks, hooks = {}, parentName) {
  for (const key in configHooks) {
    const subHook = configHooks[key];
    const name = parentName ? `${parentName}:${key}` : key;
    if (typeof subHook === "object" && subHook !== null) {
      flatHooks(subHook, hooks, name);
    } else if (typeof subHook === "function") {
      hooks[name] = subHook;
    }
  }
  return hooks;
}
const defaultTask = { run: (function_) => function_() };
const _createTask = () => defaultTask;
const createTask = typeof console.createTask !== "undefined" ? console.createTask : _createTask;
function serialTaskCaller(hooks, args) {
  const name = args.shift();
  const task = createTask(name);
  return hooks.reduce(
    (promise, hookFunction) => promise.then(() => task.run(() => hookFunction(...args))),
    Promise.resolve()
  );
}
function parallelTaskCaller(hooks, args) {
  const name = args.shift();
  const task = createTask(name);
  return Promise.all(hooks.map((hook) => task.run(() => hook(...args))));
}
function callEachWith(callbacks, arg0) {
  for (const callback of [...callbacks]) {
    callback(arg0);
  }
}

class Hookable {
  constructor() {
    this._hooks = {};
    this._before = void 0;
    this._after = void 0;
    this._deprecatedMessages = void 0;
    this._deprecatedHooks = {};
    this.hook = this.hook.bind(this);
    this.callHook = this.callHook.bind(this);
    this.callHookWith = this.callHookWith.bind(this);
  }
  hook(name, function_, options = {}) {
    if (!name || typeof function_ !== "function") {
      return () => {
      };
    }
    const originalName = name;
    let dep;
    while (this._deprecatedHooks[name]) {
      dep = this._deprecatedHooks[name];
      name = dep.to;
    }
    if (dep && !options.allowDeprecated) {
      let message = dep.message;
      if (!message) {
        message = `${originalName} hook has been deprecated` + (dep.to ? `, please use ${dep.to}` : "");
      }
      if (!this._deprecatedMessages) {
        this._deprecatedMessages = /* @__PURE__ */ new Set();
      }
      if (!this._deprecatedMessages.has(message)) {
        console.warn(message);
        this._deprecatedMessages.add(message);
      }
    }
    if (!function_.name) {
      try {
        Object.defineProperty(function_, "name", {
          get: () => "_" + name.replace(/\W+/g, "_") + "_hook_cb",
          configurable: true
        });
      } catch {
      }
    }
    this._hooks[name] = this._hooks[name] || [];
    this._hooks[name].push(function_);
    return () => {
      if (function_) {
        this.removeHook(name, function_);
        function_ = void 0;
      }
    };
  }
  hookOnce(name, function_) {
    let _unreg;
    let _function = (...arguments_) => {
      if (typeof _unreg === "function") {
        _unreg();
      }
      _unreg = void 0;
      _function = void 0;
      return function_(...arguments_);
    };
    _unreg = this.hook(name, _function);
    return _unreg;
  }
  removeHook(name, function_) {
    if (this._hooks[name]) {
      const index = this._hooks[name].indexOf(function_);
      if (index !== -1) {
        this._hooks[name].splice(index, 1);
      }
      if (this._hooks[name].length === 0) {
        delete this._hooks[name];
      }
    }
  }
  deprecateHook(name, deprecated) {
    this._deprecatedHooks[name] = typeof deprecated === "string" ? { to: deprecated } : deprecated;
    const _hooks = this._hooks[name] || [];
    delete this._hooks[name];
    for (const hook of _hooks) {
      this.hook(name, hook);
    }
  }
  deprecateHooks(deprecatedHooks) {
    Object.assign(this._deprecatedHooks, deprecatedHooks);
    for (const name in deprecatedHooks) {
      this.deprecateHook(name, deprecatedHooks[name]);
    }
  }
  addHooks(configHooks) {
    const hooks = flatHooks(configHooks);
    const removeFns = Object.keys(hooks).map(
      (key) => this.hook(key, hooks[key])
    );
    return () => {
      for (const unreg of removeFns.splice(0, removeFns.length)) {
        unreg();
      }
    };
  }
  removeHooks(configHooks) {
    const hooks = flatHooks(configHooks);
    for (const key in hooks) {
      this.removeHook(key, hooks[key]);
    }
  }
  removeAllHooks() {
    for (const key in this._hooks) {
      delete this._hooks[key];
    }
  }
  callHook(name, ...arguments_) {
    arguments_.unshift(name);
    return this.callHookWith(serialTaskCaller, name, ...arguments_);
  }
  callHookParallel(name, ...arguments_) {
    arguments_.unshift(name);
    return this.callHookWith(parallelTaskCaller, name, ...arguments_);
  }
  callHookWith(caller, name, ...arguments_) {
    const event = this._before || this._after ? { name, args: arguments_, context: {} } : void 0;
    if (this._before) {
      callEachWith(this._before, event);
    }
    const result = caller(
      name in this._hooks ? [...this._hooks[name]] : [],
      arguments_
    );
    if (result instanceof Promise) {
      return result.finally(() => {
        if (this._after && event) {
          callEachWith(this._after, event);
        }
      });
    }
    if (this._after && event) {
      callEachWith(this._after, event);
    }
    return result;
  }
  beforeEach(function_) {
    this._before = this._before || [];
    this._before.push(function_);
    return () => {
      if (this._before !== void 0) {
        const index = this._before.indexOf(function_);
        if (index !== -1) {
          this._before.splice(index, 1);
        }
      }
    };
  }
  afterEach(function_) {
    this._after = this._after || [];
    this._after.push(function_);
    return () => {
      if (this._after !== void 0) {
        const index = this._after.indexOf(function_);
        if (index !== -1) {
          this._after.splice(index, 1);
        }
      }
    };
  }
}
function createHooks() {
  return new Hookable();
}

const s=globalThis.Headers,i=globalThis.AbortController,l=globalThis.fetch||(()=>{throw new Error("[node-fetch-native] Failed to fetch: `globalThis.fetch` is not available!")});

class FetchError extends Error {
  constructor(message, opts) {
    super(message, opts);
    this.name = "FetchError";
    if (opts?.cause && !this.cause) {
      this.cause = opts.cause;
    }
  }
}
function createFetchError(ctx) {
  const errorMessage = ctx.error?.message || ctx.error?.toString() || "";
  const method = ctx.request?.method || ctx.options?.method || "GET";
  const url = ctx.request?.url || String(ctx.request) || "/";
  const requestStr = `[${method}] ${JSON.stringify(url)}`;
  const statusStr = ctx.response ? `${ctx.response.status} ${ctx.response.statusText}` : "<no response>";
  const message = `${requestStr}: ${statusStr}${errorMessage ? ` ${errorMessage}` : ""}`;
  const fetchError = new FetchError(
    message,
    ctx.error ? { cause: ctx.error } : void 0
  );
  for (const key of ["request", "options", "response"]) {
    Object.defineProperty(fetchError, key, {
      get() {
        return ctx[key];
      }
    });
  }
  for (const [key, refKey] of [
    ["data", "_data"],
    ["status", "status"],
    ["statusCode", "status"],
    ["statusText", "statusText"],
    ["statusMessage", "statusText"]
  ]) {
    Object.defineProperty(fetchError, key, {
      get() {
        return ctx.response && ctx.response[refKey];
      }
    });
  }
  return fetchError;
}

const payloadMethods = new Set(
  Object.freeze(["PATCH", "POST", "PUT", "DELETE"])
);
function isPayloadMethod(method = "GET") {
  return payloadMethods.has(method.toUpperCase());
}
function isJSONSerializable(value) {
  if (value === void 0) {
    return false;
  }
  const t = typeof value;
  if (t === "string" || t === "number" || t === "boolean" || t === null) {
    return true;
  }
  if (t !== "object") {
    return false;
  }
  if (Array.isArray(value)) {
    return true;
  }
  if (value.buffer) {
    return false;
  }
  if (value instanceof FormData || value instanceof URLSearchParams) {
    return false;
  }
  return value.constructor && value.constructor.name === "Object" || typeof value.toJSON === "function";
}
const textTypes = /* @__PURE__ */ new Set([
  "image/svg",
  "application/xml",
  "application/xhtml",
  "application/html"
]);
const JSON_RE = /^application\/(?:[\w!#$%&*.^`~-]*\+)?json(;.+)?$/i;
function detectResponseType(_contentType = "") {
  if (!_contentType) {
    return "json";
  }
  const contentType = _contentType.split(";").shift() || "";
  if (JSON_RE.test(contentType)) {
    return "json";
  }
  if (contentType === "text/event-stream") {
    return "stream";
  }
  if (textTypes.has(contentType) || contentType.startsWith("text/")) {
    return "text";
  }
  return "blob";
}
function resolveFetchOptions(request, input, defaults, Headers) {
  const headers = mergeHeaders(
    input?.headers ?? request?.headers,
    defaults?.headers,
    Headers
  );
  let query;
  if (defaults?.query || defaults?.params || input?.params || input?.query) {
    query = {
      ...defaults?.params,
      ...defaults?.query,
      ...input?.params,
      ...input?.query
    };
  }
  return {
    ...defaults,
    ...input,
    query,
    params: query,
    headers
  };
}
function mergeHeaders(input, defaults, Headers) {
  if (!defaults) {
    return new Headers(input);
  }
  const headers = new Headers(defaults);
  if (input) {
    for (const [key, value] of Symbol.iterator in input || Array.isArray(input) ? input : new Headers(input)) {
      headers.set(key, value);
    }
  }
  return headers;
}
async function callHooks(context, hooks) {
  if (hooks) {
    if (Array.isArray(hooks)) {
      for (const hook of hooks) {
        await hook(context);
      }
    } else {
      await hooks(context);
    }
  }
}

const retryStatusCodes = /* @__PURE__ */ new Set([
  408,
  // Request Timeout
  409,
  // Conflict
  425,
  // Too Early (Experimental)
  429,
  // Too Many Requests
  500,
  // Internal Server Error
  502,
  // Bad Gateway
  503,
  // Service Unavailable
  504
  // Gateway Timeout
]);
const nullBodyResponses = /* @__PURE__ */ new Set([101, 204, 205, 304]);
function createFetch(globalOptions = {}) {
  const {
    fetch = globalThis.fetch,
    Headers = globalThis.Headers,
    AbortController = globalThis.AbortController
  } = globalOptions;
  async function onError(context) {
    const isAbort = context.error && context.error.name === "AbortError" && !context.options.timeout || false;
    if (context.options.retry !== false && !isAbort) {
      let retries;
      if (typeof context.options.retry === "number") {
        retries = context.options.retry;
      } else {
        retries = isPayloadMethod(context.options.method) ? 0 : 1;
      }
      const responseCode = context.response && context.response.status || 500;
      if (retries > 0 && (Array.isArray(context.options.retryStatusCodes) ? context.options.retryStatusCodes.includes(responseCode) : retryStatusCodes.has(responseCode))) {
        const retryDelay = typeof context.options.retryDelay === "function" ? context.options.retryDelay(context) : context.options.retryDelay || 0;
        if (retryDelay > 0) {
          await new Promise((resolve) => setTimeout(resolve, retryDelay));
        }
        return $fetchRaw(context.request, {
          ...context.options,
          retry: retries - 1
        });
      }
    }
    const error = createFetchError(context);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(error, $fetchRaw);
    }
    throw error;
  }
  const $fetchRaw = async function $fetchRaw2(_request, _options = {}) {
    const context = {
      request: _request,
      options: resolveFetchOptions(
        _request,
        _options,
        globalOptions.defaults,
        Headers
      ),
      response: void 0,
      error: void 0
    };
    if (context.options.method) {
      context.options.method = context.options.method.toUpperCase();
    }
    if (context.options.onRequest) {
      await callHooks(context, context.options.onRequest);
      if (!(context.options.headers instanceof Headers)) {
        context.options.headers = new Headers(
          context.options.headers || {}
          /* compat */
        );
      }
    }
    if (typeof context.request === "string") {
      if (context.options.baseURL) {
        context.request = withBase(context.request, context.options.baseURL);
      }
      if (context.options.query) {
        context.request = withQuery(context.request, context.options.query);
        delete context.options.query;
      }
      if ("query" in context.options) {
        delete context.options.query;
      }
      if ("params" in context.options) {
        delete context.options.params;
      }
    }
    if (context.options.body && isPayloadMethod(context.options.method)) {
      if (isJSONSerializable(context.options.body)) {
        const contentType = context.options.headers.get("content-type");
        if (typeof context.options.body !== "string") {
          context.options.body = contentType === "application/x-www-form-urlencoded" ? new URLSearchParams(
            context.options.body
          ).toString() : JSON.stringify(context.options.body);
        }
        if (!contentType) {
          context.options.headers.set("content-type", "application/json");
        }
        if (!context.options.headers.has("accept")) {
          context.options.headers.set("accept", "application/json");
        }
      } else if (
        // ReadableStream Body
        "pipeTo" in context.options.body && typeof context.options.body.pipeTo === "function" || // Node.js Stream Body
        typeof context.options.body.pipe === "function"
      ) {
        if (!("duplex" in context.options)) {
          context.options.duplex = "half";
        }
      }
    }
    let abortTimeout;
    if (!context.options.signal && context.options.timeout) {
      const controller = new AbortController();
      abortTimeout = setTimeout(() => {
        const error = new Error(
          "[TimeoutError]: The operation was aborted due to timeout"
        );
        error.name = "TimeoutError";
        error.code = 23;
        controller.abort(error);
      }, context.options.timeout);
      context.options.signal = controller.signal;
    }
    try {
      context.response = await fetch(
        context.request,
        context.options
      );
    } catch (error) {
      context.error = error;
      if (context.options.onRequestError) {
        await callHooks(
          context,
          context.options.onRequestError
        );
      }
      return await onError(context);
    } finally {
      if (abortTimeout) {
        clearTimeout(abortTimeout);
      }
    }
    const hasBody = (context.response.body || // https://github.com/unjs/ofetch/issues/324
    // https://github.com/unjs/ofetch/issues/294
    // https://github.com/JakeChampion/fetch/issues/1454
    context.response._bodyInit) && !nullBodyResponses.has(context.response.status) && context.options.method !== "HEAD";
    if (hasBody) {
      const responseType = (context.options.parseResponse ? "json" : context.options.responseType) || detectResponseType(context.response.headers.get("content-type") || "");
      switch (responseType) {
        case "json": {
          const data = await context.response.text();
          const parseFunction = context.options.parseResponse || destr;
          context.response._data = parseFunction(data);
          break;
        }
        case "stream": {
          context.response._data = context.response.body || context.response._bodyInit;
          break;
        }
        default: {
          context.response._data = await context.response[responseType]();
        }
      }
    }
    if (context.options.onResponse) {
      await callHooks(
        context,
        context.options.onResponse
      );
    }
    if (!context.options.ignoreResponseError && context.response.status >= 400 && context.response.status < 600) {
      if (context.options.onResponseError) {
        await callHooks(
          context,
          context.options.onResponseError
        );
      }
      return await onError(context);
    }
    return context.response;
  };
  const $fetch = async function $fetch2(request, options) {
    const r = await $fetchRaw(request, options);
    return r._data;
  };
  $fetch.raw = $fetchRaw;
  $fetch.native = (...args) => fetch(...args);
  $fetch.create = (defaultOptions = {}, customGlobalOptions = {}) => createFetch({
    ...globalOptions,
    ...customGlobalOptions,
    defaults: {
      ...globalOptions.defaults,
      ...customGlobalOptions.defaults,
      ...defaultOptions
    }
  });
  return $fetch;
}

function createNodeFetch() {
  const useKeepAlive = JSON.parse(process.env.FETCH_KEEP_ALIVE || "false");
  if (!useKeepAlive) {
    return l;
  }
  const agentOptions = { keepAlive: true };
  const httpAgent = new http.Agent(agentOptions);
  const httpsAgent = new https.Agent(agentOptions);
  const nodeFetchOptions = {
    agent(parsedURL) {
      return parsedURL.protocol === "http:" ? httpAgent : httpsAgent;
    }
  };
  return function nodeFetchWithKeepAlive(input, init) {
    return l(input, { ...nodeFetchOptions, ...init });
  };
}
const fetch = globalThis.fetch ? (...args) => globalThis.fetch(...args) : createNodeFetch();
const Headers$1 = globalThis.Headers || s;
const AbortController$1 = globalThis.AbortController || i;
createFetch({ fetch, Headers: Headers$1, AbortController: AbortController$1 });

function wrapToPromise(value) {
  if (!value || typeof value.then !== "function") {
    return Promise.resolve(value);
  }
  return value;
}
function asyncCall(function_, ...arguments_) {
  try {
    return wrapToPromise(function_(...arguments_));
  } catch (error) {
    return Promise.reject(error);
  }
}
function isPrimitive(value) {
  const type = typeof value;
  return value === null || type !== "object" && type !== "function";
}
function isPureObject(value) {
  const proto = Object.getPrototypeOf(value);
  return !proto || proto.isPrototypeOf(Object);
}
function stringify(value) {
  if (isPrimitive(value)) {
    return String(value);
  }
  if (isPureObject(value) || Array.isArray(value)) {
    return JSON.stringify(value);
  }
  if (typeof value.toJSON === "function") {
    return stringify(value.toJSON());
  }
  throw new Error("[unstorage] Cannot stringify value!");
}
const BASE64_PREFIX = "base64:";
function serializeRaw(value) {
  if (typeof value === "string") {
    return value;
  }
  return BASE64_PREFIX + base64Encode(value);
}
function deserializeRaw(value) {
  if (typeof value !== "string") {
    return value;
  }
  if (!value.startsWith(BASE64_PREFIX)) {
    return value;
  }
  return base64Decode(value.slice(BASE64_PREFIX.length));
}
function base64Decode(input) {
  if (globalThis.Buffer) {
    return Buffer.from(input, "base64");
  }
  return Uint8Array.from(
    globalThis.atob(input),
    (c) => c.codePointAt(0)
  );
}
function base64Encode(input) {
  if (globalThis.Buffer) {
    return Buffer.from(input).toString("base64");
  }
  return globalThis.btoa(String.fromCodePoint(...input));
}

const storageKeyProperties = [
  "has",
  "hasItem",
  "get",
  "getItem",
  "getItemRaw",
  "set",
  "setItem",
  "setItemRaw",
  "del",
  "remove",
  "removeItem",
  "getMeta",
  "setMeta",
  "removeMeta",
  "getKeys",
  "clear",
  "mount",
  "unmount"
];
function prefixStorage(storage, base) {
  base = normalizeBaseKey(base);
  if (!base) {
    return storage;
  }
  const nsStorage = { ...storage };
  for (const property of storageKeyProperties) {
    nsStorage[property] = (key = "", ...args) => (
      // @ts-ignore
      storage[property](base + key, ...args)
    );
  }
  nsStorage.getKeys = (key = "", ...arguments_) => storage.getKeys(base + key, ...arguments_).then((keys) => keys.map((key2) => key2.slice(base.length)));
  nsStorage.keys = nsStorage.getKeys;
  nsStorage.getItems = async (items, commonOptions) => {
    const prefixedItems = items.map(
      (item) => typeof item === "string" ? base + item : { ...item, key: base + item.key }
    );
    const results = await storage.getItems(prefixedItems, commonOptions);
    return results.map((entry) => ({
      key: entry.key.slice(base.length),
      value: entry.value
    }));
  };
  nsStorage.setItems = async (items, commonOptions) => {
    const prefixedItems = items.map((item) => ({
      key: base + item.key,
      value: item.value,
      options: item.options
    }));
    return storage.setItems(prefixedItems, commonOptions);
  };
  return nsStorage;
}
function normalizeKey$1(key) {
  if (!key) {
    return "";
  }
  return key.split("?")[0]?.replace(/[/\\]/g, ":").replace(/:+/g, ":").replace(/^:|:$/g, "") || "";
}
function joinKeys(...keys) {
  return normalizeKey$1(keys.join(":"));
}
function normalizeBaseKey(base) {
  base = normalizeKey$1(base);
  return base ? base + ":" : "";
}
function filterKeyByDepth(key, depth) {
  if (depth === void 0) {
    return true;
  }
  let substrCount = 0;
  let index = key.indexOf(":");
  while (index > -1) {
    substrCount++;
    index = key.indexOf(":", index + 1);
  }
  return substrCount <= depth;
}
function filterKeyByBase(key, base) {
  if (base) {
    return key.startsWith(base) && key[key.length - 1] !== "$";
  }
  return key[key.length - 1] !== "$";
}

function defineDriver$1(factory) {
  return factory;
}

const DRIVER_NAME$1 = "memory";
const memory = defineDriver$1(() => {
  const data = /* @__PURE__ */ new Map();
  return {
    name: DRIVER_NAME$1,
    getInstance: () => data,
    hasItem(key) {
      return data.has(key);
    },
    getItem(key) {
      return data.get(key) ?? null;
    },
    getItemRaw(key) {
      return data.get(key) ?? null;
    },
    setItem(key, value) {
      data.set(key, value);
    },
    setItemRaw(key, value) {
      data.set(key, value);
    },
    removeItem(key) {
      data.delete(key);
    },
    getKeys() {
      return [...data.keys()];
    },
    clear() {
      data.clear();
    },
    dispose() {
      data.clear();
    }
  };
});

function createStorage(options = {}) {
  const context = {
    mounts: { "": options.driver || memory() },
    mountpoints: [""],
    watching: false,
    watchListeners: [],
    unwatch: {}
  };
  const getMount = (key) => {
    for (const base of context.mountpoints) {
      if (key.startsWith(base)) {
        return {
          base,
          relativeKey: key.slice(base.length),
          driver: context.mounts[base]
        };
      }
    }
    return {
      base: "",
      relativeKey: key,
      driver: context.mounts[""]
    };
  };
  const getMounts = (base, includeParent) => {
    return context.mountpoints.filter(
      (mountpoint) => mountpoint.startsWith(base) || includeParent && base.startsWith(mountpoint)
    ).map((mountpoint) => ({
      relativeBase: base.length > mountpoint.length ? base.slice(mountpoint.length) : void 0,
      mountpoint,
      driver: context.mounts[mountpoint]
    }));
  };
  const onChange = (event, key) => {
    if (!context.watching) {
      return;
    }
    key = normalizeKey$1(key);
    for (const listener of context.watchListeners) {
      listener(event, key);
    }
  };
  const startWatch = async () => {
    if (context.watching) {
      return;
    }
    context.watching = true;
    for (const mountpoint in context.mounts) {
      context.unwatch[mountpoint] = await watch(
        context.mounts[mountpoint],
        onChange,
        mountpoint
      );
    }
  };
  const stopWatch = async () => {
    if (!context.watching) {
      return;
    }
    for (const mountpoint in context.unwatch) {
      await context.unwatch[mountpoint]();
    }
    context.unwatch = {};
    context.watching = false;
  };
  const runBatch = (items, commonOptions, cb) => {
    const batches = /* @__PURE__ */ new Map();
    const getBatch = (mount) => {
      let batch = batches.get(mount.base);
      if (!batch) {
        batch = {
          driver: mount.driver,
          base: mount.base,
          items: []
        };
        batches.set(mount.base, batch);
      }
      return batch;
    };
    for (const item of items) {
      const isStringItem = typeof item === "string";
      const key = normalizeKey$1(isStringItem ? item : item.key);
      const value = isStringItem ? void 0 : item.value;
      const options2 = isStringItem || !item.options ? commonOptions : { ...commonOptions, ...item.options };
      const mount = getMount(key);
      getBatch(mount).items.push({
        key,
        value,
        relativeKey: mount.relativeKey,
        options: options2
      });
    }
    return Promise.all([...batches.values()].map((batch) => cb(batch))).then(
      (r) => r.flat()
    );
  };
  const storage = {
    // Item
    hasItem(key, opts = {}) {
      key = normalizeKey$1(key);
      const { relativeKey, driver } = getMount(key);
      return asyncCall(driver.hasItem, relativeKey, opts);
    },
    getItem(key, opts = {}) {
      key = normalizeKey$1(key);
      const { relativeKey, driver } = getMount(key);
      return asyncCall(driver.getItem, relativeKey, opts).then(
        (value) => destr(value)
      );
    },
    getItems(items, commonOptions = {}) {
      return runBatch(items, commonOptions, (batch) => {
        if (batch.driver.getItems) {
          return asyncCall(
            batch.driver.getItems,
            batch.items.map((item) => ({
              key: item.relativeKey,
              options: item.options
            })),
            commonOptions
          ).then(
            (r) => r.map((item) => ({
              key: joinKeys(batch.base, item.key),
              value: destr(item.value)
            }))
          );
        }
        return Promise.all(
          batch.items.map((item) => {
            return asyncCall(
              batch.driver.getItem,
              item.relativeKey,
              item.options
            ).then((value) => ({
              key: item.key,
              value: destr(value)
            }));
          })
        );
      });
    },
    getItemRaw(key, opts = {}) {
      key = normalizeKey$1(key);
      const { relativeKey, driver } = getMount(key);
      if (driver.getItemRaw) {
        return asyncCall(driver.getItemRaw, relativeKey, opts);
      }
      return asyncCall(driver.getItem, relativeKey, opts).then(
        (value) => deserializeRaw(value)
      );
    },
    async setItem(key, value, opts = {}) {
      if (value === void 0) {
        return storage.removeItem(key);
      }
      key = normalizeKey$1(key);
      const { relativeKey, driver } = getMount(key);
      if (!driver.setItem) {
        return;
      }
      await asyncCall(driver.setItem, relativeKey, stringify(value), opts);
      if (!driver.watch) {
        onChange("update", key);
      }
    },
    async setItems(items, commonOptions) {
      await runBatch(items, commonOptions, async (batch) => {
        if (batch.driver.setItems) {
          return asyncCall(
            batch.driver.setItems,
            batch.items.map((item) => ({
              key: item.relativeKey,
              value: stringify(item.value),
              options: item.options
            })),
            commonOptions
          );
        }
        if (!batch.driver.setItem) {
          return;
        }
        await Promise.all(
          batch.items.map((item) => {
            return asyncCall(
              batch.driver.setItem,
              item.relativeKey,
              stringify(item.value),
              item.options
            );
          })
        );
      });
    },
    async setItemRaw(key, value, opts = {}) {
      if (value === void 0) {
        return storage.removeItem(key, opts);
      }
      key = normalizeKey$1(key);
      const { relativeKey, driver } = getMount(key);
      if (driver.setItemRaw) {
        await asyncCall(driver.setItemRaw, relativeKey, value, opts);
      } else if (driver.setItem) {
        await asyncCall(driver.setItem, relativeKey, serializeRaw(value), opts);
      } else {
        return;
      }
      if (!driver.watch) {
        onChange("update", key);
      }
    },
    async removeItem(key, opts = {}) {
      if (typeof opts === "boolean") {
        opts = { removeMeta: opts };
      }
      key = normalizeKey$1(key);
      const { relativeKey, driver } = getMount(key);
      if (!driver.removeItem) {
        return;
      }
      await asyncCall(driver.removeItem, relativeKey, opts);
      if (opts.removeMeta || opts.removeMata) {
        await asyncCall(driver.removeItem, relativeKey + "$", opts);
      }
      if (!driver.watch) {
        onChange("remove", key);
      }
    },
    // Meta
    async getMeta(key, opts = {}) {
      if (typeof opts === "boolean") {
        opts = { nativeOnly: opts };
      }
      key = normalizeKey$1(key);
      const { relativeKey, driver } = getMount(key);
      const meta = /* @__PURE__ */ Object.create(null);
      if (driver.getMeta) {
        Object.assign(meta, await asyncCall(driver.getMeta, relativeKey, opts));
      }
      if (!opts.nativeOnly) {
        const value = await asyncCall(
          driver.getItem,
          relativeKey + "$",
          opts
        ).then((value_) => destr(value_));
        if (value && typeof value === "object") {
          if (typeof value.atime === "string") {
            value.atime = new Date(value.atime);
          }
          if (typeof value.mtime === "string") {
            value.mtime = new Date(value.mtime);
          }
          Object.assign(meta, value);
        }
      }
      return meta;
    },
    setMeta(key, value, opts = {}) {
      return this.setItem(key + "$", value, opts);
    },
    removeMeta(key, opts = {}) {
      return this.removeItem(key + "$", opts);
    },
    // Keys
    async getKeys(base, opts = {}) {
      base = normalizeBaseKey(base);
      const mounts = getMounts(base, true);
      let maskedMounts = [];
      const allKeys = [];
      let allMountsSupportMaxDepth = true;
      for (const mount of mounts) {
        if (!mount.driver.flags?.maxDepth) {
          allMountsSupportMaxDepth = false;
        }
        const rawKeys = await asyncCall(
          mount.driver.getKeys,
          mount.relativeBase,
          opts
        );
        for (const key of rawKeys) {
          const fullKey = mount.mountpoint + normalizeKey$1(key);
          if (!maskedMounts.some((p) => fullKey.startsWith(p))) {
            allKeys.push(fullKey);
          }
        }
        maskedMounts = [
          mount.mountpoint,
          ...maskedMounts.filter((p) => !p.startsWith(mount.mountpoint))
        ];
      }
      const shouldFilterByDepth = opts.maxDepth !== void 0 && !allMountsSupportMaxDepth;
      return allKeys.filter(
        (key) => (!shouldFilterByDepth || filterKeyByDepth(key, opts.maxDepth)) && filterKeyByBase(key, base)
      );
    },
    // Utils
    async clear(base, opts = {}) {
      base = normalizeBaseKey(base);
      await Promise.all(
        getMounts(base, false).map(async (m) => {
          if (m.driver.clear) {
            return asyncCall(m.driver.clear, m.relativeBase, opts);
          }
          if (m.driver.removeItem) {
            const keys = await m.driver.getKeys(m.relativeBase || "", opts);
            return Promise.all(
              keys.map((key) => m.driver.removeItem(key, opts))
            );
          }
        })
      );
    },
    async dispose() {
      await Promise.all(
        Object.values(context.mounts).map((driver) => dispose(driver))
      );
    },
    async watch(callback) {
      await startWatch();
      context.watchListeners.push(callback);
      return async () => {
        context.watchListeners = context.watchListeners.filter(
          (listener) => listener !== callback
        );
        if (context.watchListeners.length === 0) {
          await stopWatch();
        }
      };
    },
    async unwatch() {
      context.watchListeners = [];
      await stopWatch();
    },
    // Mount
    mount(base, driver) {
      base = normalizeBaseKey(base);
      if (base && context.mounts[base]) {
        throw new Error(`already mounted at ${base}`);
      }
      if (base) {
        context.mountpoints.push(base);
        context.mountpoints.sort((a, b) => b.length - a.length);
      }
      context.mounts[base] = driver;
      if (context.watching) {
        Promise.resolve(watch(driver, onChange, base)).then((unwatcher) => {
          context.unwatch[base] = unwatcher;
        }).catch(console.error);
      }
      return storage;
    },
    async unmount(base, _dispose = true) {
      base = normalizeBaseKey(base);
      if (!base || !context.mounts[base]) {
        return;
      }
      if (context.watching && base in context.unwatch) {
        context.unwatch[base]?.();
        delete context.unwatch[base];
      }
      if (_dispose) {
        await dispose(context.mounts[base]);
      }
      context.mountpoints = context.mountpoints.filter((key) => key !== base);
      delete context.mounts[base];
    },
    getMount(key = "") {
      key = normalizeKey$1(key) + ":";
      const m = getMount(key);
      return {
        driver: m.driver,
        base: m.base
      };
    },
    getMounts(base = "", opts = {}) {
      base = normalizeKey$1(base);
      const mounts = getMounts(base, opts.parents);
      return mounts.map((m) => ({
        driver: m.driver,
        base: m.mountpoint
      }));
    },
    // Aliases
    keys: (base, opts = {}) => storage.getKeys(base, opts),
    get: (key, opts = {}) => storage.getItem(key, opts),
    set: (key, value, opts = {}) => storage.setItem(key, value, opts),
    has: (key, opts = {}) => storage.hasItem(key, opts),
    del: (key, opts = {}) => storage.removeItem(key, opts),
    remove: (key, opts = {}) => storage.removeItem(key, opts)
  };
  return storage;
}
function watch(driver, onChange, base) {
  return driver.watch ? driver.watch((event, key) => onChange(event, base + key)) : () => {
  };
}
async function dispose(driver) {
  if (typeof driver.dispose === "function") {
    await asyncCall(driver.dispose);
  }
}

const _assets = {

};

const normalizeKey = function normalizeKey(key) {
  if (!key) {
    return "";
  }
  return key.split("?")[0]?.replace(/[/\\]/g, ":").replace(/:+/g, ":").replace(/^:|:$/g, "") || "";
};

const assets = {
  getKeys() {
    return Promise.resolve(Object.keys(_assets))
  },
  hasItem (id) {
    id = normalizeKey(id);
    return Promise.resolve(id in _assets)
  },
  getItem (id) {
    id = normalizeKey(id);
    return Promise.resolve(_assets[id] ? _assets[id].import() : null)
  },
  getMeta (id) {
    id = normalizeKey(id);
    return Promise.resolve(_assets[id] ? _assets[id].meta : {})
  }
};

function defineDriver(factory) {
  return factory;
}
function createError(driver, message, opts) {
  const err = new Error(`[unstorage] [${driver}] ${message}`, opts);
  if (Error.captureStackTrace) {
    Error.captureStackTrace(err, createError);
  }
  return err;
}
function createRequiredError(driver, name) {
  if (Array.isArray(name)) {
    return createError(
      driver,
      `Missing some of the required options ${name.map((n) => "`" + n + "`").join(", ")}`
    );
  }
  return createError(driver, `Missing required option \`${name}\`.`);
}

function ignoreNotfound(err) {
  return err.code === "ENOENT" || err.code === "EISDIR" ? null : err;
}
function ignoreExists(err) {
  return err.code === "EEXIST" ? null : err;
}
async function writeFile(path, data, encoding) {
  await ensuredir(dirname(path));
  return promises.writeFile(path, data, encoding);
}
function readFile(path, encoding) {
  return promises.readFile(path, encoding).catch(ignoreNotfound);
}
function unlink(path) {
  return promises.unlink(path).catch(ignoreNotfound);
}
function readdir(dir) {
  return promises.readdir(dir, { withFileTypes: true }).catch(ignoreNotfound).then((r) => r || []);
}
async function ensuredir(dir) {
  if (existsSync(dir)) {
    return;
  }
  await ensuredir(dirname(dir)).catch(ignoreExists);
  await promises.mkdir(dir).catch(ignoreExists);
}
async function readdirRecursive(dir, ignore, maxDepth) {
  if (ignore && ignore(dir)) {
    return [];
  }
  const entries = await readdir(dir);
  const files = [];
  await Promise.all(
    entries.map(async (entry) => {
      const entryPath = resolve(dir, entry.name);
      if (entry.isDirectory()) {
        if (maxDepth === void 0 || maxDepth > 0) {
          const dirFiles = await readdirRecursive(
            entryPath,
            ignore,
            maxDepth === void 0 ? void 0 : maxDepth - 1
          );
          files.push(...dirFiles.map((f) => entry.name + "/" + f));
        }
      } else {
        if (!(ignore && ignore(entry.name))) {
          files.push(entry.name);
        }
      }
    })
  );
  return files;
}
async function rmRecursive(dir) {
  const entries = await readdir(dir);
  await Promise.all(
    entries.map((entry) => {
      const entryPath = resolve(dir, entry.name);
      if (entry.isDirectory()) {
        return rmRecursive(entryPath).then(() => promises.rmdir(entryPath));
      } else {
        return promises.unlink(entryPath);
      }
    })
  );
}

const PATH_TRAVERSE_RE = /\.\.:|\.\.$/;
const DRIVER_NAME = "fs-lite";
const unstorage_47drivers_47fs_45lite = defineDriver((opts = {}) => {
  if (!opts.base) {
    throw createRequiredError(DRIVER_NAME, "base");
  }
  opts.base = resolve(opts.base);
  const r = (key) => {
    if (PATH_TRAVERSE_RE.test(key)) {
      throw createError(
        DRIVER_NAME,
        `Invalid key: ${JSON.stringify(key)}. It should not contain .. segments`
      );
    }
    const resolved = join(opts.base, key.replace(/:/g, "/"));
    return resolved;
  };
  return {
    name: DRIVER_NAME,
    options: opts,
    flags: {
      maxDepth: true
    },
    hasItem(key) {
      return existsSync(r(key));
    },
    getItem(key) {
      return readFile(r(key), "utf8");
    },
    getItemRaw(key) {
      return readFile(r(key));
    },
    async getMeta(key) {
      const { atime, mtime, size, birthtime, ctime } = await promises.stat(r(key)).catch(() => ({}));
      return { atime, mtime, size, birthtime, ctime };
    },
    setItem(key, value) {
      if (opts.readOnly) {
        return;
      }
      return writeFile(r(key), value, "utf8");
    },
    setItemRaw(key, value) {
      if (opts.readOnly) {
        return;
      }
      return writeFile(r(key), value);
    },
    removeItem(key) {
      if (opts.readOnly) {
        return;
      }
      return unlink(r(key));
    },
    getKeys(_base, topts) {
      return readdirRecursive(r("."), opts.ignore, topts?.maxDepth);
    },
    async clear() {
      if (opts.readOnly || opts.noClear) {
        return;
      }
      await rmRecursive(r("."));
    }
  };
});

const storage = createStorage({});

storage.mount('/assets', assets);

storage.mount('data', unstorage_47drivers_47fs_45lite({"driver":"fsLite","base":"./.data/kv"}));

function useStorage(base = "") {
  return base ? prefixStorage(storage, base) : storage;
}

const fastHash = /*@__PURE__*/ (() => globalThis.process?.getBuiltinModule?.("crypto")?.hash)();
const algorithm = "sha256";
const encoding = "base64url";
function digest(data) {
	if (fastHash) return fastHash(algorithm, data, encoding);
	const h = createHash(algorithm).update(data);
	return globalThis.process?.versions?.webcontainer ? h.digest().toString(encoding) : h.digest(encoding);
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

function klona(x) {
	if (typeof x !== 'object') return x;

	var k, tmp, str=Object.prototype.toString.call(x);

	if (str === '[object Object]') {
		if (x.constructor !== Object && typeof x.constructor === 'function') {
			tmp = new x.constructor();
			for (k in x) {
				if (x.hasOwnProperty(k) && tmp[k] !== x[k]) {
					tmp[k] = klona(x[k]);
				}
			}
		} else {
			tmp = {}; // null
			for (k in x) {
				if (k === '__proto__') {
					Object.defineProperty(tmp, k, {
						value: klona(x[k]),
						configurable: true,
						enumerable: true,
						writable: true,
					});
				} else {
					tmp[k] = klona(x[k]);
				}
			}
		}
		return tmp;
	}

	if (str === '[object Array]') {
		k = x.length;
		for (tmp=Array(k); k--;) {
			tmp[k] = klona(x[k]);
		}
		return tmp;
	}

	if (str === '[object Set]') {
		tmp = new Set;
		x.forEach(function (val) {
			tmp.add(klona(val));
		});
		return tmp;
	}

	if (str === '[object Map]') {
		tmp = new Map;
		x.forEach(function (val, key) {
			tmp.set(klona(key), klona(val));
		});
		return tmp;
	}

	if (str === '[object Date]') {
		return new Date(+x);
	}

	if (str === '[object RegExp]') {
		tmp = new RegExp(x.source, x.flags);
		tmp.lastIndex = x.lastIndex;
		return tmp;
	}

	if (str === '[object DataView]') {
		return new x.constructor( klona(x.buffer) );
	}

	if (str === '[object ArrayBuffer]') {
		return x.slice(0);
	}

	// ArrayBuffer.isView(x)
	// ~> `new` bcuz `Buffer.slice` => ref
	if (str.slice(-6) === 'Array]') {
		return new x.constructor(x);
	}

	return x;
}

const inlineAppConfig = {};



const appConfig$1 = defuFn(inlineAppConfig);

const NUMBER_CHAR_RE = /\d/;
const STR_SPLITTERS = ["-", "_", "/", "."];
function isUppercase(char = "") {
  if (NUMBER_CHAR_RE.test(char)) {
    return void 0;
  }
  return char !== char.toLowerCase();
}
function splitByCase(str, separators) {
  const splitters = STR_SPLITTERS;
  const parts = [];
  if (!str || typeof str !== "string") {
    return parts;
  }
  let buff = "";
  let previousUpper;
  let previousSplitter;
  for (const char of str) {
    const isSplitter = splitters.includes(char);
    if (isSplitter === true) {
      parts.push(buff);
      buff = "";
      previousUpper = void 0;
      continue;
    }
    const isUpper = isUppercase(char);
    if (previousSplitter === false) {
      if (previousUpper === false && isUpper === true) {
        parts.push(buff);
        buff = char;
        previousUpper = isUpper;
        continue;
      }
      if (previousUpper === true && isUpper === false && buff.length > 1) {
        const lastChar = buff.at(-1);
        parts.push(buff.slice(0, Math.max(0, buff.length - 1)));
        buff = lastChar + char;
        previousUpper = isUpper;
        continue;
      }
    }
    buff += char;
    previousUpper = isUpper;
    previousSplitter = isSplitter;
  }
  parts.push(buff);
  return parts;
}
function kebabCase(str, joiner) {
  return str ? (Array.isArray(str) ? str : splitByCase(str)).map((p) => p.toLowerCase()).join(joiner) : "";
}
function snakeCase(str) {
  return kebabCase(str || "", "_");
}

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

function createContext(opts = {}) {
  let currentInstance;
  let isSingleton = false;
  const checkConflict = (instance) => {
    if (currentInstance && currentInstance !== instance) {
      throw new Error("Context conflict");
    }
  };
  let als;
  if (opts.asyncContext) {
    const _AsyncLocalStorage = opts.AsyncLocalStorage || globalThis.AsyncLocalStorage;
    if (_AsyncLocalStorage) {
      als = new _AsyncLocalStorage();
    } else {
      console.warn("[unctx] `AsyncLocalStorage` is not provided.");
    }
  }
  const _getCurrentInstance = () => {
    if (als) {
      const instance = als.getStore();
      if (instance !== void 0) {
        return instance;
      }
    }
    return currentInstance;
  };
  return {
    use: () => {
      const _instance = _getCurrentInstance();
      if (_instance === void 0) {
        throw new Error("Context is not available");
      }
      return _instance;
    },
    tryUse: () => {
      return _getCurrentInstance();
    },
    set: (instance, replace) => {
      if (!replace) {
        checkConflict(instance);
      }
      currentInstance = instance;
      isSingleton = true;
    },
    unset: () => {
      currentInstance = void 0;
      isSingleton = false;
    },
    call: (instance, callback) => {
      checkConflict(instance);
      currentInstance = instance;
      try {
        return als ? als.run(instance, callback) : callback();
      } finally {
        if (!isSingleton) {
          currentInstance = void 0;
        }
      }
    },
    async callAsync(instance, callback) {
      currentInstance = instance;
      const onRestore = () => {
        currentInstance = instance;
      };
      const onLeave = () => currentInstance === instance ? onRestore : void 0;
      asyncHandlers.add(onLeave);
      try {
        const r = als ? als.run(instance, callback) : callback();
        if (!isSingleton) {
          currentInstance = void 0;
        }
        return await r;
      } finally {
        asyncHandlers.delete(onLeave);
      }
    }
  };
}
function createNamespace(defaultOpts = {}) {
  const contexts = {};
  return {
    get(key, opts = {}) {
      if (!contexts[key]) {
        contexts[key] = createContext({ ...defaultOpts, ...opts });
      }
      return contexts[key];
    }
  };
}
const _globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof global !== "undefined" ? global : {};
const globalKey = "__unctx__";
const defaultNamespace = _globalThis[globalKey] || (_globalThis[globalKey] = createNamespace());
const getContext = (key, opts = {}) => defaultNamespace.get(key, opts);
const asyncHandlersKey = "__unctx_async_handlers__";
const asyncHandlers = _globalThis[asyncHandlersKey] || (_globalThis[asyncHandlersKey] = /* @__PURE__ */ new Set());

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
  createRouter$1({ routes: config.nitro.routeRules })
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
            throw createError$1({ statusCode: 400 });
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
            throw createError$1({ statusCode: 400 });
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

const appConfig = {"name":"vinxi","routers":[{"name":"public","type":"static","base":"/","dir":"./public","root":"/data/valoric-solidstart","order":0,"outDir":"/data/valoric-solidstart/.vinxi/build/public"},{"name":"ssr","type":"http","link":{"client":"client"},"handler":"src/entry-server.tsx","extensions":["js","jsx","ts","tsx"],"target":"server","root":"/data/valoric-solidstart","base":"/","outDir":"/data/valoric-solidstart/.vinxi/build/ssr","order":1},{"name":"client","type":"client","base":"/_build","handler":"src/entry-client.tsx","extensions":["js","jsx","ts","tsx"],"target":"browser","root":"/data/valoric-solidstart","outDir":"/data/valoric-solidstart/.vinxi/build/client","order":2},{"name":"server-fns","type":"http","base":"/_server","handler":"node_modules/.pnpm/@solidjs+start@1.3.2_solid-js@1.9.15_vinxi@0.5.11_@parcel+watcher@2.6.0_@types+node@26._c81e4336c013521cc49887eb48cac484/node_modules/@solidjs/start/dist/runtime/server-handler.js","target":"server","root":"/data/valoric-solidstart","outDir":"/data/valoric-solidstart/.vinxi/build/server-fns","order":3}],"server":{"compressPublicAssets":{"brotli":true},"routeRules":{"/_build/assets/**":{"headers":{"cache-control":"public, immutable, max-age=31536000"}}},"experimental":{"asyncContext":true},"preset":"netlify"},"root":"/data/valoric-solidstart"};
					const buildManifest = {"ssr":{"src/routes/[...404].tsx?pick=default&pick=$css":{"file":"_...404_.js","name":"_...404_","src":"src/routes/[...404].tsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true},"src/routes/index.tsx?pick=default&pick=$css":{"file":"index.js","name":"index","src":"src/routes/index.tsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true},"virtual:$vinxi/handler/ssr":{"file":"ssr.js","name":"ssr","src":"virtual:$vinxi/handler/ssr","isEntry":true,"dynamicImports":["src/routes/[...404].tsx?pick=default&pick=$css","src/routes/[...404].tsx?pick=default&pick=$css","src/routes/index.tsx?pick=default&pick=$css","src/routes/index.tsx?pick=default&pick=$css"],"css":["assets/ssr-BwcikGqN.css"]}},"client":{"_web-CKz3QqrJ.js":{"file":"assets/web-CKz3QqrJ.js","name":"web"},"src/routes/[...404].tsx?pick=default&pick=$css":{"file":"assets/_...404_-CaGBNQ_I.js","name":"_...404_","src":"src/routes/[...404].tsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_web-CKz3QqrJ.js"]},"src/routes/index.tsx?pick=default&pick=$css":{"file":"assets/index-CVG5lXyi.js","name":"index","src":"src/routes/index.tsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true,"imports":["_web-CKz3QqrJ.js"]},"virtual:$vinxi/handler/client":{"file":"assets/client-D4bJkXt2.js","name":"client","src":"virtual:$vinxi/handler/client","isEntry":true,"imports":["_web-CKz3QqrJ.js"],"dynamicImports":["src/routes/[...404].tsx?pick=default&pick=$css","src/routes/index.tsx?pick=default&pick=$css"],"css":["assets/client-BwcikGqN.css"]}},"server-fns":{"_server-fns-CA7PTnD6.js":{"file":"assets/server-fns-CA7PTnD6.js","name":"server-fns","dynamicImports":["src/routes/[...404].tsx?pick=default&pick=$css","src/routes/[...404].tsx?pick=default&pick=$css","src/routes/index.tsx?pick=default&pick=$css","src/routes/index.tsx?pick=default&pick=$css","src/app.tsx"]},"src/app.tsx":{"file":"assets/app-JDQe7D_r.js","name":"app","src":"src/app.tsx","isDynamicEntry":true,"imports":["_server-fns-CA7PTnD6.js"],"css":["assets/app-BwcikGqN.css"]},"src/routes/[...404].tsx?pick=default&pick=$css":{"file":"_...404_.js","name":"_...404_","src":"src/routes/[...404].tsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true},"src/routes/index.tsx?pick=default&pick=$css":{"file":"index.js","name":"index","src":"src/routes/index.tsx?pick=default&pick=$css","isEntry":true,"isDynamicEntry":true},"virtual:$vinxi/handler/server-fns":{"file":"server-fns.js","name":"server-fns","src":"virtual:$vinxi/handler/server-fns","isEntry":true,"imports":["_server-fns-CA7PTnD6.js"]}}};

					const routeManifest = {"ssr":{},"client":{},"server-fns":{}};

        function createProdApp(appConfig) {
          return {
            config: { ...appConfig, buildManifest, routeManifest },
            getRouter(name) {
              return appConfig.routers.find(router => router.name === name)
            }
          }
        }

        function plugin$2(app) {
          const prodApp = createProdApp(appConfig);
          globalThis.app = prodApp;
        }

function plugin$1(app) {
	globalThis.$handle = (event) => app.h3App.handler(event);
}

/**
 * Traverses the module graph and collects assets for a given chunk
 *
 * @param {any} manifest Client manifest
 * @param {string} id Chunk id
 * @param {Map<string, string[]>} assetMap Cache of assets
 * @param {string[]} stack Stack of chunk ids to prevent circular dependencies
 * @returns Array of asset URLs
 */
function findAssetsInViteManifest(manifest, id, assetMap = new Map(), stack = []) {
	if (stack.includes(id)) {
		return [];
	}

	const cached = assetMap.get(id);
	if (cached) {
		return cached;
	}
	const chunk = manifest[id];
	if (!chunk) {
		return [];
	}

	const assets = [
		...(chunk.assets?.filter(Boolean) || []),
		...(chunk.css?.filter(Boolean) || [])
	];
	if (chunk.imports) {
		stack.push(id);
		for (let i = 0, l = chunk.imports.length; i < l; i++) {
			assets.push(...findAssetsInViteManifest(manifest, chunk.imports[i], assetMap, stack));
		}
		stack.pop();
	}
	assets.push(chunk.file);
	const all = Array.from(new Set(assets));
	assetMap.set(id, all);

	return all;
}

/** @typedef {import("../app.js").App & { config: { buildManifest: { [key:string]: any } }}} ProdApp */

function createHtmlTagsForAssets(router, app, assets) {
	return assets
		.filter(
			(asset) =>
				asset.endsWith(".css") ||
				asset.endsWith(".js") ||
				asset.endsWith(".mjs"),
		)
		.map((asset) => ({
			tag: "link",
			attrs: {
				href: joinURL(app.config.server.baseURL ?? "/", router.base, asset),
				key: join$1(app.config.server.baseURL ?? "", router.base, asset),
				...(asset.endsWith(".css")
					? { rel: "stylesheet", fetchPriority: "high" }
					: { rel: "modulepreload" }),
			},
		}));
}

/**
 *
 * @param {ProdApp} app
 * @returns
 */
function createProdManifest(app) {
	const manifest = new Proxy(
		{},
		{
			get(target, routerName) {
				invariant(typeof routerName === "string", "Bundler name expected");
				const router = app.getRouter(routerName);
				const bundlerManifest = app.config.buildManifest[routerName];

				invariant(
					router.type !== "static",
					"manifest not available for static router",
				);
				return {
					handler: router.handler,
					async assets() {
						/** @type {{ [key: string]: string[] }} */
						let assets = {};
						assets[router.handler] = await this.inputs[router.handler].assets();
						for (const route of (await router.internals.routes?.getRoutes()) ??
							[]) {
							assets[route.filePath] = await this.inputs[
								route.filePath
							].assets();
						}
						return assets;
					},
					async routes() {
						return (await router.internals.routes?.getRoutes()) ?? [];
					},
					async json() {
						/** @type {{ [key: string]: { output: string; assets: string[]} }} */
						let json = {};
						for (const input of Object.keys(this.inputs)) {
							json[input] = {
								output: this.inputs[input].output.path,
								assets: await this.inputs[input].assets(),
							};
						}
						return json;
					},
					chunks: new Proxy(
						{},
						{
							get(target, chunk) {
								invariant(typeof chunk === "string", "Chunk expected");
								const chunkPath = join$1(
									router.outDir,
									router.base,
									chunk + ".mjs",
								);
								return {
									import() {
										if (globalThis.$$chunks[chunk + ".mjs"]) {
											return globalThis.$$chunks[chunk + ".mjs"];
										}
										return import(
											/* @vite-ignore */ pathToFileURL(chunkPath).href
										);
									},
									output: {
										path: chunkPath,
									},
								};
							},
						},
					),
					inputs: new Proxy(
						{},
						{
							ownKeys(target) {
								const keys = Object.keys(bundlerManifest)
									.filter((id) => bundlerManifest[id].isEntry)
									.map((id) => id);
								return keys;
							},
							getOwnPropertyDescriptor(k) {
								return {
									enumerable: true,
									configurable: true,
								};
							},
							get(target, input) {
								invariant(typeof input === "string", "Input expected");
								if (router.target === "server") {
									const id =
										input === router.handler
											? virtualId(handlerModule(router))
											: input;
									return {
										assets() {
											return createHtmlTagsForAssets(
												router,
												app,
												findAssetsInViteManifest(bundlerManifest, id),
											);
										},
										output: {
											path: join$1(
												router.outDir,
												router.base,
												bundlerManifest[id].file,
											),
										},
									};
								} else if (router.target === "browser") {
									const id =
										input === router.handler && !input.endsWith(".html")
											? virtualId(handlerModule(router))
											: input;
									return {
										import() {
											return import(
												/* @vite-ignore */ joinURL(
													app.config.server.baseURL ?? "",
													router.base,
													bundlerManifest[id].file,
												)
											);
										},
										assets() {
											return createHtmlTagsForAssets(
												router,
												app,
												findAssetsInViteManifest(bundlerManifest, id),
											);
										},
										output: {
											path: joinURL(
												app.config.server.baseURL ?? "",
												router.base,
												bundlerManifest[id].file,
											),
										},
									};
								}
							},
						},
					),
				};
			},
		},
	);

	return manifest;
}

function plugin() {
	globalThis.MANIFEST =
		createProdManifest(globalThis.app)
			;
}

const chunks = {};
			 



			 function app() {
				 globalThis.$$chunks = chunks;
			 }

const plugins = [
  plugin$2,
plugin$1,
plugin,
app
];

var __defProp$1 = Object.defineProperty;
var __defNormalProp$1 = (obj, key, value) => key in obj ? __defProp$1(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField$1 = (obj, key, value) => __defNormalProp$1(obj, key + "" , value);
function Pt$1(e, r) {
  const t = (e || "").split(";").filter((u) => typeof u == "string" && !!u.trim()), n = t.shift() || "", s = Ct$1(n), i = s.name;
  let a = s.value;
  try {
    a = (r == null ? void 0 : r.decode) === false ? a : ((r == null ? void 0 : r.decode) || decodeURIComponent)(a);
  } catch {
  }
  const o = { name: i, value: a };
  for (const u of t) {
    const c = u.split("="), f = (c.shift() || "").trimStart().toLowerCase(), g = c.join("=");
    switch (f) {
      case "expires": {
        o.expires = new Date(g);
        break;
      }
      case "max-age": {
        o.maxAge = Number.parseInt(g, 10);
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
        o.sameSite = g;
        break;
      }
      default:
        o[f] = g;
    }
  }
  return o;
}
function Ct$1(e) {
  let r = "", t = "";
  const n = e.split("=");
  return n.length > 1 ? (r = n.shift(), t = n.join("=")) : t = e, { name: r, value: t };
}
const ce = "solidFetchEvent";
function Dt$1(e) {
  return { request: getWebRequest(e), response: Mt$1(e), clientAddress: getRequestIP(e), locals: {}, nativeEvent: e };
}
function Lt$1(e) {
  return { ...e };
}
function Ft$1(e) {
  if (!e.context[ce]) {
    const r = Dt$1(e);
    e.context[ce] = r;
  }
  return e.context[ce];
}
function $e$1(e, r) {
  for (const [t, n] of r.entries()) appendResponseHeader(e, t, n);
}
let kt$1 = class kt {
  constructor(r) {
    __publicField$1(this, "event");
    this.event = r;
  }
  get(r) {
    const t = getResponseHeader$1(this.event, r);
    return Array.isArray(t) ? t.join(", ") : t || null;
  }
  has(r) {
    return this.get(r) !== null;
  }
  set(r, t) {
    return setResponseHeader(this.event, r, t);
  }
  delete(r) {
    return removeResponseHeader(this.event, r);
  }
  append(r, t) {
    appendResponseHeader(this.event, r, t);
  }
  getSetCookie() {
    const r = getResponseHeader$1(this.event, "Set-Cookie");
    return Array.isArray(r) ? r : [r];
  }
  forEach(r) {
    return Object.entries(getResponseHeaders(this.event)).forEach(([t, n]) => r(Array.isArray(n) ? n.join(", ") : n, t, this));
  }
  entries() {
    return Object.entries(getResponseHeaders(this.event)).map(([r, t]) => [r, Array.isArray(t) ? t.join(", ") : t])[Symbol.iterator]();
  }
  keys() {
    return Object.keys(getResponseHeaders(this.event))[Symbol.iterator]();
  }
  values() {
    return Object.values(getResponseHeaders(this.event)).map((r) => Array.isArray(r) ? r.join(", ") : r)[Symbol.iterator]();
  }
  [Symbol.iterator]() {
    return this.entries()[Symbol.iterator]();
  }
};
function Mt$1(e) {
  return { get status() {
    return getResponseStatus(e);
  }, set status(r) {
    setResponseStatus$1(e, r);
  }, get statusText() {
    return getResponseStatusText(e);
  }, set statusText(r) {
    setResponseStatus$1(e, getResponseStatus(e), r);
  }, headers: new kt$1(e) };
}
const H$1 = { NORMAL: 0, WILDCARD: 1, PLACEHOLDER: 2 };
function Ut$1(e = {}) {
  const r = { options: e, rootNode: dr(), staticRoutesMap: {} }, t = (n) => e.strictTrailingSlash ? n : n.replace(/\/$/, "") || "/";
  if (e.routes) for (const n in e.routes) Be(r, t(n), e.routes[n]);
  return { ctx: r, lookup: (n) => jt$1(r, t(n)), insert: (n, s) => Be(r, t(n), s), remove: (n) => $t$1(r, t(n)) };
}
function jt$1(e, r) {
  const t = e.staticRoutesMap[r];
  if (t) return t.data;
  const n = r.split("/"), s = {};
  let i = false, a = null, o = e.rootNode, u = null;
  for (let c = 0; c < n.length; c++) {
    const f = n[c];
    o.wildcardChildNode !== null && (a = o.wildcardChildNode, u = n.slice(c).join("/"));
    const g = o.children.get(f);
    if (g === void 0) {
      if (o && o.placeholderChildren.length > 1) {
        const b = n.length - c;
        o = o.placeholderChildren.find((l) => l.maxDepth === b) || null;
      } else o = o.placeholderChildren[0] || null;
      if (!o) break;
      o.paramName && (s[o.paramName] = f), i = true;
    } else o = g;
  }
  return (o === null || o.data === null) && a !== null && (o = a, s[o.paramName || "_"] = u, i = true), o ? i ? { ...o.data, params: i ? s : void 0 } : o.data : null;
}
function Be(e, r, t) {
  let n = true;
  const s = r.split("/");
  let i = e.rootNode, a = 0;
  const o = [i];
  for (const u of s) {
    let c;
    if (c = i.children.get(u)) i = c;
    else {
      const f = Bt$1(u);
      c = dr({ type: f, parent: i }), i.children.set(u, c), f === H$1.PLACEHOLDER ? (c.paramName = u === "*" ? `_${a++}` : u.slice(1), i.placeholderChildren.push(c), n = false) : f === H$1.WILDCARD && (i.wildcardChildNode = c, c.paramName = u.slice(3) || "_", n = false), o.push(c), i = c;
    }
  }
  for (const [u, c] of o.entries()) c.maxDepth = Math.max(o.length - u, c.maxDepth || 0);
  return i.data = t, n === true && (e.staticRoutesMap[r] = i), i;
}
function $t$1(e, r) {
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
function dr(e = {}) {
  return { type: e.type || H$1.NORMAL, maxDepth: 0, parent: e.parent || null, children: /* @__PURE__ */ new Map(), data: e.data || null, paramName: e.paramName || null, wildcardChildNode: null, placeholderChildren: [] };
}
function Bt$1(e) {
  return e.startsWith("**") ? H$1.WILDCARD : e[0] === ":" || e === "*" ? H$1.PLACEHOLDER : H$1.NORMAL;
}
const pr = [{ page: true, $component: { src: "src/routes/[...404].tsx?pick=default&pick=$css", build: () => import('../build/_...404_.mjs'), import: () => import('../build/_...404_.mjs') }, path: "/*404", filePath: "/data/valoric-solidstart/src/routes/[...404].tsx" }, { page: true, $component: { src: "src/routes/index.tsx?pick=default&pick=$css", build: () => import('../build/index.mjs'), import: () => import('../build/index.mjs') }, path: "/", filePath: "/data/valoric-solidstart/src/routes/index.tsx" }], Ht$1 = Vt$1(pr.filter((e) => e.page));
function Vt$1(e) {
  function r(t, n, s, i) {
    const a = Object.values(t).find((o) => s.startsWith(o.id + "/"));
    return a ? (r(a.children || (a.children = []), n, s.slice(a.id.length)), t) : (t.push({ ...n, id: s, path: s.replace(/\([^)/]+\)/g, "").replace(/\/+/g, "/") }), t);
  }
  return e.sort((t, n) => t.path.length - n.path.length).reduce((t, n) => r(t, n, n.path, n.path), []);
}
function qt$1(e) {
  return e.$HEAD || e.$GET || e.$POST || e.$PUT || e.$PATCH || e.$DELETE;
}
Ut$1({ routes: pr.reduce((e, r) => {
  if (!qt$1(r)) return e;
  let t = r.path.replace(/\([^)/]+\)/g, "").replace(/\/+/g, "/").replace(/\*([^/]*)/g, (n, s) => `**:${s}`).split("/").map((n) => n.startsWith(":") || n.startsWith("*") ? n : encodeURIComponent(n)).join("/");
  if (/:[^/]*\?/g.test(t)) throw new Error(`Optional parameters are not supported in API routes: ${t}`);
  if (e[t]) throw new Error(`Duplicate API routes for "${t}" found at "${e[t].route.path}" and "${r.path}"`);
  return e[t] = { route: r }, e;
}, {}) });
var Yt$1 = " ";
const Gt$1 = { style: (e) => ssrElement("style", e.attrs, () => e.children, true), link: (e) => ssrElement("link", e.attrs, void 0, true), script: (e) => e.attrs.src ? ssrElement("script", mergeProps(() => e.attrs, { get id() {
  return e.key;
} }), () => ssr(Yt$1), true) : null, noscript: (e) => ssrElement("noscript", e.attrs, () => escape(e.children), true) };
function Wt$1(e, r) {
  let { tag: t, attrs: { key: n, ...s } = { key: void 0 }, children: i } = e;
  return Gt$1[t]({ attrs: { ...s, nonce: r }, key: n, children: i });
}
function Xt$1(e, r, t, n = "default") {
  return lazy(async () => {
    var _a2;
    {
      const i = (await e.import())[n], o = (await ((_a2 = r.inputs) == null ? void 0 : _a2[e.src].assets())).filter((c) => c.tag === "style" || c.attrs.rel === "stylesheet");
      return { default: (c) => [...o.map((f) => Wt$1(f)), createComponent(i, c)] };
    }
  });
}
function vr() {
  function e(t) {
    return { ...t, ...t.$$route ? t.$$route.require().route : void 0, info: { ...t.$$route ? t.$$route.require().route.info : {}, filesystem: true }, component: t.$component && Xt$1(t.$component, globalThis.MANIFEST.client, globalThis.MANIFEST.ssr), children: t.children ? t.children.map(e) : void 0 };
  }
  return Ht$1.map(e);
}
let He;
const fo = isServer ? () => getRequestEvent().routes : () => He || (He = vr());
function Zt$1(e) {
  const r = getCookie(e.nativeEvent, "flash");
  if (r) try {
    let t = JSON.parse(r);
    if (!t || !t.result) return;
    const n = [...t.input.slice(0, -1), new Map(t.input[t.input.length - 1])], s = t.error ? new Error(t.result) : t.result;
    return { input: n, url: t.url, pending: false, result: t.thrown ? void 0 : s, error: t.thrown ? s : void 0 };
  } catch (t) {
    console.error(t);
  } finally {
    setCookie(e.nativeEvent, "flash", "", { maxAge: 0 });
  }
}
async function Jt$1(e) {
  const r = globalThis.MANIFEST.client;
  return globalThis.MANIFEST.ssr, e.response.headers.set("Content-Type", "text/html"), Object.assign(e, { manifest: await r.json(), assets: [...await r.inputs[r.handler].assets()], router: { submission: Zt$1(e) }, routes: vr(), complete: false, $islands: /* @__PURE__ */ new Set() });
}
const Kt$1 = /* @__PURE__ */ new Set([301, 302, 303, 307, 308]);
function Qt$1(e) {
  return e.status && Kt$1.has(e.status) ? e.status : 302;
}
const xt$1 = {};
let en$1 = (function(e) {
  return e[e.AggregateError = 1] = "AggregateError", e[e.ArrowFunction = 2] = "ArrowFunction", e[e.ErrorPrototypeStack = 4] = "ErrorPrototypeStack", e[e.ObjectAssign = 8] = "ObjectAssign", e[e.BigIntTypedArray = 16] = "BigIntTypedArray", e[e.RegExp = 32] = "RegExp", e[e.Temporal = 64] = "Temporal", e;
})({});
const _ = Symbol.asyncIterator, gr = Symbol.hasInstance, V$1 = Symbol.isConcatSpreadable, I = Symbol.iterator, mr = Symbol.match, hr = Symbol.matchAll, br = Symbol.replace, yr = Symbol.search, Sr = Symbol.species, Rr = Symbol.split, Er = Symbol.toPrimitive, q$1 = Symbol.toStringTag, wr = Symbol.unscopables, rn$1 = { 0: "Symbol.asyncIterator", 1: "Symbol.hasInstance", 2: "Symbol.isConcatSpreadable", 3: "Symbol.iterator", 4: "Symbol.match", 5: "Symbol.matchAll", 6: "Symbol.replace", 7: "Symbol.search", 8: "Symbol.species", 9: "Symbol.split", 10: "Symbol.toPrimitive", 11: "Symbol.toStringTag", 12: "Symbol.unscopables" }, Ar = { [_]: 0, [gr]: 1, [V$1]: 2, [I]: 3, [mr]: 4, [hr]: 5, [br]: 6, [yr]: 7, [Sr]: 8, [Rr]: 9, [Er]: 10, [q$1]: 11, [wr]: 12 }, tn$1 = { 0: _, 1: gr, 2: V$1, 3: I, 4: mr, 5: hr, 6: br, 7: yr, 8: Sr, 9: Rr, 10: Er, 11: q$1, 12: wr }, nn$1 = { 2: "!0", 3: "!1", 1: "void 0", 0: "null", 4: "-0", 5: "1/0", 6: "-1/0", 7: "0/0" }, sn$1 = { 2: true, 3: false, 1: void 0, 0: null, 4: -0, 5: Number.POSITIVE_INFINITY, 6: Number.NEGATIVE_INFINITY, 7: NaN }, Tr = { 0: "Error", 1: "EvalError", 2: "RangeError", 3: "ReferenceError", 4: "SyntaxError", 5: "TypeError", 6: "URIError" }, an$1 = { 0: Error, 1: EvalError, 2: RangeError, 3: ReferenceError, 4: SyntaxError, 5: TypeError, 6: URIError };
function p(e, r, t, n, s, i, a, o, u, c, f, g) {
  return { t: e, i: r, s: t, c: n, m: s, p: i, e: a, a: o, f: u, b: c, o: f, l: g };
}
function L(e) {
  return p(2, void 0, e, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
const _r = L(2), Ir = L(3), on$1 = L(1), un$1 = L(0), ln$1 = L(4), cn$1 = L(5), fn$1 = L(6), dn$1 = L(7);
function pn$1(e) {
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
function w(e) {
  let r = "", t = 0, n;
  for (let s = 0, i = e.length; s < i; s++) n = pn$1(e[s]), n && (r += e.slice(t, s) + n, t = s + 1);
  return t === 0 ? r = e : r += e.slice(t), r;
}
function vn$1(e) {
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
  return e.replace(/(\\\\|\\"|\\n|\\r|\\b|\\t|\\f|\\u2028|\\u2029|\\x3C)/g, vn$1);
}
const gn$1 = { parsing: 1, serialization: 2, deserialization: 3 };
function mn$1(e) {
  return `Seroval Error (step: ${gn$1[e]})`;
}
const hn$1 = (e, r) => mn$1(e);
var zr = class extends Error {
  constructor(e, r) {
    super(hn$1(e)), this.cause = r;
  }
}, Ve = class extends zr {
  constructor(e) {
    super("parsing", e);
  }
}, bn$1 = class bn extends zr {
  constructor(e) {
    super("deserialization", e);
  }
};
function O(e) {
  return `Seroval Error (specific: ${e})`;
}
var M = class extends Error {
  constructor(e) {
    super(O(1)), this.value = e;
  }
}, N = class extends Error {
  constructor(e) {
    super(O(2));
  }
}, Or = class extends Error {
  constructor(e) {
    super(O(3));
  }
}, ie = class extends Error {
  constructor(e) {
    super(O(4));
  }
}, yn$1 = class yn extends Error {
  constructor(e) {
    super(O(5)), this.value = e;
  }
}, Sn$1 = class Sn extends Error {
  constructor(e) {
    super(O(6));
  }
}, Rn$1 = class Rn extends Error {
  constructor(e) {
    super(O(7));
  }
}, R = class extends Error {
  constructor(e) {
    super(O(8));
  }
}, Nr = class extends Error {
  constructor(e) {
    super(O(9));
  }
};
const te = "__SEROVAL_REFS__", ne = "self.$R";
function En$1(e) {
  return e == null ? `${ne}=${ne}||[]` : `(${ne}=${ne}||{})["${w(e)}"]=[]`;
}
const Pr = /* @__PURE__ */ new Map(), B = /* @__PURE__ */ new Map();
function Cr(e) {
  return Pr.has(e);
}
function wn$1(e) {
  return B.has(e);
}
function An$1(e) {
  if (Cr(e)) return Pr.get(e);
  throw new yn$1(e);
}
function Tn(e) {
  if (wn$1(e)) return B.get(e);
  throw new Sn$1(e);
}
typeof globalThis < "u" ? Object.defineProperty(globalThis, te, { value: B, configurable: true, writable: false, enumerable: false }) : typeof self < "u" ? Object.defineProperty(self, te, { value: B, configurable: true, writable: false, enumerable: false }) : typeof global < "u" && Object.defineProperty(global, te, { value: B, configurable: true, writable: false, enumerable: false });
function Re(e) {
  return e instanceof EvalError ? 1 : e instanceof RangeError ? 2 : e instanceof ReferenceError ? 3 : e instanceof SyntaxError ? 4 : e instanceof TypeError ? 5 : e instanceof URIError ? 6 : 0;
}
function _n(e) {
  const r = Tr[Re(e)];
  return e.name !== r ? { name: e.name } : e.constructor.name !== r ? { name: e.constructor.name } : {};
}
function Dr(e, r) {
  let t = _n(e);
  const n = Object.getOwnPropertyNames(e);
  for (let s = 0, i = n.length, a; s < i; s++) a = n[s], a !== "name" && a !== "message" && (a === "stack" ? r & 4 && (t = t || {}, t[a] = e[a]) : (t = t || {}, t[a] = e[a]));
  return t;
}
function Lr(e) {
  return Object.isFrozen(e) ? 3 : Object.isSealed(e) ? 2 : Object.isExtensible(e) ? 0 : 1;
}
function In(e) {
  switch (e) {
    case Number.POSITIVE_INFINITY:
      return cn$1;
    case Number.NEGATIVE_INFINITY:
      return fn$1;
  }
  return e !== e ? dn$1 : Object.is(e, -0) ? ln$1 : p(0, void 0, e, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function Fr(e) {
  return p(1, void 0, w(e), void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function zn(e) {
  return p(3, void 0, "" + e, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function On(e) {
  return p(4, e, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function Nn$1(e, r) {
  const t = r.valueOf();
  return p(5, e, t !== t ? "" : r.toISOString(), void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function P(e, r, t) {
  return p(36, e, t.toString(), r, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function Pn(e, r) {
  return p(6, e, void 0, w(r.source), r.flags, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function Cn$1(e, r) {
  return p(17, e, Ar[r], void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function Dn(e, r) {
  return p(18, e, w(An$1(r)), void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function kr(e, r, t) {
  return p(25, e, t, w(r), void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function Ln(e, r, t) {
  return p(9, e, void 0, void 0, void 0, void 0, void 0, t, void 0, void 0, Lr(r), void 0);
}
function Fn(e, r) {
  return p(21, e, void 0, void 0, void 0, void 0, void 0, void 0, r, void 0, void 0, void 0);
}
const Ee = 1e6;
function kn(e, r, t) {
  if (r.length > Ee) throw new M(r);
  return p(15, e, void 0, r.constructor.name, void 0, void 0, void 0, void 0, t, r.byteOffset, void 0, r.length);
}
function Mn(e, r, t) {
  if (r.length > Ee) throw new M(r);
  return p(16, e, void 0, r.constructor.name, void 0, void 0, void 0, void 0, t, r.byteOffset, void 0, r.length);
}
function Un(e, r, t) {
  if (r.byteLength > Ee) throw new M(r);
  return p(20, e, void 0, void 0, void 0, void 0, void 0, void 0, t, r.byteOffset, void 0, r.byteLength);
}
function jn(e, r, t) {
  return p(13, e, Re(r), void 0, w(r.message), t, void 0, void 0, void 0, void 0, void 0, void 0);
}
function $n(e, r, t) {
  return p(14, e, Re(r), void 0, w(r.message), t, void 0, void 0, void 0, void 0, void 0, void 0);
}
function Bn(e, r) {
  return p(7, e, void 0, void 0, void 0, void 0, void 0, r, void 0, void 0, void 0, void 0);
}
function Hn(e, r) {
  return p(28, void 0, void 0, void 0, void 0, void 0, void 0, [e, r], void 0, void 0, void 0, void 0);
}
function Vn(e, r) {
  return p(30, void 0, void 0, void 0, void 0, void 0, void 0, [e, r], void 0, void 0, void 0, void 0);
}
function qn(e, r, t) {
  return p(31, e, void 0, void 0, void 0, void 0, void 0, t, r, void 0, void 0, void 0);
}
function Yn(e, r) {
  return p(32, e, void 0, void 0, void 0, void 0, void 0, void 0, r, void 0, void 0, void 0);
}
function Gn(e, r) {
  return p(33, e, void 0, void 0, void 0, void 0, void 0, void 0, r, void 0, void 0, void 0);
}
function Wn(e, r) {
  return p(34, e, void 0, void 0, void 0, void 0, void 0, void 0, r, void 0, void 0, void 0);
}
function Xn(e, r, t, n) {
  return p(35, e, t, void 0, void 0, void 0, void 0, r, void 0, void 0, void 0, n);
}
var Zn = class {
  constructor(e, r) {
    this.value = e, this.replacement = r;
  }
};
const ae = () => {
  const e = { p: 0, s: 0, f: 0 };
  return e.p = new Promise((r, t) => {
    e.s = r, e.f = t;
  }), e;
}, Jn = (e, r) => {
  e.s(r), e.p.s = 1, e.p.v = r;
}, Kn = (e, r) => {
  e.f(r), e.p.s = 2, e.p.v = r;
}, Qn = ae.toString(), xn = Jn.toString(), es = Kn.toString(), Mr = () => {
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
}, rs = Mr.toString(), Ur = (e) => (r) => () => {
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
}, ts = Ur.toString(), jr = (e, r) => (t) => () => {
  let n = 0, s = -1, i = false;
  const a = [], o = [], u = { finalize(f = 0, g = o.length) {
    for (; f < g; f++) o[f].s({ done: true, value: void 0 });
  } };
  t.on({ next(f) {
    const g = o.shift();
    g && g.s({ done: false, value: f }), a.push(f);
  }, throw(f) {
    const g = o.shift();
    g && g.f(f), u.finalize(), s = a.length, i = true, a.push(f);
  }, return(f) {
    const g = o.shift();
    g && g.s({ done: true, value: f }), u.finalize(), s = a.length, a.push(f);
  } });
  const c = { [e]() {
    return c;
  }, next() {
    if (s === -1) {
      const b = n++;
      if (b >= a.length) {
        const l = r();
        return o.push(l), l.p;
      }
      return { done: false, value: a[b] };
    }
    if (n > s) return { done: true, value: void 0 };
    const f = n++, g = a[f];
    if (f !== s) return { done: false, value: g };
    if (i) throw g;
    return { done: true, value: g };
  } };
  return c;
}, ns = jr.toString(), $r = (e) => {
  const r = atob(e), t = r.length, n = new Uint8Array(t);
  for (let s = 0; s < t; s++) n[s] = r.charCodeAt(s);
  return n.buffer;
}, ss = $r.toString();
function is(e) {
  return "__SEROVAL_SEQUENCE__" in e;
}
function Br(e, r, t) {
  return { __SEROVAL_SEQUENCE__: true, v: e, t: r, d: t };
}
function as(e) {
  const r = [];
  let t = -1, n = -1;
  const s = e[I]();
  for (; ; ) try {
    const i = s.next();
    if (r.push(i.value), i.done) {
      n = r.length - 1;
      break;
    }
  } catch (i) {
    t = r.length, r.push(i);
  }
  return Br(r, t, n);
}
const os = Ur(I);
function us(e) {
  return os(e);
}
const ls = {}, cs = {}, fs = { 0: {}, 1: {}, 2: {}, 3: {}, 4: {}, 5: {} }, ds = { 0: "[]", 1: Qn, 2: xn, 3: es, 4: rs, 5: ss };
function ps(e) {
  return "__SEROVAL_STREAM__" in e;
}
function Q$1() {
  return Mr();
}
function vs(e) {
  const r = Q$1(), t = e[_]();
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
const gs = jr(_, ae);
function ms(e) {
  return gs(e);
}
function hs(e, r) {
  return { plugins: r.plugins, mode: e, marked: /* @__PURE__ */ new Set(), features: 127 ^ (r.disabledFeatures || 0), refs: r.refs || /* @__PURE__ */ new Map(), depthLimit: r.depthLimit || 1e3 };
}
function bs(e, r) {
  e.marked.add(r);
}
function Hr(e, r) {
  const t = e.refs.size;
  return e.refs.set(r, t), t;
}
function oe(e, r) {
  const t = e.refs.get(r);
  return t != null ? (bs(e, t), { type: 1, value: On(t) }) : { type: 0, value: Hr(e, r) };
}
function we(e, r) {
  const t = oe(e, r);
  return t.type === 1 ? t : Cr(r) ? { type: 2, value: Dn(t.value, r) } : t;
}
function F(e, r) {
  const t = we(e, r);
  if (t.type !== 0) return t.value;
  if (r in Ar) return Cn$1(t.value, r);
  throw new M(r);
}
function U$1(e, r) {
  const t = oe(e, fs[r]);
  return t.type === 1 ? t.value : p(26, t.value, r, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
}
function ys(e) {
  const r = oe(e, ls);
  return r.type === 1 ? r.value : p(27, r.value, void 0, void 0, void 0, void 0, void 0, void 0, F(e, I), void 0, void 0, void 0);
}
function Ss(e) {
  const r = oe(e, cs);
  return r.type === 1 ? r.value : p(29, r.value, void 0, void 0, void 0, void 0, void 0, [U$1(e, 1), F(e, _)], void 0, void 0, void 0, void 0);
}
function Rs(e, r, t, n) {
  return p(t ? 11 : 10, e, void 0, void 0, void 0, n, void 0, void 0, void 0, void 0, Lr(r), void 0);
}
function Es(e, r, t, n) {
  return p(8, r, void 0, void 0, void 0, void 0, { k: t, v: n }, void 0, U$1(e, 0), void 0, void 0, void 0);
}
function ws(e, r, t) {
  return p(22, r, t, void 0, void 0, void 0, void 0, void 0, U$1(e, 1), void 0, void 0, void 0);
}
function As(e, r, t) {
  const n = new Uint8Array(t);
  let s = "";
  for (let i = 0, a = n.length; i < a; i++) s += String.fromCharCode(n[i]);
  return p(19, r, w(btoa(s)), void 0, void 0, void 0, void 0, void 0, U$1(e, 5), void 0, void 0, void 0);
}
function Vr(e, r) {
  for (let t = 0, n = r.length; t < n; t++) {
    const s = r[t];
    e.has(s) || (e.add(s), s.extends && Vr(e, s.extends));
  }
}
function Ae$1(e) {
  if (e) {
    const r = /* @__PURE__ */ new Set();
    return Vr(r, e), [...r];
  }
}
function Ts(e) {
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
      throw new Rn$1(e);
  }
}
function Te$1(e) {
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
function _s(e) {
  switch (e) {
    case _:
    case V$1:
    case q$1:
    case I:
      return true;
    default:
      return false;
  }
}
const _e = 1e6, Is = 1e4, zs = 2e4;
function qr(e, r) {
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
const Os = 1e3;
function Ns(e, r) {
  var t;
  const n = r.refs || /* @__PURE__ */ new Map();
  return "types" in n || Object.assign(n, { types: /* @__PURE__ */ new Map() }), { mode: e, plugins: r.plugins, refs: n, features: (t = r.features) !== null && t !== void 0 ? t : 127 ^ (r.disabledFeatures || 0), depthLimit: r.depthLimit || Os };
}
function Ps(e) {
  return { mode: 1, base: Ns(1, e), child: void 0, state: { marked: new Set(e.markedRefs) } };
}
var Cs = class {
  constructor(e, r) {
    this._p = e, this.depth = r;
  }
  deserialize(e) {
    return m(this._p, this.depth, e);
  }
};
function Yr(e, r) {
  if (r < 0 || !Number.isFinite(r) || !Number.isInteger(r)) throw new R({ t: 4, i: r });
  if (e.refs.has(r)) throw new Error("Conflicted ref id: " + r);
}
function Gr(e) {
  return !!e && typeof e == "object" && "then" in e && typeof e.then == "function";
}
function Ds(e, r, t) {
  return Yr(e.base, r), e.state.marked.has(r) && e.base.refs.set(r, t), t;
}
function Ls(e, r, t) {
  return Yr(e.base, r), e.base.refs.set(r, t), t;
}
function h(e, r, t) {
  return e.mode === 1 ? Ds(e, r, t) : Ls(e, r, t);
}
function be(e, r, t) {
  if (Object.hasOwn(r, t)) return r[t];
  throw new R(e);
}
function Fs(e, r) {
  return h(e, r.i, Tn(z(r.s)));
}
function ks(e, r, t) {
  const n = t.a, s = n.length, i = h(e, t.i, new Array(s));
  for (let a = 0, o; a < s; a++) o = n[a], o && (i[a] = m(e, r, o));
  return qr(i, t.o), i;
}
function qe(e, r, t) {
  Te$1(r) ? e[r] = t : Object.defineProperty(e, r, { value: t, configurable: true, enumerable: true, writable: true });
}
function Ms(e, r, t, n, s) {
  if (typeof n == "string") qe(t, z(n), m(e, r, s));
  else {
    const i = m(e, r, n);
    switch (typeof i) {
      case "string":
        qe(t, i, m(e, r, s));
        break;
      case "symbol":
        _s(i) && (t[i] = m(e, r, s));
        break;
      default:
        throw new R(n);
    }
  }
}
function Wr(e, r, t) {
  e.base.refs.types.set(r, t);
}
function ue(e, r, t, n) {
  if (e.base.refs.types.get(t) !== n) throw new R(r);
}
function Xr(e, r, t, n) {
  const s = t.k;
  if (s.length > 0) for (let i = 0, a = t.v, o = s.length; i < o; i++) Ms(e, r, n, s[i], a[i]);
  return n;
}
function Us(e, r, t) {
  const n = h(e, t.i, t.t === 10 ? {} : /* @__PURE__ */ Object.create(null));
  return Xr(e, r, t.p, n), qr(n, t.o), n;
}
function js(e, r) {
  return h(e, r.i, new Date(r.s));
}
function $s(e, r) {
  if (!(e.base.features & 64)) throw new N(r);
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
      throw new R(r);
  }
  return h(e, r.i, t);
}
function Bs(e, r) {
  if (e.base.features & 32) {
    const t = z(r.c);
    if (t.length > zs) throw new R(r);
    return h(e, r.i, new RegExp(t, r.m));
  }
  throw new N(r);
}
function Hs(e, r, t) {
  const n = h(e, t.i, /* @__PURE__ */ new Set());
  for (let s = 0, i = t.a, a = i.length; s < a; s++) n.add(m(e, r, i[s]));
  return n;
}
function Vs(e, r, t) {
  const n = h(e, t.i, /* @__PURE__ */ new Map());
  for (let s = 0, i = t.e.k, a = t.e.v, o = i.length; s < o; s++) n.set(m(e, r, i[s]), m(e, r, a[s]));
  return n;
}
function qs(e, r) {
  if (r.s.length > _e) throw new R(r);
  return h(e, r.i, $r(z(r.s)));
}
function Ys(e, r, t) {
  var n;
  const s = Ts(t.c), i = m(e, r, t.f), a = (n = t.b) !== null && n !== void 0 ? n : 0;
  if (a < 0 || a > i.byteLength || t.l > _e) throw new R(t);
  return h(e, t.i, new s(i, a, t.l));
}
function Gs(e, r, t) {
  var n;
  const s = m(e, r, t.f), i = (n = t.b) !== null && n !== void 0 ? n : 0;
  if (i < 0 || i > s.byteLength || t.l > _e) throw new R(t);
  return h(e, t.i, new DataView(s, i, t.l));
}
function Zr(e, r, t, n) {
  if (t.p) {
    const s = Xr(e, r, t.p, {});
    Object.defineProperties(n, Object.getOwnPropertyDescriptors(s));
  }
  return n;
}
function Ws(e, r, t) {
  return Zr(e, r, t, h(e, t.i, new AggregateError([], z(t.m))));
}
function Xs(e, r, t) {
  const n = be(t, an$1, t.s);
  return Zr(e, r, t, h(e, t.i, new n(z(t.m))));
}
function Zs(e, r, t) {
  const n = ae(), s = h(e, t.i, n.p), i = m(e, r, t.f);
  if (Gr(i)) throw new R(t.f);
  return t.s ? n.s(i) : n.f(i), s;
}
function Js(e, r, t) {
  return h(e, t.i, Object(m(e, r, t.f)));
}
function Ks(e, r, t) {
  const n = e.base.plugins;
  if (n) {
    const s = z(t.c);
    for (let i = 0, a = n.length; i < a; i++) {
      const o = n[i];
      if (o.tag === s) return h(e, t.i, o.deserialize(t.s, new Cs(e, r), { id: t.i }));
    }
  }
  throw new Or(t.c);
}
function Qs(e, r) {
  const t = h(e, r.i, h(e, r.s, ae()).p);
  return Wr(e, r.s, 22), t;
}
function xs(e, r, t) {
  const n = e.base.refs.get(t.i);
  if (n) {
    ue(e, t, t.i, 22);
    const s = m(e, r, t.a[1]);
    if (Gr(s)) throw new R(t.a[1]);
    t.t === 23 ? n.s(s) : n.f(s);
    return;
  }
  throw new ie("Promise");
}
function ei(e, r, t) {
  return m(e, r, t.a[0]), us(m(e, r, t.a[1]));
}
function ri(e, r, t) {
  return m(e, r, t.a[0]), ms(m(e, r, t.a[1]));
}
function ti(e, r, t) {
  const n = h(e, t.i, Q$1());
  Wr(e, t.i, 31);
  const s = t.a, i = s.length;
  if (i) for (let a = 0; a < i; a++) m(e, r, s[a]);
  return n;
}
function ni(e, r, t) {
  const n = e.base.refs.get(t.i);
  if (n) {
    ue(e, t, t.i, 31), n.next(m(e, r, t.f));
    return;
  }
  throw new ie("Stream");
}
function si(e, r, t) {
  const n = e.base.refs.get(t.i);
  if (n) {
    ue(e, t, t.i, 31), n.throw(m(e, r, t.f));
    return;
  }
  throw new ie("Stream");
}
function ii(e, r, t) {
  const n = e.base.refs.get(t.i);
  if (n) {
    ue(e, t, t.i, 31), n.return(m(e, r, t.f));
    return;
  }
  throw new ie("Stream");
}
function ai(e, r, t) {
  m(e, r, t.f);
}
function oi(e, r, t) {
  m(e, r, t.a[1]);
}
function ui(e, r, t) {
  const n = h(e, t.i, Br([], t.s, t.l));
  for (let s = 0, i = t.a.length; s < i; s++) n.v[s] = m(e, r, t.a[s]);
  return n;
}
function m(e, r, t) {
  if (r > e.base.depthLimit) throw new Nr(e.base.depthLimit);
  switch (r += 1, t.t) {
    case 2:
      return be(t, sn$1, t.s);
    case 0:
      return Number(t.s);
    case 1:
      return z(String(t.s));
    case 3:
      if (String(t.s).length > Is) throw new R(t);
      return BigInt(t.s);
    case 4:
      return e.base.refs.get(t.i);
    case 18:
      return Fs(e, t);
    case 9:
      return ks(e, r, t);
    case 10:
    case 11:
      return Us(e, r, t);
    case 5:
      return js(e, t);
    case 6:
      return Bs(e, t);
    case 7:
      return Hs(e, r, t);
    case 8:
      return Vs(e, r, t);
    case 19:
      return qs(e, t);
    case 16:
    case 15:
      return Ys(e, r, t);
    case 20:
      return Gs(e, r, t);
    case 14:
      return Ws(e, r, t);
    case 13:
      return Xs(e, r, t);
    case 12:
      return Zs(e, r, t);
    case 17:
      return be(t, tn$1, t.s);
    case 21:
      return Js(e, r, t);
    case 25:
      return Ks(e, r, t);
    case 22:
      return Qs(e, t);
    case 23:
    case 24:
      return xs(e, r, t);
    case 28:
      return ei(e, r, t);
    case 30:
      return ri(e, r, t);
    case 31:
      return ti(e, r, t);
    case 32:
      return ni(e, r, t);
    case 33:
      return si(e, r, t);
    case 34:
      return ii(e, r, t);
    case 27:
      return ai(e, r, t);
    case 29:
      return oi(e, r, t);
    case 35:
      return ui(e, r, t);
    case 36:
      return $s(e, t);
    default:
      throw new N(t);
  }
}
function li(e, r) {
  try {
    return m(e, 0, r);
  } catch (t) {
    throw new bn$1(t);
  }
}
const ci = () => T, fi = ci.toString(), Jr = /=>/.test(fi);
function Kr(e, r) {
  return Jr ? (e.length === 1 ? e[0] : "(" + e.join(",") + ")") + "=>" + (r.startsWith("{") ? "(" + r + ")" : r) : "function(" + e.join(",") + "){return " + r + "}";
}
function di(e, r) {
  return Jr ? (e.length === 1 ? e[0] : "(" + e.join(",") + ")") + "=>{" + r + "}" : "function(" + e.join(",") + "){" + r + "}";
}
const pi = "hjkmoquxzABCDEFGHIJKLNPQRTUVWXYZ$_", Ye = 34, vi = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$_", Ge = 64;
function gi(e) {
  let r = e % Ye, t = pi[r];
  for (e = (e - r) / Ye; e > 0; ) r = e % Ge, t += vi[r], e = (e - r) / Ge;
  return t;
}
const mi = /^[$A-Z_][0-9A-Z_$]*$/i;
function Qr(e) {
  const r = e[0];
  return (r === "$" || r === "_" || r >= "A" && r <= "Z" || r >= "a" && r <= "z") && mi.test(e);
}
function Z$1(e) {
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
function hi(e) {
  const r = [];
  let t = e[0];
  for (let n = 1, s = e.length, i, a = t; n < s; n++) i = e[n], i.t === 0 && i.v === a.v ? t = { t: 0, s: i.s, k: void 0, v: Z$1(t) } : i.t === 2 && i.s === a.s ? t = { t: 2, s: Z$1(t), k: i.k, v: i.v } : i.t === 1 && i.s === a.s ? t = { t: 1, s: Z$1(t), k: void 0, v: i.v } : i.t === 3 && i.s === a.s ? t = { t: 3, s: Z$1(t), k: i.k, v: void 0 } : (r.push(t), t = i), a = i;
  return r.push(t), r;
}
function xr(e) {
  if (e.length) {
    let r = "";
    const t = hi(e);
    for (let n = 0, s = t.length; n < s; n++) r += Z$1(t[n]) + ",";
    return r;
  }
}
const bi = "Object.create(null)", yi = "new Set", Si = "new Map", Ri = "Promise.resolve", Ei = "Promise.reject", wi = { 3: "Object.freeze", 2: "Object.seal", 1: "Object.preventExtensions", 0: void 0 };
function Ai(e, r) {
  return { mode: e, plugins: r.plugins, features: r.features, marked: new Set(r.markedRefs), stack: [], flags: [], assignments: [] };
}
function Ti(e) {
  return { mode: 2, base: Ai(2, e), state: e, child: void 0 };
}
var _i = class {
  constructor(e) {
    this._p = e;
  }
  serialize(e) {
    return d(this._p, e);
  }
};
function Ii(e, r) {
  let t = e.valid.get(r);
  t == null && (t = e.valid.size, e.valid.set(r, t));
  let n = e.vars[t];
  return n == null && (n = gi(t), e.vars[t] = n), n;
}
function zi(e) {
  return "$R[" + e + "]";
}
function v(e, r) {
  return e.mode === 1 ? Ii(e.state, r) : zi(r);
}
function S(e, r) {
  e.marked.add(r);
}
function ye(e, r) {
  return e.marked.has(r);
}
function Ie$1(e, r, t) {
  r !== 0 && (S(e.base, t), e.base.flags.push({ type: r, value: v(e, t) }));
}
function Oi(e) {
  let r = "";
  for (let t = 0, n = e.flags, s = n.length; t < s; t++) {
    const i = n[t];
    r += wi[i.type] + "(" + i.value + "),";
  }
  return r;
}
function Ni(e) {
  const r = xr(e.assignments), t = Oi(e);
  return r ? t ? r + t : r : t;
}
function ze(e, r, t) {
  e.assignments.push({ t: 0, s: r, k: void 0, v: t });
}
function Pi(e, r, t) {
  e.base.assignments.push({ t: 1, s: v(e, r), k: void 0, v: t });
}
function W(e, r, t, n) {
  e.base.assignments.push({ t: 2, s: v(e, r), k: t, v: n });
}
function We(e, r, t) {
  e.base.assignments.push({ t: 3, s: v(e, r), k: t, v: void 0 });
}
function J$1(e, r, t, n) {
  ze(e.base, v(e, r) + "[" + t + "]", n);
}
function Se$1(e, r, t, n) {
  if (!Te$1(t)) {
    e.base.assignments.push({ t: 4, s: v(e, r), k: n, v: void 0 });
    return;
  }
  ze(e.base, v(e, r) + "." + t, n);
}
function Ci(e, r, t, n) {
  ze(e.base, v(e, r) + ".v[" + t + "]", n);
}
function A(e, r) {
  return r.t === 4 && e.stack.includes(r.i);
}
function G(e, r, t) {
  return e.mode === 1 && !ye(e.base, r) ? t : v(e, r) + "=" + t;
}
function Di(e) {
  return '__SEROVAL_REFS__.get("' + e.s + '")';
}
function Xe(e, r, t, n) {
  return t ? A(e.base, t) ? (S(e.base, r), J$1(e, r, n, v(e, t.i)), "") : d(e, t) : "";
}
function Li(e, r) {
  const t = r.i, n = r.a, s = n.length;
  if (s > 0) {
    e.base.stack.push(t);
    let i = Xe(e, t, n[0], 0), a = i === "";
    for (let o = 1, u; o < s; o++) u = Xe(e, t, n[o], o), i += "," + u, a = u === "";
    return e.base.stack.pop(), Ie$1(e, r.o, r.i), "[" + i + (a ? ",]" : "]");
  }
  return "[]";
}
function Ze(e, r, t, n) {
  if (typeof t == "string") {
    const s = Number(t), i = s >= 0 && s.toString() === t || Qr(t);
    if (A(e.base, n)) {
      const a = v(e, n.i);
      return S(e.base, r.i), i && s !== s ? Se$1(e, r.i, t, a) : J$1(e, r.i, i ? t : '"' + t + '"', a), "";
    }
    return Te$1(t) ? (i ? t : '"' + t + '"') + ":" + d(e, n) : '["' + t + '"]:' + d(e, n);
  }
  return "[" + d(e, t) + "]:" + d(e, n);
}
function et(e, r, t) {
  const n = t.k, s = n.length;
  if (s > 0) {
    const i = t.v;
    e.base.stack.push(r.i);
    let a = Ze(e, r, n[0], i[0]);
    for (let o = 1, u = a; o < s; o++) u = Ze(e, r, n[o], i[o]), a += (u && a && ",") + u;
    return e.base.stack.pop(), "{" + a + "}";
  }
  return "{}";
}
function Fi(e, r) {
  return Ie$1(e, r.o, r.i), et(e, r, r.p);
}
function ki(e, r, t, n) {
  const s = et(e, r, t);
  return s !== "{}" ? "Object.assign(" + n + "," + s + ")" : n;
}
function Mi(e, r, t, n, s) {
  const i = e.base, a = d(e, s), o = Number(n), u = o >= 0 && o.toString() === n || Qr(n);
  if (A(i, s)) u && o !== o ? Se$1(e, r.i, n, a) : J$1(e, r.i, u ? n : '"' + n + '"', a);
  else {
    const c = i.assignments;
    i.assignments = t, u && o !== o ? Se$1(e, r.i, n, a) : J$1(e, r.i, u ? n : '"' + n + '"', a), i.assignments = c;
  }
}
function Ui(e, r, t, n, s) {
  if (typeof n == "string") Mi(e, r, t, n, s);
  else {
    const i = e.base, a = i.stack;
    i.stack = [];
    const o = d(e, s);
    i.stack = a;
    const u = i.assignments;
    i.assignments = t, J$1(e, r.i, d(e, n), o), i.assignments = u;
  }
}
function ji(e, r, t) {
  const n = t.k, s = n.length;
  if (s > 0) {
    const i = [], a = t.v;
    e.base.stack.push(r.i);
    for (let o = 0; o < s; o++) Ui(e, r, i, n[o], a[o]);
    return e.base.stack.pop(), xr(i);
  }
}
function Oe$1(e, r, t) {
  if (r.p) {
    const n = e.base;
    if (n.features & 8) t = ki(e, r, r.p, t);
    else {
      S(n, r.i);
      const s = ji(e, r, r.p);
      if (s) return "(" + G(e, r.i, t) + "," + s + v(e, r.i) + ")";
    }
  }
  return t;
}
function $i(e, r) {
  return Ie$1(e, r.o, r.i), Oe$1(e, r, bi);
}
function Bi(e) {
  return 'new Date("' + e.s + '")';
}
const Hi = { 0: "Temporal.Instant", 1: "Temporal.Duration", 2: "Temporal.PlainDate", 3: "Temporal.PlainDateTime", 4: "Temporal.PlainMonthDay", 5: "Temporal.PlainTime", 6: "Temporal.PlainYearMonth", 7: "Temporal.ZonedDateTime" };
function Vi(e, r) {
  if (e.base.features & 64) return Hi[r.c] + '.from("' + r.s + '")';
  throw new N(r);
}
function qi(e, r) {
  if (e.base.features & 32) return "/" + z(r.c) + "/" + r.m;
  throw new N(r);
}
function Je(e, r, t) {
  const n = e.base;
  return A(n, t) ? (S(n, r), Pi(e, r, v(e, t.i)), "") : d(e, t);
}
function Yi(e, r) {
  let t = yi;
  const n = r.a, s = n.length, i = r.i;
  if (s > 0) {
    e.base.stack.push(i);
    let a = Je(e, i, n[0]);
    for (let o = 1, u = a; o < s; o++) u = Je(e, i, n[o]), a += (u && a && ",") + u;
    e.base.stack.pop(), a && (t += "([" + a + "])");
  }
  return t;
}
function Ke(e, r, t, n, s) {
  const i = e.base;
  if (A(i, t)) {
    const a = v(e, t.i);
    if (S(i, r), A(i, n)) return W(e, r, a, v(e, n.i)), "";
    if (n.t !== 4 && n.i != null && ye(i, n.i)) {
      const u = "(" + d(e, n) + ",[" + s + "," + s + "])";
      return W(e, r, a, v(e, n.i)), We(e, r, s), u;
    }
    const o = i.stack;
    return i.stack = [], W(e, r, a, d(e, n)), i.stack = o, "";
  }
  if (A(i, n)) {
    const a = v(e, n.i);
    if (S(i, r), t.t !== 4 && t.i != null && ye(i, t.i)) {
      const u = "(" + d(e, t) + ",[" + s + "," + s + "])";
      return W(e, r, v(e, t.i), a), We(e, r, s), u;
    }
    const o = i.stack;
    return i.stack = [], W(e, r, d(e, t), a), i.stack = o, "";
  }
  return "[" + d(e, t) + "," + d(e, n) + "]";
}
function Gi(e, r) {
  let t = Si;
  const n = r.e.k, s = n.length, i = r.i, a = r.f, o = v(e, a.i), u = e.base;
  if (s > 0) {
    const c = r.e.v;
    u.stack.push(i);
    let f = Ke(e, i, n[0], c[0], o);
    for (let g = 1, b = f; g < s; g++) b = Ke(e, i, n[g], c[g], o), f += (b && f && ",") + b;
    u.stack.pop(), f && (t += "([" + f + "])");
  }
  return a.t === 26 && (S(u, a.i), t = "(" + d(e, a) + "," + t + ")"), t;
}
function Wi(e, r) {
  return j(e, r.f) + '("' + r.s + '")';
}
function Xi(e, r) {
  return "new " + r.c + "(" + d(e, r.f) + "," + r.b + "," + r.l + ")";
}
function Zi(e, r) {
  return "new DataView(" + d(e, r.f) + "," + r.b + "," + r.l + ")";
}
function Ji(e, r) {
  const t = r.i;
  e.base.stack.push(t);
  const n = Oe$1(e, r, 'new AggregateError([],"' + r.m + '")');
  return e.base.stack.pop(), n;
}
function Ki(e, r) {
  return Oe$1(e, r, "new " + Tr[r.s] + '("' + r.m + '")');
}
function Qi(e, r) {
  let t;
  const n = r.f, s = r.i, i = r.s ? Ri : Ei, a = e.base;
  if (A(a, n)) {
    const o = v(e, n.i);
    t = i + (r.s ? "().then(" + Kr([], o) + ")" : "().catch(" + di([], "throw " + o) + ")");
  } else {
    a.stack.push(s);
    const o = d(e, n);
    a.stack.pop(), t = i + "(" + o + ")";
  }
  return t;
}
function xi(e, r) {
  return "Object(" + d(e, r.f) + ")";
}
function j(e, r) {
  const t = d(e, r);
  return r.t === 4 ? t : "(" + t + ")";
}
function ea(e, r) {
  if (e.mode === 1) throw new N(r);
  return "(" + G(e, r.s, j(e, r.f) + "()") + ").p";
}
function ra(e, r) {
  if (e.mode === 1) throw new N(r);
  return j(e, r.a[0]) + "(" + v(e, r.i) + "," + d(e, r.a[1]) + ")";
}
function ta(e, r) {
  if (e.mode === 1) throw new N(r);
  return j(e, r.a[0]) + "(" + v(e, r.i) + "," + d(e, r.a[1]) + ")";
}
function na(e, r) {
  const t = e.base.plugins;
  if (t) for (let n = 0, s = t.length; n < s; n++) {
    const i = t[n];
    if (i.tag === r.c) return e.child == null && (e.child = new _i(e)), i.serialize(r.s, e.child, { id: r.i });
  }
  throw new Or(r.c);
}
function sa(e, r) {
  let t = "", n = false;
  return r.f.t !== 4 && (S(e.base, r.f.i), t = "(" + d(e, r.f) + ",", n = true), t += G(e, r.i, "(" + ts + ")(" + v(e, r.f.i) + ")"), n && (t += ")"), t;
}
function ia(e, r) {
  return j(e, r.a[0]) + "(" + d(e, r.a[1]) + ")";
}
function aa(e, r) {
  const t = r.a[0], n = r.a[1], s = e.base;
  let i = "";
  t.t !== 4 && (S(s, t.i), i += "(" + d(e, t)), n.t !== 4 && (S(s, n.i), i += (i ? "," : "(") + d(e, n)), i && (i += ",");
  const a = G(e, r.i, "(" + ns + ")(" + v(e, n.i) + "," + v(e, t.i) + ")");
  return i ? i + a + ")" : a;
}
function oa(e, r) {
  return j(e, r.a[0]) + "(" + d(e, r.a[1]) + ")";
}
function ua(e, r) {
  const t = G(e, r.i, j(e, r.f) + "()"), n = r.a.length;
  if (n) {
    let s = d(e, r.a[0]);
    for (let i = 1; i < n; i++) s += "," + d(e, r.a[i]);
    return "(" + t + "," + s + "," + v(e, r.i) + ")";
  }
  return t;
}
function la(e, r) {
  return v(e, r.i) + ".next(" + d(e, r.f) + ")";
}
function ca(e, r) {
  return v(e, r.i) + ".throw(" + d(e, r.f) + ")";
}
function fa(e, r) {
  return v(e, r.i) + ".return(" + d(e, r.f) + ")";
}
function Qe(e, r, t, n) {
  const s = e.base;
  return A(s, n) ? (S(s, r), Ci(e, r, t, v(e, n.i)), "") : d(e, n);
}
function da(e, r) {
  const t = r.a, n = t.length, s = r.i;
  if (n > 0) {
    e.base.stack.push(s);
    let i = Qe(e, s, 0, t[0]);
    for (let a = 1, o = i; a < n; a++) o = Qe(e, s, a, t[a]), i += (o && i && ",") + o;
    if (e.base.stack.pop(), i) return "{__SEROVAL_SEQUENCE__:!0,v:[" + i + "],t:" + r.s + ",d:" + r.l + "}";
  }
  return "{__SEROVAL_SEQUENCE__:!0,v:[],t:-1,d:0}";
}
function pa(e, r) {
  switch (r.t) {
    case 17:
      return rn$1[r.s];
    case 18:
      return Di(r);
    case 9:
      return Li(e, r);
    case 10:
      return Fi(e, r);
    case 11:
      return $i(e, r);
    case 5:
      return Bi(r);
    case 6:
      return qi(e, r);
    case 7:
      return Yi(e, r);
    case 8:
      return Gi(e, r);
    case 19:
      return Wi(e, r);
    case 16:
    case 15:
      return Xi(e, r);
    case 20:
      return Zi(e, r);
    case 14:
      return Ji(e, r);
    case 13:
      return Ki(e, r);
    case 12:
      return Qi(e, r);
    case 21:
      return xi(e, r);
    case 22:
      return ea(e, r);
    case 25:
      return na(e, r);
    case 26:
      return ds[r.s];
    case 35:
      return da(e, r);
    case 36:
      return Vi(e, r);
    default:
      throw new N(r);
  }
}
function d(e, r) {
  switch (r.t) {
    case 2:
      return nn$1[r.s];
    case 0:
      return "" + r.s;
    case 1:
      return '"' + r.s + '"';
    case 3:
      return r.s + "n";
    case 4:
      return v(e, r.i);
    case 23:
      return ra(e, r);
    case 24:
      return ta(e, r);
    case 27:
      return sa(e, r);
    case 28:
      return ia(e, r);
    case 29:
      return aa(e, r);
    case 30:
      return oa(e, r);
    case 31:
      return ua(e, r);
    case 32:
      return la(e, r);
    case 33:
      return ca(e, r);
    case 34:
      return fa(e, r);
    default:
      return G(e, r.i, pa(e, r));
  }
}
function va(e, r) {
  const t = d(e, r), n = r.i;
  if (n == null) return t;
  const s = Ni(e.base), i = v(e, n), a = e.state.scopeId, o = a == null ? "" : "$R", u = s ? "(" + t + "," + s + i + ")" : t;
  if (o === "") return r.t === 10 && !s ? "(" + u + ")" : u;
  const c = a == null ? "()" : '($R["' + w(a) + '"])';
  return "(" + Kr([o], u) + ")" + c;
}
var ga = class {
  constructor(e, r) {
    this._p = e, this.depth = r;
  }
  parse(e) {
    return y(this._p, this.depth, e);
  }
}, ma = class {
  constructor(e, r) {
    this._p = e, this.depth = r;
  }
  parse(e) {
    return y(this._p, this.depth, e);
  }
  parseWithError(e) {
    return k(this._p, this.depth, e);
  }
  isAlive() {
    return this._p.state.alive;
  }
  pushPendingState() {
    De$1(this._p);
  }
  popPendingState() {
    K(this._p);
  }
  onParse(e) {
    Y$1(this._p, e);
  }
  onError(e) {
    Pe$1(this._p, e);
  }
  addCleanup(e) {
    this._p.state.cleanups.push(e);
  }
};
function ha(e) {
  return { alive: true, pending: 0, initial: true, buffer: [], onParse: e.onParse, onError: e.onError, onDone: e.onDone, cleanups: [] };
}
function rt(e) {
  return { type: 2, base: hs(2, e), state: ha(e) };
}
function ba(e, r, t) {
  const n = [];
  for (let s = 0, i = t.length; s < i; s++) s in t ? n[s] = y(e, r, t[s]) : n[s] = 0;
  return n;
}
function ya(e, r, t, n) {
  return Ln(t, n, ba(e, r, n));
}
function Ne$1(e, r, t) {
  const n = Object.entries(t), s = [], i = [];
  for (let a = 0, o = n.length; a < o; a++) s.push(w(n[a][0])), i.push(y(e, r, n[a][1]));
  return I in t && (s.push(F(e.base, I)), i.push(Hn(ys(e.base), y(e, r, as(t))))), _ in t && (s.push(F(e.base, _)), i.push(Vn(Ss(e.base), y(e, r, e.type === 1 ? Q$1() : vs(t))))), q$1 in t && (s.push(F(e.base, q$1)), i.push(Fr(t[q$1]))), V$1 in t && (s.push(F(e.base, V$1)), i.push(t[V$1] ? _r : Ir)), { k: s, v: i };
}
function fe$1(e, r, t, n, s) {
  return Rs(t, n, s, Ne$1(e, r, n));
}
function Sa(e, r, t, n) {
  return Fn(t, y(e, r, n.valueOf()));
}
function Ra(e, r, t, n) {
  return kn(t, n, y(e, r, n.buffer));
}
function Ea(e, r, t, n) {
  return Mn(t, n, y(e, r, n.buffer));
}
function wa(e, r, t, n) {
  return Un(t, n, y(e, r, n.buffer));
}
function xe$1(e, r, t, n) {
  const s = Dr(n, e.base.features);
  return jn(t, n, s ? Ne$1(e, r, s) : void 0);
}
function Aa(e, r, t, n) {
  const s = Dr(n, e.base.features);
  return $n(t, n, s ? Ne$1(e, r, s) : void 0);
}
function Ta(e, r, t, n) {
  const s = [], i = [];
  for (const [a, o] of n.entries()) s.push(y(e, r, a)), i.push(y(e, r, o));
  return Es(e.base, t, s, i);
}
function _a(e, r, t, n) {
  const s = [];
  for (const i of n.keys()) s.push(y(e, r, i));
  return Bn(t, s);
}
function Ia(e, r, t, n) {
  const s = qn(t, U$1(e.base, 4), []);
  return e.type === 1 || (De$1(e), n.on({ next: (i) => {
    if (e.state.alive) {
      const a = k(e, r, i);
      a && Y$1(e, Yn(t, a));
    }
  }, throw: (i) => {
    if (e.state.alive) {
      const a = k(e, r, i);
      a && Y$1(e, Gn(t, a));
    }
    K(e);
  }, return: (i) => {
    if (e.state.alive) {
      const a = k(e, r, i);
      a && Y$1(e, Wn(t, a));
    }
    K(e);
  } })), s;
}
function za(e, r, t) {
  if (this.state.alive) {
    const n = k(this, r, t);
    n && Y$1(this, p(23, e, void 0, void 0, void 0, void 0, void 0, [U$1(this.base, 2), n], void 0, void 0, void 0, void 0)), K(this);
  }
}
function Oa(e, r, t) {
  if (this.state.alive) {
    const n = k(this, r, t);
    n && Y$1(this, p(24, e, void 0, void 0, void 0, void 0, void 0, [U$1(this.base, 3), n], void 0, void 0, void 0, void 0));
  }
  K(this);
}
function Na(e, r, t, n) {
  const s = Hr(e.base, {});
  return e.type === 2 && (De$1(e), n.then(za.bind(e, s, r), Oa.bind(e, s, r))), ws(e.base, t, s);
}
function Pa(e, r, t, n, s) {
  for (let i = 0, a = s.length; i < a; i++) {
    const o = s[i];
    if (o.parse.sync && o.test(n)) return kr(t, o.tag, o.parse.sync(n, new ga(e, r), { id: t }));
  }
}
function Ca(e, r, t, n, s) {
  for (let i = 0, a = s.length; i < a; i++) {
    const o = s[i];
    if (o.parse.stream && o.test(n)) return kr(t, o.tag, o.parse.stream(n, new ma(e, r), { id: t }));
  }
}
function tt(e, r, t, n) {
  const s = e.base.plugins;
  if (s) return e.type === 1 ? Pa(e, r, t, n, s) : Ca(e, r, t, n, s);
}
function Da(e, r, t, n) {
  const s = [];
  for (let i = 0, a = n.v.length; i < a; i++) s[i] = y(e, r, n.v[i]);
  return Xn(t, s, n.t, n.d);
}
function La(e, r, t, n, s) {
  switch (s) {
    case Object:
      return fe$1(e, r, t, n, false);
    case void 0:
      return fe$1(e, r, t, n, true);
    case Date:
      return Nn$1(t, n);
    case Error:
    case EvalError:
    case RangeError:
    case ReferenceError:
    case SyntaxError:
    case TypeError:
    case URIError:
      return xe$1(e, r, t, n);
    case Number:
    case Boolean:
    case String:
    case BigInt:
      return Sa(e, r, t, n);
    case ArrayBuffer:
      return As(e.base, t, n);
    case Int8Array:
    case Int16Array:
    case Int32Array:
    case Uint8Array:
    case Uint16Array:
    case Uint32Array:
    case Uint8ClampedArray:
    case Float32Array:
    case Float64Array:
      return Ra(e, r, t, n);
    case DataView:
      return wa(e, r, t, n);
    case Map:
      return Ta(e, r, t, n);
    case Set:
      return _a(e, r, t, n);
  }
  if (s === Promise || n instanceof Promise) return Na(e, r, t, n);
  const i = e.base.features;
  if (i & 32 && s === RegExp) return Pn(t, n);
  if (i & 16) switch (s) {
    case BigInt64Array:
    case BigUint64Array:
      return Ea(e, r, t, n);
  }
  if (i & 1 && typeof AggregateError < "u" && (s === AggregateError || n instanceof AggregateError)) return Aa(e, r, t, n);
  if (i & 64 && typeof Temporal < "u") switch (s) {
    case Temporal.Instant:
      return P(t, 0, n);
    case Temporal.Duration:
      return P(t, 1, n);
    case Temporal.PlainDate:
      return P(t, 2, n);
    case Temporal.PlainDateTime:
      return P(t, 3, n);
    case Temporal.PlainMonthDay:
      return P(t, 4, n);
    case Temporal.PlainTime:
      return P(t, 5, n);
    case Temporal.PlainYearMonth:
      return P(t, 6, n);
    case Temporal.ZonedDateTime:
      return P(t, 7, n);
  }
  if (n instanceof Error) return xe$1(e, r, t, n);
  if (I in n || _ in n) return fe$1(e, r, t, n, !!s);
  throw new M(n);
}
function Fa(e, r, t, n) {
  if (Array.isArray(n)) return ya(e, r, t, n);
  if (ps(n)) return Ia(e, r, t, n);
  if (is(n)) return Da(e, r, t, n);
  let s = n.constructor;
  if (s !== void 0 && typeof s != "function") {
    const a = Object.getPrototypeOf(n);
    s = a === null ? void 0 : a.constructor;
  }
  if (s === Zn) return y(e, r, n.replacement);
  const i = tt(e, r, t, n);
  return i || La(e, r, t, n, s);
}
function ka(e, r, t) {
  const n = we(e.base, t);
  if (n.type !== 0) return n.value;
  const s = tt(e, r, n.value, t);
  if (s) return s;
  throw new M(t);
}
function y(e, r, t) {
  if (r >= e.base.depthLimit) throw new Nr(e.base.depthLimit);
  switch (typeof t) {
    case "boolean":
      return t ? _r : Ir;
    case "undefined":
      return on$1;
    case "string":
      return Fr(t);
    case "number":
      return In(t);
    case "bigint":
      return zn(t);
    case "object":
      if (t) {
        const n = we(e.base, t);
        return n.type === 0 ? Fa(e, r + 1, n.value, t) : n.value;
      }
      return un$1;
    case "symbol":
      return F(e.base, t);
    case "function":
      return ka(e, r, t);
    default:
      throw new M(t);
  }
}
function Y$1(e, r) {
  e.state.initial ? e.state.buffer.push(r) : Ce$1(e, r, false);
}
function Pe$1(e, r) {
  if (e.state.onError) e.state.onError(r);
  else throw r instanceof Ve ? r : new Ve(r);
}
function nt(e) {
  e.state.onDone && e.state.onDone();
  for (let r = 0, t = e.state.cleanups.length; r < t; r++) e.state.cleanups[r]();
}
function Ce$1(e, r, t) {
  try {
    e.state.onParse(r, t);
  } catch (n) {
    Pe$1(e, n);
  }
}
function De$1(e) {
  e.state.pending++;
}
function K(e) {
  --e.state.pending <= 0 && nt(e);
}
function k(e, r, t) {
  try {
    return y(e, r, t);
  } catch (n) {
    Pe$1(e, n);
    return;
  }
}
function st(e, r) {
  const t = k(e, 0, r);
  t && (Ce$1(e, t, true), e.state.initial = false, Ma(e, e.state), e.state.pending <= 0 && Le$1(e));
}
function Ma(e, r) {
  for (let t = 0, n = r.buffer.length; t < n; t++) Ce$1(e, r.buffer[t], false);
}
function Le$1(e) {
  e.state.alive && (nt(e), e.state.alive = false);
}
function Ua(e, r) {
  const t = Ae$1(r.plugins), n = rt({ plugins: t, refs: r.refs, disabledFeatures: r.disabledFeatures, onParse(s, i) {
    const a = Ti({ plugins: t, features: n.base.features, scopeId: r.scopeId, markedRefs: n.base.marked });
    let o;
    try {
      o = va(a, s);
    } catch (u) {
      r.onError && r.onError(u);
      return;
    }
    r.onSerialize(o, i);
  }, onError: r.onError, onDone: r.onDone });
  return st(n, e), Le$1.bind(null, n);
}
function ja(e, r) {
  const t = rt({ plugins: Ae$1(r.plugins), refs: r.refs, disabledFeatures: r.disabledFeatures, depthLimit: r.depthLimit, onParse: r.onParse, onError: r.onError, onDone: r.onDone });
  return st(t, e), Le$1.bind(null, t);
}
function $a(e, r = {}) {
  var t;
  const n = Ae$1(r.plugins), s = r.disabledFeatures || 0, i = (t = e.f) !== null && t !== void 0 ? t : 127;
  return li(Ps({ plugins: n, markedRefs: e.m, features: i & ~s, disabledFeatures: s }), e.t);
}
const de$1 = (e) => {
  const r = new AbortController(), t = r.abort.bind(r);
  return e.then(t, t), r;
};
function Ba(e) {
  e(this.reason);
}
function Ha(e) {
  this.addEventListener("abort", Ba.bind(this, e), { once: true });
}
function er(e) {
  return new Promise(Ha.bind(e));
}
const X = {}, Va = { tag: "seroval-plugins/web/AbortSignal", extends: [{ tag: "seroval-plugins/web/AbortControllerFactoryPlugin", test(e) {
  return e === X;
}, parse: { sync() {
  return X;
}, async async() {
  return await Promise.resolve(X);
}, stream() {
  return X;
} }, serialize() {
  return de$1.toString();
}, deserialize() {
  return de$1;
} }], test(e) {
  return typeof AbortSignal > "u" ? false : e instanceof AbortSignal;
}, parse: { sync(e, r) {
  return e.aborted ? { reason: r.parse(e.reason) } : {};
}, async async(e, r) {
  if (e.aborted) return { reason: await r.parse(e.reason) };
  const t = await er(e);
  return { reason: await r.parse(t) };
}, stream(e, r) {
  if (e.aborted) return { reason: r.parse(e.reason) };
  const t = er(e);
  return { factory: r.parse(X), controller: r.parse(t) };
} }, serialize(e, r) {
  return e.reason ? "AbortSignal.abort(" + r.serialize(e.reason) + ")" : e.controller && e.factory ? "(" + r.serialize(e.factory) + ")(" + r.serialize(e.controller) + ").signal" : "(new AbortController).signal";
}, deserialize(e, r) {
  return e.reason ? AbortSignal.abort(r.deserialize(e.reason)) : e.controller ? de$1(r.deserialize(e.controller)).signal : new AbortController().signal;
} };
function pe$1(e) {
  return { detail: e.detail, bubbles: e.bubbles, cancelable: e.cancelable, composed: e.composed };
}
const qa = { tag: "seroval-plugins/web/CustomEvent", test(e) {
  return typeof CustomEvent > "u" ? false : e instanceof CustomEvent;
}, parse: { sync(e, r) {
  return { type: r.parse(e.type), options: r.parse(pe$1(e)) };
}, async async(e, r) {
  return { type: await r.parse(e.type), options: await r.parse(pe$1(e)) };
}, stream(e, r) {
  return { type: r.parse(e.type), options: r.parse(pe$1(e)) };
} }, serialize(e, r) {
  return "new CustomEvent(" + r.serialize(e.type) + "," + r.serialize(e.options) + ")";
}, deserialize(e, r) {
  return new CustomEvent(r.deserialize(e.type), r.deserialize(e.options));
} }, Ya = { tag: "seroval-plugins/web/DOMException", test(e) {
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
function ve(e) {
  return { bubbles: e.bubbles, cancelable: e.cancelable, composed: e.composed };
}
const Ga = { tag: "seroval-plugins/web/Event", test(e) {
  return typeof Event > "u" ? false : e instanceof Event;
}, parse: { sync(e, r) {
  return { type: r.parse(e.type), options: r.parse(ve(e)) };
}, async async(e, r) {
  return { type: await r.parse(e.type), options: await r.parse(ve(e)) };
}, stream(e, r) {
  return { type: r.parse(e.type), options: r.parse(ve(e)) };
} }, serialize(e, r) {
  return "new Event(" + r.serialize(e.type) + "," + r.serialize(e.options) + ")";
}, deserialize(e, r) {
  return new Event(r.deserialize(e.type), r.deserialize(e.options));
} }, Wa = { tag: "seroval-plugins/web/File", test(e) {
  return typeof File > "u" ? false : e instanceof File;
}, parse: { async async(e, r) {
  return { name: await r.parse(e.name), options: await r.parse({ type: e.type, lastModified: e.lastModified }), buffer: await r.parse(await e.arrayBuffer()) };
} }, serialize(e, r) {
  return "new File([" + r.serialize(e.buffer) + "]," + r.serialize(e.name) + "," + r.serialize(e.options) + ")";
}, deserialize(e, r) {
  return new File([r.deserialize(e.buffer)], r.deserialize(e.name), r.deserialize(e.options));
} };
function ge$1(e) {
  const r = [];
  return e.forEach((t, n) => {
    r.push([n, t]);
  }), r;
}
const C = {}, rr = (e, r = new FormData(), t = 0, n = e.length, s) => {
  for (; t < n; t++) s = e[t], r.append(s[0], s[1]);
  return r;
}, Xa = { tag: "seroval-plugins/web/FormData", extends: [Wa, { tag: "seroval-plugins/web/FormDataFactory", test(e) {
  return e === C;
}, parse: { sync() {
  return C;
}, async async() {
  return await Promise.resolve(C);
}, stream() {
  return C;
} }, serialize() {
  return rr.toString();
}, deserialize() {
  return C;
} }], test(e) {
  return typeof FormData > "u" ? false : e instanceof FormData;
}, parse: { sync(e, r) {
  return { factory: r.parse(C), entries: r.parse(ge$1(e)) };
}, async async(e, r) {
  return { factory: await r.parse(C), entries: await r.parse(ge$1(e)) };
}, stream(e, r) {
  return { factory: r.parse(C), entries: r.parse(ge$1(e)) };
} }, serialize(e, r) {
  return "(" + r.serialize(e.factory) + ")(" + r.serialize(e.entries) + ")";
}, deserialize(e, r) {
  return rr(r.deserialize(e.entries));
} };
function me$1(e) {
  const r = [];
  return e.forEach((t, n) => {
    r.push([n, t]);
  }), r;
}
const Fe$1 = { tag: "seroval-plugins/web/Headers", test(e) {
  return typeof Headers > "u" ? false : e instanceof Headers;
}, parse: { sync(e, r) {
  return { value: r.parse(me$1(e)) };
}, async async(e, r) {
  return { value: await r.parse(me$1(e)) };
}, stream(e, r) {
  return { value: r.parse(me$1(e)) };
} }, serialize(e, r) {
  return "new Headers(" + r.serialize(e.value) + ")";
}, deserialize(e, r) {
  return new Headers(r.deserialize(e.value));
} }, D = {}, it = (e) => new ReadableStream({ start(r) {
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
} }), Za = { tag: "seroval-plugins/web/ReadableStreamFactory", test(e) {
  return e === D;
}, parse: { sync() {
  return D;
}, async async() {
  return await Promise.resolve(D);
}, stream() {
  return D;
} }, serialize() {
  return it.toString();
}, deserialize() {
  return D;
} };
async function at(e, r) {
  try {
    const t = await r.read();
    t.done ? (e.return(t.value), r.releaseLock()) : (e.next(t.value), await at(e, r));
  } catch (t) {
    e.throw(t);
  }
}
function Ja(e) {
  e.cancel().catch(() => {
  }), e.releaseLock();
}
function tr(e) {
  const r = Q$1(), t = e.getReader(), n = Ja.bind(null, t);
  return at(r, t).catch(n), [r, n];
}
const ke$1 = { tag: "seroval/plugins/web/ReadableStream", extends: [Za], test(e) {
  return typeof ReadableStream > "u" ? false : e instanceof ReadableStream;
}, parse: { sync(e, r) {
  return { factory: r.parse(D), stream: r.parse(Q$1()) };
}, async async(e, r) {
  return { factory: await r.parse(D), stream: await r.parse(tr(e)[0]) };
}, stream(e, r) {
  const [t, n] = tr(e);
  return r.addCleanup(n), { factory: r.parse(D), stream: r.parse(t) };
} }, serialize(e, r) {
  return "(" + r.serialize(e.factory) + ")(" + r.serialize(e.stream) + ")";
}, deserialize(e, r) {
  const t = r.deserialize(e.stream);
  return it(t);
} };
function nr(e, r) {
  return { body: r, cache: e.cache, credentials: e.credentials, headers: e.headers, integrity: e.integrity, keepalive: e.keepalive, method: e.method, mode: e.mode, redirect: e.redirect, referrer: e.referrer, referrerPolicy: e.referrerPolicy };
}
const Ka = { tag: "seroval-plugins/web/Request", extends: [ke$1, Fe$1], test(e) {
  return typeof Request > "u" ? false : e instanceof Request;
}, parse: { async async(e, r) {
  return { url: await r.parse(e.url), options: await r.parse(nr(e, e.body && !e.bodyUsed ? await e.clone().arrayBuffer() : null)) };
}, stream(e, r) {
  return { url: r.parse(e.url), options: r.parse(nr(e, e.body && !e.bodyUsed ? e.clone().body : null)) };
} }, serialize(e, r) {
  return "new Request(" + r.serialize(e.url) + "," + r.serialize(e.options) + ")";
}, deserialize(e, r) {
  return new Request(r.deserialize(e.url), r.deserialize(e.options));
} };
function sr(e) {
  return { headers: e.headers, status: e.status, statusText: e.statusText };
}
const Qa = { tag: "seroval-plugins/web/Response", extends: [ke$1, Fe$1], test(e) {
  return typeof Response > "u" ? false : e instanceof Response;
}, parse: { async async(e, r) {
  return { body: await r.parse(e.body && !e.bodyUsed ? await e.clone().arrayBuffer() : null), options: await r.parse(sr(e)) };
}, stream(e, r) {
  return { body: r.parse(e.body && !e.bodyUsed ? e.clone().body : null), options: r.parse(sr(e)) };
} }, serialize(e, r) {
  return "new Response(" + r.serialize(e.body) + "," + r.serialize(e.options) + ")";
}, deserialize(e, r) {
  return new Response(r.deserialize(e.body), r.deserialize(e.options));
} }, xa = { tag: "seroval-plugins/web/URL", test(e) {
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
} }, eo = { tag: "seroval-plugins/web/URLSearchParams", test(e) {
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
} }, Me = [Va, qa, Ya, Ga, Xa, Fe$1, ke$1, Ka, Qa, eo, xa], ro = 64, ot = en$1.RegExp;
function ut(e) {
  const r = new TextEncoder().encode(e), t = r.length, n = t.toString(16), s = "00000000".substring(0, 8 - n.length) + n, i = new TextEncoder().encode(`;0x${s};`), a = new Uint8Array(12 + t);
  return a.set(i), a.set(r, 12), a;
}
function ir(e, r) {
  return new ReadableStream({ start(t) {
    Ua(r, { scopeId: e, plugins: Me, onSerialize(n, s) {
      t.enqueue(ut(s ? `(${En$1(e)},${n})` : n));
    }, onDone() {
      t.close();
    }, onError(n) {
      t.error(n);
    } });
  } });
}
function to(e) {
  return new ReadableStream({ start(r) {
    ja(e, { disabledFeatures: ot, depthLimit: ro, plugins: Me, onParse(t) {
      r.enqueue(ut(JSON.stringify(t)));
    }, onDone() {
      r.close();
    }, onError(t) {
      r.error(t);
    } });
  } });
}
async function ar(e) {
  return $a(JSON.parse(e), { plugins: Me, disabledFeatures: ot });
}
async function no(e) {
  const r = Ft$1(e), t = r.request, n = t.headers.get("X-Server-Id"), s = t.headers.get("X-Server-Instance"), i = t.headers.has("X-Single-Flight"), a = new URL(t.url);
  let o, u;
  if (n) invariant(typeof n == "string", "Invalid server function"), [o, u] = decodeURIComponent(n).split("#");
  else if (o = a.searchParams.get("id"), u = a.searchParams.get("name"), !o || !u) return new Response(null, { status: 404 });
  const c = xt$1[o];
  let f;
  if (!c) return new Response(null, { status: 404 });
  f = await c.importer();
  const g = f[c.functionName];
  let b = [];
  if (!s || e.method === "GET") {
    const l = a.searchParams.get("args");
    if (l) {
      const E = await ar(l);
      for (const x of E) b.push(x);
    }
  }
  if (e.method === "POST") {
    const l = t.headers.get("content-type"), E = e.node.req, x = E instanceof ReadableStream, lt = E.body instanceof ReadableStream, ct = x && E.locked || lt && E.body.locked, ft = x ? E : E.body, le = ct ? t : new Request(t, { ...t, body: ft });
    t.headers.get("x-serialized") ? b = await ar(await le.text()) : (l == null ? void 0 : l.startsWith("multipart/form-data")) || (l == null ? void 0 : l.startsWith("application/x-www-form-urlencoded")) ? b.push(await le.formData()) : (l == null ? void 0 : l.startsWith("application/json")) && (b = await le.json());
  }
  try {
    let l = await provideRequestEvent(r, async () => (sharedConfig.context = { event: r }, r.locals.serverFunctionMeta = { id: o + "#" + u }, g(...b)));
    if (i && s && (l = await ur(r, l)), l instanceof Response) {
      if (l.headers && l.headers.has("X-Content-Raw")) return l;
      s && (l.headers && $e$1(e, l.headers), l.status && (l.status < 300 || l.status >= 400) && setResponseStatus$1(e, l.status), l.customBody ? l = await l.customBody() : l.body == null && (l = null));
    }
    if (!s) return or(l, t, b);
    return setHeader(e, "x-serialized", "true"), setHeader(e, "content-type", "text/javascript"), ir(s, l);
    return to(l);
  } catch (l) {
    if (l instanceof Response) i && s && (l = await ur(r, l)), l.headers && $e$1(e, l.headers), l.status && (!s || l.status < 300 || l.status >= 400) && setResponseStatus$1(e, l.status), l.customBody ? l = l.customBody() : l.body == null && (l = null), setHeader(e, "X-Error", "true");
    else if (s) {
      const E = l instanceof Error ? l.message : typeof l == "string" ? l : "true";
      setHeader(e, "X-Error", E.replace(/[\r\n]+/g, ""));
    } else l = or(l, t, b, true);
    return s ? (setHeader(e, "x-serialized", "true"), setHeader(e, "content-type", "text/javascript"), ir(s, l)) : l;
  }
}
function or(e, r, t, n) {
  const s = new URL(r.url), i = e instanceof Error;
  let a = 302, o;
  return e instanceof Response ? (o = new Headers(e.headers), e.headers.has("Location") && (o.set("Location", new URL(e.headers.get("Location"), s.origin + "").toString()), a = Qt$1(e))) : o = new Headers({ Location: new URL(r.headers.get("referer")).toString() }), e && o.append("Set-Cookie", `flash=${encodeURIComponent(JSON.stringify({ url: s.pathname + s.search, result: i ? e.message : e, thrown: n, error: i, input: [...t.slice(0, -1), [...t[t.length - 1].entries()]] }))}; Secure; HttpOnly;`), new Response(null, { status: a, headers: o });
}
let he$1;
function so(e) {
  var _a2;
  const r = new Headers(e.request.headers), t = parseCookies(e.nativeEvent), n = e.response.headers.getSetCookie();
  r.delete("cookie");
  let s = false;
  return ((_a2 = e.nativeEvent.node) == null ? void 0 : _a2.req) && (s = true, e.nativeEvent.node.req.headers.cookie = ""), n.forEach((i) => {
    if (!i) return;
    const { maxAge: a, expires: o, name: u, value: c } = Pt$1(i);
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
async function ur(e, r) {
  let t, n = new URL(e.request.headers.get("referer")).toString();
  r instanceof Response && (r.headers.has("X-Revalidate") && (t = r.headers.get("X-Revalidate").split(",")), r.headers.has("Location") && (n = new URL(r.headers.get("Location"), new URL(e.request.url).origin + "").toString()));
  const s = Lt$1(e);
  return s.request = new Request(n, { headers: so(e) }), await provideRequestEvent(s, async () => {
    await Jt$1(s), he$1 || (he$1 = (await import('../build/app-JDQe7D_r.mjs')).default), s.router.dataOnly = t || true, s.router.previousUrl = e.request.headers.get("referer");
    try {
      renderToString(() => {
        sharedConfig.context.event = s, he$1();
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
const po = eventHandler$1(no);

var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, key + "" , value);
const H = { NORMAL: 0, WILDCARD: 1, PLACEHOLDER: 2 };
function vt(e = {}) {
  const t = { options: e, rootNode: Se(), staticRoutesMap: {} }, n = (s) => e.strictTrailingSlash ? s : s.replace(/\/$/, "") || "/";
  if (e.routes) for (const s in e.routes) de(t, n(s), e.routes[s]);
  return { ctx: t, lookup: (s) => Rt(t, n(s)), insert: (s, r) => de(t, n(s), r), remove: (s) => Et(t, n(s)) };
}
function Rt(e, t) {
  const n = e.staticRoutesMap[t];
  if (n) return n.data;
  const s = t.split("/"), r = {};
  let o = false, i = null, a = e.rootNode, l = null;
  for (let c = 0; c < s.length; c++) {
    const u = s[c];
    a.wildcardChildNode !== null && (i = a.wildcardChildNode, l = s.slice(c).join("/"));
    const w = a.children.get(u);
    if (w === void 0) {
      if (a && a.placeholderChildren.length > 1) {
        const m = s.length - c;
        a = a.placeholderChildren.find((h) => h.maxDepth === m) || null;
      } else a = a.placeholderChildren[0] || null;
      if (!a) break;
      a.paramName && (r[a.paramName] = u), o = true;
    } else a = w;
  }
  return (a === null || a.data === null) && i !== null && (a = i, r[a.paramName || "_"] = l, o = true), a ? o ? { ...a.data, params: o ? r : void 0 } : a.data : null;
}
function de(e, t, n) {
  let s = true;
  const r = t.split("/");
  let o = e.rootNode, i = 0;
  const a = [o];
  for (const l of r) {
    let c;
    if (c = o.children.get(l)) o = c;
    else {
      const u = bt(l);
      c = Se({ type: u, parent: o }), o.children.set(l, c), u === H.PLACEHOLDER ? (c.paramName = l === "*" ? `_${i++}` : l.slice(1), o.placeholderChildren.push(c), s = false) : u === H.WILDCARD && (o.wildcardChildNode = c, c.paramName = l.slice(3) || "_", s = false), a.push(c), o = c;
    }
  }
  for (const [l, c] of a.entries()) c.maxDepth = Math.max(a.length - l, c.maxDepth || 0);
  return o.data = n, s === true && (e.staticRoutesMap[t] = o), o;
}
function Et(e, t) {
  let n = false;
  const s = t.split("/");
  let r = e.rootNode;
  for (const o of s) if (r = r.children.get(o), !r) return n;
  if (r.data) {
    const o = s.at(-1) || "";
    r.data = null, Object.keys(r.children).length === 0 && r.parent && (r.parent.children.delete(o), r.parent.wildcardChildNode = null, r.parent.placeholderChildren = []), n = true;
  }
  return n;
}
function Se(e = {}) {
  return { type: e.type || H.NORMAL, maxDepth: 0, parent: e.parent || null, children: /* @__PURE__ */ new Map(), data: e.data || null, paramName: e.paramName || null, wildcardChildNode: null, placeholderChildren: [] };
}
function bt(e) {
  return e.startsWith("**") ? H.WILDCARD : e[0] === ":" || e === "*" ? H.PLACEHOLDER : H.NORMAL;
}
const Ae = [{ page: true, $component: { src: "src/routes/[...404].tsx?pick=default&pick=$css", build: () => import('../build/_2...404_.mjs'), import: () => import('../build/_2...404_.mjs') }, path: "/*404", filePath: "/data/valoric-solidstart/src/routes/[...404].tsx" }, { page: true, $component: { src: "src/routes/index.tsx?pick=default&pick=$css", build: () => import('../build/index2.mjs'), import: () => import('../build/index2.mjs') }, path: "/", filePath: "/data/valoric-solidstart/src/routes/index.tsx" }], St = At(Ae.filter((e) => e.page));
function At(e) {
  function t(n, s, r, o) {
    const i = Object.values(n).find((a) => r.startsWith(a.id + "/"));
    return i ? (t(i.children || (i.children = []), s, r.slice(i.id.length)), n) : (n.push({ ...s, id: r, path: r.replace(/\([^)/]+\)/g, "").replace(/\/+/g, "/") }), n);
  }
  return e.sort((n, s) => n.path.length - s.path.length).reduce((n, s) => t(n, s, s.path, s.path), []);
}
function Ct(e, t) {
  const n = $t.lookup(e);
  if (n && n.route) {
    const s = n.route, r = t === "HEAD" ? s.$HEAD || s.$GET : s[`$${t}`];
    if (r === void 0) return;
    const o = s.page === true && s.$component !== void 0;
    return { handler: r, params: n.params, isPage: o };
  }
}
function Pt(e) {
  return e.$HEAD || e.$GET || e.$POST || e.$PUT || e.$PATCH || e.$DELETE;
}
const $t = vt({ routes: Ae.reduce((e, t) => {
  if (!Pt(t)) return e;
  let n = t.path.replace(/\([^)/]+\)/g, "").replace(/\/+/g, "/").replace(/\*([^/]*)/g, (s, r) => `**:${r}`).split("/").map((s) => s.startsWith(":") || s.startsWith("*") ? s : encodeURIComponent(s)).join("/");
  if (/:[^/]*\?/g.test(n)) throw new Error(`Optional parameters are not supported in API routes: ${n}`);
  if (e[n]) throw new Error(`Duplicate API routes for "${n}" found at "${e[n].route.path}" and "${t.path}"`);
  return e[n] = { route: t }, e;
}, {}) }), V = "solidFetchEvent";
function xt(e) {
  return { request: getWebRequest(e), response: Nt(e), clientAddress: getRequestIP(e), locals: {}, nativeEvent: e };
}
function Lt(e) {
  if (!e.context[V]) {
    const t = xt(e);
    e.context[V] = t;
  }
  return e.context[V];
}
class Tt {
  constructor(t) {
    __publicField(this, "event");
    this.event = t;
  }
  get(t) {
    const n = getResponseHeader$1(this.event, t);
    return Array.isArray(n) ? n.join(", ") : n || null;
  }
  has(t) {
    return this.get(t) !== null;
  }
  set(t, n) {
    return setResponseHeader(this.event, t, n);
  }
  delete(t) {
    return removeResponseHeader(this.event, t);
  }
  append(t, n) {
    appendResponseHeader(this.event, t, n);
  }
  getSetCookie() {
    const t = getResponseHeader$1(this.event, "Set-Cookie");
    return Array.isArray(t) ? t : [t];
  }
  forEach(t) {
    return Object.entries(getResponseHeaders(this.event)).forEach(([n, s]) => t(Array.isArray(s) ? s.join(", ") : s, n, this));
  }
  entries() {
    return Object.entries(getResponseHeaders(this.event)).map(([t, n]) => [t, Array.isArray(n) ? n.join(", ") : n])[Symbol.iterator]();
  }
  keys() {
    return Object.keys(getResponseHeaders(this.event))[Symbol.iterator]();
  }
  values() {
    return Object.values(getResponseHeaders(this.event)).map((t) => Array.isArray(t) ? t.join(", ") : t)[Symbol.iterator]();
  }
  [Symbol.iterator]() {
    return this.entries()[Symbol.iterator]();
  }
}
function Nt(e) {
  return { get status() {
    return getResponseStatus(e);
  }, set status(t) {
    setResponseStatus$1(e, t);
  }, get statusText() {
    return getResponseStatusText(e);
  }, set statusText(t) {
    setResponseStatus$1(e, getResponseStatus(e), t);
  }, headers: new Tt(e) };
}
var Ot = " ";
const kt = { style: (e) => ssrElement("style", e.attrs, () => e.children, true), link: (e) => ssrElement("link", e.attrs, void 0, true), script: (e) => e.attrs.src ? ssrElement("script", mergeProps(() => e.attrs, { get id() {
  return e.key;
} }), () => ssr(Ot), true) : null, noscript: (e) => ssrElement("noscript", e.attrs, () => escape(e.children), true) };
function Q(e, t) {
  let { tag: n, attrs: { key: s, ...r } = { key: void 0 }, children: o } = e;
  return kt[n]({ attrs: { ...r, nonce: t }, key: s, children: o });
}
function Dt(e, t, n, s = "default") {
  return lazy(async () => {
    var _a;
    {
      const o = (await e.import())[s], a = (await ((_a = t.inputs) == null ? void 0 : _a[e.src].assets())).filter((c) => c.tag === "style" || c.attrs.rel === "stylesheet");
      return { default: (c) => [...a.map((u) => Q(u)), createComponent(o, c)] };
    }
  });
}
function Ce() {
  function e(n) {
    return { ...n, ...n.$$route ? n.$$route.require().route : void 0, info: { ...n.$$route ? n.$$route.require().route.info : {}, filesystem: true }, component: n.$component && Dt(n.$component, globalThis.MANIFEST.client, globalThis.MANIFEST.ssr), children: n.children ? n.children.map(e) : void 0 };
  }
  return St.map(e);
}
let he;
const Ft = isServer ? () => getRequestEvent().routes : () => he || (he = Ce());
function It(e) {
  const t = getCookie(e.nativeEvent, "flash");
  if (t) try {
    let n = JSON.parse(t);
    if (!n || !n.result) return;
    const s = [...n.input.slice(0, -1), new Map(n.input[n.input.length - 1])], r = n.error ? new Error(n.result) : n.result;
    return { input: s, url: n.url, pending: false, result: n.thrown ? void 0 : r, error: n.thrown ? r : void 0 };
  } catch (n) {
    console.error(n);
  } finally {
    setCookie(e.nativeEvent, "flash", "", { maxAge: 0 });
  }
}
async function Mt(e) {
  const t = globalThis.MANIFEST.client;
  return globalThis.MANIFEST.ssr, e.response.headers.set("Content-Type", "text/html"), Object.assign(e, { manifest: await t.json(), assets: [...await t.inputs[t.handler].assets()], router: { submission: It(e) }, routes: Ce(), complete: false, $islands: /* @__PURE__ */ new Set() });
}
const Ht = /* @__PURE__ */ new Set([301, 302, 303, 307, 308]);
function Z(e) {
  return e.status && Ht.has(e.status) ? e.status : 302;
}
function _t(e, t, n = {}, s) {
  return eventHandler$1({ handler: (r) => {
    const o = Lt(r);
    return provideRequestEvent(o, async () => {
      const i = Ct(new URL(o.request.url).pathname, o.request.method);
      if (i) {
        const h = await i.handler.import(), g = o.request.method === "HEAD" ? h.HEAD || h.GET : h[o.request.method];
        o.params = i.params || {}, sharedConfig.context = { event: o };
        const d = await g(o);
        if (d !== void 0) return d;
        if (o.request.method !== "GET") throw new Error(`API handler for ${o.request.method} "${o.request.url}" did not return a response.`);
        if (!i.isPage) return;
      }
      const a = await t(o), l = typeof n == "function" ? await n(a) : { ...n }, c = l.mode || "stream";
      if (l.nonce && (a.nonce = l.nonce), c === "sync") {
        const h = renderToString(() => (sharedConfig.context.event = a, e(a)), l);
        if (a.complete = true, a.response && a.response.headers.get("Location")) {
          const g = Z(a.response);
          return sendRedirect$1(r, a.response.headers.get("Location"), g);
        }
        return h;
      }
      if (l.onCompleteAll) {
        const h = l.onCompleteAll;
        l.onCompleteAll = (g) => {
          pe(a)(g), h(g);
        };
      } else l.onCompleteAll = pe(a);
      if (l.onCompleteShell) {
        const h = l.onCompleteShell;
        l.onCompleteShell = (g) => {
          fe(a, r)(), h(g);
        };
      } else l.onCompleteShell = fe(a, r);
      const u = renderToStream(() => (sharedConfig.context.event = a, e(a)), l);
      if (a.response && a.response.headers.get("Location")) {
        const h = Z(a.response);
        return sendRedirect$1(r, a.response.headers.get("Location"), h);
      }
      if (c === "async") return u;
      const { writable: w, readable: m } = new TransformStream();
      return u.pipeTo(w), m;
    });
  } });
}
function fe(e, t) {
  return () => {
    if (e.response && e.response.headers.get("Location")) {
      const n = Z(e.response);
      setResponseStatus$1(t, n), setHeader(t, "Location", e.response.headers.get("Location"));
    }
  };
}
function pe(e) {
  return ({ write: t }) => {
    e.complete = true;
    const n = e.response && e.response.headers.get("Location");
    n && t(`<script>window.location="${n}"<\/script>`);
  };
}
function jt(e, t, n) {
  return _t(e, Mt, t);
}
function Pe() {
  let e = /* @__PURE__ */ new Set();
  function t(r) {
    return e.add(r), () => e.delete(r);
  }
  let n = false;
  function s(r, o) {
    if (n) return !(n = false);
    const i = { to: r, options: o, defaultPrevented: false, preventDefault: () => i.defaultPrevented = true };
    for (const a of e) a.listener({ ...i, from: a.location, retry: (l) => {
      l && (n = true), a.navigate(r, { ...o, resolve: false });
    } });
    return !i.defaultPrevented;
  }
  return { subscribe: t, confirm: s };
}
let ee;
function re() {
  (!window.history.state || window.history.state._depth == null) && window.history.replaceState({ ...window.history.state, _depth: window.history.length - 1 }, ""), ee = window.history.state._depth;
}
isServer || re();
function qt(e) {
  return { ...e, _depth: window.history.state && window.history.state._depth };
}
function Ut(e, t) {
  let n = false;
  return () => {
    const s = ee;
    re();
    const r = s == null ? null : ee - s;
    if (n) {
      n = false;
      return;
    }
    r && t(r) ? (n = true, window.history.go(-r)) : e();
  };
}
const Wt = /^(?:[a-z0-9]+:)?\/\//i, Bt = /^\/+|(\/)\/+$/g, $e = "http://sr";
function q(e, t = false) {
  const n = e.replace(Bt, "$1");
  return n ? t || /^[?#]/.test(n) ? n : "/" + n : "";
}
function J(e, t, n) {
  if (Wt.test(t)) return;
  const s = q(e), r = n && q(n);
  let o = "";
  return !r || t.startsWith("/") ? o = s : r.toLowerCase().indexOf(s.toLowerCase()) !== 0 ? o = s + r : o = r, (o || "/") + q(t, !o);
}
function zt(e, t) {
  return q(e).replace(/\/*(\*.*)?$/g, "") + q(t);
}
function xe(e) {
  const t = {};
  return e.searchParams.forEach((n, s) => {
    s in t ? Array.isArray(t[s]) ? t[s].push(n) : t[s] = [t[s], n] : t[s] = n;
  }), t;
}
function Kt(e, t, n) {
  const [s, r] = e.split("/*", 2), o = s.split("/").filter(Boolean), i = o.length;
  return (a) => {
    const l = a.split("/").filter(Boolean), c = l.length - i;
    if (c < 0 || c > 0 && r === void 0 && !t) return null;
    const u = { path: i ? "" : "/", params: {} }, w = (m) => n === void 0 ? void 0 : n[m];
    for (let m = 0; m < i; m++) {
      const h = o[m], g = h[0] === ":", d = g ? l[m] : l[m].toLowerCase(), f = g ? h.slice(1) : h.toLowerCase();
      if (g && Y(d, w(f))) u.params[f] = d;
      else if (g || !Y(d, f)) return null;
      u.path += `/${d}`;
    }
    if (r) {
      const m = c ? l.slice(-c).join("/") : "";
      if (Y(m, w(r))) u.params[r] = m;
      else return null;
    }
    return u;
  };
}
function Y(e, t) {
  const n = (s) => s === e;
  return t === void 0 ? true : typeof t == "string" ? n(t) : typeof t == "function" ? t(e) : Array.isArray(t) ? t.some(n) : t instanceof RegExp ? t.test(e) : false;
}
function Gt(e) {
  const [t, n] = e.pattern.split("/*", 2), s = t.split("/").filter(Boolean);
  return s.reduce((r, o) => r + (o.startsWith(":") ? 2 : 3), s.length - (n === void 0 ? 0 : 1));
}
function Le(e) {
  const t = /* @__PURE__ */ new Map(), n = getOwner();
  return new Proxy({}, { get(s, r) {
    return t.has(r) || runWithOwner(n, () => t.set(r, createMemo(() => e()[r]))), t.get(r)();
  }, getOwnPropertyDescriptor() {
    return { enumerable: true, configurable: true };
  }, ownKeys() {
    return Reflect.ownKeys(e());
  }, has(s, r) {
    return r in e();
  } });
}
function Te(e) {
  let t = /(\/?\:[^\/]+)\?/.exec(e);
  if (!t) return [e];
  let n = e.slice(0, t.index), s = e.slice(t.index + t[0].length);
  const r = [n, n += t[1]];
  for (; t = /^(\/\:[^\/]+)\?/.exec(s); ) r.push(n += t[1]), s = s.slice(t[0].length);
  return Te(s).reduce((o, i) => [...o, ...r.map((a) => a + i)], []);
}
const Jt = 100, Vt = createContext$1(), Ne = createContext$1();
function Yt(e, t = "") {
  const { component: n, preload: s, load: r, children: o, info: i } = e, a = !o || Array.isArray(o) && !o.length, l = { key: e, component: n, preload: s || r, info: i };
  return Oe(e.path).reduce((c, u) => {
    for (const w of Te(u)) {
      const m = zt(t, w);
      let h = a ? m : m.split("/*", 1)[0];
      h = h.split("/").map((g) => g.startsWith(":") || g.startsWith("*") ? g : encodeURIComponent(g)).join("/"), c.push({ ...l, originalPath: u, pattern: h, matcher: Kt(h, !a, e.matchFilters) });
    }
    return c;
  }, []);
}
function Xt(e, t = 0) {
  return { routes: e, score: Gt(e[e.length - 1]) * 1e4 - t, matcher(n) {
    const s = [];
    for (let r = e.length - 1; r >= 0; r--) {
      const o = e[r], i = o.matcher(n);
      if (!i) return null;
      s.unshift({ ...i, route: o });
    }
    return s;
  } };
}
function Oe(e) {
  return Array.isArray(e) ? e : [e];
}
function ke(e, t = "", n = [], s = []) {
  const r = Oe(e);
  for (let o = 0, i = r.length; o < i; o++) {
    const a = r[o];
    if (a && typeof a == "object") {
      a.hasOwnProperty("path") || (a.path = "");
      const l = Yt(a, t);
      for (const c of l) {
        n.push(c);
        const u = Array.isArray(a.children) && a.children.length === 0;
        if (a.children && !u) ke(a.children, c.pattern, n, s);
        else {
          const w = Xt([...n], s.length);
          s.push(w);
        }
        n.pop();
      }
    }
  }
  return n.length ? s : s.sort((o, i) => i.score - o.score);
}
function U(e, t) {
  for (let n = 0, s = e.length; n < s; n++) {
    const r = e[n].matcher(t);
    if (r) return r;
  }
  return [];
}
function Qt(e, t, n) {
  const s = new URL($e), r = createMemo((u) => {
    const w = e();
    try {
      return new URL(w, s);
    } catch {
      return console.error(`Invalid path ${w}`), u;
    }
  }, s, { equals: (u, w) => u.href === w.href }), o = createMemo(() => r().pathname), i = createMemo(() => r().search, true), a = createMemo(() => r().hash), l = () => "", c = on$2(i, () => xe(r()));
  return { get pathname() {
    return o();
  }, get search() {
    return i();
  }, get hash() {
    return a();
  }, get state() {
    return t();
  }, get key() {
    return l();
  }, query: n ? n(c) : Le(c) };
}
let T$1;
function Zt() {
  return T$1;
}
function en(e, t, n, s = {}) {
  const { signal: [r, o], utils: i = {} } = e, a = i.parsePath || ((p) => p), l = i.renderPath || ((p) => p), c = i.beforeLeave || Pe(), u = J("", s.base || "");
  if (u === void 0) throw new Error(`${u} is not a valid base path`);
  u && !r().value && o({ value: u, replace: true, scroll: false });
  const [w, m] = createSignal(false);
  let h;
  const g = (p, y) => {
    y.value === d() && y.state === R() || (h === void 0 && m(true), T$1 = p, h = y, startTransition(() => {
      h === y && (f(h.value), v(h.state), resetErrorBoundaries(), isServer || L[1]((b) => b.filter((k) => k.pending)));
    }).finally(() => {
      h === y && batch(() => {
        T$1 = void 0, p === "navigate" && je(h), m(false), h = void 0;
      });
    }));
  }, [d, f] = createSignal(r().value), [R, v] = createSignal(r().state), x = Qt(d, R, i.queryWrapper), S = [], L = createSignal(isServer ? Ue() : []), _ = createMemo(() => typeof s.transformUrl == "function" ? U(t(), s.transformUrl(x.pathname)) : U(t(), x.pathname)), se = () => {
    const p = _(), y = {};
    for (let b = 0; b < p.length; b++) Object.assign(y, p[b].params);
    return y;
  }, Me = i.paramsWrapper ? i.paramsWrapper(se, t) : Le(se), oe = { pattern: u, path: () => u, outlet: () => null, resolvePath(p) {
    return J(u, p);
  } };
  return createRenderEffect(on$2(r, (p) => g("native", p), { defer: true })), { base: oe, location: x, params: Me, isRouting: w, renderPath: l, parsePath: a, navigatorFactory: _e, matches: _, beforeLeave: c, preloadRoute: qe, singleFlight: s.singleFlight === void 0 ? true : s.singleFlight, submissions: L };
  function He(p, y, b) {
    untrack(() => {
      if (typeof y == "number") {
        y && (i.go ? i.go(y) : console.warn("Router integration does not support relative routing"));
        return;
      }
      const k = !y || y[0] === "?", { replace: W, resolve: D, scroll: B, state: F } = { replace: false, resolve: !k, scroll: true, ...b }, I = D ? p.resolvePath(y) : J(k && x.pathname || "", y);
      if (I === void 0) throw new Error(`Path '${y}' is not a routable path`);
      if (S.length >= Jt) throw new Error("Too many redirects");
      const ae = d();
      if (I !== ae || F !== R()) if (isServer) {
        const ie = getRequestEvent();
        ie && (ie.response = { status: 302, headers: new Headers({ Location: I }) }), o({ value: I, replace: W, scroll: B, state: F });
      } else c.confirm(I, b) && (S.push({ value: ae, replace: W, scroll: B, state: R() }), g("navigate", { value: I, state: F }));
    });
  }
  function _e(p) {
    return p = p || useContext(Ne) || oe, (y, b) => He(p, y, b);
  }
  function je(p) {
    const y = S[0];
    y && (o({ ...p, replace: y.replace, scroll: y.scroll }), S.length = 0);
  }
  function qe(p, y) {
    const b = U(t(), p.pathname), k = T$1;
    T$1 = "preload";
    for (let W in b) {
      const { route: D, params: B } = b[W];
      D.component && D.component.preload && D.component.preload();
      const { preload: F } = D;
      y && F && runWithOwner(n(), () => F({ params: B, location: { pathname: p.pathname, search: p.search, hash: p.hash, query: xe(p), state: null, key: "" }, intent: "preload" }));
    }
    T$1 = k;
  }
  function Ue() {
    const p = getRequestEvent();
    return p && p.router && p.router.submission ? [p.router.submission] : [];
  }
}
function tn(e, t, n, s) {
  const { base: r, location: o, params: i } = e, { pattern: a, component: l, preload: c } = s().route, u = createMemo(() => s().path);
  l && l.preload && l.preload();
  const w = c ? c({ params: i, location: o, intent: T$1 || "initial" }) : void 0;
  return { parent: t, pattern: a, path: u, outlet: () => l ? createComponent(l, { params: i, location: o, data: w, get children() {
    return n();
  } }) : n(), resolvePath(h) {
    return J(r.path(), h, u());
  } };
}
const De = (e) => (t) => {
  const { base: n } = t, s = children(() => t.children), r = createMemo(() => ke(s(), t.base || ""));
  let o;
  const i = en(e, r, () => o, { base: n, singleFlight: t.singleFlight, transformUrl: t.transformUrl });
  return e.create && e.create(i), createComponent$1(Vt.Provider, { value: i, get children() {
    return createComponent$1(nn, { routerState: i, get root() {
      return t.root;
    }, get preload() {
      return t.rootPreload || t.rootLoad;
    }, get children() {
      return [(o = getOwner()) && null, createComponent$1(rn, { routerState: i, get branches() {
        return r();
      } })];
    } });
  } });
};
function nn(e) {
  const t = e.routerState.location, n = e.routerState.params, s = createMemo(() => e.preload && untrack(() => {
    e.preload({ params: n, location: t, intent: Zt() || "initial" });
  }));
  return createComponent$1(Show, { get when() {
    return e.root;
  }, keyed: true, get fallback() {
    return e.children;
  }, children: (r) => createComponent$1(r, { params: n, location: t, get data() {
    return s();
  }, get children() {
    return e.children;
  } }) });
}
function rn(e) {
  if (isServer) {
    const r = getRequestEvent();
    if (r && r.router && r.router.dataOnly) {
      sn(r, e.routerState, e.branches);
      return;
    }
    r && ((r.router || (r.router = {})).matches || (r.router.matches = e.routerState.matches().map(({ route: o, path: i, params: a }) => ({ path: o.originalPath, pattern: o.pattern, match: i, params: a, info: o.info }))));
  }
  const t = [];
  let n;
  const s = createMemo(on$2(e.routerState.matches, (r, o, i) => {
    let a = o && r.length === o.length;
    const l = [];
    for (let c = 0, u = r.length; c < u; c++) {
      const w = o && o[c], m = r[c];
      i && w && m.route.key === w.route.key ? l[c] = i[c] : (a = false, t[c] && t[c](), createRoot((h) => {
        t[c] = h, l[c] = tn(e.routerState, l[c - 1] || e.routerState.base, me(() => s()[c + 1]), () => {
          var _a;
          const g = e.routerState.matches();
          return (_a = g[c]) != null ? _a : g[0];
        });
      }));
    }
    return t.splice(r.length).forEach((c) => c()), i && a ? i : (n = l[0], l);
  }));
  return me(() => s() && n)();
}
const me = (e) => () => createComponent$1(Show, { get when() {
  return e();
}, keyed: true, children: (t) => createComponent$1(Ne.Provider, { value: t, get children() {
  return t.outlet();
} }) });
function sn(e, t, n) {
  const s = new URL(e.request.url), r = U(n, new URL(e.router.previousUrl || e.request.url).pathname), o = U(n, s.pathname);
  for (let i = 0; i < o.length; i++) {
    (!r[i] || o[i].route !== r[i].route) && (e.router.dataOnly = true);
    const { route: a, params: l } = o[i];
    a.preload && a.preload({ params: l, location: t.location, intent: "preload" });
  }
}
function on([e, t], n, s) {
  return [e, s ? (r) => t(s(r)) : t];
}
function an(e) {
  let t = false;
  const n = (r) => typeof r == "string" ? { value: r } : r, s = on(createSignal(n(e.get()), { equals: (r, o) => r.value === o.value && r.state === o.state }), void 0, (r) => (!t && e.set(r), sharedConfig.registry && !sharedConfig.done && (sharedConfig.done = true), r));
  return e.init && onCleanup(e.init((r = e.get()) => {
    t = true, s[1](n(r)), t = false;
  })), De({ signal: s, create: e.create, utils: e.utils });
}
function cn(e, t, n) {
  return e.addEventListener(t, n), () => e.removeEventListener(t, n);
}
function ln(e, t) {
  const n = e && document.getElementById(e);
  n ? n.scrollIntoView() : t && window.scrollTo(0, 0);
}
function un(e) {
  const t = new URL(e);
  return t.pathname + t.search;
}
function dn(e) {
  let t;
  const n = { value: e.url || (t = getRequestEvent()) && un(t.request.url) || "" };
  return De({ signal: [() => n, (s) => Object.assign(n, s)] })(e);
}
const hn = /* @__PURE__ */ new Map();
function fn(e = true, t = false, n = "/_server", s) {
  return (r) => {
    const o = r.base.path(), i = r.navigatorFactory(r.base);
    let a, l;
    function c(d) {
      return d.namespaceURI === "http://www.w3.org/2000/svg";
    }
    function u(d) {
      if (d.defaultPrevented || d.button !== 0 || d.metaKey || d.altKey || d.ctrlKey || d.shiftKey) return;
      const f = d.composedPath().find((_) => _ instanceof Node && _.nodeName.toUpperCase() === "A");
      if (!f || t && !f.hasAttribute("link")) return;
      const R = c(f), v = R ? f.href.baseVal : f.href;
      if ((R ? f.target.baseVal : f.target) || !v && !f.hasAttribute("state")) return;
      const S = (f.getAttribute("rel") || "").split(/\s+/);
      if (f.hasAttribute("download") || S && S.includes("external")) return;
      const L = R ? new URL(v, document.baseURI) : new URL(v);
      if (!(L.origin !== window.location.origin || o && L.pathname && !L.pathname.toLowerCase().startsWith(o.toLowerCase()))) return [f, L];
    }
    function w(d) {
      const f = u(d);
      if (!f) return;
      const [R, v] = f, x = r.parsePath(v.pathname + v.search + v.hash), S = R.getAttribute("state");
      d.preventDefault(), i(x, { resolve: false, replace: R.hasAttribute("replace"), scroll: !R.hasAttribute("noscroll"), state: S ? JSON.parse(S) : void 0 });
    }
    function m(d) {
      const f = u(d);
      if (!f) return;
      const [R, v] = f;
      s && (v.pathname = s(v.pathname)), r.preloadRoute(v, R.getAttribute("preload") !== "false");
    }
    function h(d) {
      clearTimeout(a);
      const f = u(d);
      if (!f) return l = null;
      const [R, v] = f;
      l !== R && (s && (v.pathname = s(v.pathname)), a = setTimeout(() => {
        r.preloadRoute(v, R.getAttribute("preload") !== "false"), l = R;
      }, 20));
    }
    function g(d) {
      if (d.defaultPrevented) return;
      let f = d.submitter && d.submitter.hasAttribute("formaction") ? d.submitter.getAttribute("formaction") : d.target.getAttribute("action");
      if (!f) return;
      if (!f.startsWith("https://action/")) {
        const v = new URL(f, $e);
        if (f = r.parsePath(v.pathname + v.search), !f.startsWith(n)) return;
      }
      if (d.target.method.toUpperCase() !== "POST") throw new Error("Only POST forms are supported for Actions");
      const R = hn.get(f);
      if (R) {
        d.preventDefault();
        const v = new FormData(d.target, d.submitter);
        R.call({ r, f: d.target }, d.target.enctype === "multipart/form-data" ? v : new URLSearchParams(v));
      }
    }
    delegateEvents(["click", "submit"]), document.addEventListener("click", w), e && (document.addEventListener("mousemove", h, { passive: true }), document.addEventListener("focusin", m, { passive: true }), document.addEventListener("touchstart", m, { passive: true })), document.addEventListener("submit", g), onCleanup(() => {
      document.removeEventListener("click", w), e && (document.removeEventListener("mousemove", h), document.removeEventListener("focusin", m), document.removeEventListener("touchstart", m)), document.removeEventListener("submit", g);
    });
  };
}
function pn(e) {
  if (isServer) return dn(e);
  const t = () => {
    const s = window.location.pathname.replace(/^\/+/, "/") + window.location.search, r = window.history.state && window.history.state._depth && Object.keys(window.history.state).length === 1 ? void 0 : window.history.state;
    return { value: s + window.location.hash, state: r };
  }, n = Pe();
  return an({ get: t, set({ value: s, replace: r, scroll: o, state: i }) {
    r ? window.history.replaceState(qt(i), "", s) : window.history.pushState(i, "", s), ln(decodeURIComponent(window.location.hash.slice(1)), o), re();
  }, init: (s) => cn(window, "popstate", Ut(s, (r) => {
    if (r) return !n.confirm(r);
    {
      const o = t();
      return !n.confirm(o.value, { state: o.state });
    }
  })), create: fn(e.preload, e.explicitLinks, e.actionBase, e.transformUrl), utils: { go: (s) => window.history.go(s), beforeLeave: n } })(e);
}
var mn = ["<div", ' class="vh-100 vw-100 overflow-hidden bg-paper-0 text-ink-0 font-sans">', "</div>"];
function gn() {
  return createComponent$1(pn, { root: (e) => ssr(mn, ssrHydrationKey(), escape(e.children)), get children() {
    return createComponent$1(Ft, {});
  } });
}
const Fe = isServer ? (e) => {
  const t = getRequestEvent();
  return t.response.status = e.code, t.response.statusText = e.text, onCleanup(() => !t.nativeEvent.handled && !t.complete && (t.response.status = 200)), null;
} : (e) => null;
var wn = ["<span", ' style="font-size:1.5em;text-align:center;position:fixed;left:0px;bottom:55%;width:100%;">', "</span>"], yn = ["<span", ' style="font-size:1.5em;text-align:center;position:fixed;left:0px;bottom:55%;width:100%;">500 | Internal Server Error</span>'];
const vn = (e) => {
  const t = isServer ? "500 | Internal Server Error" : "Error | Uncaught Client Exception";
  return createComponent$1(ErrorBoundary, { fallback: (n) => (console.error(n), [ssr(wn, ssrHydrationKey(), escape(t)), createComponent$1(Fe, { code: 500 })]), get children() {
    return e.children;
  } });
}, Rn = (e) => {
  let t = false;
  const n = catchError(() => e.children, (s) => {
    console.error(s), t = !!s;
  });
  return t ? [ssr(yn, ssrHydrationKey()), createComponent$1(Fe, { code: 500 })] : n;
};
var ge = ["<script", ">", "<\/script>"], En = ["<script", ' type="module"', " async", "><\/script>"], bn = ["<script", ' type="module" async', "><\/script>"];
const Sn = ssr("<!DOCTYPE html>");
function Ie(e, t, n = []) {
  for (let s = 0; s < t.length; s++) {
    const r = t[s];
    if (r.path !== e[0].path) continue;
    let o = [...n, r];
    if (r.children) {
      const i = e.slice(1);
      if (i.length === 0 || (o = Ie(i, r.children, o), !o)) continue;
    }
    return o;
  }
}
function An(e) {
  const t = getRequestEvent(), n = t.nonce;
  let s = [];
  return Promise.resolve().then(async () => {
    let r = [];
    if (t.router && t.router.matches) {
      const o = [...t.router.matches];
      for (; o.length && (!o[0].info || !o[0].info.filesystem); ) o.shift();
      const i = o.length && Ie(o, t.routes);
      if (i) {
        const a = globalThis.MANIFEST.client.inputs;
        for (let l = 0; l < i.length; l++) {
          const c = i[l], u = a[c.$component.src];
          r.push(u.assets());
        }
      }
    }
    s = await Promise.all(r).then((o) => [...new Map(o.flat().map((i) => [i.attrs.key, i])).values()].filter((i) => i.attrs.rel === "modulepreload" && !t.assets.find((a) => a.attrs.key === i.attrs.key)));
  }), useAssets(() => s.length ? s.map((r) => Q(r)) : void 0), createComponent$1(NoHydration, { get children() {
    return [Sn, createComponent$1(Rn, { get children() {
      return createComponent$1(e.document, { get assets() {
        return [createComponent$1(HydrationScript, {}), t.assets.map((r) => Q(r, n))];
      }, get scripts() {
        return n ? [ssr(ge, ssrHydrationKey() + ssrAttribute("nonce", escape(n, true), false), `window.manifest = ${JSON.stringify(t.manifest)}`), ssr(En, ssrHydrationKey(), ssrAttribute("nonce", escape(n, true), false), ssrAttribute("src", escape(globalThis.MANIFEST.client.inputs[globalThis.MANIFEST.client.handler].output.path, true), false))] : [ssr(ge, ssrHydrationKey(), `window.manifest = ${JSON.stringify(t.manifest)}`), ssr(bn, ssrHydrationKey(), ssrAttribute("src", escape(globalThis.MANIFEST.client.inputs[globalThis.MANIFEST.client.handler].output.path, true), false))];
      }, get children() {
        return createComponent$1(Hydration, { get children() {
          return createComponent$1(vn, { get children() {
            return createComponent$1(gn, {});
          } });
        } });
      } });
    } })];
  } });
}
var Cn = ["<link", ` rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>\u25C6</text></svg>">`];
const Nn = jt(() => createComponent$1(An, { get document() {
  return { assets: [ssr(Cn, ssrHydrationKey())] };
} }));

const handlers = [
  { route: '/_server', handler: po, lazy: false, middleware: true, method: undefined },
  { route: '/', handler: Nn, lazy: false, middleware: true, method: undefined }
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
  const router = createRouter({
    preemptive: true
  });
  const nodeHandler = toNodeListener(h3App);
  const localCall = (aRequest) => b(
    nodeHandler,
    aRequest
  );
  const localFetch = (input, init) => {
    if (!input.toString().startsWith("/")) {
      return globalThis.fetch(input, init);
    }
    return C$1(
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
const handler = async (req) => {
  const url = new URL(req.url);
  const relativeUrl = `${url.pathname}${url.search}`;
  const r = await nitroApp.localCall({
    url: relativeUrl,
    headers: req.headers,
    method: req.method,
    body: req.body
  });
  const headers = normalizeResponseHeaders({
    ...getCacheHeaders(url.pathname),
    ...r.headers
  });
  return new Response(r.body, {
    status: r.status,
    headers
  });
};
const ONE_YEAR_IN_SECONDS = 365 * 24 * 60 * 60;
function normalizeResponseHeaders(headers) {
  const outgoingHeaders = new Headers();
  for (const [name, header] of Object.entries(headers)) {
    if (name === "set-cookie") {
      for (const cookie of normalizeCookieHeader(header)) {
        outgoingHeaders.append("set-cookie", cookie);
      }
    } else if (header !== void 0) {
      outgoingHeaders.set(name, joinHeaders(header));
    }
  }
  return outgoingHeaders;
}
function getCacheHeaders(url) {
  const { isr } = getRouteRulesForPath(url);
  if (isr) {
    const maxAge = typeof isr === "number" ? isr : ONE_YEAR_IN_SECONDS;
    const revalidateDirective = typeof isr === "number" ? `stale-while-revalidate=${ONE_YEAR_IN_SECONDS}` : "must-revalidate";
    return {
      "Cache-Control": "public, max-age=0, must-revalidate",
      "Netlify-CDN-Cache-Control": `public, max-age=${maxAge}, ${revalidateDirective}, durable`
    };
  }
  return {};
}

export { fo as f, handler as h };
//# sourceMappingURL=nitro.mjs.map
