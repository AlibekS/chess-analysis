// ==UserScript==
// @name         Chess Pro Coach (SF19 + Maia + David RU)
// @namespace    https://github.com/AlibekS/chess-analysis
// @version      0.1.0
// @description  Личный Pro-анализатор шахматных партий: Stockfish 19 и тренер Дэвид на русском
// @downloadURL  https://raw.githubusercontent.com/AlibekS/chess-analysis/main/dist/chess-pro-coach.user.js
// @updateURL    https://raw.githubusercontent.com/AlibekS/chess-analysis/main/dist/chess-pro-coach.user.js
// @match        https://www.chess.com/*
// @connect      github.com
// @connect      githubusercontent.com
// @connect      raw.githubusercontent.com
// @connect      cdn.jsdelivr.net
// @connect      explorer.lichess.ovh
// @connect      api.chess.com
// @connect      lichess.org
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @run-at       document-idle
// @noframes
// ==/UserScript==

(function() {
	"use strict";
	var n, t$1, i$1, f$2, u$1, o$2, e$1, l$1, c$1, a$2, h$1 = Symbol.for("pv"), p$1 = {}, y$1 = [], v$1 = /^m(i|n|o|s|text|space)$/, w = Array.isArray, d = y$1.slice, _$1 = Object.assign;
	function g$1(n) {
		n && n.parentNode && n.remove();
	}
	function m$1(r, i, f, u, o) {
		var e = {
			type: r,
			props: i,
			key: f,
			ref: u,
			__k: null,
			__: null,
			__b: 0,
			__e: null,
			__c: null,
			constructor: h$1,
			__v: o || ++t$1,
			__i: -1,
			__u: 0
		};
		return !o && n.vnode && n.vnode(e), e;
	}
	function $(n) {
		return n.children;
	}
	function x$1(n, t) {
		this.props = n, this.context = t, this.__g = 0;
	}
	function S(n, t) {
		if (null != t) {
			for (var r; t < n.__k.length; t++) if ((r = n.__k[t]) && r.__e) return r.__e;
			if ("function" != typeof n.type || n.props.__P) return null;
		}
		return n.__ && S(n.__, n.__i + 1);
	}
	function C$1(t) {
		(8 & t.__g || (t.__g |= 8, i$1.push(t), u$1++)) && f$2 == n.debounceRendering || ((f$2 = n.debounceRendering) || queueMicrotask)(j);
	}
	function j() {
		try {
			for (var t, r, e, l, c, a, s, p = 1; i$1.length;) if (n.__k && n.__k(), i$1.length > p && i$1.sort(o$2), t = i$1.shift(), p = i$1.length, t && 8 & t.__g && (c = t.__P) && (l = (r = t.__v).__e, a = [], s = [], (e = _$1({ constructor: h$1 }, r)).__v = r.__v + 1, n.vnode && n.vnode(e), N(c, e, r, t.__n, c.namespaceURI, 32 & r.__u ? [l] : null, a, l || S(r), 32 & r.__u, s), e.__v = r.__v, e.__.__k[e.__i] = e, B$1(a, e, s), r.__ = r.__e = null, e.__e != l)) for (; (e = e.__) && e.__c && !e.props.__P;) e.__e = null, e.__k.some(function(n) {
				return n && (e.__e = n.__e);
			});
		} finally {
			(u$1 = i$1.length) && (f$2 || queueMicrotask)(j);
		}
	}
	function L(n, t, r, i, f, u, o, e, l, c, a) {
		var s, h, v, d, _, g, k, b = i.__k || y$1;
		for (w(t) || (t = [t]), l = H(r, t, b, l, g = t.length), s = 0; s < g; s++) null != (v = r.__k[s]) && (h = ~v.__i && b[v.__i] || p$1, v.__i = s, k = N(n, v, h, f, u, o, e, l, c, a), d = v.__e, (h.ref != v.ref || 8 & h.__u) && (h.ref && E(h.ref, null, v, h), v.ref && a.push(v.ref, v.__c || d, v)), _ = _ || d, !(4 & v.__u) || v.__v && l && l == h.__e && "function" == typeof v.type ? "function" == typeof v.type && void 0 !== k ? l = k : d && (l = d.nextSibling) : l = I(v, l, n, !h.__v), h.__ && (h.__ = h.__e = null), v.__u &= -21);
		return r.__e = _, l;
	}
	function H(n, t, r, i, f) {
		var u, o, e, l, c, a, s, p, y, v = r.length, d = v, _ = 0, g = 0, k = n.__k = Array(f);
		for (u = 0; u < f; u++) null != (o = t[u]) && "boolean" != typeof o && "function" != typeof o ? ("object" != typeof o || o.constructor === String ? o = k[u] = m$1(null, o) : w(o) ? o = k[u] = m$1($, { children: o }) : o.constructor === h$1 && o.__b ? o = k[u] = m$1(o.type, o.props, o.key, o.ref, o.__v) : k[u] = o, l = u + _, o.__ = n, o.__b = n.__b + 1, e = null, ~(c = o.__i = A$1(o, r, l, d)) && (d--, (e = r[c]) && (e.__u |= 2)), e && e.__v ? (o.__u |= 16, c == l - 1 ? _-- : c == l + 1 ? _++ : c != l && (c > l ? _-- : _++, g = 1)) : (~c || (f > v ? _-- : f < v && _++), "function" != typeof o.type && (o.__u |= 4))) : k[u] = null;
		if (g) {
			for (a = [], s = [], u = 0; u < f; u++) if ((o = k[u]) && 16 & o.__u) {
				for (_ = 0, p = a.length; _ < p;) a[y = _ + p >> 1] < o.__i ? _ = y + 1 : p = y;
				a[_] = o.__i, s[u] = _ + 1;
			}
			for (_ = a.length; u--;) s[u] && (s[u] == _ ? _-- : k[u].__u |= 4);
		}
		if (d) for (u = 0; u < v; u++) !(e = r[u]) || 2 & e.__u || (e.__e == i && (i = S(e)), F(e, e));
		return i;
	}
	function I(n, t, r, i) {
		var f, u, o, e, l;
		if ("function" == typeof n.type) {
			if (n.props.__P) return t;
			if (f = n.__k) for (u = 0; u < f.length; u++) (o = f[u]) && (o.__ = n, t = I(o, t, r, !1));
			return t;
		}
		for (t && !t.parentNode && (t = S(n)) && !t.parentNode && (t = null), e = n.__e, l = t; l && 8 == l.nodeType;) l = l.nextSibling;
		for (e != l && (!i && r.moveBefore && e.parentNode ? r.moveBefore(e, t) : r.insertBefore(e, t || null)), t = e; (t = t && t.nextSibling) && 8 == t.nodeType && !t.data.startsWith("$s"););
		return t;
	}
	function A$1(n, t, r, i) {
		var f, u = n.key, o = n.type, e = t[r], l = e && !(2 & e.__u);
		if (null === e && null == u || l && u == e.key && o == e.type) return r;
		if (i > (l ? 1 : 0)) {
			for (f = r - 1; f >= 0; f--) if ((e = t[f]) && !(2 & e.__u) && u == e.key && o == e.type) return f;
			for (f = r + 1; f < t.length; f++) if ((e = t[f]) && !(2 & e.__u) && u == e.key && o == e.type) return f;
		}
		return -1;
	}
	function O$1(n, t, r) {
		r ??= "", "-" == t[0] ? n.setProperty(t, r) : n[t] = r;
	}
	function P$1(n, t, r, i, f) {
		var u, o;
		if ("style" == t) if ("string" == typeof r) n.style.cssText = r;
		else {
			if ("string" == typeof i && (n.style.cssText = i = ""), i) for (t in i) r && t in r || O$1(n.style, t);
			if (r) for (t in r) i && r[t] === i[t] || O$1(n.style, t, r[t]);
		}
		else if ("o" == t[0] && "n" == t[1]) "function" != typeof r && (r = null), (n.__e || (n.__e = {}))[t] = r, r && "function" == typeof i || (o = a$2[t] || (a$2[t] = T(t)), (n.__a || (n.__a = {}))[t] = c$1, u = t != (t = t.replace(l$1, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), r ? n.addEventListener(t, o, u) : n.removeEventListener(t, o, u));
		else {
			if ("http://www.w3.org/2000/svg" == f) t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
			else if ("width" != t && "height" != t && "href" != t && "list" != t && "form" != t && "tabIndex" != t && "download" != t && "rowSpan" != t && "colSpan" != t && "role" != t && "popover" != t && t in n) try {
				n[t] = null == r ? "" : r;
				return;
			} catch (n) {}
			if ("function" == typeof r) return;
			null == r || !1 === r && "-" != t[4] ? n.removeAttribute(t) : n.setAttribute(t, "popover" == t && 1 == r ? "" : r);
		}
	}
	function T(t) {
		return function(r) {
			var i = this.__e;
			if (i) {
				if (i = i[t], null == r[e$1]) r[e$1] = c$1++;
				else if (r[e$1] < this.__a[t]) return;
				return i(n.event ? n.event(r) : r);
			}
		};
	}
	function N(t, r, i, f, u, o, e, l, c, a) {
		var s, p, v, w, d, k, b, m, M, C, j, H, I, q, A, O, P, T, N = r.type;
		if (r.constructor !== h$1) return null;
		128 & i.__u && (c = 32 & i.__u, s = i.__c.__z) && (r.__u |= c, p = o = [], 8 == s.nodeType ? l = V(s, o) : o.push(s), l = o[0] || l), (s = n.__b) && s(r);
		n: if ("function" == typeof N) {
			v = e.length;
			try {
				if (m = r.props, M = (s = N.prototype) && s.render, C = (s = N.contextType) && f[s.__c], j = s ? C ? C.props.value : s.__ : f, (w = i.__c) ? (r.__c = w, 2 & w.__g && (w.__g |= 1)) : (M ? r.__c = w = new N(m, j) : (r.__c = w = new x$1(m, j), w.constructor = N, w.render = G), C && C.sub(w), w.state || (w.state = {}), w.__n = f, w.__g |= 8, w.__h = [], w.__k = []), M && (w.__s || (w.__s = w.state), N.getDerivedStateFromProps && (w.__s == w.state && (w.__s = _$1({}, w.__s)), _$1(w.__s, N.getDerivedStateFromProps(m, w.__s)))), d = w.props, k = w.state, w.__v = r, i.__c) {
					if (m !== d && M && !N.getDerivedStateFromProps && w.componentWillReceiveProps && w.componentWillReceiveProps(m, j), r.__v == i.__v && !(8 & w.__g) || !(4 & w.__g) && w.shouldComponentUpdate && !1 === w.shouldComponentUpdate(m, w.__s, j)) {
						r.__v != i.__v && (w.props = m, w.state = w.__s, w.__g &= -9), r.__e = i.__e, r.__k = i.__k, r.__k.some(function(n) {
							n && (n.__ = r);
						}), y$1.push.apply(w.__h, w.__k), w.__k = [], w.__h.length && e.push(w), l = S(i);
						break n;
					}
					w.componentWillUpdate && w.componentWillUpdate(m, w.__s, j), M && w.componentDidUpdate && w.__h.push(function() {
						w.componentDidUpdate(d, k, b);
					});
				} else M && !N.getDerivedStateFromProps && w.componentWillMount && w.componentWillMount(), M && w.componentDidMount && w.__h.push(w.componentDidMount);
				w.context = j, w.props = m, w.__P = t, w.__g &= -5, H = n.__r, I = M ? 1 : 25;
				do
					w.__g &= -9, H && H(r), s = w.render(w.props, w.state = w.__s, w.context);
				while (8 & w.__g && --I);
				M && (y$1.push.apply(w.__h, w.__k), w.__k = []), w.state = w.__s, w.getChildContext && (f = _$1({}, f, w.getChildContext())), M && i.__c && w.getSnapshotBeforeUpdate && (b = w.getSnapshotBeforeUpdate(d, k)), q = s && s.type === $ && null == s.key ? s.props.children : s, m.__P && (s = l, u = (t = m.__P).namespaceURI, c = o = null, i.props && i.props.__P != t && (i.__k.some(function(n) {
					n && F(n, n);
				}), i.__k = null), l = i.__k && S(i, 0)), l = L(t, q, r, i, f, u, o, e, l, c, a), m.__P && (r.__e = null, l = s), r.__u &= -161, p && p.some(g$1), w.__h.length && e.push(w), 1 & w.__g && (w.__g &= -4);
			} catch (t) {
				if (e.length = v, r.__v = null, c || o) if (t && t.then) {
					if (r.__u |= 128 | c, o) {
						for (~(P = o.indexOf(l || void 0)) || (P = o.length); (T = o[P - 1]) && 8 == T.nodeType;) P--;
						for (; P < o.length; P++) if (T = o[P]) if (o[P] = null, A) {
							if (T == O) break;
						} else {
							if (8 != T.nodeType) break;
							T.data.startsWith("$s") && (O = V(A = T));
						}
					}
					if (!A) {
						for (; l && 8 == l.nodeType && l.nextSibling;) l = l.nextSibling;
						A = l;
					}
					(s = V(A = r.__c.__z || (r.__c.__z = A))) ? (r.__e = A, l = s) : r.__e = l, l = l && l.nextSibling;
				} else o && o.some(g$1);
				else r.__e = i.__e;
				r.__k || (r.__k = i.__k || []), r.__k.some(function(n) {
					n && (n.__ = r);
				}), t && t.then || z$1(r), (s = i.__c) && s.__v != r && ((r.__c = s).__v = r), n.__e(t, r, i);
			}
		} else l = r.__e = D$1(i.__e, r, i, f, u, o, e, c, a, t);
		return (s = n.diffed) && s(r), l;
	}
	function V(n, t) {
		if (n && 8 == n.nodeType && n.data.startsWith("$s")) for (var r = 1; n = n.nextSibling;) {
			if (8 == n.nodeType) {
				if (n.data.startsWith("$s")) r++;
				else if (n.data.startsWith("/$s") && !--r) return n;
			}
			t && t.push(n);
		}
	}
	function z$1(n) {
		n && (n.__c && (n.__c.__g |= 4), n.__k && n.__k.some(z$1));
	}
	function B$1(t, r, i) {
		for (var f = 0; f < i.length;) E(i[f++], i[f++], i[f++]);
		n.__c && n.__c(r, t), t.some(function(r) {
			try {
				t = r.__h, r.__h = [], t.some(function(n) {
					n.call(r);
				});
			} catch (t) {
				n.__e(t, r.__v);
			}
		});
	}
	function D$1(t, r, i, f, u, o, e, l, c, a) {
		var s, h, y, w, _, k, b, m, M = i.props || p$1, $ = r.props, x = r.type;
		if ("svg" == x ? u = "http://www.w3.org/2000/svg" : "math" == x ? u = "http://www.w3.org/1998/Math/MathML" : u || (u = "http://www.w3.org/1999/xhtml"), o) {
			for (s = 0; s < o.length; s++) if ((_ = o[s]) && (x ? _.localName == x : 3 == _.nodeType)) {
				t = _, o[s] = null;
				break;
			}
		}
		if (!t) {
			if (m = a.ownerDocument || document, !x) return m.createTextNode($);
			t = m.createElementNS(u, x, $.is ? $ : a), l && (n.__m && n.__m(r, o), l = !1), o = null;
		}
		if (x) {
			if (a = "template" == x && t.content || t, o = "textarea" == x && null != $.defaultValue ? null : o && d.call(a.childNodes), !l && o) for (M = {}, s = 0; s < t.attributes.length; s++) M[(_ = t.attributes[s]).name] = _.value;
			for (s in M) _ = M[s], "dangerouslySetInnerHTML" == s ? y = _ : "children" == s || s in $ || "value" == s && "defaultValue" in $ || "checked" == s && "defaultChecked" in $ || P$1(t, s, null, _, u);
			for (s in $) _ = $[s], "children" == s ? w = _ : "dangerouslySetInnerHTML" == s ? h = _ : "value" == s ? k = _ : "checked" == s ? b = _ : l && "function" != typeof _ || M[s] === _ || P$1(t, s, _, M[s], u);
			h ? (l || y && (h.__html == y.__html || h.__html == t.innerHTML) || (t.innerHTML = h.__html), r.__k = []) : (y && (t.textContent = ""), ("foreignObject" == x || "http://www.w3.org/1998/Math/MathML" == u && v$1.test(x)) && (u = "http://www.w3.org/1999/xhtml"), L(a, w, r, i, f, u, o, e, o ? o[0] : i.__k && S(i, 0), l, c), o && o.some(g$1)), l && "textarea" != x || (s = "value", "progress" == x && null == k ? t.removeAttribute(s) : null == k || k === t[s] && ("progress" != x || k) || P$1(t, s, k, M[s], u), s = "checked", null != b && b != t[s] && P$1(t, s, b, M[s], u));
		} else M === $ || l && t.data == $ || (t.data = $);
		return t;
	}
	function E(t, r, i, f) {
		try {
			"function" == typeof t ? r ? r.__x = t(r) || 1 : f && (f = f.__c || f.__e) && (r = f.__x) && (f.__x = null, "function" == typeof r ? r() : t(null)) : t.current = r;
		} catch (t) {
			n.__e(t, i);
		}
	}
	function F(t, r, i) {
		var f, u, o, e;
		if (n.unmount && n.unmount(t), !(f = t.ref) || f.current && f.current != t.__e || E(f, null, r, t), f = t.__c) {
			if (f.componentWillUnmount) try {
				f.componentWillUnmount();
			} catch (t) {
				n.__e(t, r);
			}
			f.__P = f.__n = null;
		}
		if (f = t.__k) for (e = 0; e < f.length; e++) f[e] && F(f[e], r, "function" != typeof t.type || i && !t.props.__P);
		i || ((f = t.__c) && (f = f.__z) && (u = V(f, o = [])) && (f == t.__e && o.some(g$1), g$1(u), g$1(f)), g$1(t.__e)), t.__e = t.__c = t.__ = null;
	}
	function G(n, t, r) {
		return this.constructor(n, r);
	}
	function J(t, r) {
		var i, f, u, o;
		n.__ && n.__(t, r), 9 == r.nodeType && (r = r.documentElement), f = (i = t && 32 & t.__u) ? null : r.__k, r.__k = m$1($, { children: [t] }), u = [], o = [], N(r, r.__k, f || p$1, p$1, r.namespaceURI, f ? null : r.firstChild ? d.call(r.childNodes) : null, u, f ? f.__e : r.firstChild, i, o), B$1(u, r.__k, o), r.__k.props.children = null;
	}
	n = { __e: function(n, t, r, i) {
		for (var f, o, e; t = t.__;) if ((f = t.__c) && (t = f.__v) && !(1 & f.__g)) {
			f.__g |= 4;
			try {
				if ((e = (o = f.constructor) && o.getDerivedStateFromError) && f.setState(o.getDerivedStateFromError(n)), f.componentDidCatch && (f.componentDidCatch(n, i || {}), e = 1), e && 8 & f.__g) return void (f.__g |= 2);
			} catch (t) {
				n = t;
			}
		}
		throw u$1 = 0, n;
	} }, t$1 = 0, x$1.prototype.setState = function(n, t) {
		var r = this.__s;
		r && r != this.state || (r = this.__s = _$1({}, this.state)), "function" == typeof n && (n = n(_$1({}, r), this.props)), n && (_$1(r, n), this.__v && (t && this.__k.push(t), C$1(this)));
	}, x$1.prototype.forceUpdate = function(n) {
		this.__v && (this.__g |= 4, n && this.__h.push(n), C$1(this));
	}, x$1.prototype.render = $, i$1 = [], u$1 = 0, o$2 = function(n, t) {
		return n.__v.__b - t.__v.__b;
	}, e$1 = Symbol(), l$1 = /(PointerCapture)$|Capture$/i, c$1 = 0, a$2 = {};
	function rootNode(comment) {
		return comment !== null ? {
			comment,
			variations: []
		} : { variations: [] };
	}
	function node(move, suffix, nag, comment, variations) {
		const node = {
			move,
			variations
		};
		if (suffix) node.suffix = suffix;
		if (nag) node.nag = nag;
		if (comment !== null) node.comment = comment;
		return node;
	}
	function lineToTree(...nodes) {
		const [root, ...rest] = nodes;
		let parent = root;
		for (const child of rest) if (child !== null) {
			parent.variations = [child, ...child.variations];
			child.variations = [];
			parent = child;
		}
		return root;
	}
	function pgn(headers, game) {
		if (game.marker && game.marker.comment) {
			let node = game.root;
			while (true) {
				const next = node.variations[0];
				if (!next) {
					node.comment = game.marker.comment;
					break;
				}
				node = next;
			}
		}
		return {
			headers,
			root: game.root,
			result: (game.marker && game.marker.result) ?? void 0
		};
	}
	function peg$subclass(child, parent) {
		function C() {
			this.constructor = child;
		}
		C.prototype = parent.prototype;
		child.prototype = new C();
	}
	function peg$SyntaxError(message, expected, found, location) {
		var self = Error.call(this, message);
		if (Object.setPrototypeOf) Object.setPrototypeOf(self, peg$SyntaxError.prototype);
		self.expected = expected;
		self.found = found;
		self.location = location;
		self.name = "SyntaxError";
		return self;
	}
	peg$subclass(peg$SyntaxError, Error);
	function peg$padEnd(str, targetLength, padString) {
		padString = padString || " ";
		if (str.length > targetLength) return str;
		targetLength -= str.length;
		padString += padString.repeat(targetLength);
		return str + padString.slice(0, targetLength);
	}
	peg$SyntaxError.prototype.format = function(sources) {
		var str = "Error: " + this.message;
		if (this.location) {
			var src = null;
			var k = 0;
			for (; k < sources.length; k++) if (sources[k].source === this.location.source) {
				src = sources[k].text.split(/\r\n|\n|\r/g);
				break;
			}
			var s = this.location.start;
			var offset_s = this.location.source && typeof this.location.source.offset === "function" ? this.location.source.offset(s) : s;
			var loc = this.location.source + ":" + offset_s.line + ":" + offset_s.column;
			if (src) {
				var e = this.location.end;
				var filler = peg$padEnd("", offset_s.line.toString().length, " ");
				var line = src[s.line - 1];
				var hatLen = (s.line === e.line ? e.column : line.length + 1) - s.column || 1;
				str += "\n --> " + loc + "\n" + filler + " |\n" + offset_s.line + " | " + line + "\n" + filler + " | " + peg$padEnd("", s.column - 1, " ") + peg$padEnd("", hatLen, "^");
			} else str += "\n at " + loc;
		}
		return str;
	};
	peg$SyntaxError.buildMessage = function(expected, found) {
		var DESCRIBE_EXPECTATION_FNS = {
			literal: function(expectation) {
				return "\"" + literalEscape(expectation.text) + "\"";
			},
			class: function(expectation) {
				var escapedParts = expectation.parts.map(function(part) {
					return Array.isArray(part) ? classEscape(part[0]) + "-" + classEscape(part[1]) : classEscape(part);
				});
				return "[" + (expectation.inverted ? "^" : "") + escapedParts.join("") + "]";
			},
			any: function() {
				return "any character";
			},
			end: function() {
				return "end of input";
			},
			other: function(expectation) {
				return expectation.description;
			}
		};
		function hex(ch) {
			return ch.charCodeAt(0).toString(16).toUpperCase();
		}
		function literalEscape(s) {
			return s.replace(/\\/g, "\\\\").replace(/"/g, "\\\"").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(ch) {
				return "\\x0" + hex(ch);
			}).replace(/[\x10-\x1F\x7F-\x9F]/g, function(ch) {
				return "\\x" + hex(ch);
			});
		}
		function classEscape(s) {
			return s.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(ch) {
				return "\\x0" + hex(ch);
			}).replace(/[\x10-\x1F\x7F-\x9F]/g, function(ch) {
				return "\\x" + hex(ch);
			});
		}
		function describeExpectation(expectation) {
			return DESCRIBE_EXPECTATION_FNS[expectation.type](expectation);
		}
		function describeExpected(expected) {
			var descriptions = expected.map(describeExpectation);
			var i, j;
			descriptions.sort();
			if (descriptions.length > 0) {
				for (i = 1, j = 1; i < descriptions.length; i++) if (descriptions[i - 1] !== descriptions[i]) {
					descriptions[j] = descriptions[i];
					j++;
				}
				descriptions.length = j;
			}
			switch (descriptions.length) {
				case 1: return descriptions[0];
				case 2: return descriptions[0] + " or " + descriptions[1];
				default: return descriptions.slice(0, -1).join(", ") + ", or " + descriptions[descriptions.length - 1];
			}
		}
		function describeFound(found) {
			return found ? "\"" + literalEscape(found) + "\"" : "end of input";
		}
		return "Expected " + describeExpected(expected) + " but " + describeFound(found) + " found.";
	};
	function peg$parse(input, options) {
		options = options !== void 0 ? options : {};
		var peg$FAILED = {};
		var peg$source = options.grammarSource;
		var peg$startRuleFunctions = { pgn: peg$parsepgn };
		var peg$startRuleFunction = peg$parsepgn;
		var peg$c0 = "[";
		var peg$c1 = "\"";
		var peg$c2 = "]";
		var peg$c3 = ".";
		var peg$c4 = "O-O-O";
		var peg$c5 = "O-O";
		var peg$c6 = "0-0-0";
		var peg$c7 = "0-0";
		var peg$c8 = "$";
		var peg$c9 = "{";
		var peg$c10 = "}";
		var peg$c11 = ";";
		var peg$c12 = "(";
		var peg$c13 = ")";
		var peg$c14 = "1-0";
		var peg$c15 = "0-1";
		var peg$c16 = "1/2-1/2";
		var peg$c17 = "*";
		var peg$r0 = /^[a-zA-Z]/;
		var peg$r1 = /^[^"]/;
		var peg$r2 = /^[0-9]/;
		var peg$r3 = /^[.]/;
		var peg$r4 = /^[a-zA-Z1-8\-=]/;
		var peg$r5 = /^[+#]/;
		var peg$r6 = /^[!?]/;
		var peg$r7 = /^[^}]/;
		var peg$r8 = /^[^\r\n]/;
		var peg$r9 = /^[ \t\r\n]/;
		var peg$e0 = peg$otherExpectation("tag pair");
		var peg$e1 = peg$literalExpectation("[", false);
		var peg$e2 = peg$literalExpectation("\"", false);
		var peg$e3 = peg$literalExpectation("]", false);
		var peg$e4 = peg$otherExpectation("tag name");
		var peg$e5 = peg$classExpectation([["a", "z"], ["A", "Z"]], false, false);
		var peg$e6 = peg$otherExpectation("tag value");
		var peg$e7 = peg$classExpectation(["\""], true, false);
		var peg$e8 = peg$otherExpectation("move number");
		var peg$e9 = peg$classExpectation([["0", "9"]], false, false);
		var peg$e10 = peg$literalExpectation(".", false);
		var peg$e11 = peg$classExpectation(["."], false, false);
		var peg$e12 = peg$otherExpectation("standard algebraic notation");
		var peg$e13 = peg$literalExpectation("O-O-O", false);
		var peg$e14 = peg$literalExpectation("O-O", false);
		var peg$e15 = peg$literalExpectation("0-0-0", false);
		var peg$e16 = peg$literalExpectation("0-0", false);
		var peg$e17 = peg$classExpectation([
			["a", "z"],
			["A", "Z"],
			["1", "8"],
			"-",
			"="
		], false, false);
		var peg$e18 = peg$classExpectation(["+", "#"], false, false);
		var peg$e19 = peg$otherExpectation("suffix annotation");
		var peg$e20 = peg$classExpectation(["!", "?"], false, false);
		var peg$e21 = peg$otherExpectation("NAG");
		var peg$e22 = peg$literalExpectation("$", false);
		var peg$e23 = peg$otherExpectation("brace comment");
		var peg$e24 = peg$literalExpectation("{", false);
		var peg$e25 = peg$classExpectation(["}"], true, false);
		var peg$e26 = peg$literalExpectation("}", false);
		var peg$e27 = peg$otherExpectation("rest of line comment");
		var peg$e28 = peg$literalExpectation(";", false);
		var peg$e29 = peg$classExpectation(["\r", "\n"], true, false);
		var peg$e30 = peg$otherExpectation("variation");
		var peg$e31 = peg$literalExpectation("(", false);
		var peg$e32 = peg$literalExpectation(")", false);
		var peg$e33 = peg$otherExpectation("game termination marker");
		var peg$e34 = peg$literalExpectation("1-0", false);
		var peg$e35 = peg$literalExpectation("0-1", false);
		var peg$e36 = peg$literalExpectation("1/2-1/2", false);
		var peg$e37 = peg$literalExpectation("*", false);
		var peg$e38 = peg$otherExpectation("whitespace");
		var peg$e39 = peg$classExpectation([
			" ",
			"	",
			"\r",
			"\n"
		], false, false);
		var peg$f0 = function(headers, game) {
			return pgn(headers, game);
		};
		var peg$f1 = function(tagPairs) {
			return Object.fromEntries(tagPairs);
		};
		var peg$f2 = function(tagName, tagValue) {
			return [tagName, tagValue];
		};
		var peg$f3 = function(root, marker) {
			return {
				root,
				marker
			};
		};
		var peg$f4 = function(comment, moves) {
			return lineToTree(rootNode(comment), ...moves.flat());
		};
		var peg$f5 = function(san, suffix, nag, comment, variations) {
			return node(san, suffix, nag, comment, variations);
		};
		var peg$f6 = function(nag) {
			return nag;
		};
		var peg$f7 = function(comment) {
			return comment.replace(/[\r\n]+/g, " ");
		};
		var peg$f8 = function(comment) {
			return comment.trim();
		};
		var peg$f9 = function(line) {
			return line;
		};
		var peg$f10 = function(result, comment) {
			return {
				result,
				comment
			};
		};
		var peg$currPos = options.peg$currPos | 0;
		var peg$posDetailsCache = [{
			line: 1,
			column: 1
		}];
		var peg$maxFailPos = peg$currPos;
		var peg$maxFailExpected = options.peg$maxFailExpected || [];
		var peg$silentFails = options.peg$silentFails | 0;
		var peg$result;
		if (options.startRule) {
			if (!(options.startRule in peg$startRuleFunctions)) throw new Error("Can't start parsing from rule \"" + options.startRule + "\".");
			peg$startRuleFunction = peg$startRuleFunctions[options.startRule];
		}
		function peg$literalExpectation(text, ignoreCase) {
			return {
				type: "literal",
				text,
				ignoreCase
			};
		}
		function peg$classExpectation(parts, inverted, ignoreCase) {
			return {
				type: "class",
				parts,
				inverted,
				ignoreCase
			};
		}
		function peg$endExpectation() {
			return { type: "end" };
		}
		function peg$otherExpectation(description) {
			return {
				type: "other",
				description
			};
		}
		function peg$computePosDetails(pos) {
			var details = peg$posDetailsCache[pos];
			var p;
			if (details) return details;
			else {
				if (pos >= peg$posDetailsCache.length) p = peg$posDetailsCache.length - 1;
				else {
					p = pos;
					while (!peg$posDetailsCache[--p]);
				}
				details = peg$posDetailsCache[p];
				details = {
					line: details.line,
					column: details.column
				};
				while (p < pos) {
					if (input.charCodeAt(p) === 10) {
						details.line++;
						details.column = 1;
					} else details.column++;
					p++;
				}
				peg$posDetailsCache[pos] = details;
				return details;
			}
		}
		function peg$computeLocation(startPos, endPos, offset) {
			var startPosDetails = peg$computePosDetails(startPos);
			var endPosDetails = peg$computePosDetails(endPos);
			return {
				source: peg$source,
				start: {
					offset: startPos,
					line: startPosDetails.line,
					column: startPosDetails.column
				},
				end: {
					offset: endPos,
					line: endPosDetails.line,
					column: endPosDetails.column
				}
			};
		}
		function peg$fail(expected) {
			if (peg$currPos < peg$maxFailPos) return;
			if (peg$currPos > peg$maxFailPos) {
				peg$maxFailPos = peg$currPos;
				peg$maxFailExpected = [];
			}
			peg$maxFailExpected.push(expected);
		}
		function peg$buildStructuredError(expected, found, location) {
			return new peg$SyntaxError(peg$SyntaxError.buildMessage(expected, found), expected, found, location);
		}
		function peg$parsepgn() {
			var s0 = peg$currPos;
			s0 = peg$f0(peg$parsetagPairSection(), peg$parsemoveTextSection());
			return s0;
		}
		function peg$parsetagPairSection() {
			var s0 = peg$currPos, s1 = [], s2 = peg$parsetagPair();
			while (s2 !== peg$FAILED) {
				s1.push(s2);
				s2 = peg$parsetagPair();
			}
			s2 = peg$parse_();
			s0 = peg$f1(s1);
			return s0;
		}
		function peg$parsetagPair() {
			var s0, s2, s4, s6, s7, s8, s10;
			peg$silentFails++;
			s0 = peg$currPos;
			peg$parse_();
			if (input.charCodeAt(peg$currPos) === 91) {
				s2 = peg$c0;
				peg$currPos++;
			} else {
				s2 = peg$FAILED;
				if (peg$silentFails === 0) peg$fail(peg$e1);
			}
			if (s2 !== peg$FAILED) {
				peg$parse_();
				s4 = peg$parsetagName();
				if (s4 !== peg$FAILED) {
					peg$parse_();
					if (input.charCodeAt(peg$currPos) === 34) {
						s6 = peg$c1;
						peg$currPos++;
					} else {
						s6 = peg$FAILED;
						if (peg$silentFails === 0) peg$fail(peg$e2);
					}
					if (s6 !== peg$FAILED) {
						s7 = peg$parsetagValue();
						if (input.charCodeAt(peg$currPos) === 34) {
							s8 = peg$c1;
							peg$currPos++;
						} else {
							s8 = peg$FAILED;
							if (peg$silentFails === 0) peg$fail(peg$e2);
						}
						if (s8 !== peg$FAILED) {
							peg$parse_();
							if (input.charCodeAt(peg$currPos) === 93) {
								s10 = peg$c2;
								peg$currPos++;
							} else {
								s10 = peg$FAILED;
								if (peg$silentFails === 0) peg$fail(peg$e3);
							}
							if (s10 !== peg$FAILED) s0 = peg$f2(s4, s7);
							else {
								peg$currPos = s0;
								s0 = peg$FAILED;
							}
						} else {
							peg$currPos = s0;
							s0 = peg$FAILED;
						}
					} else {
						peg$currPos = s0;
						s0 = peg$FAILED;
					}
				} else {
					peg$currPos = s0;
					s0 = peg$FAILED;
				}
			} else {
				peg$currPos = s0;
				s0 = peg$FAILED;
			}
			peg$silentFails--;
			if (s0 === peg$FAILED) {
				if (peg$silentFails === 0) peg$fail(peg$e0);
			}
			return s0;
		}
		function peg$parsetagName() {
			var s0, s1, s2;
			peg$silentFails++;
			s0 = peg$currPos;
			s1 = [];
			s2 = input.charAt(peg$currPos);
			if (peg$r0.test(s2)) peg$currPos++;
			else {
				s2 = peg$FAILED;
				if (peg$silentFails === 0) peg$fail(peg$e5);
			}
			if (s2 !== peg$FAILED) while (s2 !== peg$FAILED) {
				s1.push(s2);
				s2 = input.charAt(peg$currPos);
				if (peg$r0.test(s2)) peg$currPos++;
				else {
					s2 = peg$FAILED;
					if (peg$silentFails === 0) peg$fail(peg$e5);
				}
			}
			else s1 = peg$FAILED;
			if (s1 !== peg$FAILED) s0 = input.substring(s0, peg$currPos);
			else s0 = s1;
			peg$silentFails--;
			if (s0 === peg$FAILED) {
				s1 = peg$FAILED;
				if (peg$silentFails === 0) peg$fail(peg$e4);
			}
			return s0;
		}
		function peg$parsetagValue() {
			var s0, s1, s2;
			peg$silentFails++;
			s0 = peg$currPos;
			s1 = [];
			s2 = input.charAt(peg$currPos);
			if (peg$r1.test(s2)) peg$currPos++;
			else {
				s2 = peg$FAILED;
				if (peg$silentFails === 0) peg$fail(peg$e7);
			}
			while (s2 !== peg$FAILED) {
				s1.push(s2);
				s2 = input.charAt(peg$currPos);
				if (peg$r1.test(s2)) peg$currPos++;
				else {
					s2 = peg$FAILED;
					if (peg$silentFails === 0) peg$fail(peg$e7);
				}
			}
			s0 = input.substring(s0, peg$currPos);
			peg$silentFails--;
			s1 = peg$FAILED;
			if (peg$silentFails === 0) peg$fail(peg$e6);
			return s0;
		}
		function peg$parsemoveTextSection() {
			var s0 = peg$currPos, s1 = peg$parseline(), s3;
			peg$parse_();
			s3 = peg$parsegameTerminationMarker();
			if (s3 === peg$FAILED) s3 = null;
			peg$parse_();
			s0 = peg$f3(s1, s3);
			return s0;
		}
		function peg$parseline() {
			var s0 = peg$currPos, s1 = peg$parsecomment(), s2, s3;
			if (s1 === peg$FAILED) s1 = null;
			s2 = [];
			s3 = peg$parsemove();
			while (s3 !== peg$FAILED) {
				s2.push(s3);
				s3 = peg$parsemove();
			}
			s0 = peg$f4(s1, s2);
			return s0;
		}
		function peg$parsemove() {
			var s0 = peg$currPos, s4, s5, s6, s7, s8, s9, s10;
			peg$parse_();
			peg$parsemoveNumber();
			peg$parse_();
			s4 = peg$parsesan();
			if (s4 !== peg$FAILED) {
				s5 = peg$parsesuffixAnnotation();
				if (s5 === peg$FAILED) s5 = null;
				s6 = [];
				s7 = peg$parsenag();
				while (s7 !== peg$FAILED) {
					s6.push(s7);
					s7 = peg$parsenag();
				}
				s7 = peg$parse_();
				s8 = peg$parsecomment();
				if (s8 === peg$FAILED) s8 = null;
				s9 = [];
				s10 = peg$parsevariation();
				while (s10 !== peg$FAILED) {
					s9.push(s10);
					s10 = peg$parsevariation();
				}
				s0 = peg$f5(s4, s5, s6, s8, s9);
			} else {
				peg$currPos = s0;
				s0 = peg$FAILED;
			}
			return s0;
		}
		function peg$parsemoveNumber() {
			var s0, s1, s2, s3, s4, s5;
			peg$silentFails++;
			s0 = peg$currPos;
			s1 = [];
			s2 = input.charAt(peg$currPos);
			if (peg$r2.test(s2)) peg$currPos++;
			else {
				s2 = peg$FAILED;
				if (peg$silentFails === 0) peg$fail(peg$e9);
			}
			while (s2 !== peg$FAILED) {
				s1.push(s2);
				s2 = input.charAt(peg$currPos);
				if (peg$r2.test(s2)) peg$currPos++;
				else {
					s2 = peg$FAILED;
					if (peg$silentFails === 0) peg$fail(peg$e9);
				}
			}
			if (input.charCodeAt(peg$currPos) === 46) {
				s2 = peg$c3;
				peg$currPos++;
			} else {
				s2 = peg$FAILED;
				if (peg$silentFails === 0) peg$fail(peg$e10);
			}
			if (s2 !== peg$FAILED) {
				s3 = peg$parse_();
				s4 = [];
				s5 = input.charAt(peg$currPos);
				if (peg$r3.test(s5)) peg$currPos++;
				else {
					s5 = peg$FAILED;
					if (peg$silentFails === 0) peg$fail(peg$e11);
				}
				while (s5 !== peg$FAILED) {
					s4.push(s5);
					s5 = input.charAt(peg$currPos);
					if (peg$r3.test(s5)) peg$currPos++;
					else {
						s5 = peg$FAILED;
						if (peg$silentFails === 0) peg$fail(peg$e11);
					}
				}
				s1 = [
					s1,
					s2,
					s3,
					s4
				];
				s0 = s1;
			} else {
				peg$currPos = s0;
				s0 = peg$FAILED;
			}
			peg$silentFails--;
			if (s0 === peg$FAILED) {
				s1 = peg$FAILED;
				if (peg$silentFails === 0) peg$fail(peg$e8);
			}
			return s0;
		}
		function peg$parsesan() {
			var s0, s1, s2, s3, s4, s5;
			peg$silentFails++;
			s0 = peg$currPos;
			s1 = peg$currPos;
			if (input.substr(peg$currPos, 5) === peg$c4) {
				s2 = peg$c4;
				peg$currPos += 5;
			} else {
				s2 = peg$FAILED;
				if (peg$silentFails === 0) peg$fail(peg$e13);
			}
			if (s2 === peg$FAILED) {
				if (input.substr(peg$currPos, 3) === peg$c5) {
					s2 = peg$c5;
					peg$currPos += 3;
				} else {
					s2 = peg$FAILED;
					if (peg$silentFails === 0) peg$fail(peg$e14);
				}
				if (s2 === peg$FAILED) {
					if (input.substr(peg$currPos, 5) === peg$c6) {
						s2 = peg$c6;
						peg$currPos += 5;
					} else {
						s2 = peg$FAILED;
						if (peg$silentFails === 0) peg$fail(peg$e15);
					}
					if (s2 === peg$FAILED) {
						if (input.substr(peg$currPos, 3) === peg$c7) {
							s2 = peg$c7;
							peg$currPos += 3;
						} else {
							s2 = peg$FAILED;
							if (peg$silentFails === 0) peg$fail(peg$e16);
						}
						if (s2 === peg$FAILED) {
							s2 = peg$currPos;
							s3 = input.charAt(peg$currPos);
							if (peg$r0.test(s3)) peg$currPos++;
							else {
								s3 = peg$FAILED;
								if (peg$silentFails === 0) peg$fail(peg$e5);
							}
							if (s3 !== peg$FAILED) {
								s4 = [];
								s5 = input.charAt(peg$currPos);
								if (peg$r4.test(s5)) peg$currPos++;
								else {
									s5 = peg$FAILED;
									if (peg$silentFails === 0) peg$fail(peg$e17);
								}
								if (s5 !== peg$FAILED) while (s5 !== peg$FAILED) {
									s4.push(s5);
									s5 = input.charAt(peg$currPos);
									if (peg$r4.test(s5)) peg$currPos++;
									else {
										s5 = peg$FAILED;
										if (peg$silentFails === 0) peg$fail(peg$e17);
									}
								}
								else s4 = peg$FAILED;
								if (s4 !== peg$FAILED) {
									s3 = [s3, s4];
									s2 = s3;
								} else {
									peg$currPos = s2;
									s2 = peg$FAILED;
								}
							} else {
								peg$currPos = s2;
								s2 = peg$FAILED;
							}
						}
					}
				}
			}
			if (s2 !== peg$FAILED) {
				s3 = input.charAt(peg$currPos);
				if (peg$r5.test(s3)) peg$currPos++;
				else {
					s3 = peg$FAILED;
					if (peg$silentFails === 0) peg$fail(peg$e18);
				}
				if (s3 === peg$FAILED) s3 = null;
				s2 = [s2, s3];
				s1 = s2;
			} else {
				peg$currPos = s1;
				s1 = peg$FAILED;
			}
			if (s1 !== peg$FAILED) s0 = input.substring(s0, peg$currPos);
			else s0 = s1;
			peg$silentFails--;
			if (s0 === peg$FAILED) {
				s1 = peg$FAILED;
				if (peg$silentFails === 0) peg$fail(peg$e12);
			}
			return s0;
		}
		function peg$parsesuffixAnnotation() {
			var s0, s1, s2;
			peg$silentFails++;
			s0 = peg$currPos;
			s1 = [];
			s2 = input.charAt(peg$currPos);
			if (peg$r6.test(s2)) peg$currPos++;
			else {
				s2 = peg$FAILED;
				if (peg$silentFails === 0) peg$fail(peg$e20);
			}
			while (s2 !== peg$FAILED) {
				s1.push(s2);
				if (s1.length >= 2) s2 = peg$FAILED;
				else {
					s2 = input.charAt(peg$currPos);
					if (peg$r6.test(s2)) peg$currPos++;
					else {
						s2 = peg$FAILED;
						if (peg$silentFails === 0) peg$fail(peg$e20);
					}
				}
			}
			if (s1.length < 1) {
				peg$currPos = s0;
				s0 = peg$FAILED;
			} else s0 = s1;
			peg$silentFails--;
			if (s0 === peg$FAILED) {
				s1 = peg$FAILED;
				if (peg$silentFails === 0) peg$fail(peg$e19);
			}
			return s0;
		}
		function peg$parsenag() {
			var s0, s2, s3, s4, s5;
			peg$silentFails++;
			s0 = peg$currPos;
			peg$parse_();
			if (input.charCodeAt(peg$currPos) === 36) {
				s2 = peg$c8;
				peg$currPos++;
			} else {
				s2 = peg$FAILED;
				if (peg$silentFails === 0) peg$fail(peg$e22);
			}
			if (s2 !== peg$FAILED) {
				s3 = peg$currPos;
				s4 = [];
				s5 = input.charAt(peg$currPos);
				if (peg$r2.test(s5)) peg$currPos++;
				else {
					s5 = peg$FAILED;
					if (peg$silentFails === 0) peg$fail(peg$e9);
				}
				if (s5 !== peg$FAILED) while (s5 !== peg$FAILED) {
					s4.push(s5);
					s5 = input.charAt(peg$currPos);
					if (peg$r2.test(s5)) peg$currPos++;
					else {
						s5 = peg$FAILED;
						if (peg$silentFails === 0) peg$fail(peg$e9);
					}
				}
				else s4 = peg$FAILED;
				if (s4 !== peg$FAILED) s3 = input.substring(s3, peg$currPos);
				else s3 = s4;
				if (s3 !== peg$FAILED) s0 = peg$f6(s3);
				else {
					peg$currPos = s0;
					s0 = peg$FAILED;
				}
			} else {
				peg$currPos = s0;
				s0 = peg$FAILED;
			}
			peg$silentFails--;
			if (s0 === peg$FAILED) {
				if (peg$silentFails === 0) peg$fail(peg$e21);
			}
			return s0;
		}
		function peg$parsecomment() {
			var s0 = peg$parsebraceComment();
			if (s0 === peg$FAILED) s0 = peg$parserestOfLineComment();
			return s0;
		}
		function peg$parsebraceComment() {
			var s0, s1, s2, s3, s4;
			peg$silentFails++;
			s0 = peg$currPos;
			if (input.charCodeAt(peg$currPos) === 123) {
				s1 = peg$c9;
				peg$currPos++;
			} else {
				s1 = peg$FAILED;
				if (peg$silentFails === 0) peg$fail(peg$e24);
			}
			if (s1 !== peg$FAILED) {
				s2 = peg$currPos;
				s3 = [];
				s4 = input.charAt(peg$currPos);
				if (peg$r7.test(s4)) peg$currPos++;
				else {
					s4 = peg$FAILED;
					if (peg$silentFails === 0) peg$fail(peg$e25);
				}
				while (s4 !== peg$FAILED) {
					s3.push(s4);
					s4 = input.charAt(peg$currPos);
					if (peg$r7.test(s4)) peg$currPos++;
					else {
						s4 = peg$FAILED;
						if (peg$silentFails === 0) peg$fail(peg$e25);
					}
				}
				s2 = input.substring(s2, peg$currPos);
				if (input.charCodeAt(peg$currPos) === 125) {
					s3 = peg$c10;
					peg$currPos++;
				} else {
					s3 = peg$FAILED;
					if (peg$silentFails === 0) peg$fail(peg$e26);
				}
				if (s3 !== peg$FAILED) s0 = peg$f7(s2);
				else {
					peg$currPos = s0;
					s0 = peg$FAILED;
				}
			} else {
				peg$currPos = s0;
				s0 = peg$FAILED;
			}
			peg$silentFails--;
			if (s0 === peg$FAILED) {
				s1 = peg$FAILED;
				if (peg$silentFails === 0) peg$fail(peg$e23);
			}
			return s0;
		}
		function peg$parserestOfLineComment() {
			var s0, s1, s2, s3, s4;
			peg$silentFails++;
			s0 = peg$currPos;
			if (input.charCodeAt(peg$currPos) === 59) {
				s1 = peg$c11;
				peg$currPos++;
			} else {
				s1 = peg$FAILED;
				if (peg$silentFails === 0) peg$fail(peg$e28);
			}
			if (s1 !== peg$FAILED) {
				s2 = peg$currPos;
				s3 = [];
				s4 = input.charAt(peg$currPos);
				if (peg$r8.test(s4)) peg$currPos++;
				else {
					s4 = peg$FAILED;
					if (peg$silentFails === 0) peg$fail(peg$e29);
				}
				while (s4 !== peg$FAILED) {
					s3.push(s4);
					s4 = input.charAt(peg$currPos);
					if (peg$r8.test(s4)) peg$currPos++;
					else {
						s4 = peg$FAILED;
						if (peg$silentFails === 0) peg$fail(peg$e29);
					}
				}
				s2 = input.substring(s2, peg$currPos);
				s0 = peg$f8(s2);
			} else {
				peg$currPos = s0;
				s0 = peg$FAILED;
			}
			peg$silentFails--;
			if (s0 === peg$FAILED) {
				s1 = peg$FAILED;
				if (peg$silentFails === 0) peg$fail(peg$e27);
			}
			return s0;
		}
		function peg$parsevariation() {
			var s0, s2, s3, s5;
			peg$silentFails++;
			s0 = peg$currPos;
			peg$parse_();
			if (input.charCodeAt(peg$currPos) === 40) {
				s2 = peg$c12;
				peg$currPos++;
			} else {
				s2 = peg$FAILED;
				if (peg$silentFails === 0) peg$fail(peg$e31);
			}
			if (s2 !== peg$FAILED) {
				s3 = peg$parseline();
				if (s3 !== peg$FAILED) {
					peg$parse_();
					if (input.charCodeAt(peg$currPos) === 41) {
						s5 = peg$c13;
						peg$currPos++;
					} else {
						s5 = peg$FAILED;
						if (peg$silentFails === 0) peg$fail(peg$e32);
					}
					if (s5 !== peg$FAILED) s0 = peg$f9(s3);
					else {
						peg$currPos = s0;
						s0 = peg$FAILED;
					}
				} else {
					peg$currPos = s0;
					s0 = peg$FAILED;
				}
			} else {
				peg$currPos = s0;
				s0 = peg$FAILED;
			}
			peg$silentFails--;
			if (s0 === peg$FAILED) {
				if (peg$silentFails === 0) peg$fail(peg$e30);
			}
			return s0;
		}
		function peg$parsegameTerminationMarker() {
			var s0, s1, s3;
			peg$silentFails++;
			s0 = peg$currPos;
			if (input.substr(peg$currPos, 3) === peg$c14) {
				s1 = peg$c14;
				peg$currPos += 3;
			} else {
				s1 = peg$FAILED;
				if (peg$silentFails === 0) peg$fail(peg$e34);
			}
			if (s1 === peg$FAILED) {
				if (input.substr(peg$currPos, 3) === peg$c15) {
					s1 = peg$c15;
					peg$currPos += 3;
				} else {
					s1 = peg$FAILED;
					if (peg$silentFails === 0) peg$fail(peg$e35);
				}
				if (s1 === peg$FAILED) {
					if (input.substr(peg$currPos, 7) === peg$c16) {
						s1 = peg$c16;
						peg$currPos += 7;
					} else {
						s1 = peg$FAILED;
						if (peg$silentFails === 0) peg$fail(peg$e36);
					}
					if (s1 === peg$FAILED) {
						if (input.charCodeAt(peg$currPos) === 42) {
							s1 = peg$c17;
							peg$currPos++;
						} else {
							s1 = peg$FAILED;
							if (peg$silentFails === 0) peg$fail(peg$e37);
						}
					}
				}
			}
			if (s1 !== peg$FAILED) {
				peg$parse_();
				s3 = peg$parsecomment();
				if (s3 === peg$FAILED) s3 = null;
				s0 = peg$f10(s1, s3);
			} else {
				peg$currPos = s0;
				s0 = peg$FAILED;
			}
			peg$silentFails--;
			if (s0 === peg$FAILED) {
				s1 = peg$FAILED;
				if (peg$silentFails === 0) peg$fail(peg$e33);
			}
			return s0;
		}
		function peg$parse_() {
			var s0, s1;
			peg$silentFails++;
			s0 = [];
			s1 = input.charAt(peg$currPos);
			if (peg$r9.test(s1)) peg$currPos++;
			else {
				s1 = peg$FAILED;
				if (peg$silentFails === 0) peg$fail(peg$e39);
			}
			while (s1 !== peg$FAILED) {
				s0.push(s1);
				s1 = input.charAt(peg$currPos);
				if (peg$r9.test(s1)) peg$currPos++;
				else {
					s1 = peg$FAILED;
					if (peg$silentFails === 0) peg$fail(peg$e39);
				}
			}
			peg$silentFails--;
			s1 = peg$FAILED;
			if (peg$silentFails === 0) peg$fail(peg$e38);
			return s0;
		}
		peg$result = peg$startRuleFunction();
		if (options.peg$library) return {
			peg$result,
			peg$currPos,
			peg$FAILED,
			peg$maxFailExpected,
			peg$maxFailPos
		};
		if (peg$result !== peg$FAILED && peg$currPos === input.length) return peg$result;
		else {
			if (peg$result !== peg$FAILED && peg$currPos < input.length) peg$fail(peg$endExpectation());
			throw peg$buildStructuredError(peg$maxFailExpected, peg$maxFailPos < input.length ? input.charAt(peg$maxFailPos) : null, peg$maxFailPos < input.length ? peg$computeLocation(peg$maxFailPos, peg$maxFailPos + 1) : peg$computeLocation(peg$maxFailPos, peg$maxFailPos));
		}
	}
	var MASK64 = 18446744073709551615n;
	function rotl(x, k) {
		return (x << k | x >> 64n - k) & 18446744073709551615n;
	}
	function wrappingMul(x, y) {
		return x * y & MASK64;
	}
	function xoroshiro128(state) {
		return function() {
			let s0 = BigInt(state & MASK64);
			let s1 = BigInt(state >> 64n & MASK64);
			const result = wrappingMul(rotl(wrappingMul(s0, 5n), 7n), 9n);
			s1 ^= s0;
			s0 = (rotl(s0, 24n) ^ s1 ^ s1 << 16n) & MASK64;
			s1 = rotl(s1, 37n);
			state = s1 << 64n | s0;
			return result;
		};
	}
	var rand = xoroshiro128(214711438343225530594246349426526445598n);
	var PIECE_KEYS = Array.from({ length: 2 }, () => Array.from({ length: 6 }, () => Array.from({ length: 128 }, () => rand())));
	var EP_KEYS = Array.from({ length: 8 }, () => rand());
	var CASTLING_KEYS = Array.from({ length: 16 }, () => rand());
	var SIDE_KEY = rand();
	var DEFAULT_POSITION = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
	var Move = class {
		color;
		from;
		to;
		piece;
		captured;
		promotion;
		flags;
		san;
		lan;
		before;
		after;
		constructor(chess, internal) {
			const { color, piece, from, to, flags, captured, promotion } = internal;
			const fromAlgebraic = algebraic(from);
			const toAlgebraic = algebraic(to);
			this.color = color;
			this.piece = piece;
			this.from = fromAlgebraic;
			this.to = toAlgebraic;
			this.san = chess["_moveToSan"](internal, chess["_moves"]({ legal: true }));
			this.lan = fromAlgebraic + toAlgebraic;
			this.before = chess.fen();
			chess["_makeMove"](internal);
			this.after = chess.fen();
			chess["_undoMove"]();
			this.flags = "";
			for (const flag in BITS) if (BITS[flag] & flags) this.flags += FLAGS[flag];
			if (captured) this.captured = captured;
			if (promotion) {
				this.promotion = promotion;
				this.lan += promotion;
			}
		}
		isCapture() {
			return this.flags.indexOf(FLAGS["CAPTURE"]) > -1;
		}
		isPromotion() {
			return this.flags.indexOf(FLAGS["PROMOTION"]) > -1;
		}
		isEnPassant() {
			return this.flags.indexOf(FLAGS["EP_CAPTURE"]) > -1;
		}
		isKingsideCastle() {
			return this.flags.indexOf(FLAGS["KSIDE_CASTLE"]) > -1;
		}
		isQueensideCastle() {
			return this.flags.indexOf(FLAGS["QSIDE_CASTLE"]) > -1;
		}
		isBigPawn() {
			return this.flags.indexOf(FLAGS["BIG_PAWN"]) > -1;
		}
	};
	var EMPTY = -1;
	var FLAGS = {
		NORMAL: "n",
		CAPTURE: "c",
		BIG_PAWN: "b",
		EP_CAPTURE: "e",
		PROMOTION: "p",
		KSIDE_CASTLE: "k",
		QSIDE_CASTLE: "q",
		NULL_MOVE: "-"
	};
	var BITS = {
		NORMAL: 1,
		CAPTURE: 2,
		BIG_PAWN: 4,
		EP_CAPTURE: 8,
		PROMOTION: 16,
		KSIDE_CASTLE: 32,
		QSIDE_CASTLE: 64,
		NULL_MOVE: 128
	};
	var SEVEN_TAG_ROSTER = {
		Event: "?",
		Site: "?",
		Date: "????.??.??",
		Round: "?",
		White: "?",
		Black: "?",
		Result: "*"
	};
	var SUPLEMENTAL_TAGS = {
		WhiteTitle: null,
		BlackTitle: null,
		WhiteElo: null,
		BlackElo: null,
		WhiteUSCF: null,
		BlackUSCF: null,
		WhiteNA: null,
		BlackNA: null,
		WhiteType: null,
		BlackType: null,
		EventDate: null,
		EventSponsor: null,
		Section: null,
		Stage: null,
		Board: null,
		Opening: null,
		Variation: null,
		SubVariation: null,
		ECO: null,
		NIC: null,
		Time: null,
		UTCTime: null,
		UTCDate: null,
		TimeControl: null,
		SetUp: null,
		FEN: null,
		Termination: null,
		Annotator: null,
		Mode: null,
		PlyCount: null
	};
	var HEADER_TEMPLATE = {
		...SEVEN_TAG_ROSTER,
		...SUPLEMENTAL_TAGS
	};
	var Ox88 = {
		a8: 0,
		b8: 1,
		c8: 2,
		d8: 3,
		e8: 4,
		f8: 5,
		g8: 6,
		h8: 7,
		a7: 16,
		b7: 17,
		c7: 18,
		d7: 19,
		e7: 20,
		f7: 21,
		g7: 22,
		h7: 23,
		a6: 32,
		b6: 33,
		c6: 34,
		d6: 35,
		e6: 36,
		f6: 37,
		g6: 38,
		h6: 39,
		a5: 48,
		b5: 49,
		c5: 50,
		d5: 51,
		e5: 52,
		f5: 53,
		g5: 54,
		h5: 55,
		a4: 64,
		b4: 65,
		c4: 66,
		d4: 67,
		e4: 68,
		f4: 69,
		g4: 70,
		h4: 71,
		a3: 80,
		b3: 81,
		c3: 82,
		d3: 83,
		e3: 84,
		f3: 85,
		g3: 86,
		h3: 87,
		a2: 96,
		b2: 97,
		c2: 98,
		d2: 99,
		e2: 100,
		f2: 101,
		g2: 102,
		h2: 103,
		a1: 112,
		b1: 113,
		c1: 114,
		d1: 115,
		e1: 116,
		f1: 117,
		g1: 118,
		h1: 119
	};
	var PAWN_OFFSETS = {
		b: [
			16,
			32,
			17,
			15
		],
		w: [
			-16,
			-32,
			-17,
			-15
		]
	};
	var PIECE_OFFSETS = {
		n: [
			-18,
			-33,
			-31,
			-14,
			18,
			33,
			31,
			14
		],
		b: [
			-17,
			-15,
			17,
			15
		],
		r: [
			-16,
			1,
			16,
			-1
		],
		q: [
			-17,
			-16,
			-15,
			1,
			17,
			16,
			15,
			-1
		],
		k: [
			-17,
			-16,
			-15,
			1,
			17,
			16,
			15,
			-1
		]
	};
	var ATTACKS = [
		20,
		0,
		0,
		0,
		0,
		0,
		0,
		24,
		0,
		0,
		0,
		0,
		0,
		0,
		20,
		0,
		0,
		20,
		0,
		0,
		0,
		0,
		0,
		24,
		0,
		0,
		0,
		0,
		0,
		20,
		0,
		0,
		0,
		0,
		20,
		0,
		0,
		0,
		0,
		24,
		0,
		0,
		0,
		0,
		20,
		0,
		0,
		0,
		0,
		0,
		0,
		20,
		0,
		0,
		0,
		24,
		0,
		0,
		0,
		20,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		20,
		0,
		0,
		24,
		0,
		0,
		20,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		20,
		2,
		24,
		2,
		20,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		2,
		53,
		56,
		53,
		2,
		0,
		0,
		0,
		0,
		0,
		0,
		24,
		24,
		24,
		24,
		24,
		24,
		56,
		0,
		56,
		24,
		24,
		24,
		24,
		24,
		24,
		0,
		0,
		0,
		0,
		0,
		0,
		2,
		53,
		56,
		53,
		2,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		20,
		2,
		24,
		2,
		20,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		20,
		0,
		0,
		24,
		0,
		0,
		20,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		20,
		0,
		0,
		0,
		24,
		0,
		0,
		0,
		20,
		0,
		0,
		0,
		0,
		0,
		0,
		20,
		0,
		0,
		0,
		0,
		24,
		0,
		0,
		0,
		0,
		20,
		0,
		0,
		0,
		0,
		20,
		0,
		0,
		0,
		0,
		0,
		24,
		0,
		0,
		0,
		0,
		0,
		20,
		0,
		0,
		20,
		0,
		0,
		0,
		0,
		0,
		0,
		24,
		0,
		0,
		0,
		0,
		0,
		0,
		20
	];
	var RAYS = [
		17,
		0,
		0,
		0,
		0,
		0,
		0,
		16,
		0,
		0,
		0,
		0,
		0,
		0,
		15,
		0,
		0,
		17,
		0,
		0,
		0,
		0,
		0,
		16,
		0,
		0,
		0,
		0,
		0,
		15,
		0,
		0,
		0,
		0,
		17,
		0,
		0,
		0,
		0,
		16,
		0,
		0,
		0,
		0,
		15,
		0,
		0,
		0,
		0,
		0,
		0,
		17,
		0,
		0,
		0,
		16,
		0,
		0,
		0,
		15,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		17,
		0,
		0,
		16,
		0,
		0,
		15,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		17,
		0,
		16,
		0,
		15,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		17,
		16,
		15,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		0,
		-1,
		-1,
		-1,
		-1,
		-1,
		-1,
		-1,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		-15,
		-16,
		-17,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		-15,
		0,
		-16,
		0,
		-17,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		-15,
		0,
		0,
		-16,
		0,
		0,
		-17,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		-15,
		0,
		0,
		0,
		-16,
		0,
		0,
		0,
		-17,
		0,
		0,
		0,
		0,
		0,
		0,
		-15,
		0,
		0,
		0,
		0,
		-16,
		0,
		0,
		0,
		0,
		-17,
		0,
		0,
		0,
		0,
		-15,
		0,
		0,
		0,
		0,
		0,
		-16,
		0,
		0,
		0,
		0,
		0,
		-17,
		0,
		0,
		-15,
		0,
		0,
		0,
		0,
		0,
		0,
		-16,
		0,
		0,
		0,
		0,
		0,
		0,
		-17
	];
	var PIECE_MASKS = {
		p: 1,
		n: 2,
		b: 4,
		r: 8,
		q: 16,
		k: 32
	};
	var SYMBOLS = "pnbrqkPNBRQK";
	var PROMOTIONS$1 = [
		"n",
		"b",
		"r",
		"q"
	];
	var RANK_1 = 7;
	var RANK_2 = 6;
	var RANK_7 = 1;
	var RANK_8 = 0;
	var SIDES = {
		["k"]: BITS.KSIDE_CASTLE,
		["q"]: BITS.QSIDE_CASTLE
	};
	var ROOKS = {
		w: [{
			square: Ox88.a1,
			flag: BITS.QSIDE_CASTLE
		}, {
			square: Ox88.h1,
			flag: BITS.KSIDE_CASTLE
		}],
		b: [{
			square: Ox88.a8,
			flag: BITS.QSIDE_CASTLE
		}, {
			square: Ox88.h8,
			flag: BITS.KSIDE_CASTLE
		}]
	};
	var SECOND_RANK = {
		b: RANK_7,
		w: RANK_2
	};
	var SAN_NULLMOVE = "--";
	function rank(square) {
		return square >> 4;
	}
	function file(square) {
		return square & 15;
	}
	function isDigit(c) {
		return "0123456789".indexOf(c) !== -1;
	}
	function algebraic(square) {
		const f = file(square);
		const r = rank(square);
		return "abcdefgh".substring(f, f + 1) + "87654321".substring(r, r + 1);
	}
	function swapColor(color) {
		return color === "w" ? "b" : "w";
	}
	function validateFen(fen) {
		const tokens = fen.split(/\s+/);
		if (tokens.length !== 6) return {
			ok: false,
			error: "Invalid FEN: must contain six space-delimited fields"
		};
		const moveNumber = parseInt(tokens[5], 10);
		if (isNaN(moveNumber) || moveNumber <= 0) return {
			ok: false,
			error: "Invalid FEN: move number must be a positive integer"
		};
		const halfMoves = parseInt(tokens[4], 10);
		if (isNaN(halfMoves) || halfMoves < 0) return {
			ok: false,
			error: "Invalid FEN: half move counter number must be a non-negative integer"
		};
		if (!/^(-|[abcdefgh][36])$/.test(tokens[3])) return {
			ok: false,
			error: "Invalid FEN: en-passant square is invalid"
		};
		if (/[^kKqQ-]/.test(tokens[2])) return {
			ok: false,
			error: "Invalid FEN: castling availability is invalid"
		};
		if (!/^(w|b)$/.test(tokens[1])) return {
			ok: false,
			error: "Invalid FEN: side-to-move is invalid"
		};
		const rows = tokens[0].split("/");
		if (rows.length !== 8) return {
			ok: false,
			error: "Invalid FEN: piece data does not contain 8 '/'-delimited rows"
		};
		for (let i = 0; i < rows.length; i++) {
			let sumFields = 0;
			let previousWasNumber = false;
			for (let k = 0; k < rows[i].length; k++) if (isDigit(rows[i][k])) {
				if (previousWasNumber) return {
					ok: false,
					error: "Invalid FEN: piece data is invalid (consecutive number)"
				};
				sumFields += parseInt(rows[i][k], 10);
				previousWasNumber = true;
			} else {
				if (!/^[prnbqkPRNBQK]$/.test(rows[i][k])) return {
					ok: false,
					error: "Invalid FEN: piece data is invalid (invalid piece)"
				};
				sumFields += 1;
				previousWasNumber = false;
			}
			if (sumFields !== 8) return {
				ok: false,
				error: "Invalid FEN: piece data is invalid (too many squares in rank)"
			};
		}
		if (tokens[3][1] == "3" && tokens[1] == "w" || tokens[3][1] == "6" && tokens[1] == "b") return {
			ok: false,
			error: "Invalid FEN: illegal en-passant square"
		};
		for (const { color, regex } of [{
			color: "white",
			regex: /K/g
		}, {
			color: "black",
			regex: /k/g
		}]) {
			if (!regex.test(tokens[0])) return {
				ok: false,
				error: `Invalid FEN: missing ${color} king`
			};
			if ((tokens[0].match(regex) || []).length > 1) return {
				ok: false,
				error: `Invalid FEN: too many ${color} kings`
			};
		}
		if (Array.from(rows[0] + rows[7]).some((char) => char.toUpperCase() === "P")) return {
			ok: false,
			error: "Invalid FEN: some pawns are on the edge rows"
		};
		return { ok: true };
	}
	function getDisambiguator(move, moves) {
		const from = move.from;
		const to = move.to;
		const piece = move.piece;
		let ambiguities = 0;
		let sameRank = 0;
		let sameFile = 0;
		for (let i = 0, len = moves.length; i < len; i++) {
			const ambigFrom = moves[i].from;
			const ambigTo = moves[i].to;
			if (piece === moves[i].piece && from !== ambigFrom && to === ambigTo) {
				ambiguities++;
				if (rank(from) === rank(ambigFrom)) sameRank++;
				if (file(from) === file(ambigFrom)) sameFile++;
			}
		}
		if (ambiguities > 0) {
			if (sameRank > 0 && sameFile > 0) return algebraic(from);
			else if (sameFile > 0) return algebraic(from).charAt(1);
			else return algebraic(from).charAt(0);
		}
		return "";
	}
	function addMove(moves, color, from, to, piece, captured = void 0, flags = BITS.NORMAL) {
		const r = rank(to);
		if (piece === "p" && (r === RANK_1 || r === RANK_8)) for (let i = 0; i < PROMOTIONS$1.length; i++) {
			const promotion = PROMOTIONS$1[i];
			moves.push({
				color,
				from,
				to,
				piece,
				captured,
				promotion,
				flags: flags | BITS.PROMOTION
			});
		}
		else moves.push({
			color,
			from,
			to,
			piece,
			captured,
			flags
		});
	}
	function inferPieceType(san) {
		let pieceType = san.charAt(0);
		if (pieceType >= "a" && pieceType <= "h") {
			if (san.match(/[a-h]\d.*[a-h]\d/)) return;
			return "p";
		}
		pieceType = pieceType.toLowerCase();
		if (pieceType === "o") return "k";
		return pieceType;
	}
	function strippedSan(move) {
		return move.replace(/=/, "").replace(/[+#]?[?!]*$/, "");
	}
	var Chess = class {
		_board = new Array(128);
		_turn = "w";
		_header = {};
		_kings = {
			w: EMPTY,
			b: EMPTY
		};
		_epSquare = -1;
		_halfMoves = 0;
		_moveNumber = 0;
		_history = [];
		_comments = {};
		_castling = {
			w: 0,
			b: 0
		};
		_hash = 0n;
		_positionCount = new Map();
		constructor(fen = DEFAULT_POSITION, { skipValidation = false } = {}) {
			this.load(fen, { skipValidation });
		}
		clear({ preserveHeaders = false } = {}) {
			this._board = new Array(128);
			this._kings = {
				w: EMPTY,
				b: EMPTY
			};
			this._turn = "w";
			this._castling = {
				w: 0,
				b: 0
			};
			this._epSquare = EMPTY;
			this._halfMoves = 0;
			this._moveNumber = 1;
			this._history = [];
			this._comments = {};
			this._header = preserveHeaders ? this._header : { ...HEADER_TEMPLATE };
			this._hash = this._computeHash();
			this._positionCount = new Map();
			this._header["SetUp"] = null;
			this._header["FEN"] = null;
		}
		load(fen, { skipValidation = false, preserveHeaders = false } = {}) {
			let tokens = fen.split(/\s+/);
			if (tokens.length >= 2 && tokens.length < 6) fen = tokens.concat([
				"-",
				"-",
				"0",
				"1"
			].slice(-(6 - tokens.length))).join(" ");
			tokens = fen.split(/\s+/);
			if (!skipValidation) {
				const { ok, error } = validateFen(fen);
				if (!ok) throw new Error(error);
			}
			const position = tokens[0];
			let square = 0;
			this.clear({ preserveHeaders });
			for (let i = 0; i < position.length; i++) {
				const piece = position.charAt(i);
				if (piece === "/") square += 8;
				else if (isDigit(piece)) square += parseInt(piece, 10);
				else {
					const color = piece < "a" ? "w" : "b";
					this._put({
						type: piece.toLowerCase(),
						color
					}, algebraic(square));
					square++;
				}
			}
			this._turn = tokens[1];
			if (tokens[2].indexOf("K") > -1) this._castling.w |= BITS.KSIDE_CASTLE;
			if (tokens[2].indexOf("Q") > -1) this._castling.w |= BITS.QSIDE_CASTLE;
			if (tokens[2].indexOf("k") > -1) this._castling.b |= BITS.KSIDE_CASTLE;
			if (tokens[2].indexOf("q") > -1) this._castling.b |= BITS.QSIDE_CASTLE;
			this._epSquare = tokens[3] === "-" ? EMPTY : Ox88[tokens[3]];
			this._halfMoves = parseInt(tokens[4], 10);
			this._moveNumber = parseInt(tokens[5], 10);
			this._hash = this._computeHash();
			this._updateSetup(fen);
			this._incPositionCount();
		}
		fen({ forceEnpassantSquare = false } = {}) {
			let empty = 0;
			let fen = "";
			for (let i = Ox88.a8; i <= Ox88.h1; i++) {
				if (this._board[i]) {
					if (empty > 0) {
						fen += empty;
						empty = 0;
					}
					const { color, type: piece } = this._board[i];
					fen += color === "w" ? piece.toUpperCase() : piece.toLowerCase();
				} else empty++;
				if (i + 1 & 136) {
					if (empty > 0) fen += empty;
					if (i !== Ox88.h1) fen += "/";
					empty = 0;
					i += 8;
				}
			}
			let castling = "";
			if (this._castling["w"] & BITS.KSIDE_CASTLE) castling += "K";
			if (this._castling["w"] & BITS.QSIDE_CASTLE) castling += "Q";
			if (this._castling["b"] & BITS.KSIDE_CASTLE) castling += "k";
			if (this._castling["b"] & BITS.QSIDE_CASTLE) castling += "q";
			castling = castling || "-";
			let epSquare = "-";
			if (this._epSquare !== EMPTY) {
				if (forceEnpassantSquare) epSquare = algebraic(this._epSquare);
				else {
					const bigPawnSquare = this._epSquare + (this._turn === "w" ? 16 : -16);
					const squares = [bigPawnSquare + 1, bigPawnSquare - 1];
					for (const square of squares) {
						if (square & 136) continue;
						const color = this._turn;
						if (this._board[square]?.color === color && this._board[square]?.type === "p") {
							this._makeMove({
								color,
								from: square,
								to: this._epSquare,
								piece: "p",
								captured: "p",
								flags: BITS.EP_CAPTURE
							});
							const isLegal = !this._isKingAttacked(color);
							this._undoMove();
							if (isLegal) {
								epSquare = algebraic(this._epSquare);
								break;
							}
						}
					}
				}
			}
			return [
				fen,
				this._turn,
				castling,
				epSquare,
				this._halfMoves,
				this._moveNumber
			].join(" ");
		}
		_pieceKey(i) {
			if (!this._board[i]) return 0n;
			const { color, type } = this._board[i];
			const colorIndex = {
				w: 0,
				b: 1
			}[color];
			const typeIndex = {
				p: 0,
				n: 1,
				b: 2,
				r: 3,
				q: 4,
				k: 5
			}[type];
			return PIECE_KEYS[colorIndex][typeIndex][i];
		}
		_epKey() {
			return this._epSquare === EMPTY ? 0n : EP_KEYS[this._epSquare & 7];
		}
		_castlingKey() {
			return CASTLING_KEYS[this._castling.w >> 5 | this._castling.b >> 3];
		}
		_computeHash() {
			let hash = 0n;
			for (let i = Ox88.a8; i <= Ox88.h1; i++) {
				if (i & 136) {
					i += 7;
					continue;
				}
				if (this._board[i]) hash ^= this._pieceKey(i);
			}
			hash ^= this._epKey();
			hash ^= this._castlingKey();
			if (this._turn === "b") hash ^= SIDE_KEY;
			return hash;
		}
		_updateSetup(fen) {
			if (this._history.length > 0) return;
			if (fen !== "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1") {
				this._header["SetUp"] = "1";
				this._header["FEN"] = fen;
			} else {
				this._header["SetUp"] = null;
				this._header["FEN"] = null;
			}
		}
		reset() {
			this.load(DEFAULT_POSITION);
		}
		get(square) {
			return this._board[Ox88[square]];
		}
		findPiece(piece) {
			const squares = [];
			for (let i = Ox88.a8; i <= Ox88.h1; i++) {
				if (i & 136) {
					i += 7;
					continue;
				}
				if (!this._board[i] || this._board[i]?.color !== piece.color) continue;
				if (this._board[i].color === piece.color && this._board[i].type === piece.type) squares.push(algebraic(i));
			}
			return squares;
		}
		put({ type, color }, square) {
			if (this._put({
				type,
				color
			}, square)) {
				this._updateCastlingRights();
				this._updateEnPassantSquare();
				this._updateSetup(this.fen());
				return true;
			}
			return false;
		}
		_set(sq, piece) {
			this._hash ^= this._pieceKey(sq);
			this._board[sq] = piece;
			this._hash ^= this._pieceKey(sq);
		}
		_put({ type, color }, square) {
			if (SYMBOLS.indexOf(type.toLowerCase()) === -1) return false;
			if (!(square in Ox88)) return false;
			const sq = Ox88[square];
			if (type == "k" && !(this._kings[color] == EMPTY || this._kings[color] == sq)) return false;
			const currentPieceOnSquare = this._board[sq];
			if (currentPieceOnSquare && currentPieceOnSquare.type === "k") this._kings[currentPieceOnSquare.color] = EMPTY;
			this._set(sq, {
				type,
				color
			});
			if (type === "k") this._kings[color] = sq;
			return true;
		}
		_clear(sq) {
			this._hash ^= this._pieceKey(sq);
			delete this._board[sq];
		}
		remove(square) {
			const piece = this.get(square);
			this._clear(Ox88[square]);
			if (piece && piece.type === "k") this._kings[piece.color] = EMPTY;
			this._updateCastlingRights();
			this._updateEnPassantSquare();
			this._updateSetup(this.fen());
			return piece;
		}
		_updateCastlingRights() {
			this._hash ^= this._castlingKey();
			const whiteKingInPlace = this._board[Ox88.e1]?.type === "k" && this._board[Ox88.e1]?.color === "w";
			const blackKingInPlace = this._board[Ox88.e8]?.type === "k" && this._board[Ox88.e8]?.color === "b";
			if (!whiteKingInPlace || this._board[Ox88.a1]?.type !== "r" || this._board[Ox88.a1]?.color !== "w") this._castling.w &= -65;
			if (!whiteKingInPlace || this._board[Ox88.h1]?.type !== "r" || this._board[Ox88.h1]?.color !== "w") this._castling.w &= -33;
			if (!blackKingInPlace || this._board[Ox88.a8]?.type !== "r" || this._board[Ox88.a8]?.color !== "b") this._castling.b &= -65;
			if (!blackKingInPlace || this._board[Ox88.h8]?.type !== "r" || this._board[Ox88.h8]?.color !== "b") this._castling.b &= -33;
			this._hash ^= this._castlingKey();
		}
		_updateEnPassantSquare() {
			if (this._epSquare === EMPTY) return;
			const startSquare = this._epSquare + (this._turn === "w" ? -16 : 16);
			const currentSquare = this._epSquare + (this._turn === "w" ? 16 : -16);
			const attackers = [currentSquare + 1, currentSquare - 1];
			if (this._board[startSquare] !== null || this._board[this._epSquare] !== null || this._board[currentSquare]?.color !== swapColor(this._turn) || this._board[currentSquare]?.type !== "p") {
				this._hash ^= this._epKey();
				this._epSquare = EMPTY;
				return;
			}
			const canCapture = (square) => !(square & 136) && this._board[square]?.color === this._turn && this._board[square]?.type === "p";
			if (!attackers.some(canCapture)) {
				this._hash ^= this._epKey();
				this._epSquare = EMPTY;
			}
		}
		_attacked(color, square, verbose) {
			const attackers = [];
			for (let i = Ox88.a8; i <= Ox88.h1; i++) {
				if (i & 136) {
					i += 7;
					continue;
				}
				if (this._board[i] === void 0 || this._board[i].color !== color) continue;
				const piece = this._board[i];
				const difference = i - square;
				if (difference === 0) continue;
				const index = difference + 119;
				if (ATTACKS[index] & PIECE_MASKS[piece.type]) {
					if (piece.type === "p") {
						if (difference > 0 && piece.color === "w" || difference <= 0 && piece.color === "b") {
							if (!verbose) return true;
							else attackers.push(algebraic(i));
						}
						continue;
					}
					if (piece.type === "n" || piece.type === "k") {
						if (!verbose) return true;
						else {
							attackers.push(algebraic(i));
							continue;
						}
					}
					const offset = RAYS[index];
					let j = i + offset;
					let blocked = false;
					while (j !== square) {
						if (this._board[j] != null) {
							blocked = true;
							break;
						}
						j += offset;
					}
					if (!blocked) {
						if (!verbose) return true;
						else {
							attackers.push(algebraic(i));
							continue;
						}
					}
				}
			}
			if (verbose) return attackers;
			else return false;
		}
		attackers(square, attackedBy) {
			if (!attackedBy) return this._attacked(this._turn, Ox88[square], true);
			else return this._attacked(attackedBy, Ox88[square], true);
		}
		_isKingAttacked(color) {
			const square = this._kings[color];
			return square === -1 ? false : this._attacked(swapColor(color), square);
		}
		hash() {
			return this._hash.toString(16);
		}
		isAttacked(square, attackedBy) {
			return this._attacked(attackedBy, Ox88[square]);
		}
		isCheck() {
			return this._isKingAttacked(this._turn);
		}
		inCheck() {
			return this.isCheck();
		}
		isCheckmate() {
			return this.isCheck() && this._moves().length === 0;
		}
		isStalemate() {
			return !this.isCheck() && this._moves().length === 0;
		}
		isInsufficientMaterial() {
			const pieces = {
				b: 0,
				n: 0,
				r: 0,
				q: 0,
				k: 0,
				p: 0
			};
			const bishops = [];
			let numPieces = 0;
			let squareColor = 0;
			for (let i = Ox88.a8; i <= Ox88.h1; i++) {
				squareColor = (squareColor + 1) % 2;
				if (i & 136) {
					i += 7;
					continue;
				}
				const piece = this._board[i];
				if (piece) {
					pieces[piece.type] = piece.type in pieces ? pieces[piece.type] + 1 : 1;
					if (piece.type === "b") bishops.push(squareColor);
					numPieces++;
				}
			}
			if (numPieces === 2) return true;
			else if (numPieces === 3 && (pieces["b"] === 1 || pieces["n"] === 1)) return true;
			else if (numPieces === pieces["b"] + 2) {
				let sum = 0;
				const len = bishops.length;
				for (let i = 0; i < len; i++) sum += bishops[i];
				if (sum === 0 || sum === len) return true;
			}
			return false;
		}
		isThreefoldRepetition() {
			return this._getPositionCount(this._hash) >= 3;
		}
		isDrawByFiftyMoves() {
			return this._halfMoves >= 100;
		}
		isDraw() {
			return this.isDrawByFiftyMoves() || this.isStalemate() || this.isInsufficientMaterial() || this.isThreefoldRepetition();
		}
		isGameOver() {
			return this.isCheckmate() || this.isDraw();
		}
		moves({ verbose = false, square = void 0, piece = void 0 } = {}) {
			const moves = this._moves({
				square,
				piece
			});
			if (verbose) return moves.map((move) => new Move(this, move));
			else return moves.map((move) => this._moveToSan(move, moves));
		}
		_moves({ legal = true, piece = void 0, square = void 0 } = {}) {
			const forSquare = square ? square.toLowerCase() : void 0;
			const forPiece = piece?.toLowerCase();
			const moves = [];
			const us = this._turn;
			const them = swapColor(us);
			let firstSquare = Ox88.a8;
			let lastSquare = Ox88.h1;
			let singleSquare = false;
			if (forSquare) {
				if (!(forSquare in Ox88)) return [];
				else {
					firstSquare = lastSquare = Ox88[forSquare];
					singleSquare = true;
				}
			}
			for (let from = firstSquare; from <= lastSquare; from++) {
				if (from & 136) {
					from += 7;
					continue;
				}
				if (!this._board[from] || this._board[from].color === them) continue;
				const { type } = this._board[from];
				let to;
				if (type === "p") {
					if (forPiece && forPiece !== type) continue;
					to = from + PAWN_OFFSETS[us][0];
					if (!this._board[to]) {
						addMove(moves, us, from, to, "p");
						to = from + PAWN_OFFSETS[us][1];
						if (SECOND_RANK[us] === rank(from) && !this._board[to]) addMove(moves, us, from, to, "p", void 0, BITS.BIG_PAWN);
					}
					for (let j = 2; j < 4; j++) {
						to = from + PAWN_OFFSETS[us][j];
						if (to & 136) continue;
						if (this._board[to]?.color === them) addMove(moves, us, from, to, "p", this._board[to].type, BITS.CAPTURE);
						else if (to === this._epSquare) addMove(moves, us, from, to, "p", "p", BITS.EP_CAPTURE);
					}
				} else {
					if (forPiece && forPiece !== type) continue;
					for (let j = 0, len = PIECE_OFFSETS[type].length; j < len; j++) {
						const offset = PIECE_OFFSETS[type][j];
						to = from;
						while (true) {
							to += offset;
							if (to & 136) break;
							if (!this._board[to]) addMove(moves, us, from, to, type);
							else {
								if (this._board[to].color === us) break;
								addMove(moves, us, from, to, type, this._board[to].type, BITS.CAPTURE);
								break;
							}
							if (type === "n" || type === "k") break;
						}
					}
				}
			}
			if (forPiece === void 0 || forPiece === "k") {
				if (!singleSquare || lastSquare === this._kings[us]) {
					if (this._castling[us] & BITS.KSIDE_CASTLE) {
						const castlingFrom = this._kings[us];
						const castlingTo = castlingFrom + 2;
						if (!this._board[castlingFrom + 1] && !this._board[castlingTo] && !this._attacked(them, this._kings[us]) && !this._attacked(them, castlingFrom + 1) && !this._attacked(them, castlingTo)) addMove(moves, us, this._kings[us], castlingTo, "k", void 0, BITS.KSIDE_CASTLE);
					}
					if (this._castling[us] & BITS.QSIDE_CASTLE) {
						const castlingFrom = this._kings[us];
						const castlingTo = castlingFrom - 2;
						if (!this._board[castlingFrom - 1] && !this._board[castlingFrom - 2] && !this._board[castlingFrom - 3] && !this._attacked(them, this._kings[us]) && !this._attacked(them, castlingFrom - 1) && !this._attacked(them, castlingTo)) addMove(moves, us, this._kings[us], castlingTo, "k", void 0, BITS.QSIDE_CASTLE);
					}
				}
			}
			if (!legal || this._kings[us] === -1) return moves;
			const legalMoves = [];
			for (let i = 0, len = moves.length; i < len; i++) {
				this._makeMove(moves[i]);
				if (!this._isKingAttacked(us)) legalMoves.push(moves[i]);
				this._undoMove();
			}
			return legalMoves;
		}
		move(move, { strict = false } = {}) {
			let moveObj = null;
			if (typeof move === "string") moveObj = this._moveFromSan(move, strict);
			else if (move === null) moveObj = this._moveFromSan(SAN_NULLMOVE, strict);
			else if (typeof move === "object") {
				const moves = this._moves();
				for (let i = 0, len = moves.length; i < len; i++) if (move.from === algebraic(moves[i].from) && move.to === algebraic(moves[i].to) && (!("promotion" in moves[i]) || move.promotion === moves[i].promotion)) {
					moveObj = moves[i];
					break;
				}
			}
			if (!moveObj) {
				if (typeof move === "string") throw new Error(`Invalid move: ${move}`);
				else throw new Error(`Invalid move: ${JSON.stringify(move)}`);
			}
			if (this.isCheck() && moveObj.flags & BITS.NULL_MOVE) throw new Error("Null move not allowed when in check");
			const prettyMove = new Move(this, moveObj);
			this._makeMove(moveObj);
			this._incPositionCount();
			return prettyMove;
		}
		_push(move) {
			this._history.push({
				move,
				kings: {
					b: this._kings.b,
					w: this._kings.w
				},
				turn: this._turn,
				castling: {
					b: this._castling.b,
					w: this._castling.w
				},
				epSquare: this._epSquare,
				halfMoves: this._halfMoves,
				moveNumber: this._moveNumber
			});
		}
		_movePiece(from, to) {
			this._hash ^= this._pieceKey(from);
			this._board[to] = this._board[from];
			delete this._board[from];
			this._hash ^= this._pieceKey(to);
		}
		_makeMove(move) {
			const us = this._turn;
			const them = swapColor(us);
			this._push(move);
			if (move.flags & BITS.NULL_MOVE) {
				if (us === "b") this._moveNumber++;
				this._halfMoves++;
				this._turn = them;
				this._epSquare = EMPTY;
				return;
			}
			this._hash ^= this._epKey();
			this._hash ^= this._castlingKey();
			if (move.captured) this._hash ^= this._pieceKey(move.to);
			this._movePiece(move.from, move.to);
			if (move.flags & BITS.EP_CAPTURE) {
				if (this._turn === "b") this._clear(move.to - 16);
				else this._clear(move.to + 16);
			}
			if (move.promotion) {
				this._clear(move.to);
				this._set(move.to, {
					type: move.promotion,
					color: us
				});
			}
			if (this._board[move.to].type === "k") {
				this._kings[us] = move.to;
				if (move.flags & BITS.KSIDE_CASTLE) {
					const castlingTo = move.to - 1;
					const castlingFrom = move.to + 1;
					this._movePiece(castlingFrom, castlingTo);
				} else if (move.flags & BITS.QSIDE_CASTLE) {
					const castlingTo = move.to + 1;
					const castlingFrom = move.to - 2;
					this._movePiece(castlingFrom, castlingTo);
				}
				this._castling[us] = 0;
			}
			if (this._castling[us]) {
				for (let i = 0, len = ROOKS[us].length; i < len; i++) if (move.from === ROOKS[us][i].square && this._castling[us] & ROOKS[us][i].flag) {
					this._castling[us] ^= ROOKS[us][i].flag;
					break;
				}
			}
			if (this._castling[them]) {
				for (let i = 0, len = ROOKS[them].length; i < len; i++) if (move.to === ROOKS[them][i].square && this._castling[them] & ROOKS[them][i].flag) {
					this._castling[them] ^= ROOKS[them][i].flag;
					break;
				}
			}
			this._hash ^= this._castlingKey();
			if (move.flags & BITS.BIG_PAWN) {
				let epSquare;
				if (us === "b") epSquare = move.to - 16;
				else epSquare = move.to + 16;
				if (!(move.to - 1 & 136) && this._board[move.to - 1]?.type === "p" && this._board[move.to - 1]?.color === them || !(move.to + 1 & 136) && this._board[move.to + 1]?.type === "p" && this._board[move.to + 1]?.color === them) {
					this._epSquare = epSquare;
					this._hash ^= this._epKey();
				} else this._epSquare = EMPTY;
			} else this._epSquare = EMPTY;
			if (move.piece === "p") this._halfMoves = 0;
			else if (move.flags & (BITS.CAPTURE | BITS.EP_CAPTURE)) this._halfMoves = 0;
			else this._halfMoves++;
			if (us === "b") this._moveNumber++;
			this._turn = them;
			this._hash ^= SIDE_KEY;
		}
		undo() {
			const hash = this._hash;
			const move = this._undoMove();
			if (move) {
				const prettyMove = new Move(this, move);
				this._decPositionCount(hash);
				return prettyMove;
			}
			return null;
		}
		_undoMove() {
			const old = this._history.pop();
			if (old === void 0) return null;
			this._hash ^= this._epKey();
			this._hash ^= this._castlingKey();
			const move = old.move;
			this._kings = old.kings;
			this._turn = old.turn;
			this._castling = old.castling;
			this._epSquare = old.epSquare;
			this._halfMoves = old.halfMoves;
			this._moveNumber = old.moveNumber;
			this._hash ^= this._epKey();
			this._hash ^= this._castlingKey();
			this._hash ^= SIDE_KEY;
			const us = this._turn;
			const them = swapColor(us);
			if (move.flags & BITS.NULL_MOVE) return move;
			this._movePiece(move.to, move.from);
			if (move.piece) {
				this._clear(move.from);
				this._set(move.from, {
					type: move.piece,
					color: us
				});
			}
			if (move.captured) {
				if (move.flags & BITS.EP_CAPTURE) {
					let index;
					if (us === "b") index = move.to - 16;
					else index = move.to + 16;
					this._set(index, {
						type: "p",
						color: them
					});
				} else this._set(move.to, {
					type: move.captured,
					color: them
				});
			}
			if (move.flags & (BITS.KSIDE_CASTLE | BITS.QSIDE_CASTLE)) {
				let castlingTo, castlingFrom;
				if (move.flags & BITS.KSIDE_CASTLE) {
					castlingTo = move.to + 1;
					castlingFrom = move.to - 1;
				} else {
					castlingTo = move.to - 2;
					castlingFrom = move.to + 1;
				}
				this._movePiece(castlingFrom, castlingTo);
			}
			return move;
		}
		pgn({ newline = "\n", maxWidth = 0 } = {}) {
			const result = [];
			let headerExists = false;
			for (const i in this._header) {
				if (this._header[i]) result.push(`[${i} "${this._header[i]}"]` + newline);
				headerExists = true;
			}
			if (headerExists && this._history.length) result.push(newline);
			const appendComment = (moveString) => {
				const comment = this._comments[this.fen()];
				if (typeof comment !== "undefined") {
					const delimiter = moveString.length > 0 ? " " : "";
					moveString = `${moveString}${delimiter}{${comment}}`;
				}
				return moveString;
			};
			const reversedHistory = [];
			while (this._history.length > 0) reversedHistory.push(this._undoMove());
			const moves = [];
			let moveString = "";
			if (reversedHistory.length === 0) moves.push(appendComment(""));
			while (reversedHistory.length > 0) {
				moveString = appendComment(moveString);
				const move = reversedHistory.pop();
				if (!move) break;
				if (!this._history.length && move.color === "b") {
					const prefix = `${this._moveNumber}. ...`;
					moveString = moveString ? `${moveString} ${prefix}` : prefix;
				} else if (move.color === "w") {
					if (moveString.length) moves.push(moveString);
					moveString = this._moveNumber + ".";
				}
				moveString = moveString + " " + this._moveToSan(move, this._moves({ legal: true }));
				this._makeMove(move);
			}
			if (moveString.length) moves.push(appendComment(moveString));
			moves.push(this._header.Result || "*");
			if (maxWidth === 0) return result.join("") + moves.join(" ");
			const strip = function() {
				if (result.length > 0 && result[result.length - 1] === " ") {
					result.pop();
					return true;
				}
				return false;
			};
			const wrapComment = function(width, move) {
				for (const token of move.split(" ")) {
					if (!token) continue;
					if (width + token.length > maxWidth) {
						while (strip()) width--;
						result.push(newline);
						width = 0;
					}
					result.push(token);
					width += token.length;
					result.push(" ");
					width++;
				}
				if (strip()) width--;
				return width;
			};
			let currentWidth = 0;
			for (let i = 0; i < moves.length; i++) {
				if (currentWidth + moves[i].length > maxWidth) {
					if (moves[i].includes("{")) {
						currentWidth = wrapComment(currentWidth, moves[i]);
						continue;
					}
				}
				if (currentWidth + moves[i].length > maxWidth && i !== 0) {
					if (result[result.length - 1] === " ") result.pop();
					result.push(newline);
					currentWidth = 0;
				} else if (i !== 0) {
					result.push(" ");
					currentWidth++;
				}
				result.push(moves[i]);
				currentWidth += moves[i].length;
			}
			return result.join("");
		}
		header(...args) {
			for (let i = 0; i < args.length; i += 2) if (typeof args[i] === "string" && typeof args[i + 1] === "string") this._header[args[i]] = args[i + 1];
			return this._header;
		}
		setHeader(key, value) {
			this._header[key] = value ?? SEVEN_TAG_ROSTER[key] ?? null;
			return this.getHeaders();
		}
		removeHeader(key) {
			if (key in this._header) {
				this._header[key] = SEVEN_TAG_ROSTER[key] || null;
				return true;
			}
			return false;
		}
		getHeaders() {
			const nonNullHeaders = {};
			for (const [key, value] of Object.entries(this._header)) if (value !== null) nonNullHeaders[key] = value;
			return nonNullHeaders;
		}
		loadPgn(pgn, { strict = false, newlineChar = "\r?\n" } = {}) {
			if (newlineChar !== "\r?\n") pgn = pgn.replace(new RegExp(newlineChar, "g"), "\n");
			const parsedPgn = peg$parse(pgn);
			this.reset();
			const headers = parsedPgn.headers;
			let fen = "";
			for (const key in headers) {
				if (key.toLowerCase() === "fen") fen = headers[key];
				this.header(key, headers[key]);
			}
			if (!strict) {
				if (fen) this.load(fen, { preserveHeaders: true });
			} else if (headers["SetUp"] === "1") {
				if (!("FEN" in headers)) throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");
				this.load(headers["FEN"], { preserveHeaders: true });
			}
			let node = parsedPgn.root;
			while (node) {
				if (node.move) {
					const move = this._moveFromSan(node.move, strict);
					if (move == null) throw new Error(`Invalid move in PGN: ${node.move}`);
					else {
						this._makeMove(move);
						this._incPositionCount();
					}
				}
				if (node.comment !== void 0) this._comments[this.fen()] = node.comment;
				node = node.variations[0];
			}
			const result = parsedPgn.result;
			if (result && Object.keys(this._header).length && this._header["Result"] !== result) this.setHeader("Result", result);
		}
		_moveToSan(move, moves) {
			let output = "";
			if (move.flags & BITS.KSIDE_CASTLE) output = "O-O";
			else if (move.flags & BITS.QSIDE_CASTLE) output = "O-O-O";
			else if (move.flags & BITS.NULL_MOVE) return SAN_NULLMOVE;
			else {
				if (move.piece !== "p") {
					const disambiguator = getDisambiguator(move, moves);
					output += move.piece.toUpperCase() + disambiguator;
				}
				if (move.flags & (BITS.CAPTURE | BITS.EP_CAPTURE)) {
					if (move.piece === "p") output += algebraic(move.from)[0];
					output += "x";
				}
				output += algebraic(move.to);
				if (move.promotion) output += "=" + move.promotion.toUpperCase();
			}
			this._makeMove(move);
			if (this.isCheck()) {
				if (this.isCheckmate()) output += "#";
				else output += "+";
			}
			this._undoMove();
			return output;
		}
		_moveFromSan(move, strict = false) {
			let cleanMove = strippedSan(move);
			if (!strict) {
				if (cleanMove === "0-0") cleanMove = "O-O";
				else if (cleanMove === "0-0-0") cleanMove = "O-O-O";
			}
			if (cleanMove == SAN_NULLMOVE) return {
				color: this._turn,
				from: 0,
				to: 0,
				piece: "k",
				flags: BITS.NULL_MOVE
			};
			let pieceType = inferPieceType(cleanMove);
			let moves = this._moves({
				legal: true,
				piece: pieceType
			});
			for (let i = 0, len = moves.length; i < len; i++) if (cleanMove === strippedSan(this._moveToSan(moves[i], moves))) return moves[i];
			if (strict) return null;
			let piece = void 0;
			let matches = void 0;
			let from = void 0;
			let to = void 0;
			let promotion = void 0;
			let overlyDisambiguated = false;
			matches = cleanMove.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/);
			if (matches) {
				piece = matches[1];
				from = matches[2];
				to = matches[3];
				promotion = matches[4];
				if (from.length == 1) overlyDisambiguated = true;
			} else {
				matches = cleanMove.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/);
				if (matches) {
					piece = matches[1];
					from = matches[2];
					to = matches[3];
					promotion = matches[4];
					if (from.length == 1) overlyDisambiguated = true;
				}
			}
			pieceType = inferPieceType(cleanMove);
			moves = this._moves({
				legal: true,
				piece: piece ? piece : pieceType
			});
			if (!to) return null;
			for (let i = 0, len = moves.length; i < len; i++) if (!from) {
				if (cleanMove === strippedSan(this._moveToSan(moves[i], moves)).replace("x", "")) return moves[i];
			} else if ((!piece || piece.toLowerCase() == moves[i].piece) && Ox88[from] == moves[i].from && Ox88[to] == moves[i].to && (!promotion || promotion.toLowerCase() == moves[i].promotion)) return moves[i];
			else if (overlyDisambiguated) {
				const square = algebraic(moves[i].from);
				if ((!piece || piece.toLowerCase() == moves[i].piece) && Ox88[to] == moves[i].to && (from == square[0] || from == square[1]) && (!promotion || promotion.toLowerCase() == moves[i].promotion)) return moves[i];
			}
			return null;
		}
		ascii() {
			let s = "   +------------------------+\n";
			for (let i = Ox88.a8; i <= Ox88.h1; i++) {
				if (file(i) === 0) s += " " + "87654321"[rank(i)] + " |";
				if (this._board[i]) {
					const piece = this._board[i].type;
					const symbol = this._board[i].color === "w" ? piece.toUpperCase() : piece.toLowerCase();
					s += " " + symbol + " ";
				} else s += " . ";
				if (i + 1 & 136) {
					s += "|\n";
					i += 8;
				}
			}
			s += "   +------------------------+\n";
			s += "     a  b  c  d  e  f  g  h";
			return s;
		}
		perft(depth) {
			const moves = this._moves({ legal: false });
			let nodes = 0;
			const color = this._turn;
			for (let i = 0, len = moves.length; i < len; i++) {
				this._makeMove(moves[i]);
				if (!this._isKingAttacked(color)) {
					if (depth - 1 > 0) nodes += this.perft(depth - 1);
					else nodes++;
				}
				this._undoMove();
			}
			return nodes;
		}
		setTurn(color) {
			if (this._turn == color) return false;
			this.move("--");
			return true;
		}
		turn() {
			return this._turn;
		}
		board() {
			const output = [];
			let row = [];
			for (let i = Ox88.a8; i <= Ox88.h1; i++) {
				if (this._board[i] == null) row.push(null);
				else row.push({
					square: algebraic(i),
					type: this._board[i].type,
					color: this._board[i].color
				});
				if (i + 1 & 136) {
					output.push(row);
					row = [];
					i += 8;
				}
			}
			return output;
		}
		squareColor(square) {
			if (square in Ox88) {
				const sq = Ox88[square];
				return (rank(sq) + file(sq)) % 2 === 0 ? "light" : "dark";
			}
			return null;
		}
		history({ verbose = false } = {}) {
			const reversedHistory = [];
			const moveHistory = [];
			while (this._history.length > 0) reversedHistory.push(this._undoMove());
			while (true) {
				const move = reversedHistory.pop();
				if (!move) break;
				if (verbose) moveHistory.push(new Move(this, move));
				else moveHistory.push(this._moveToSan(move, this._moves()));
				this._makeMove(move);
			}
			return moveHistory;
		}
		_getPositionCount(hash) {
			return this._positionCount.get(hash) ?? 0;
		}
		_incPositionCount() {
			this._positionCount.set(this._hash, (this._positionCount.get(this._hash) ?? 0) + 1);
		}
		_decPositionCount(hash) {
			const currentCount = this._positionCount.get(hash) ?? 0;
			if (currentCount === 1) this._positionCount.delete(hash);
			else this._positionCount.set(hash, currentCount - 1);
		}
		_pruneComments() {
			const reversedHistory = [];
			const currentComments = {};
			const copyComment = (fen) => {
				if (fen in this._comments) currentComments[fen] = this._comments[fen];
			};
			while (this._history.length > 0) reversedHistory.push(this._undoMove());
			copyComment(this.fen());
			while (true) {
				const move = reversedHistory.pop();
				if (!move) break;
				this._makeMove(move);
				copyComment(this.fen());
			}
			this._comments = currentComments;
		}
		getComment() {
			return this._comments[this.fen()];
		}
		setComment(comment) {
			this._comments[this.fen()] = comment.replace("{", "[").replace("}", "]");
		}
		deleteComment() {
			return this.removeComment();
		}
		removeComment() {
			const comment = this._comments[this.fen()];
			delete this._comments[this.fen()];
			return comment;
		}
		getComments() {
			this._pruneComments();
			return Object.keys(this._comments).map((fen) => {
				return {
					fen,
					comment: this._comments[fen]
				};
			});
		}
		deleteComments() {
			return this.removeComments();
		}
		removeComments() {
			this._pruneComments();
			return Object.keys(this._comments).map((fen) => {
				const comment = this._comments[fen];
				delete this._comments[fen];
				return {
					fen,
					comment
				};
			});
		}
		setCastlingRights(color, rights) {
			for (const side of ["k", "q"]) if (rights[side] !== void 0) {
				if (rights[side]) this._castling[color] |= SIDES[side];
				else this._castling[color] &= ~SIDES[side];
			}
			this._updateCastlingRights();
			const result = this.getCastlingRights(color);
			return (rights["k"] === void 0 || rights["k"] === result["k"]) && (rights["q"] === void 0 || rights["q"] === result["q"]);
		}
		getCastlingRights(color) {
			return {
				["k"]: (this._castling[color] & SIDES["k"]) !== 0,
				["q"]: (this._castling[color] & SIDES["q"]) !== 0
			};
		}
		moveNumber() {
			return this._moveNumber;
		}
	};
	var GameParseError = class extends Error {
		name = "GameParseError";
	};
	var UnsupportedVariantError = class extends GameParseError {};
	var RESULTS = [
		"1-0",
		"0-1",
		"1/2-1/2"
	];
	function normalizeResult(raw) {
		const text = (raw ?? "").trim().replace(/\s/g, "").replace(/[–—]/g, "-");
		if (text === "½-½") return "1/2-1/2";
		return RESULTS.includes(text) ? text : "*";
	}
	function parseRating(raw) {
		const digits = (raw ?? "").match(/\d{2,4}/)?.[0];
		return digits ? Number(digits) : null;
	}
	function parseClock(comment) {
		const m = comment?.match(/\[%clk\s+(\d+):(\d+):(\d+(?:\.\d+)?)\]/);
		return m ? Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) : null;
	}
	function assertStandardChess(variant) {
		if (variant && !/^(standard|chess|from position)$/i.test(variant.trim())) throw new UnsupportedVariantError(`Вариант «${variant}» не поддерживается: анализируются только классические шахматы.`);
	}
	function toRecord(chess, source, clocks) {
		const headers = chess.getHeaders();
		const comments = new Map(chess.getComments().map((c) => [c.fen, c.comment]));
		const history = chess.history({ verbose: true });
		if (history.length === 0) throw new GameParseError("В партии нет ни одного хода.");
		const moves = history.map((move, i) => ({
			ply: i + 1,
			color: move.color,
			uci: move.lan,
			san: move.san,
			fenBefore: move.before,
			fenAfter: move.after,
			clockSec: clocks ? clocks[i] ?? null : parseClock(comments.get(move.after))
		}));
		const name = (value, fallback) => value && value !== "?" ? value : fallback;
		return {
			source,
			pgn: chess.pgn(),
			white: {
				name: name(headers.White, "Белые"),
				rating: parseRating(headers.WhiteElo)
			},
			black: {
				name: name(headers.Black, "Чёрные"),
				rating: parseRating(headers.BlackElo)
			},
			result: normalizeResult(headers.Result),
			timeControl: headers.TimeControl && headers.TimeControl !== "?" ? headers.TimeControl : null,
			initialFen: moves[0].fenBefore,
			moves
		};
	}
	function gameFromPgn(pgn, source = "pgn") {
		const text = pgn.trim();
		if (!text) throw new GameParseError("Вставьте PGN партии.");
		assertStandardChess(text.match(/\[Variant\s+"([^"]*)"\]/i)?.[1]);
		const chess = new Chess();
		try {
			chess.loadPgn(text);
		} catch {
			throw new GameParseError("Не удалось прочитать PGN: проверьте, что запись скопирована целиком.");
		}
		return toRecord(chess, source, null);
	}
	var UCI = /^([a-h][1-8])([a-h][1-8])([qrbn])?$/;
	function gameFromMoves({ source, moves, headers, clocksSec }) {
		assertStandardChess(headers.Variant ? String(headers.Variant) : void 0);
		const fen = headers.FEN ? String(headers.FEN) : DEFAULT_POSITION;
		let chess;
		try {
			chess = new Chess(fen);
			for (const move of moves) {
				const uci = move.match(UCI);
				chess.move(uci ? {
					from: uci[1],
					to: uci[2],
					promotion: uci[3]
				} : move);
			}
		} catch {
			throw new GameParseError("Список ходов на странице прочитан не полностью.");
		}
		for (const [key, value] of Object.entries(headers)) if (value !== null && value !== void 0 && value !== "" && key !== "FEN" && key !== "SetUp") chess.setHeader(key, String(value));
		return toRecord(chess, source, clocksSec ?? null);
	}
	var DOWNLOAD_TIMEOUT_MS = 12e4;
	async function downloadBinary(url, onProgress) {
		if (typeof GM_xmlhttpRequest === "undefined") {
			const response = await fetch(url, { signal: AbortSignal.timeout(DOWNLOAD_TIMEOUT_MS) });
			if (!response.ok) throw new Error(`HTTP ${response.status}`);
			return response.arrayBuffer();
		}
		const request = GM_xmlhttpRequest;
		return new Promise((resolve, reject) => {
			request({
				method: "GET",
				url,
				responseType: "arraybuffer",
				timeout: DOWNLOAD_TIMEOUT_MS,
				onload: ({ status, response }) => {
					if (status === 200 && response) resolve(response);
					else reject(new Error(`HTTP ${status}`));
				},
				onerror: () => reject(new Error("сеть недоступна")),
				ontimeout: () => reject(new Error("истекло время ожидания")),
				onprogress: (event) => onProgress?.(event.loaded)
			});
		});
	}
	function readSetting(key, fallback) {
		if (typeof GM_getValue !== "undefined") return GM_getValue(key, fallback);
		try {
			const raw = localStorage.getItem(`cpc:${key}`);
			return raw === null ? fallback : JSON.parse(raw);
		} catch {
			return fallback;
		}
	}
	function writeSetting(key, value) {
		if (typeof GM_setValue !== "undefined") {
			GM_setValue(key, value);
			return;
		}
		try {
			localStorage.setItem(`cpc:${key}`, JSON.stringify(value));
		} catch {}
	}
	function pageWindow() {
		return typeof unsafeWindow !== "undefined" ? unsafeWindow : window;
	}
	var ALPHABET = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!?{~}(^)[_]@#$,./&-*++=";
	var PROMOTIONS = "qnrb";
	var square = (index) => "abcdefgh"[index % 8] + (Math.floor(index / 8) + 1);
	function decodeTcn(tcn) {
		if (tcn.length % 2 !== 0) throw new Error("Повреждённая запись ходов Chess.com");
		const moves = [];
		for (let i = 0; i < tcn.length; i += 2) {
			const from = ALPHABET.indexOf(tcn[i]);
			let to = ALPHABET.indexOf(tcn[i + 1]);
			if (from < 0 || from > 63 || to < 0 || to > 75) throw new Error("Неподдерживаемая запись ходов Chess.com");
			let promotion = "";
			if (to > 63) {
				promotion = PROMOTIONS[Math.floor((to - 64) / 3)];
				to = from + (from < 16 ? -8 : 8) + (to - 1) % 3 - 1;
			}
			moves.push(square(from) + square(to) + promotion);
		}
		return moves;
	}
	var SELECTORS = {
		board: "wc-chess-board, chess-board",
		moveNode: ".main-line-ply",
		moveText: ".node-highlight-content",
		moveList: "wc-simple-move-list, vertical-move-list, .move-list, .play-controller-moves",
		result: ".game-result",
		gameOverModal: ".game-over-modal-container, .game-over-modal-content, .game-over-modal-shell-content, [data-cy=\"game-over-modal\"]",
		activeControls: [
			"[data-cy*=\"resign\"]",
			"[data-cy*=\"abort\"]",
			".resign-button-component",
			".draw-button-component",
			"button[aria-label=\"Resign\"]",
			"button[aria-label=\"Abort\"]",
			"button[aria-label=\"Offer Draw\"]",
			"button[aria-label=\"Сдаться\"]",
			"button[aria-label=\"Предложить ничью\"]"
		].join(", "),
		playerTop: ".player-component.player-top, #board-layout-player-top",
		playerBottom: ".player-component.player-bottom, #board-layout-player-bottom",
		playerName: "[data-test-element=\"user-tagline-username\"], .cc-user-username-component, .user-username-component",
		playerRating: ".user-tagline-rating, .cc-user-rating-white, [data-cy=\"user-tagline-rating\"]",
		sidebar: "#board-layout-sidebar, .board-layout-sidebar"
	};
	function isChessComHost(hostname) {
		return hostname === "chess.com" || hostname.endsWith(".chess.com");
	}
	function parsePage(pathname) {
		const path = pathname.replace(/^\/[a-z]{2}(?:[-_][A-Za-z]{2})?(?=\/)/, "");
		const analysisGame = path.match(/^\/analysis\/game\/(live|daily)\/(\d+)(?:\/|$)/);
		if (analysisGame) return {
			kind: "analysis",
			game: {
				type: analysisGame[1],
				id: analysisGame[2]
			}
		};
		if (/^\/analysis(?:\/|$)/.test(path)) return {
			kind: "analysis",
			game: null
		};
		const game = path.match(/^\/game\/(?:(live|daily)\/)?(\d+)(?:\/|$)/) ?? path.match(/^\/(live)\/game\/(\d+)(?:\/|$)/);
		if (game) return {
			kind: "game",
			game: {
				type: game[1] ?? "live",
				id: game[2]
			}
		};
		if (/^\/(?:game|play|live|daily)(?:\/|$)/.test(path)) return {
			kind: "play",
			game: null
		};
		return {
			kind: "other",
			game: null
		};
	}
	function isVisible(element) {
		return typeof element.checkVisibility === "function" ? element.checkVisibility() : true;
	}
	function readResult(doc) {
		for (const list of doc.querySelectorAll(SELECTORS.moveList)) {
			const result = normalizeResult(list.querySelector(SELECTORS.result)?.textContent);
			if (result !== "*") return result;
		}
		return "*";
	}
	function hasGameOverModal(doc) {
		return [...doc.querySelectorAll(SELECTORS.gameOverModal)].some(isVisible);
	}
	function hasActiveControls(doc) {
		return [...doc.querySelectorAll(SELECTORS.activeControls)].some(isVisible);
	}
	function parseCallback(data) {
		const game = data?.game;
		if (!game?.pgnHeaders || typeof game.moveList !== "string") return null;
		const result = normalizeResult(String(game.pgnHeaders.Result ?? ""));
		const clocks = game.moveTimestamps?.split(",").map((value) => Number(value) / 10) ?? null;
		return {
			finished: game.isFinished === void 0 ? result !== "*" : game.isFinished === true,
			headers: game.pgnHeaders,
			moveListTcn: game.moveList,
			clocksSec: clocks?.every(Number.isFinite) ? clocks : null,
			isStandardChess: game.type === void 0 || game.type === "chess"
		};
	}
	async function fetchChessComGame(ref) {
		try {
			const response = await fetch(`/callback/${ref.type}/game/${ref.id}`, {
				credentials: "same-origin",
				signal: AbortSignal.timeout(1e4)
			});
			return response.ok ? parseCallback(await response.json()) : null;
		} catch {
			return null;
		}
	}
	var verdict$1 = (allowed, code, messageRu) => ({
		allowed,
		code,
		messageRu
	});
	function evaluateFairPlay(evidence) {
		if (!evidence.isChessCom) return verdict$1(true, "standalone", "Анализ доступен.");
		if (evidence.hasActiveControls || evidence.page.game && evidence.serverStatus === "active") return verdict$1(false, "active-game", "Идёт партия. Разбор откроется, когда она закончится.");
		if (evidence.activeInOtherTab) return verdict$1(false, "active-game-other-tab", "В другой вкладке идёт партия. Разбор откроется, когда она закончится.");
		if (evidence.page.game) {
			if (evidence.serverStatus === "finished") return verdict$1(true, "finished", "Партия завершена.");
			if (evidence.serverStatus === "pending") return verdict$1(false, "checking", "Проверяю, завершена ли партия.");
		}
		if (evidence.page.kind === "analysis") return verdict$1(true, "analysis-page", "Открыта доска анализа.");
		if ((evidence.page.kind === "game" || evidence.page.kind === "play") && (evidence.result !== "*" || evidence.hasGameOverModal)) return verdict$1(true, "finished", "Партия завершена.");
		return verdict$1(false, "not-confirmed", "Завершение партии не подтверждено. Откройте завершённую партию или доску анализа.");
	}
	var FairPlayError = class extends Error {
		verdict;
		name = "FairPlayError";
		constructor(verdict) {
			super(verdict.messageRu);
			this.verdict = verdict;
		}
	};
	var RECHECK_IDLE_MS = 3e4;
	var RECHECK_ENDED_MS = 3e3;
	var serverEntries = new Map();
	var keyOf = (ref) => `${ref.type}/${ref.id}`;
	async function refreshServerStatus(ref, looksFinished = false) {
		const known = serverEntries.get(keyOf(ref));
		if (known?.loading || known?.status === "finished") return;
		if (known && Date.now() - known.checkedAt < (looksFinished ? RECHECK_ENDED_MS : RECHECK_IDLE_MS)) return;
		const entry = known ?? {
			status: "pending",
			checkedAt: 0,
			loading: true,
			game: null
		};
		entry.loading = true;
		serverEntries.set(keyOf(ref), entry);
		const game = await fetchChessComGame(ref);
		entry.loading = false;
		entry.checkedAt = Date.now();
		if (game) {
			entry.game = game;
			entry.status = game.finished ? "finished" : "active";
		} else if (entry.status === "pending") entry.status = "unknown";
	}
	function finishedServerGame(ref) {
		const entry = serverEntries.get(keyOf(ref));
		return entry?.status === "finished" ? entry.game : null;
	}
	var ACTIVE_KEY = "cpc:active-game";
	var ACTIVE_TTL_MS = 9e4;
	var tabId = Math.random().toString(36).slice(2);
	function readActiveMark() {
		try {
			return JSON.parse(localStorage.getItem(ACTIVE_KEY) ?? "null");
		} catch {
			return null;
		}
	}
	function writeActiveMark(active) {
		try {
			if (active) localStorage.setItem(ACTIVE_KEY, JSON.stringify({
				tab: tabId,
				at: Date.now()
			}));
			else if (readActiveMark()?.tab === tabId) localStorage.removeItem(ACTIVE_KEY);
		} catch {}
	}
	function collectEvidence() {
		const page = parsePage(location.pathname);
		const mark = readActiveMark();
		return {
			isChessCom: isChessComHost(location.hostname),
			page,
			serverStatus: page.game ? serverEntries.get(keyOf(page.game))?.status ?? "pending" : "unknown",
			hasActiveControls: hasActiveControls(document),
			activeInOtherTab: mark !== null && mark.tab !== tabId && Date.now() - mark.at < ACTIVE_TTL_MS,
			result: readResult(document),
			hasGameOverModal: hasGameOverModal(document)
		};
	}
	function getVerdict() {
		return evaluateFairPlay(collectEvidence());
	}
	function assertAnalysisAllowed() {
		const current = getVerdict();
		if (!current.allowed) throw new FairPlayError(current);
	}
	function pollFairPlay() {
		const { isChessCom, page, ...evidence } = collectEvidence();
		if (isChessCom && page.game && !evidence.hasActiveControls) refreshServerStatus(page.game, evidence.result !== "*" || evidence.hasGameOverModal);
		const current = getVerdict();
		writeActiveMark(current.code === "active-game");
		return current;
	}
	function releaseActiveMark() {
		writeActiveMark(false);
	}
	function fromServer() {
		const { game: ref } = parsePage(location.pathname);
		const game = ref && finishedServerGame(ref);
		if (!game) return null;
		if (!game.isStandardChess) throw new UnsupportedVariantError("Это не классические шахматы: такой вариант не анализируется.");
		return gameFromMoves({
			source: "chesscom-api",
			moves: decodeTcn(game.moveListTcn),
			headers: game.headers,
			clocksSec: game.clocksSec
		});
	}
	function readPlayer(doc, selector) {
		const root = doc.querySelector(selector);
		return {
			name: root?.querySelector(SELECTORS.playerName)?.textContent?.trim() || null,
			rating: parseRating(root?.querySelector(SELECTORS.playerRating)?.textContent)
		};
	}
	function readDomHeaders(doc) {
		const flipped = doc.querySelector(SELECTORS.board)?.classList.contains("flipped") ?? false;
		const top = readPlayer(doc, SELECTORS.playerTop);
		const bottom = readPlayer(doc, SELECTORS.playerBottom);
		const [white, black] = flipped ? [top, bottom] : [bottom, top];
		return {
			White: white.name,
			Black: black.name,
			WhiteElo: white.rating,
			BlackElo: black.rating,
			Result: readResult(doc)
		};
	}
	function readSan(node) {
		const parts = [];
		const visit = (current) => {
			if (current.nodeType === Node.TEXT_NODE) parts.push(current.textContent ?? "");
			else if (current instanceof Element) {
				const figurine = current.getAttribute("data-figurine");
				if (figurine) parts.push(figurine);
				else current.childNodes.forEach(visit);
			}
		};
		visit(node.querySelector(SELECTORS.moveText) ?? node);
		return parts.join("").replace(/\s+/g, "");
	}
	function gameFromMoveList(doc) {
		for (const list of doc.querySelectorAll(SELECTORS.moveList)) {
			const moves = [...list.querySelectorAll(SELECTORS.moveNode)].map(readSan).filter(Boolean);
			if (moves.length > 0) return gameFromMoves({
				source: "chesscom-dom",
				moves,
				headers: readDomHeaders(doc)
			});
		}
		return null;
	}
	function fromBoard() {
		const pgn = pageWindow().document.querySelector(SELECTORS.board)?.game?.getPGN?.();
		if (!pgn) return null;
		const game = gameFromPgn(pgn, "chesscom-board");
		const dom = readDomHeaders(document);
		if (game.white.name === "Белые" && dom.White) game.white.name = String(dom.White);
		if (game.black.name === "Чёрные" && dom.Black) game.black.name = String(dom.Black);
		game.white.rating ??= dom.WhiteElo;
		game.black.rating ??= dom.BlackElo;
		if (game.result === "*") game.result = normalizeResult(String(dom.Result));
		return game;
	}
	function captureGame() {
		for (const read of [
			fromServer,
			fromBoard,
			() => gameFromMoveList(document)
		]) try {
			const game = read();
			if (game) return game;
		} catch (error) {
			if (error instanceof UnsupportedVariantError) throw error;
			console.warn("[Chess Pro Coach] Источник партии пропущен:", error);
		}
		return null;
	}
	var LAUNCHER_ID = "chess-pro-coach-launcher";
	function mountLauncher(host, visible) {
		if (!visible) {
			host.remove();
			return;
		}
		host.id = LAUNCHER_ID;
		const sidebar = document.querySelector(SELECTORS.sidebar);
		const parent = sidebar ?? document.body;
		if (host.parentElement === parent) return;
		host.style.cssText = sidebar ? "display:block;flex:none;" : "position:fixed;right:16px;bottom:16px;z-index:2147483000;";
		parent.prepend(host);
	}
	var clamp = (min, max, value) => Math.min(max, Math.max(min, value));
	function winPctFromCp(cp) {
		return 50 + 50 * (2 / (1 + Math.exp(-.00368208 * cp)) - 1);
	}
	function winPctFromScore({ cp, mate }) {
		if (mate !== null) return mate > 0 ? 100 : 0;
		return winPctFromCp(cp ?? 0);
	}
	function winLoss(winBefore, winAfter) {
		return Math.max(0, winBefore - winAfter);
	}
	function moveAccuracy(deltaW) {
		return clamp(0, 100, 103.1668 * Math.exp(-.04354 * deltaW) - 3.1669);
	}
	function classifyMove(deltaW, isEngineBest) {
		if (isEngineBest || deltaW <= 1.5) return "best";
		if (deltaW <= 3.5) return "excellent";
		if (deltaW <= 6.5) return "good";
		if (deltaW <= 12) return "inaccuracy";
		if (deltaW <= 22) return "mistake";
		return "blunder";
	}
	function standardDeviation(values) {
		const mean = values.reduce((sum, v) => sum + v, 0) / values.length;
		return Math.sqrt(values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / values.length);
	}
	function gameAccuracy(whiteWinPcts, moves) {
		if (whiteWinPcts.length !== moves.length + 1) throw new Error("Число позиций должно быть на единицу больше числа ходов");
		const size = Math.min(clamp(2, 8, Math.floor(moves.length / 10)), whiteWinPcts.length);
		const weights = moves.map((_, i) => {
			const start = Math.max(0, i + 2 - size);
			return clamp(.5, 12, standardDeviation(whiteWinPcts.slice(start, start + size)));
		});
		const forColor = (color) => {
			let weightSum = 0;
			let weighted = 0;
			let inverse = 0;
			let count = 0;
			moves.forEach((move, i) => {
				if (move.color !== color) return;
				const weight = weights[i];
				weightSum += weight;
				weighted += weight * move.accuracy;
				inverse += 1 / Math.max(1, move.accuracy);
				count += 1;
			});
			if (count === 0) return null;
			return clamp(0, 100, (weighted / weightSum + count / inverse) / 2);
		};
		return {
			white: forColor("w"),
			black: forColor("b")
		};
	}
	var PROFILES = {
		fast: {
			labelRu: "Быстро",
			depth: 14,
			movetimeMs: 2e3
		},
		standard: {
			labelRu: "Стандарт",
			depth: 18,
			movetimeMs: 6e3
		},
		deep: {
			labelRu: "Глубоко",
			depth: 22,
			movetimeMs: 3e4
		}
	};
	var BLOCK_SIZE = 4;
	var CONTRADICTION_PCT = 10;
	var RECHECK_EXTRA_DEPTH = 4;
	function terminalLine(chess, isLast) {
		const line = {
			depth: 0,
			multipv: 1,
			pv: []
		};
		if (chess.isCheckmate()) return {
			...line,
			cp: null,
			mate: 0
		};
		return chess.isStalemate() || isLast && chess.isDraw() ? {
			...line,
			cp: 0,
			mate: null
		} : null;
	}
	function pvToSan(fen, pv) {
		const chess = new Chess(fen);
		const san = [];
		for (const uci of pv) try {
			const promotion = uci[4];
			san.push(chess.move({
				from: uci.slice(0, 2),
				to: uci.slice(2, 4),
				promotion
			}).san);
		} catch {
			break;
		}
		return san;
	}
	function toEngineLine(raw, fen) {
		const pvSan = pvToSan(fen, raw.pv);
		return {
			multipv: raw.multipv,
			scoreCp: raw.cp,
			mateIn: raw.mate,
			winPct: winPctFromScore(raw),
			pvUci: raw.pv.slice(0, pvSan.length),
			pvSan
		};
	}
	function fromOpponentSide(line) {
		return {
			...line,
			scoreCp: line.scoreCp === null ? null : 0 - line.scoreCp,
			mateIn: line.mateIn === null ? null : 0 - line.mateIn,
			winPct: 100 - line.winPct
		};
	}
	function buildMove(move, before, after) {
		const linesBefore = before.map((line) => toEngineLine(line, move.fenBefore));
		const evalAfter = fromOpponentSide(toEngineLine(after[0], move.fenAfter));
		const best = linesBefore[0];
		const isBest = best.pvUci[0] === move.uci;
		const deltaW = isBest ? 0 : winLoss(best.winPct, evalAfter.winPct);
		const badge = classifyMove(deltaW, isBest);
		return {
			ply: move.ply,
			color: move.color,
			fenBefore: move.fenBefore,
			fenAfter: move.fenAfter,
			playedUci: move.uci,
			playedSan: move.san,
			bestUci: best.pvUci[0],
			bestSan: best.pvSan[0],
			linesBefore,
			evalAfter,
			winLossPct: deltaW,
			accuracy: moveAccuracy(deltaW),
			badge,
			isKeyMoment: badge === "mistake" || badge === "blunder"
		};
	}
	function contradicts(move, before, after) {
		const best = before[0];
		const change = 100 - winPctFromScore(after[0]) - winPctFromScore(best);
		const isBest = best.pv[0] === move.uci;
		return change > CONTRADICTION_PCT || isBest && change < -10;
	}
	async function analyzeGame(game, engines, { profile, signal, onProgress }) {
		assertAnalysisAllowed();
		const { depth, movetimeMs } = PROFILES[profile];
		const movesUci = game.moves.map((move) => move.uci);
		const total = movesUci.length + 1;
		const positions = Array.from({ length: total }, () => null);
		const replay = new Chess(game.initialFen);
		for (let i = 0; i < total; i += 1) {
			if (i > 0) replay.move(game.moves[i - 1].san);
			const terminal = terminalLine(replay, i === total - 1);
			if (terminal) positions[i] = [terminal];
		}
		const moves = game.moves.map(() => null);
		let done = positions.filter(Boolean).length;
		const updateMove = (i) => {
			const before = positions[i];
			const after = positions[i + 1];
			if (before && after && moves[i] === null) moves[i] = buildMove(game.moves[i], before, after);
		};
		let nextBlock = 0;
		const runEngine = async (engine) => {
			while (nextBlock < total) {
				const start = nextBlock;
				nextBlock += BLOCK_SIZE;
				for (let i = start; i < Math.min(start + BLOCK_SIZE, total); i += 1) {
					if (positions[i]) continue;
					positions[i] = await engine.analyse({
						initialFen: game.initialFen,
						movesUci: movesUci.slice(0, i),
						depth,
						movetimeMs,
						signal
					});
					done += 1;
					updateMove(i - 1);
					updateMove(i);
					onProgress?.(done, total, [...moves]);
				}
			}
		};
		await Promise.all(engines.map(runEngine));
		for (let i = game.moves.length - 1; i >= 0; i -= 1) {
			if (!contradicts(game.moves[i], positions[i], positions[i + 1])) continue;
			positions[i] = await engines[0].analyse({
				initialFen: game.initialFen,
				movesUci: movesUci.slice(0, i),
				depth: depth + RECHECK_EXTRA_DEPTH,
				movetimeMs: movetimeMs * 2,
				signal
			});
			for (const index of [i - 1, i]) {
				if (index < 0) continue;
				moves[index] = buildMove(game.moves[index], positions[index], positions[index + 1]);
			}
		}
		const result = moves;
		return {
			moves: result,
			accuracy: gameAccuracy(positions.map((lines, i) => {
				const color = i < game.moves.length ? game.moves[i].color : opposite(game.moves.at(-1).color);
				const win = winPctFromScore(lines[0]);
				return color === "w" ? win : 100 - win;
			}), result)
		};
	}
	var opposite = (color) => color === "w" ? "b" : "w";
	var instanceOfAny = (object, constructors) => constructors.some((c) => object instanceof c);
	var idbProxyableTypes;
	var cursorAdvanceMethods;
	function getIdbProxyableTypes() {
		return idbProxyableTypes || (idbProxyableTypes = [
			IDBIndex,
			IDBObjectStore,
			IDBCursor,
			IDBDatabase,
			IDBTransaction
		]);
	}
	function getCursorAdvanceMethods() {
		return cursorAdvanceMethods || (cursorAdvanceMethods = [
			"advance",
			"continue",
			"continuePrimaryKey"
		].map((method) => IDBCursor.prototype[method]));
	}
	var transactionDoneMap = new WeakMap();
	var transformCache = new WeakMap();
	var reverseTransformCache = new WeakMap();
	function promisifyRequest(request) {
		const promise = new Promise((resolve, reject) => {
			const unlisten = () => {
				request.removeEventListener("success", success);
				request.removeEventListener("error", error);
			};
			const success = () => {
				resolve(wrap(request.result));
				unlisten();
			};
			const error = () => {
				reject(request.error);
				unlisten();
			};
			request.addEventListener("success", success);
			request.addEventListener("error", error);
		});
		reverseTransformCache.set(promise, request);
		return promise;
	}
	function cacheDonePromiseForTransaction(tx) {
		if (transactionDoneMap.has(tx)) return;
		const done = new Promise((resolve, reject) => {
			const unlisten = () => {
				tx.removeEventListener("complete", complete);
				tx.removeEventListener("error", error);
				tx.removeEventListener("abort", error);
			};
			const complete = () => {
				resolve();
				unlisten();
			};
			const error = () => {
				reject(tx.error || new DOMException("AbortError", "AbortError"));
				unlisten();
			};
			tx.addEventListener("complete", complete);
			tx.addEventListener("error", error);
			tx.addEventListener("abort", error);
		});
		transactionDoneMap.set(tx, done);
	}
	var idbProxyTraps = {
		get(target, prop, receiver) {
			if (target instanceof IDBTransaction) {
				if (prop === "done") return transactionDoneMap.get(target);
				if (prop === "store") return receiver.objectStoreNames[1] ? void 0 : receiver.objectStore(receiver.objectStoreNames[0]);
			}
			return wrap(target[prop]);
		},
		set(target, prop, value) {
			target[prop] = value;
			return true;
		},
		has(target, prop) {
			if (target instanceof IDBTransaction && (prop === "done" || prop === "store")) return true;
			return prop in target;
		}
	};
	function replaceTraps(callback) {
		idbProxyTraps = callback(idbProxyTraps);
	}
	function wrapFunction(func) {
		if (getCursorAdvanceMethods().includes(func)) return function(...args) {
			func.apply(unwrap(this), args);
			return wrap(this.request);
		};
		return function(...args) {
			return wrap(func.apply(unwrap(this), args));
		};
	}
	function transformCachableValue(value) {
		if (typeof value === "function") return wrapFunction(value);
		if (value instanceof IDBTransaction) cacheDonePromiseForTransaction(value);
		if (instanceOfAny(value, getIdbProxyableTypes())) return new Proxy(value, idbProxyTraps);
		return value;
	}
	function wrap(value) {
		if (value instanceof IDBRequest) return promisifyRequest(value);
		if (transformCache.has(value)) return transformCache.get(value);
		const newValue = transformCachableValue(value);
		if (!Object.is(newValue, value)) {
			transformCache.set(value, newValue);
			reverseTransformCache.set(newValue, value);
		}
		return newValue;
	}
	var unwrap = (value) => reverseTransformCache.get(value);
	function openDB(name, version, { blocked, upgrade, blocking, terminated } = {}) {
		const request = indexedDB.open(name, version);
		const openPromise = wrap(request);
		if (upgrade) request.addEventListener("upgradeneeded", (event) => {
			upgrade(wrap(request.result), event.oldVersion, event.newVersion, wrap(request.transaction), event);
		});
		if (blocked) request.addEventListener("blocked", (event) => blocked(event.oldVersion, event.newVersion, event));
		openPromise.then((db) => {
			if (terminated) db.addEventListener("close", () => terminated());
			if (blocking) db.addEventListener("versionchange", (event) => blocking(event.oldVersion, event.newVersion, event));
		}).catch(() => {});
		return openPromise;
	}
	var readMethods = [
		"get",
		"getKey",
		"getAll",
		"getAllKeys",
		"count"
	];
	var writeMethods = [
		"put",
		"add",
		"delete",
		"clear"
	];
	var cachedMethods = {};
	function getMethod(target, prop) {
		if (!(target instanceof IDBDatabase && !(prop in target) && typeof prop === "string")) return;
		if (cachedMethods[prop]) return cachedMethods[prop];
		const targetFuncName = prop.replace(/FromIndex$/, "");
		const useIndex = prop !== targetFuncName;
		const isWrite = writeMethods.includes(targetFuncName);
		if (!(targetFuncName in (useIndex ? IDBIndex : IDBObjectStore).prototype) || !(isWrite || readMethods.includes(targetFuncName))) return;
		const method = async function(storeName, ...args) {
			const tx = this.transaction(storeName, isWrite ? "readwrite" : "readonly");
			let target = tx.store;
			if (useIndex) target = target.index(args.shift());
			return (await Promise.all([target[targetFuncName](...args), isWrite && tx.done]))[0];
		};
		return cachedMethods[prop] = method;
	}
	replaceTraps((oldTraps) => ({
		...oldTraps,
		get: (target, prop, receiver) => getMethod(target, prop) || oldTraps.get(target, prop, receiver),
		has: (target, prop) => !!getMethod(target, prop) || oldTraps.has(target, prop)
	}));
	var advanceMethodProps = [
		"advance",
		"continue",
		"continuePrimaryKey"
	];
	var methodMap = {};
	var advanceResults = new WeakMap();
	var ittrProxiedCursorToOriginalProxy = new WeakMap();
	var cursorIteratorTraps = { get(target, prop) {
		if (!advanceMethodProps.includes(prop)) return target[prop];
		let cachedFunc = methodMap[prop];
		if (!cachedFunc) cachedFunc = methodMap[prop] = function(...args) {
			advanceResults.set(this, ittrProxiedCursorToOriginalProxy.get(this)[prop](...args));
		};
		return cachedFunc;
	} };
	async function* iterate(...args) {
		let cursor = this;
		if (!(cursor instanceof IDBCursor)) cursor = await cursor.openCursor(...args);
		if (!cursor) return;
		cursor = cursor;
		const proxiedCursor = new Proxy(cursor, cursorIteratorTraps);
		ittrProxiedCursorToOriginalProxy.set(proxiedCursor, cursor);
		reverseTransformCache.set(proxiedCursor, unwrap(cursor));
		while (cursor) {
			yield proxiedCursor;
			cursor = await (advanceResults.get(proxiedCursor) || cursor.continue());
			advanceResults.delete(proxiedCursor);
		}
	}
	function isIteratorProp(target, prop) {
		return prop === Symbol.asyncIterator && instanceOfAny(target, [
			IDBIndex,
			IDBObjectStore,
			IDBCursor
		]) || prop === "iterate" && instanceOfAny(target, [IDBIndex, IDBObjectStore]);
	}
	replaceTraps((oldTraps) => ({
		...oldTraps,
		get(target, prop, receiver) {
			if (isIteratorProp(target, prop)) return iterate;
			return oldTraps.get(target, prop, receiver);
		},
		has(target, prop) {
			return isIteratorProp(target, prop) || oldTraps.has(target, prop);
		}
	}));
	var dbPromise = null;
	function db() {
		dbPromise ??= openDB("chess-pro-coach", 1, {
			upgrade(database) {
				database.createObjectStore("binaries");
			},
			terminated() {
				dbPromise = null;
			}
		}).catch((error) => {
			dbPromise = null;
			throw error;
		});
		return dbPromise;
	}
	async function getBinary(sha256) {
		return (await db()).get("binaries", sha256);
	}
	async function putBinary(sha256, data) {
		await (await db()).put("binaries", data, sha256);
	}
	async function sha256Hex(data) {
		const digest = await crypto.subtle.digest("SHA-256", data);
		return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
	}
	async function loadBinary(file, onProgress) {
		const cached = await getBinary(file.sha256).catch(() => void 0);
		if (cached) return cached;
		const failures = [];
		for (const url of file.urls) try {
			const data = await downloadBinary(url, (loaded) => onProgress?.(Math.min(1, loaded / file.size)));
			if (await sha256Hex(data) !== file.sha256) throw new Error("контрольная сумма не совпала");
			await putBinary(file.sha256, data).catch(() => void 0);
			return data;
		} catch (error) {
			failures.push(`${new URL(url).hostname}: ${error.message}`);
		}
		throw new Error(`Не удалось загрузить ${file.name} (${failures.join("; ")}).`);
	}
	function parseInfoLine(line) {
		if (!line.startsWith("info ") || /\b(lower|upper)bound\b/.test(line)) return null;
		const depth = line.match(/\bdepth (\d+)/);
		const score = line.match(/\bscore (cp|mate) (-?\d+)/);
		const pv = line.match(/ pv (.+)$/);
		if (!depth || !score || !pv) return null;
		const value = Number(score[2]);
		return {
			depth: Number(depth[1]),
			multipv: Number(line.match(/\bmultipv (\d+)/)?.[1] ?? 1),
			cp: score[1] === "cp" ? value : null,
			mate: score[1] === "mate" ? value : null,
			pv: pv[1].trim().split(/\s+/)
		};
	}
	var LineCollector = class {
		byDepth = new Map();
		add(line) {
			const lines = this.byDepth.get(line.depth) ?? new Map();
			lines.set(line.multipv, line);
			this.byDepth.set(line.depth, lines);
		}
		result() {
			const expected = Math.max(0, ...[...this.byDepth.values()].map((lines) => lines.size));
			const depth = Math.max(...[...this.byDepth].filter(([, lines]) => lines.size === expected).map(([d]) => d));
			return [...this.byDepth.get(depth)?.values() ?? []].sort((a, b) => a.multipv - b.multipv);
		}
	};
	var mirrors = (name) => [`https://github.com/nmrugg/stockfish.js/releases/download/v19.0.2/${name}`, `https://raw.githubusercontent.com/AlibekS/chess-analysis/main/assets/engine/${name}`];
	var ENGINE_JS = {
		name: "stockfish-19-lite-single.js",
		size: 28360,
		sha256: "2ecba87750dc4dbd47085c1975610980f0cedba87ebab2e47a91f43ba5c3404c",
		urls: mirrors("stockfish-19-lite-single.js")
	};
	var ENGINE_WASM = {
		name: "stockfish-19-lite-single.wasm",
		size: 1845971,
		sha256: "ee4f115bdb2d32cadf96cada104a05b5ec257d7ad6f57582190b49bc71f096de",
		urls: mirrors("stockfish-19-lite-single.wasm")
	};
	var HASH_MB = 32;
	var INIT_TIMEOUT_MS = 3e4;
	var STOP_GRACE_MS = 1e4;
	var WORKER_PRELUDE = `(() => {
  let deliver;
  const wasm = new Promise((resolve) => { deliver = resolve; });
  self.addEventListener('message', function onWasm(event) {
    if (!event.data || !event.data.cpcWasm) return;
    event.stopImmediatePropagation();
    self.removeEventListener('message', onWasm);
    deliver(event.data.cpcWasm);
  });
  self.fetch = () => wasm.then((bytes) =>
    new Response(bytes, { headers: { 'Content-Type': 'application/wasm' } }));
})();
`;
	async function loadEngineFiles(onProgress) {
		assertAnalysisAllowed();
		const [js, wasm] = await Promise.all([loadBinary(ENGINE_JS), loadBinary(ENGINE_WASM, onProgress)]);
		return {
			js,
			wasm
		};
	}
	function abortError() {
		return new DOMException("Анализ остановлен.", "AbortError");
	}
	var StockfishEngine = class StockfishEngine {
		worker;
		queue = Promise.resolve();
		onLine = () => {};
		failure;
		fail;
		constructor(worker) {
			this.worker = worker;
			this.failure = new Promise((_, reject) => {
				this.fail = reject;
			});
			this.failure.catch(() => void 0);
			worker.onmessage = (event) => {
				if (typeof event.data === "string") this.onLine(event.data);
			};
			worker.onerror = (event) => {
				event.preventDefault();
				this.fail(new Error(`Сбой движка Stockfish${event.message ? `: ${event.message}` : "."}`));
			};
		}
		static async create(files) {
			assertAnalysisAllowed();
			const url = URL.createObjectURL(new Blob([WORKER_PRELUDE, files.js], { type: "text/javascript" }));
			let engine;
			try {
				engine = new StockfishEngine(new Worker(url));
			} catch {
				URL.revokeObjectURL(url);
				throw new Error("Браузер не разрешил запустить движок в фоновом потоке.");
			}
			try {
				engine.worker.postMessage({ cpcWasm: files.wasm });
				engine.send("uci");
				engine.send(`setoption name Hash value ${HASH_MB}`);
				engine.send(`setoption name MultiPV value 3`);
				engine.send("ucinewgame");
				engine.send("isready");
				await engine.waitFor((line) => line === "readyok", INIT_TIMEOUT_MS);
				return engine;
			} catch (error) {
				engine.dispose();
				throw error;
			} finally {
				URL.revokeObjectURL(url);
			}
		}
		analyse(request) {
			const task = this.queue.then(() => this.search(request));
			this.queue = task.catch(() => void 0);
			return task;
		}
		dispose() {
			this.fail(abortError());
			this.worker.terminate();
		}
		send(command) {
			this.worker.postMessage(command);
		}
		async search(request) {
			if (request.signal.aborted) throw abortError();
			assertAnalysisAllowed();
			const collector = new LineCollector();
			const stop = () => this.send("stop");
			request.signal.addEventListener("abort", stop, { once: true });
			try {
				const moves = request.movesUci.length ? ` moves ${request.movesUci.join(" ")}` : "";
				this.send(`position fen ${request.initialFen}${moves}`);
				this.send(`go depth ${request.depth} movetime ${request.movetimeMs}`);
				await this.waitFor((line) => {
					const info = parseInfoLine(line);
					if (info) collector.add(info);
					return line.startsWith("bestmove");
				}, request.movetimeMs + STOP_GRACE_MS);
			} finally {
				request.signal.removeEventListener("abort", stop);
			}
			if (request.signal.aborted) throw abortError();
			const lines = collector.result();
			if (lines.length === 0) throw new Error("Движок не вернул оценку позиции.");
			return lines;
		}
		async waitFor(done, timeoutMs) {
			let timer;
			try {
				await Promise.race([this.failure, new Promise((resolve, reject) => {
					this.onLine = (line) => {
						if (done(line)) resolve();
					};
					timer = setTimeout(() => reject(new Error("Движок не отвечает. Попробуйте запустить разбор ещё раз.")), timeoutMs);
				})]);
			} finally {
				clearTimeout(timer);
				this.onLine = () => {};
			}
		}
	};
	var IDLE = {
		status: "idle",
		game: null,
		moves: [],
		accuracy: null,
		progress: 0,
		error: null
	};
	function engineCount(cores, positions) {
		return Math.max(1, Math.min(6, cores - 1, Math.ceil(positions / 4)));
	}
	var AnalysisSession = class {
		state = IDLE;
		listeners = new Set();
		controller = null;
		subscribe(listener) {
			this.listeners.add(listener);
			return () => this.listeners.delete(listener);
		}
		get running() {
			return this.controller !== null;
		}
		async start(game, profile) {
			this.stop();
			const controller = new AbortController();
			this.controller = controller;
			const { signal } = controller;
			const patch = (change) => {
				if (this.controller === controller) this.patch(change);
			};
			this.patch({
				...IDLE,
				status: "loading",
				game,
				moves: game.moves.map(() => null)
			});
			const engines = [];
			try {
				const files = await loadEngineFiles((progress) => patch({ progress }));
				signal.throwIfAborted();
				const count = engineCount(navigator.hardwareConcurrency || 2, game.moves.length + 1);
				const created = await Promise.allSettled(Array.from({ length: count }, () => StockfishEngine.create(files)));
				for (const item of created) if (item.status === "fulfilled") engines.push(item.value);
				if (engines.length === 0) throw created[0].reason;
				signal.throwIfAborted();
				patch({
					status: "analyzing",
					progress: 0
				});
				const { moves, accuracy } = await analyzeGame(game, engines, {
					profile,
					signal,
					onProgress: (done, total, partial) => patch({
						progress: done / total,
						moves: partial
					})
				});
				patch({
					status: "done",
					progress: 1,
					moves,
					accuracy
				});
			} catch (error) {
				if (signal.aborted) patch({ status: "stopped" });
				else if (error instanceof FairPlayError) patch({
					status: "stopped",
					error: error.message
				});
				else patch({
					status: "error",
					error: error.message
				});
			} finally {
				controller.abort();
				engines.forEach((engine) => engine.dispose());
				if (this.controller === controller) this.controller = null;
			}
		}
		stop(reason = null) {
			const { controller } = this;
			if (!controller) return;
			this.controller = null;
			controller.abort();
			this.patch({
				status: "stopped",
				error: reason
			});
		}
		reset() {
			this.stop();
			this.patch(IDLE);
		}
		patch(change) {
			this.state = {
				...this.state,
				...change
			};
			this.listeners.forEach((listener) => listener());
		}
	};
	var t, r, u, o$1 = Object.is, i = 0, f$1 = [], c = [], e = n, a$1 = e.__r, v = e.diffed, l = e.__c, h = e.unmount;
	function m(n) {
		var u = t++;
		e.__h && e.__h(r, u, i || n), i = 0;
		var o = r.__H || (r.__H = {
			__: [],
			__h: []
		});
		return o.__[u] || (o.__[u] = {});
	}
	function s(n) {
		return i = 1, p(D, n);
	}
	function p(n, t, u) {
		var i, f = m(2);
		return f.t = n, f.__c || (f.__ = [u ? u(t) : D(void 0, t), function(n) {
			var t = (f.__N || f.__)[0], r = f.t(t, n);
			o$1(t, r) || (f.__N = [r, f.__[1]], f.__c.setState({}));
		}], f.__c = r, r.__f || (r.__f = !0, r.shouldComponentUpdate = (i = r.shouldComponentUpdate, function(n, t, r) {
			var u = this.__H;
			if (!u) return !0;
			var f = !1, c = this.props != n;
			if (u.__.some(function(n) {
				n.__N && (f = !0, o$1(n.__[0], n.__N[0]) || (c = !0));
			}), i) {
				var e = i.call(this, n, t, r);
				return f ? e || c : e;
			}
			return !f || c;
		}))), f.__;
	}
	function y(n, t) {
		var u = m(3);
		!e.__s && C(u.__H, t) && (u.__P = !0, u.__ = n, u.u = t, r.__H.__h.push(u));
	}
	function _(n) {
		return i = 5, A(function() {
			return { current: n };
		}, []);
	}
	function A(n, t) {
		var r = m(7);
		return C(r.__H, t) && (r.__ = n(), r.__H = t), r.__;
	}
	function x(n) {
		for (var t, r = [], u = function() {
			try {
				z(t);
			} catch (u) {
				n ? e.__e(u, { __: (t = t.__P) && t.__v }) : (t.__c = function() {
					throw u;
				}, r.push(t));
			}
		}; t = c.shift();) u();
		c = r;
	}
	function O() {
		var n;
		do
			for (x(1); n = f$1.shift();) {
				var t = n.__H;
				if (n.__P && t) try {
					t.__h.some(z), t.__h.some(B), t.__h = [];
				} catch (r) {
					t.__h = [], e.__e(r, n.__v);
				}
			}
		while (c.length);
	}
	e.__k = x, e.__r = function(n) {
		a$1 && a$1(n);
		var u = n.__c, o = u.__H;
		o && (r == u ? u.__h = [] : (o.__h.some(z), o.__h.some(B)), o.__h = [], o.__.some(function(n) {
			n.__N && (n.__ = n.__N), n.u = n.__N = void 0;
		})), r = u, t = 0;
	}, e.diffed = function(n) {
		v && v(n);
		var t = n.__c;
		t && t.__H && (t.__H.__h.length && k(f$1.push(t)), t.__H.__.some(function(n) {
			n.u && (n.__H = n.u);
		})), r = null;
	}, e.__c = function(n, t) {
		t.some(function(n) {
			try {
				n.__h.some(z), n.__h = n.__h.filter(function(n) {
					return !n.__ || B(n);
				});
			} catch (t) {
				n.__h = [function() {
					throw t;
				}];
			}
		}), l && l(n, t);
	}, e.unmount = function(n) {
		h && h(n);
		var t, r, u = n.__c;
		u && u.__H && (u.__H.__.some(function(u) {
			try {
				if (u.__P && u.__c) {
					if (void 0 === r) {
						for (r = n.__; r && (!r.__c || !r.__c.__P);) r = r.__;
						r = r && r.__c;
					}
					u.__P = r, k(c.push(u));
				} else z(u);
			} catch (n) {
				t = n;
			}
		}), u.__H = void 0, t && e.__e(t, u.__v));
	};
	var P = "function" == typeof requestAnimationFrame;
	function g(n) {
		var t = function() {
			clearTimeout(r), P && cancelAnimationFrame(u), setTimeout(n);
		}, r = setTimeout(t, 35), u = P && requestAnimationFrame(t);
	}
	function k(n) {
		1 != n && u == e.requestAnimationFrame || ((u = e.requestAnimationFrame) || g)(O);
	}
	function z(n) {
		var t = n.__c;
		"function" == typeof t && (n.__c = void 0, t());
	}
	function B(n) {
		n.__c = n.__();
	}
	function C(n, t) {
		return !n || n.length != t.length || t.some(function(t, r) {
			return !o$1(t, n[r]);
		});
	}
	function D(n, t) {
		return "function" == typeof t ? t(n) : t;
	}
	var david_default = "data:image/png;base64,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";
	var f = Symbol.for("pv"), o = 0;
	function a(t, e, n$1, u, a, i) {
		e || (e = {});
		var c, l, p = e;
		if ("ref" in p && "function" != typeof t) for (l in p = {}, e) "ref" == l ? c = e[l] : p[l] = e[l];
		var s = {
			type: t,
			props: p,
			key: n$1,
			ref: c,
			__k: null,
			__: null,
			__b: 0,
			__e: null,
			__c: null,
			constructor: f,
			__v: --o,
			__i: -1,
			__u: 0
		};
		return (a || i) && (s.__source = a, s.__self = i), n.vnode && n.vnode(s), s;
	}
	var BADGES = {
		best: {
			labelRu: "Лучший",
			color: "#81b64c"
		},
		excellent: {
			labelRu: "Отличный",
			color: "#81b64c"
		},
		good: {
			labelRu: "Неплохой",
			color: "#77915f"
		},
		inaccuracy: {
			labelRu: "Неточность",
			color: "#f7c631"
		},
		mistake: {
			labelRu: "Ошибка",
			color: "#ffa459"
		},
		blunder: {
			labelRu: "Зевок",
			color: "#fa412d"
		}
	};
	var BADGE_ORDER = Object.keys(BADGES);
	function badgeInfo(badge) {
		return BADGES[badge] ?? BADGES.best;
	}
	var PATHS = {
		best: "M10 3.6l1.9 4 4.4.5-3.3 3 .9 4.3-3.9-2.2-3.9 2.2.9-4.3-3.3-3 4.4-.5z",
		excellent: "M5 9h2v6H5zM8 9l2.4-4.8c1 0 1.6.7 1.5 1.7L11.6 8H15c.8 0 1.3.7 1.1 1.4l-1.2 4.6c-.2.6-.7 1-1.3 1H8z",
		good: "M5.2 10.4l1.5-1.5 2.3 2.3 4.5-4.9 1.5 1.4-6 6.5z"
	};
	var GLYPHS = {
		inaccuracy: "?!",
		mistake: "?",
		blunder: "??"
	};
	function BadgeIcon({ badge }) {
		const { labelRu, color } = badgeInfo(badge);
		return a("svg", {
			class: "badge",
			viewBox: "0 0 20 20",
			role: "img",
			"aria-label": labelRu,
			children: [
				a("title", { children: labelRu }),
				a("circle", {
					cx: "10",
					cy: "10",
					r: "10",
					fill: color
				}),
				PATHS[badge] ? a("path", {
					d: PATHS[badge],
					fill: "#fff"
				}) : a("text", {
					x: "10",
					y: "14.5",
					"text-anchor": "middle",
					"font-size": "12.5",
					"font-weight": "800",
					"font-family": "Arial, sans-serif",
					fill: "#fff",
					children: GLYPHS[badge]
				})
			]
		});
	}
	function formatEval(line, mover) {
		const side = mover === "w" ? 1 : -1;
		if (line.mateIn === 0) return mover === "w" ? "1-0" : "0-1";
		if (line.mateIn !== null) {
			const mate = line.mateIn * side;
			return `${mate > 0 ? "+" : "−"}М${Math.abs(mate)}`;
		}
		const pawns = (line.scoreCp ?? 0) * side / 100;
		const text = Math.abs(pawns).toFixed(1).replace(".", ",");
		if (text === "0,0") return text;
		return (pawns > 0 ? "+" : "−") + text;
	}
	function formatClock(seconds) {
		const whole = Math.floor(seconds);
		const minutes = Math.floor(whole / 60);
		const hours = Math.floor(minutes / 60);
		const pad = (value) => String(value).padStart(2, "0");
		const tenths = seconds < 20 ? `,${Math.floor(seconds * 10 + 1e-6) % 10}` : "";
		return hours > 0 ? `${hours}:${pad(minutes % 60)}:${pad(whole % 60)}` : `${minutes}:${pad(whole % 60)}${tenths}`;
	}
	function describeMove(move) {
		if (move.evalAfter.mateIn === 0) return "Мат! Партия завершена.";
		const best = `${move.bestSan} (${formatEval(move.linesBefore[0], move.color)})`;
		const isFirstLine = move.playedUci === move.bestUci;
		switch (move.badge) {
			case "best": return isFirstLine ? "Сильнейший ход: первая линия Stockfish." : `Не уступает первой линии ${best}.`;
			case "excellent": return `Отличный ход. Чуть точнее ${best}.`;
			case "good": return `Неплохой ход, но сильнее ${best}.`;
			case "inaccuracy": return `Неточность. Сильнее было ${best}.`;
			case "mistake": return `Ошибка. Следовало играть ${best}.`;
			default: return `Зевок. Следовало играть ${best}.`;
		}
	}
	function CoachCard({ move, clockSec, message }) {
		return a("section", {
			"aria-label": "Тренер Дэвид",
			children: a("div", {
				class: "coach",
				children: [a("img", {
					src: david_default,
					alt: "Тренер Дэвид"
				}), a("div", {
					class: "bubble",
					"aria-live": "polite",
					children: move ? a($, { children: [
						a("div", {
							class: "bubble-head",
							children: [
								a(BadgeIcon, { badge: move.badge }),
								a("span", { children: [
									Number(move.fenBefore.split(" ")[5]),
									move.color === "w" ? ". " : "… ",
									move.playedSan
								] }),
								a("span", {
									class: "eval",
									children: formatEval(move.evalAfter, move.color)
								})
							]
						}),
						a("p", { children: describeMove(move) }),
						clockSec !== null && a("p", { children: ["Осталось на часах: ", formatClock(clockSec)] })
					] }) : a("p", { children: message })
				})]
			})
		});
	}
	function MoveList({ moves, analysis, selectedPly, onSelect }) {
		const selected = _(null);
		y(() => {
			selected.current?.scrollIntoView({ block: "nearest" });
		}, [selectedPly]);
		return a("div", {
			class: "moves card",
			role: "group",
			"aria-label": "Ходы партии",
			children: moves.flatMap((move, i) => {
				const result = analysis[i];
				const isSelected = move.ply === selectedPly;
				const button = a("button", {
					type: "button",
					class: "move",
					"aria-pressed": isSelected,
					ref: isSelected ? selected : void 0,
					onClick: () => onSelect(move.ply),
					children: [
						result && a(BadgeIcon, { badge: result.badge }),
						a("span", { children: move.san }),
						result && a("span", {
							class: "score",
							children: formatEval(result.evalAfter, move.color)
						})
					]
				}, move.ply);
				const number = a("span", {
					class: "number",
					children: [move.fenBefore.split(" ")[5], "."]
				}, `n${move.ply}`);
				if (move.color === "w") return [number, button];
				return i === 0 ? [
					number,
					a("span", { children: "…" }, "gap"),
					button
				] : [button];
			})
		});
	}
	var player = ({ name, rating }) => rating ? `${name} (${rating})` : name;
	var percent = (value) => value === null || value === void 0 ? "—" : `${Math.round(value)}%`;
	function Summary({ game, moves, accuracy }) {
		const count = (color, badge) => moves.filter((move) => move?.color === color && move.badge === badge).length;
		return a("section", {
			class: "card",
			"aria-label": "Сводка партии",
			children: a("table", {
				class: "summary",
				children: [a("thead", { children: a("tr", { children: [
					a("td", { children: game.result === "*" ? "" : game.result.replaceAll("1/2", "½") }),
					a("th", {
						scope: "col",
						children: player(game.white)
					}),
					a("th", {
						scope: "col",
						children: player(game.black)
					})
				] }) }), a("tbody", { children: [a("tr", {
					class: "accuracy",
					children: [
						a("th", {
							scope: "row",
							children: "Точность"
						}),
						a("td", { children: percent(accuracy?.white) }),
						a("td", { children: percent(accuracy?.black) })
					]
				}), BADGE_ORDER.map((badge) => a("tr", { children: [
					a("th", {
						scope: "row",
						children: a("span", {
							class: "label",
							children: [a(BadgeIcon, { badge }), badgeInfo(badge).labelRu]
						})
					}),
					a("td", { children: count("w", badge) }),
					a("td", { children: count("b", badge) })
				] }, badge))] })]
			})
		});
	}
	function LauncherButton({ onOpen }) {
		return a("button", {
			type: "button",
			class: "launcher",
			onClick: onOpen,
			children: [a("img", {
				src: david_default,
				alt: ""
			}), "Pro-разбор (Дэвид)"]
		});
	}
	function ManualPgn({ onSubmit }) {
		const [pgn, setPgn] = s("");
		const [error, setError] = s(null);
		return a("form", {
			class: `manual card${error ? " error" : ""}`,
			onSubmit: (event) => {
				event.preventDefault();
				setError(onSubmit(pgn));
			},
			children: [
				a("label", {
					for: "cpc-pgn",
					children: "Вставьте PGN партии"
				}),
				a("textarea", {
					id: "cpc-pgn",
					value: pgn,
					spellcheck: false,
					placeholder: "1. e4 e5 2. Nf3 Nc6 …",
					onInput: (event) => setPgn(event.currentTarget.value)
				}),
				error && a("p", {
					role: "alert",
					children: error
				}),
				a("button", {
					type: "submit",
					class: "button primary",
					children: "Разобрать PGN"
				})
			]
		});
	}
	function coachMessage(state, verdict) {
		if (!verdict.allowed) return verdict.messageRu;
		switch (state.status) {
			case "loading": return "Готовлю движок. При первом запуске он скачивается, дальше берётся из памяти браузера.";
			case "analyzing": return "Проверяю партию ход за ходом. Готовые ходы уже можно открывать.";
			case "done": return "Разбор готов. Выберите ход в списке или листайте стрелками ← и →.";
			case "stopped": return "Разбор остановлен. Посчитанные ходы остались в списке.";
			case "error": return "Разбор не удался. Причина указана ниже.";
			default: return "Вставьте PGN, и я разберу партию.";
		}
	}
	function ShadowPanel({ session, verdict, capture, onClose }) {
		const [state, setState] = s(session.state);
		const [profile, setProfile] = s(() => {
			const saved = readSetting("depthProfile", "standard");
			return saved in PROFILES ? saved : "standard";
		});
		const [selectedPly, setSelectedPly] = s(null);
		const [manual, setManual] = s(false);
		const [captureError, setCaptureError] = s(null);
		const panel = _(null);
		y(() => session.subscribe(() => setState(session.state)), [session]);
		const analyse = (game) => {
			setSelectedPly(null);
			setManual(false);
			setCaptureError(null);
			session.start(game, profile);
		};
		const analysePage = () => {
			try {
				const game = capture();
				if (game) return analyse(game);
				setCaptureError("Не удалось прочитать партию со страницы. Вставьте её PGN.");
			} catch (error) {
				setCaptureError(error.message);
			}
			setManual(true);
		};
		y(() => {
			panel.current?.focus();
		}, []);
		y(() => {
			if (verdict.allowed && state.status === "idle" && !manual) analysePage();
		}, [
			verdict.allowed,
			state.status,
			manual
		]);
		const { game } = state;
		const busy = state.status === "loading" || state.status === "analyzing";
		const index = selectedPly === null ? -1 : selectedPly - 1;
		const selected = state.moves[index] ?? null;
		const onKeyDown = (event) => {
			const target = event.target;
			if (!game || target.matches("textarea, select")) return;
			const last = game.moves.length;
			const current = selectedPly ?? 0;
			const next = {
				ArrowLeft: Math.max(1, current - 1),
				ArrowRight: Math.min(last, current + 1),
				ArrowUp: 1,
				ArrowDown: last
			}[event.key];
			if (next === void 0) return;
			event.preventDefault();
			setSelectedPly(next);
		};
		return a("div", {
			class: "panel",
			role: "dialog",
			"aria-label": "Pro-разбор партии",
			tabIndex: -1,
			ref: panel,
			onKeyDown,
			children: [
				a("header", {
					class: "header",
					children: [
						a("h2", { children: "Pro-разбор" }),
						a("select", {
							"aria-label": "Глубина анализа",
							value: profile,
							onChange: (event) => {
								const value = event.currentTarget.value;
								setProfile(value);
								writeSetting("depthProfile", value);
							},
							children: Object.entries(PROFILES).map(([id, { labelRu, depth }]) => a("option", {
								value: id,
								children: [
									labelRu,
									" (",
									depth,
									")"
								]
							}, id))
						}),
						a("button", {
							type: "button",
							class: "icon-button",
							"aria-label": "Закрыть",
							onClick: onClose,
							children: "×"
						})
					]
				}),
				a(CoachCard, {
					move: selected,
					clockSec: game?.moves[index]?.clockSec ?? null,
					message: coachMessage(state, verdict)
				}),
				a("div", {
					class: "row",
					children: [a("button", {
						type: "button",
						class: "button",
						disabled: true,
						title: "Появится на этапе 3",
						children: "⭐ Лучший ход"
					}), a("button", {
						type: "button",
						class: "button",
						disabled: true,
						title: "Появится на этапе 3",
						children: "💡 Пояснить ход"
					})]
				}),
				a("div", {
					class: "scroll",
					children: [
						busy && a("section", {
							class: "card",
							children: [
								a("span", { children: [
									state.status === "loading" ? "Загрузка Stockfish 19" : "Анализ партии",
									":",
									" ",
									Math.round(state.progress * 100),
									"%"
								] }),
								a("div", {
									class: "progress",
									role: "progressbar",
									"aria-label": "Ход анализа",
									"aria-valuemin": 0,
									"aria-valuemax": 100,
									"aria-valuenow": Math.round(state.progress * 100),
									children: a("div", { style: { width: `${state.progress * 100}%` } })
								}),
								a("button", {
									type: "button",
									class: "button",
									onClick: () => session.stop(),
									children: "Остановить"
								})
							]
						}),
						(state.error ?? captureError) && a("section", {
							class: "card error",
							role: "alert",
							children: a("p", { children: state.error ?? captureError })
						}),
						verdict.allowed && !busy && a("div", {
							class: "row",
							children: [
								game && a("button", {
									type: "button",
									class: "button",
									onClick: () => analyse(game),
									children: "Пересчитать"
								}),
								a("button", {
									type: "button",
									class: "button",
									onClick: analysePage,
									children: "Партия со страницы"
								}),
								!manual && a("button", {
									type: "button",
									class: "button",
									onClick: () => setManual(true),
									children: "Вставить PGN"
								})
							]
						}),
						verdict.allowed && !busy && manual && a(ManualPgn, { onSubmit: (pgn) => {
							try {
								analyse(gameFromPgn(pgn));
								return null;
							} catch (error) {
								return error.message;
							}
						} }),
						a("section", {
							class: "card pro-stub",
							children: [a("h3", { children: "Pro-метрики" }), a("p", { children: "«Нашли бы», острота и рейтинг* появятся на этапе\xA02." })]
						}),
						game && a($, { children: [a(Summary, {
							game,
							moves: state.moves,
							accuracy: state.accuracy
						}), a(MoveList, {
							moves: game.moves,
							analysis: state.moves,
							selectedPly,
							onSelect: setSelectedPly
						})] })
					]
				})
			]
		});
	}
	var styles_default = ":host{all:initial}*{box-sizing:border-box}.panel,.launcher{--bg:#262421;--card:#312e2b;--line:#3f3c38;--text:#f1efec;--muted:#b3aea7;--accent:#81b64c;--pro:#a855f7;color:var(--text);font:14px/1.45 Segoe UI,system-ui,-apple-system,sans-serif}button,select,textarea{font:inherit;color:inherit}button{cursor:pointer}button:disabled{cursor:default}:focus-visible{outline:2px solid var(--accent);outline-offset:2px}.launcher{color:#fff;text-align:left;background:#45753c;border:0;border-radius:8px;align-items:center;gap:10px;width:100%;padding:8px 14px;font-size:16px;font-weight:700;display:flex}.launcher:hover{background:#518746}.launcher img{width:36px;height:36px}.panel{z-index:2147483000;background:var(--bg);border-left:1px solid var(--line);flex-direction:column;gap:12px;width:min(420px,100vw);padding:12px;display:flex;position:fixed;top:0;bottom:0;right:0}.scroll{flex-direction:column;flex:1;gap:12px;min-height:0;margin-right:-12px;padding-right:12px;display:flex;overflow-y:auto}.scroll>*{flex:none}.panel:focus{outline:none}.header{align-items:center;gap:8px;display:flex}.header h2{flex:1;margin:0;font-size:17px}.header select,.icon-button,.button{border:1px solid var(--line);background:var(--card);border-radius:6px;min-height:34px}.header select{padding:0 6px}.icon-button{width:34px;font-size:18px;line-height:1}.button{padding:6px 12px;font-weight:600}.button:not(:disabled):hover,.icon-button:hover{border-color:var(--muted)}.button:disabled{color:var(--muted);border-style:dashed}.button.primary{color:#fff;background:#45753c;border-color:#45753c}.row{gap:8px;display:flex}.row>.button{flex:1}.coach{align-items:flex-end;gap:12px;display:flex}.coach img{flex:none;width:84px;height:84px}.bubble{color:#2b2926;background:#fff;border-radius:10px;flex:1;min-height:84px;padding:10px 12px;position:relative}.bubble:before{content:\"\";border:8px solid #0000;border-left:0;border-right-color:#fff;position:absolute;bottom:22px;left:-8px}.bubble p{margin:0}.bubble-head{align-items:center;gap:8px;margin-bottom:4px;font-weight:700;display:flex}.eval{color:#fff;font-variant-numeric:tabular-nums;background:#2b2926;border-radius:4px;margin-left:auto;padding:1px 8px}.card{border:1px solid var(--line);background:var(--card);border-radius:8px;padding:10px 12px}.pro-stub h3{color:#c084fc;margin:0 0 4px;font-size:14px}.muted,.pro-stub p{color:var(--muted);margin:0}.progress{background:var(--bg);border-radius:4px;height:8px;margin:8px 0;overflow:hidden}.progress>div{background:var(--accent);height:100%;transition:width .2s}.error{border-color:#fa412d}.error p{margin:0}.manual{gap:8px;display:grid}.manual textarea{border:1px solid var(--line);background:var(--bg);resize:vertical;border-radius:6px;width:100%;min-height:110px;padding:8px}table.summary{border-collapse:collapse;font-variant-numeric:tabular-nums;width:100%}.summary th,.summary td{text-align:center;padding:3px 4px;font-weight:600}.summary thead th{overflow-wrap:anywhere;width:36%}.summary tbody th{text-align:left;width:28%;font-weight:400}.summary .label{align-items:center;gap:8px;display:flex}.summary .accuracy td{font-size:20px;font-weight:700}.moves{grid-template-columns:36px 1fr 1fr;gap:2px 4px;margin:0;display:grid}.moves .number{color:var(--muted);align-self:center}.move{text-align:left;background:0 0;border:0;border-radius:4px;align-items:center;gap:6px;min-height:30px;padding:2px 6px;font-weight:600;display:flex}.move:hover{background:#3d3a36}.move[aria-pressed=true]{background:#4b4843}.move .score{color:var(--muted);font-variant-numeric:tabular-nums;margin-left:auto;font-size:12px;font-weight:400}.badge{flex:none;width:20px;height:20px}";
	var POLL_MS = 1e3;
	function createShadowHost() {
		const host = document.createElement("div");
		const root = host.attachShadow({ mode: "open" });
		const sheet = new CSSStyleSheet();
		sheet.replaceSync(styles_default);
		root.adoptedStyleSheets = [sheet];
		for (const type of [
			"keydown",
			"keyup",
			"keypress"
		]) host.addEventListener(type, (event) => event.stopPropagation());
		return {
			host,
			root
		};
	}
	var session = new AnalysisSession();
	var launcher = createShadowHost();
	var panel = createShadowHost();
	panel.host.id = "chess-pro-coach-panel";
	var isOpen = false;
	var verdict = getVerdict();
	var pageKey = "";
	function currentPageKey() {
		const page = parsePage(location.pathname);
		return page.game ? page.game.id : page.kind;
	}
	function renderPanel() {
		J(isOpen ? a(ShadowPanel, {
			session,
			verdict,
			capture: captureGame,
			onClose: close
		}, pageKey) : null, panel.root);
	}
	function open() {
		isOpen = true;
		document.body.append(panel.host);
		update();
	}
	function close() {
		isOpen = false;
		session.stop();
		renderPanel();
		panel.host.remove();
	}
	function update() {
		verdict = pollFairPlay();
		if (!verdict.allowed && session.running) session.stop(verdict.messageRu);
		const key = currentPageKey();
		if (key !== pageKey) {
			pageKey = key;
			session.reset();
		}
		mountLauncher(launcher.host, verdict.allowed && !isOpen);
		if (isOpen) {
			if (!panel.host.isConnected) document.body.append(panel.host);
			renderPanel();
		}
	}
	J(a(LauncherButton, { onOpen: open }), launcher.root);
	update();
	session.subscribe(() => {
		if (session.state.status === "stopped") update();
	});
	setInterval(update, POLL_MS);
	window.addEventListener("pagehide", releaseActiveMark);
})();
