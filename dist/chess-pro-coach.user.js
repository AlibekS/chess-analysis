// ==UserScript==
// @name         Chess Pro Coach (SF19 + Maia + David RU)
// @namespace    https://github.com/AlibekS/chess-analysis
// @version      1.0.1
// @description  Личный Pro-анализатор шахматных партий: Stockfish 19, Maia и тренер Дэвид на русском
// @downloadURL  https://raw.githubusercontent.com/AlibekS/chess-analysis/main/dist/chess-pro-coach.user.js
// @updateURL    https://raw.githubusercontent.com/AlibekS/chess-analysis/main/dist/chess-pro-coach.user.js
// @match        https://www.chess.com/*
// @match        https://alibeks.github.io/chess-analysis/*
// @connect      github.com
// @connect      githubusercontent.com
// @connect      raw.githubusercontent.com
// @connect      cdn.jsdelivr.net
// @connect      explorer.lichess.org
// @connect      chesscomfiles.com
// @connect      chess.com
// @connect      api.chess.com
// @connect      api.anthropic.com
// @connect      generativelanguage.googleapis.com
// @connect      localhost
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
	var clockComment = (seconds) => {
		const pad = (value) => String(value).padStart(2, "0");
		const tenths = Math.round(seconds * 10);
		const whole = Math.floor(tenths / 10);
		return `[%clk ${`${Math.floor(whole / 3600)}:${pad(Math.floor(whole / 60) % 60)}:${pad(whole % 60)}`}${tenths % 10 ? `.${tenths % 10}` : ""}]`;
	};
	function parseDate(headers) {
		const match = (headers.UTCDate ?? headers.Date ?? "").match(/^(\d{4})[.-](\d{2})[.-](\d{2})$/);
		return match ? `${match[1]}-${match[2]}-${match[3]}` : null;
	}
	function assertStandardChess(variant) {
		if (variant && !/^(standard|chess|from position)$/i.test(variant.trim())) throw new UnsupportedVariantError(`Вариант «${variant}» не поддерживается: анализируются только классические шахматы.`);
	}
	function toRecord(chess, source) {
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
			clockSec: parseClock(comments.get(move.after))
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
			date: parseDate(headers),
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
		return toRecord(chess, source);
	}
	function completeHeaders(game, headers) {
		const chess = new Chess();
		chess.loadPgn(game.pgn);
		const known = chess.getHeaders();
		for (const [key, value] of Object.entries(headers)) if ((!known[key] || known[key] === "?" || known[key] === "*") && value !== null && value !== "") chess.setHeader(key, String(value));
		return toRecord(chess, game.source);
	}
	var UCI = /^([a-h][1-8])([a-h][1-8])([qrbn])?$/;
	function gameFromMoves({ source, moves, headers, clocksSec }) {
		assertStandardChess(headers.Variant ? String(headers.Variant) : void 0);
		const fen = headers.FEN ? String(headers.FEN) : DEFAULT_POSITION;
		let chess;
		try {
			chess = new Chess(fen);
			moves.forEach((move, i) => {
				const uci = move.match(UCI);
				chess.move(uci ? {
					from: uci[1],
					to: uci[2],
					promotion: uci[3]
				} : move);
				const clock = clocksSec?.[i];
				if (clock !== null && clock !== void 0) chess.setComment(clockComment(clock));
			});
		} catch {
			throw new GameParseError("Список ходов на странице прочитан не полностью.");
		}
		for (const [key, value] of Object.entries(headers)) if (value !== null && value !== void 0 && value !== "" && key !== "FEN" && key !== "SetUp") chess.setHeader(key, String(value));
		return toRecord(chess, source);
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
	async function requestJson(url, options = {}) {
		const { body, timeoutMs = 1e4 } = options;
		const method = body === void 0 ? "GET" : "POST";
		const headers = {
			...options.headers,
			...body !== void 0 && { "Content-Type": "application/json" }
		};
		const data = body === void 0 ? void 0 : JSON.stringify(body);
		if (typeof GM_xmlhttpRequest === "undefined") {
			const response = await fetch(url, {
				method,
				headers,
				signal: AbortSignal.timeout(timeoutMs),
				...data !== void 0 && { body: data }
			});
			return {
				status: response.status,
				data: await response.json().catch(() => null)
			};
		}
		const request = GM_xmlhttpRequest;
		return new Promise((resolve, reject) => {
			request({
				method,
				url,
				headers,
				...data !== void 0 && { data },
				responseType: "json",
				timeout: timeoutMs,
				onload: ({ status, response }) => resolve({
					status,
					data: response
				}),
				onerror: () => reject(new Error("сеть недоступна")),
				ontimeout: () => reject(new Error("истекло время ожидания"))
			});
		});
	}
	var hasSharedStorage = () => typeof GM_getValue !== "undefined" && typeof GM_setValue !== "undefined";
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
		const game = path.match(/^\/game\/(?:(live|daily)\/)?(\d+)(?:\/|$)/) ?? path.match(/^\/(live|daily)\/game\/(\d+)(?:\/|$)/);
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
		return toLatinSan(parts.join("").replace(/\s+/g, ""));
	}
	var RU_PIECES = {
		Кр: "K",
		Ф: "Q",
		Л: "R",
		С: "B",
		К: "N"
	};
	var RU_FILES = {
		а: "a",
		с: "c",
		е: "e",
		х: "x"
	};
	function toLatinSan(text) {
		if (/^[0OО]-[0OО]/.test(text)) return text.replace(/[0О]/g, "O");
		return text.replace(/^(?:Кр|[ФЛСК])/, (piece) => RU_PIECES[piece]).replace(/=?([ФЛСК])(?=[+#]?$)/, (_all, piece) => `=${RU_PIECES[piece]}`).replace(/[асех]/g, (letter) => RU_FILES[letter]);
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
		return completeHeaders(gameFromPgn(pgn, "chesscom-board"), readDomHeaders(document));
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
	function showPlyOnBoard(ply, totalPlies) {
		for (const list of document.querySelectorAll(SELECTORS.moveList)) {
			const nodes = list.querySelectorAll(SELECTORS.moveNode);
			if (nodes.length !== totalPlies || ply < 1) continue;
			const node = nodes[ply - 1];
			const target = node.querySelector(SELECTORS.moveText) ?? node;
			const init = {
				bubbles: true,
				cancelable: true,
				composed: true,
				button: 0
			};
			target.dispatchEvent(new PointerEvent("pointerdown", {
				...init,
				isPrimary: true
			}));
			target.dispatchEvent(new MouseEvent("mousedown", init));
			target.dispatchEvent(new PointerEvent("pointerup", {
				...init,
				isPrimary: true
			}));
			target.dispatchEvent(new MouseEvent("mouseup", init));
			target.dispatchEvent(new MouseEvent("click", init));
			return true;
		}
		return false;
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
		dbPromise ??= openDB("chess-pro-coach", 4, {
			upgrade(database, oldVersion) {
				if (oldVersion < 1) database.createObjectStore("binaries");
				if (oldVersion < 2) database.createObjectStore("explorer");
				if (oldVersion < 3) database.createObjectStore("coaches", { keyPath: "id" });
				if (oldVersion < 4) {
					database.createObjectStore("reviews", { keyPath: "id" }).createIndex("savedAt", "savedAt");
					database.createObjectStore("finds", { keyPath: "id" }).createIndex("gameId", "gameId");
				}
			},
			blocking(_current, _blocked, event) {
				event.target.close();
				dbPromise = null;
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
	async function getExplorer(key) {
		return (await db()).get("explorer", key);
	}
	async function putExplorer(key, value) {
		await (await db()).put("explorer", value, key);
	}
	async function getCoaches() {
		return (await db()).getAll("coaches");
	}
	async function putCoach(coach) {
		await (await db()).put("coaches", coach);
	}
	async function getReview(id) {
		return (await db()).get("reviews", id);
	}
	async function getReviews() {
		return (await (await db()).getAllFromIndex("reviews", "savedAt")).reverse();
	}
	async function putReviews(reviews) {
		const transaction = (await db()).transaction("reviews", "readwrite");
		for (const review of reviews) transaction.store.put(review);
		let extra = await transaction.store.count() - 200;
		let cursor = extra > 0 ? await transaction.store.index("savedAt").openCursor() : null;
		while (cursor && extra > 0) {
			await cursor.delete();
			extra -= 1;
			cursor = await cursor.continue();
		}
		await transaction.done;
	}
	async function getFinds() {
		return (await db()).getAll("finds");
	}
	async function putFinds(finds) {
		const transaction = (await db()).transaction("finds", "readwrite");
		for (const find of finds) transaction.store.put(find);
		await transaction.done;
	}
	async function replaceGameFinds(gameId, finds) {
		const transaction = (await db()).transaction("finds", "readwrite");
		for (const key of await transaction.store.index("gameId").getAllKeys(gameId)) transaction.store.delete(key);
		for (const find of finds) transaction.store.put(find);
		await transaction.done;
	}
	async function deleteFinds(ids) {
		const transaction = (await db()).transaction("finds", "readwrite");
		for (const id of ids) transaction.store.delete(id);
		await transaction.done;
	}
	var NAMES_RU = {
		david: "Дэвид",
		mae: "Мэй",
		dante: "Данте",
		nadia: "Надя",
		danny: "Дэнни",
		anna: "Анна",
		levy: "Леви",
		hikaru: "Хикару",
		magnus: "Магнус",
		vishy: "Виши",
		ben: "Бен",
		robert: "Роберт"
	};
	var LATIN = [
		["shch", "щ"],
		["sch", "ш"],
		["sh", "ш"],
		["ch", "ч"],
		["zh", "ж"],
		["kh", "х"],
		["ph", "ф"],
		["th", "т"],
		["ck", "к"],
		["ya", "я"],
		["yu", "ю"],
		["ee", "и"],
		["oo", "у"],
		["a", "а"],
		["b", "б"],
		["c", "к"],
		["d", "д"],
		["e", "е"],
		["f", "ф"],
		["g", "г"],
		["h", "х"],
		["i", "и"],
		["j", "дж"],
		["k", "к"],
		["l", "л"],
		["m", "м"],
		["n", "н"],
		["o", "о"],
		["p", "п"],
		["q", "к"],
		["r", "р"],
		["s", "с"],
		["t", "т"],
		["u", "у"],
		["v", "в"],
		["w", "в"],
		["x", "кс"],
		["y", "и"],
		["z", "з"]
	];
	function coachNameRu(name) {
		const lower = name.toLowerCase();
		if (NAMES_RU[lower]) return NAMES_RU[lower];
		let rest = lower;
		let result = "";
		while (rest) {
			const pair = LATIN.find(([latin]) => rest.startsWith(latin));
			result += pair ? pair[1] : rest[0];
			rest = rest.slice(pair ? pair[0].length : 1);
		}
		return result.charAt(0).toUpperCase() + result.slice(1);
	}
	var IMAGE = /\.(?:png|webp|jpe?g)(?:[?#]|$)/i;
	var NAME = /^[A-Z][a-z]{1,14}$/;
	var MAX_BYTES = 15e5;
	var isChessComImage = (url) => {
		try {
			const { protocol, hostname } = new URL(url);
			return protocol === "https:" && /(^|\.)(chess\.com|chesscomfiles\.com)$/.test(hostname);
		} catch {
			return false;
		}
	};
	var cleanName = (text) => {
		const name = (text ?? "").replace(/\bcoach\b/gi, "").trim();
		return NAME.test(name) ? name : null;
	};
	function coachesFromDom(doc) {
		const found = [];
		for (const image of doc.querySelectorAll("[class*=\"coach\" i] img, img[class*=\"coach\" i]")) {
			const holder = image.closest("button, label, li, [role=\"option\"], [class*=\"item\" i]");
			const name = cleanName(image.alt) ?? cleanName(holder?.textContent);
			if (name && IMAGE.test(image.src) && isChessComImage(image.src)) found.push({
				name,
				url: image.src
			});
		}
		return found;
	}
	function coachesFromJson(data, depth = 0) {
		if (depth > 6 || data === null || typeof data !== "object") return [];
		if (Array.isArray(data)) return data.flatMap((item) => coachesFromJson(item, depth + 1));
		const record = data;
		const strings = Object.entries(record).filter((entry) => typeof entry[1] === "string");
		const name = cleanName(strings.find(([key]) => /^(name|displayName|firstName|title)$/.test(key))?.[1]);
		const url = strings.find(([, value]) => IMAGE.test(value) && isChessComImage(value))?.[1];
		return [...name && url ? [{
			name,
			url
		}] : [], ...Object.values(record).flatMap((value) => coachesFromJson(value, depth + 1))];
	}
	var seenResources = new Set();
	async function coachesFromNetwork() {
		const urls = performance.getEntriesByType("resource").map((entry) => entry.name).filter((url) => /coach/i.test(url) && !IMAGE.test(url) && !/\.(?:svg|js|css|woff2?|mp3|json\.map)(?:[?#]|$)/i.test(url)).filter((url) => url.startsWith(location.origin) && !seenResources.has(url)).slice(0, 3);
		return (await Promise.all(urls.map(async (url) => {
			seenResources.add(url);
			try {
				const response = await fetch(url, { credentials: "same-origin" });
				return response.ok ? coachesFromJson(await response.json()) : [];
			} catch {
				return [];
			}
		}))).flat();
	}
	var SIGNATURES = [
		["image/png", [
			137,
			80,
			78,
			71
		]],
		["image/jpeg", [
			255,
			216,
			255
		]],
		["image/webp", [
			82,
			73,
			70,
			70
		]]
	];
	function toDataUrl(data) {
		const bytes = new Uint8Array(data);
		const type = SIGNATURES.find(([, signature]) => signature.every((byte, i) => bytes[i] === byte))?.[0];
		if (!type || bytes.length > MAX_BYTES) return null;
		let binary = "";
		for (let i = 0; i < bytes.length; i += 32768) binary += String.fromCharCode(...bytes.subarray(i, i + 32768));
		return `data:${type};base64,${btoa(binary)}`;
	}
	var failed = new Set();
	var running = false;
	async function harvestCoaches() {
		if (running) return false;
		running = true;
		try {
			const images = [...coachesFromDom(document), ...await coachesFromNetwork()];
			if (images.length === 0) return false;
			const known = new Map((await getCoaches()).map((coach) => [coach.id, coach]));
			let changed = false;
			for (const { name, url } of images) {
				const id = name.toLowerCase();
				if (known.get(id)?.url === url || failed.has(url)) continue;
				const avatarDataUrl = await downloadBinary(url).then(toDataUrl).catch(() => null);
				if (!avatarDataUrl) {
					failed.add(url);
					continue;
				}
				const coach = {
					id,
					nameRu: coachNameRu(name),
					avatarDataUrl,
					url
				};
				await putCoach(coach);
				known.set(id, coach);
				changed = true;
			}
			return changed;
		} catch {
			return false;
		} finally {
			running = false;
		}
	}
	var VALUE = {
		p: 1,
		n: 3,
		b: 3,
		r: 5,
		q: 9,
		k: 100
	};
	var opposite$1 = (color) => color === "w" ? "b" : "w";
	var fileOf = (square) => square.charCodeAt(0) - 97;
	var rankOf = (square) => Number(square[1]);
	var relativeRank = (square, color) => color === "w" ? rankOf(square) : 9 - rankOf(square);
	var squareAt = (file, rank) => file >= 0 && file < 8 && rank >= 1 && rank <= 8 ? "abcdefgh"[file] + rank : null;
	var distance = (a, b) => Math.max(Math.abs(fileOf(a) - fileOf(b)), Math.abs(rankOf(a) - rankOf(b)));
	var STRAIGHT = [
		[1, 0],
		[-1, 0],
		[0, 1],
		[0, -1]
	];
	var DIAGONAL = [
		[1, 1],
		[1, -1],
		[-1, 1],
		[-1, -1]
	];
	var KNIGHT = [
		[1, 2],
		[2, 1],
		[2, -1],
		[1, -2],
		[-1, -2],
		[-2, -1],
		[-2, 1],
		[-1, 2]
	];
	var SLIDES = {
		b: DIAGONAL,
		r: STRAIGHT,
		q: [...STRAIGHT, ...DIAGONAL]
	};
	var Board = class Board {
		cells;
		constructor(cells) {
			this.cells = cells;
		}
		static fromFen(fen) {
			const cells = new Map();
			fen.split(" ")[0].split("/").forEach((row, index) => {
				let file = 0;
				for (const symbol of row) {
					if (/\d/.test(symbol)) {
						file += Number(symbol);
						continue;
					}
					const type = symbol.toLowerCase();
					cells.set(squareAt(file, 8 - index), {
						type,
						color: symbol === type ? "b" : "w"
					});
					file += 1;
				}
			});
			return new Board(cells);
		}
		get(square) {
			return this.cells.get(square);
		}
		pieces(color, type) {
			return [...this.cells].filter(([, piece]) => piece.color === color && (!type || piece.type === type)).map(([square, piece]) => ({
				type: piece.type,
				square
			}));
		}
		king(color) {
			return this.pieces(color, "k")[0].square;
		}
		attacks(square) {
			const piece = this.cells.get(square);
			if (!piece) return [];
			const file = fileOf(square);
			const rank = rankOf(square);
			const step = (directions) => directions.map(([df, dr]) => squareAt(file + df, rank + dr)).filter((s) => s !== null);
			if (piece.type === "n") return step(KNIGHT);
			if (piece.type === "k") return step([...STRAIGHT, ...DIAGONAL]);
			if (piece.type === "p") {
				const forward = piece.color === "w" ? 1 : -1;
				return step([[1, forward], [-1, forward]]);
			}
			return SLIDES[piece.type].flatMap((direction) => {
				const ray = [];
				for (const target of this.ray(square, direction)) {
					ray.push(target);
					if (this.cells.has(target)) break;
				}
				return ray;
			});
		}
		attackers(square, color) {
			return this.pieces(color).filter((piece) => this.attacks(piece.square).includes(square));
		}
		inCheck(color) {
			return this.attackers(this.king(color), opposite$1(color)).length > 0;
		}
		move(from, to) {
			const cells = new Map(this.cells);
			cells.set(to, cells.get(from));
			cells.delete(from);
			return new Board(cells);
		}
		exchange(target, by) {
			const victim = this.cells.get(target);
			if (!victim || victim.color === by) return 0;
			const attackers = this.attackers(target, by).sort((a, b) => VALUE[a.type] - VALUE[b.type]);
			for (const attacker of attackers) {
				const next = this.move(attacker.square, target);
				if (next.inCheck(by)) continue;
				return Math.max(0, VALUE[victim.type] - next.exchange(target, opposite$1(by)));
			}
			return 0;
		}
		lines(color) {
			const result = [];
			for (const slider of this.pieces(color)) for (const direction of SLIDES[slider.type] ?? []) {
				const [front, behind] = [...this.ray(slider.square, direction)].filter((square) => this.cells.has(square));
				if (!front || !behind) continue;
				const a = this.cells.get(front);
				const b = this.cells.get(behind);
				if (a.color === color || b.color === color) continue;
				result.push({
					slider,
					front: {
						type: a.type,
						square: front
					},
					behind: {
						type: b.type,
						square: behind
					}
				});
			}
			return result;
		}
		pinned(color) {
			return this.lines(opposite$1(color)).filter((line) => line.behind.type === "k");
		}
		material(color) {
			const sum = (side) => this.pieces(side).reduce((total, p) => total + (p.type === "k" ? 0 : VALUE[p.type]), 0);
			return sum(color) - sum(opposite$1(color));
		}
		isPassed(square, color) {
			return !this.pieces(opposite$1(color), "p").some((pawn) => Math.abs(fileOf(pawn.square) - fileOf(square)) <= 1 && relativeRank(pawn.square, color) > relativeRank(square, color));
		}
		pawnFiles(color) {
			return this.pieces(color, "p").map((pawn) => fileOf(pawn.square));
		}
		isClear(from, to) {
			const df = fileOf(to) - fileOf(from);
			const dr = rankOf(to) - rankOf(from);
			if (df !== 0 && dr !== 0 && Math.abs(df) !== Math.abs(dr)) return false;
			for (const square of this.ray(from, [Math.sign(df), Math.sign(dr)])) {
				if (square === to) return true;
				if (this.cells.has(square)) return false;
			}
			return false;
		}
		isEndgame() {
			const heavy = (color) => this.pieces(color).filter((p) => p.type !== "k" && p.type !== "p");
			const all = [...heavy("w"), ...heavy("b")];
			const points = all.reduce((sum, p) => sum + VALUE[p.type], 0);
			return all.some((p) => p.type === "q") ? points <= 20 && all.length <= 2 : points <= 26;
		}
		*ray(from, [df, dr]) {
			if (df === 0 && dr === 0) return;
			let file = fileOf(from) + df;
			let rank = rankOf(from) + dr;
			for (let square = squareAt(file, rank); square; square = squareAt(file, rank)) {
				yield square;
				file += df;
				rank += dr;
			}
		}
	};
	function evalText(line, mover) {
		const side = mover === "w" ? 1 : -1;
		if (line.mateIn === 0) return line.winPct >= 50 === (mover === "w") ? "1-0" : "0-1";
		if (line.mateIn !== null) {
			const mate = line.mateIn * side;
			return `${mate > 0 ? "+" : "−"}М${Math.abs(mate)}`;
		}
		const pawns = (line.scoreCp ?? 0) * side / 100;
		const text = Math.abs(pawns).toFixed(1).replace(".", ",");
		if (text === "0,0") return text;
		return (pawns > 0 ? "+" : "−") + text;
	}
	var SACRIFICE_VALUE = 1;
	var toMove = (move) => /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(move) ? {
		from: move.slice(0, 2),
		to: move.slice(2, 4),
		promotion: move[4]
	} : move;
	function findSacrifice({ fenBefore, fenAfter, line }) {
		const chess = new Chess(fenAfter);
		const foe = chess.turn();
		const me = opposite$1(foe);
		const board = Board.fromFen(fenAfter);
		const before = Board.fromFen(fenBefore).material(me);
		const gained = board.material(me) - before;
		let offer = null;
		for (const reply of chess.moves({ verbose: true })) {
			if (!reply.captured || reply.captured === "p") continue;
			const net = board.exchange(reply.to, foe) - gained;
			if (net >= SACRIFICE_VALUE && net > (offer?.net ?? 0)) offer = {
				piece: {
					type: reply.captured,
					square: reply.to
				},
				net
			};
		}
		if (!offer) return null;
		try {
			for (let i = 0; i < 6; i += 2) {
				const reply = line[i];
				const answer = line[i + 1];
				if (!reply || !answer) return offer;
				const taken = chess.move(toMove(reply));
				const isAccepted = taken.captured && (taken.to === offer.piece.square || VALUE[taken.captured] >= 3);
				if (i === 0 && !isAccepted) return offer;
				chess.move(toMove(answer));
				if (chess.isCheckmate()) return offer;
				if (Board.fromFen(chess.fen()).material(me) - before > -1) return null;
				if (!chess.isCheck()) return offer;
			}
		} catch {}
		return offer;
	}
	function isTrueSacrifice(move) {
		return findSacrifice({
			...move,
			line: move.evalAfter.pvSan
		}) !== null;
	}
	var HOME_MINORS = {
		w: {
			b1: "n",
			g1: "n",
			c1: "b",
			f1: "b"
		},
		b: {
			b8: "n",
			g8: "n",
			c8: "b",
			f8: "b"
		}
	};
	var CENTER = [
		"d4",
		"e4",
		"d5",
		"e5"
	];
	var LONG_DIAGONALS = [[
		"a1",
		"b2",
		"c3",
		"d4",
		"e5",
		"f6",
		"g7",
		"h8"
	], [
		"h1",
		"g2",
		"f3",
		"e4",
		"d5",
		"c6",
		"b7",
		"a8"
	]];
	var FORK_CODE = {
		n: "fork_knight",
		b: "fork_bishop",
		r: "fork_rook",
		q: "fork_queen",
		p: "fork_pawn",
		k: "fork_king"
	};
	var parseUci = (uci) => ({
		from: uci.slice(0, 2),
		to: uci.slice(2, 4),
		promotion: uci[4]
	});
	function passMove(fen) {
		const parts = fen.split(" ");
		parts[1] = opposite$1(parts[1]);
		parts[3] = "-";
		try {
			const chess = new Chess(parts.join(" "));
			const waiting = opposite$1(chess.turn());
			return Board.fromFen(fen).inCheck(waiting) ? null : chess;
		} catch {
			return null;
		}
	}
	var hasMateInOne = (chess) => chess !== null && chess.moves().some((san) => san.endsWith("#"));
	var has = (list, square) => list.some((piece) => piece.square === square);
	var Detector = class {
		move;
		context;
		found = [];
		me;
		foe;
		before;
		after;
		chessAfter;
		piece;
		isSafe;
		inOpening;
		givesCheck;
		constructor(move, context) {
			this.move = move;
			this.context = context;
			this.me = move.color;
			this.foe = opposite$1(move.color);
			this.before = Board.fromFen(move.before);
			this.after = Board.fromFen(move.after);
			this.chessAfter = new Chess(move.after);
			this.piece = {
				type: move.promotion ?? move.piece,
				square: move.to
			};
			this.isSafe = this.after.exchange(move.to, this.foe) === 0;
			this.inOpening = (context.ply ?? 99) <= 24;
			this.givesCheck = this.chessAfter.isCheck();
		}
		run() {
			if (this.endings()) return this.found;
			this.checks();
			this.captures();
			this.promotions();
			this.doubleAttacks();
			this.lineTactics();
			this.threats();
			this.combinations();
			this.defence();
			this.king();
			this.development();
			this.activity();
			this.pawns();
			this.blunders();
			return this.found;
		}
		add(code, piece, targets) {
			this.found.push({
				code,
				...piece && { piece },
				...targets && { targets }
			});
		}
		foePieces(...types) {
			return this.after.pieces(this.foe).filter((p) => types.length === 0 || types.includes(p.type));
		}
		endings() {
			if (this.chessAfter.isCheckmate()) {
				const king = this.after.king(this.foe);
				const checkers = this.after.attackers(king, this.me);
				const around = this.after.attacks(king);
				const [checker] = checkers;
				if (relativeRank(king, this.foe) === 1 && checker && (checker.type === "r" || checker.type === "q") && rankOf(checker.square) === rankOf(king) && around.filter((square) => relativeRank(square, this.foe) === 2).every((square) => this.after.get(square)?.color === this.foe)) this.add("back_rank_mate", checker);
				else if (checker?.type === "n" && around.every((square) => this.after.get(square)?.color === this.foe)) this.add("smothered_mate", checker);
				else if (checker?.type === "p") this.add("pawn_mate", checker);
				else if (checker?.type === "q" && distance(checker.square, king) === 1) this.add("supported_queen_mate", checker);
				else this.add("checkmate", checker);
				return true;
			}
			if (this.chessAfter.isStalemate()) this.add("stalemate");
			else if (this.chessAfter.isInsufficientMaterial()) this.add("dead_draw");
			if (this.context.isRepetition) this.add("repetition");
			return this.chessAfter.isStalemate();
		}
		checks() {
			if (!this.givesCheck) return;
			const checkers = this.after.attackers(this.after.king(this.foe), this.me);
			if (checkers.length > 1) this.add("double_check");
			else if (checkers[0].square !== this.move.to && !this.move.isKingsideCastle() && !this.move.isQueensideCastle()) this.add("discovered_check", checkers[0]);
			else this.add("check", this.piece);
		}
		captures() {
			const { captured, to, from, piece } = this.move;
			if (!captured) return;
			const victim = {
				type: captured,
				square: to
			};
			if (this.move.isEnPassant()) this.add("en_passant");
			const isRecapture = this.context.previous?.captured && this.context.previous.to === to;
			if (isRecapture) this.add("recapture", victim);
			const answer = this.after.exchange(to, this.foe);
			const recapturable = this.after.attackers(to, this.foe).length > 0;
			const profit = VALUE[captured] - answer;
			const { lost } = this.context.previous ?? {};
			const isGain = isRecapture ? lost !== void 0 && profit - VALUE[lost] >= 2 : profit > 0;
			if (isGain) {
				if (answer === 0) this.add(captured === "p" ? "wins_free_pawn" : "wins_free_piece", victim);
				else if (captured === "r" && VALUE[piece] === 3) this.add("wins_exchange", victim);
				else this.add("wins_material", victim);
			}
			if (!isGain && VALUE[captured] === VALUE[piece] && (recapturable || isRecapture) && captured !== "p") {
				this.add(captured === "q" ? "trade_queens" : captured === "r" ? "trade_rooks" : "trade_minors");
				if (this.before.material(this.me) >= 3) this.add("simplifies_ahead");
				const bishops = [...this.after.pieces("w", "b"), ...this.after.pieces("b", "b")];
				const others = [...this.after.pieces("w"), ...this.after.pieces("b")].filter((p) => ![
					"k",
					"p",
					"b"
				].includes(p.type) && p.square !== to);
				const [first, second] = bishops;
				const shade = (p) => (fileOf(p.square) + rankOf(p.square)) % 2;
				if (others.length === 0 && bishops.length === 2 && this.after.get(first.square).color !== this.after.get(second.square).color && shade(first) !== shade(second)) this.add("opposite_bishops");
			}
			if (piece === "b" && captured === "n" && recapturable && this.before.pieces(this.me, "b").length === 2 && this.before.pieces(this.foe, "b").length === 2) this.add("gives_bishop_pair");
			if (piece === "n" && captured === "b" && this.before.pieces(this.foe, "b").length === 2 && this.before.pieces(this.me, "b").length === 2) this.add("breaks_bishop_pair");
			if (piece === "p" && Math.abs(fileOf(to) - 3.5) < Math.abs(fileOf(from) - 3.5) && !this.after.isEndgame()) this.add("captures_to_center");
		}
		promotions() {
			const { promotion, piece, to } = this.move;
			if (promotion) {
				this.add(promotion === "q" ? "promotion" : "underpromotion", this.piece);
				return;
			}
			if (piece !== "p" || relativeRank(to, this.me) !== 7 || !this.isSafe) return;
			const ahead = squareAt(fileOf(to), this.me === "w" ? 8 : 1);
			if (!this.after.get(ahead) && this.after.attackers(ahead, this.foe).length === 0) this.add("promotion_threat", this.piece);
		}
		realTargets() {
			const attacked = this.after.attacks(this.move.to);
			return this.foePieces().filter((target) => target.type !== "p" && attacked.includes(target.square) && (target.type === "k" || VALUE[target.type] > VALUE[this.piece.type] || this.after.attackers(target.square, this.foe).length === 0));
		}
		doubleAttacks() {
			if (!this.isSafe) return;
			const targets = this.realTargets().sort((a, b) => VALUE[b.type] - VALUE[a.type]);
			if (targets.length < 2) return;
			const royal = this.piece.type === "n" && targets[0].type === "k" && targets.some((t) => t.type === "q");
			this.add(royal ? "royal_fork" : FORK_CODE[this.piece.type], this.piece, targets);
		}
		lineTactics() {
			const key = (line) => `${line.front.square}${line.behind.square}`;
			const old = new Set(this.before.lines(this.me).map(key));
			for (const line of this.after.lines(this.me)) {
				if (old.has(key(line)) || this.after.exchange(line.slider.square, this.foe) > 0) continue;
				const { slider, front, behind } = line;
				const targets = [front, behind];
				const attacker = VALUE[slider.type];
				if (front.type === "p") continue;
				if (behind.type === "k") this.add("pin_absolute", slider, targets);
				else if (VALUE[front.type] > VALUE[behind.type] && behind.type !== "p" && (front.type === "k" || VALUE[front.type] > attacker) && (VALUE[behind.type] > attacker || this.after.attackers(behind.square, this.foe).length === 0)) this.add("skewer", slider, targets);
				else if (behind.type === "q" && VALUE[front.type] < 9 && attacker < 9) this.add("pin_to_queen", slider, targets);
				else if (behind.type === "r" && slider.type === "b" && VALUE[front.type] === 3) this.add("pin_to_rook", slider, targets);
			}
			for (const slider of this.after.pieces(this.me)) {
				if (slider.square === this.move.to || !this.before.get(slider.square)) continue;
				const seen = this.before.attacks(slider.square);
				const target = this.after.attacks(slider.square).filter((square) => !seen.includes(square)).map((square) => this.foePieces().find((p) => p.square === square)).find((p) => p && p.type !== "k" && p.type !== "p" && this.after.exchange(p.square, this.me) > 0);
				if (target && !this.move.isKingsideCastle() && !this.move.isQueensideCastle()) this.add("discovered_attack", slider, [target]);
			}
		}
		threats() {
			const attacked = this.after.attacks(this.move.to);
			const wasAttacked = this.before.attacks(this.move.from);
			const isFork = this.found.some((m) => m.code.startsWith("fork") || m.code === "royal_fork");
			if (this.isSafe && !isFork) {
				const fresh = this.realTargets().filter((t) => t.type !== "k" && !wasAttacked.includes(t.square));
				const queen = fresh.find((t) => t.type === "q");
				const rook = fresh.find((t) => t.type === "r");
				const loose = fresh.find((t) => VALUE[t.type] === 3);
				if (queen && this.piece.type !== "q") this.add("attacks_queen", this.piece, [queen]);
				else if (rook) this.add("attacks_rook", this.piece, [rook]);
				else if (loose) this.add("attacks_loose_piece", this.piece, [loose]);
			}
			const pinned = this.after.pinned(this.foe).map((line) => line.front).find((p) => p.type !== "p" && attacked.includes(p.square) && !wasAttacked.includes(p.square) && this.after.pinned(this.foe).some((l) => l.front.square === p.square && l.slider.square !== this.move.to));
			if (pinned) this.add("attacks_pinned_piece", this.piece, [pinned]);
			if (!this.givesCheck) {
				this.trapped();
				if (hasMateInOne(passMove(this.move.after)) && !hasMateInOne(new Chess(this.move.before))) this.add("mate_threat", this.piece);
				this.counterThreat();
			}
		}
		trapped() {
			for (const target of this.foePieces("n", "b", "r", "q")) {
				if (this.after.exchange(target.square, this.me) < 2) continue;
				const wasInDanger = this.before.get(target.square) && this.before.exchange(target.square, this.me) >= 2;
				if (!this.chessAfter.moves({
					square: target.square,
					verbose: true
				}).some((move) => {
					const board = Board.fromFen(move.after);
					const gained = move.captured ? VALUE[move.captured] : 0;
					return board.exchange(move.to, this.me) - gained <= 0;
				}) && !wasInDanger && this.isTakenInLine(target)) {
					this.add(target.type === "q" ? "traps_queen" : "traps_piece", this.piece, [target]);
					return;
				}
			}
		}
		isTakenInLine(target) {
			const line = this.context.line ?? [];
			if (line.length < 2) return true;
			let square = target.square;
			return line.some((uci, i) => {
				const { from, to } = parseUci(uci);
				if (i % 2 === 1) return to === square;
				if (from === square) square = to;
				return false;
			});
		}
		counterThreat() {
			const hanging = this.after.pieces(this.me).find((p) => p.type !== "p" && p.type !== "k" && p.square !== this.move.to && this.before.exchange(p.square, this.foe) >= 2 && this.after.exchange(p.square, this.foe) >= 2);
			if (!hanging || !this.isSafe) return;
			const answer = this.realTargets().find((t) => t.type !== "k" && VALUE[t.type] >= VALUE[hanging.type]);
			if (answer) this.add("counter_threat", this.piece, [answer, hanging]);
		}
		combinations() {
			const { captured, to } = this.move;
			const [reply, answer] = this.context.line ?? [];
			const foeTargets = this.foePieces("n", "b", "r", "q");
			if (captured) {
				const freed = foeTargets.find((p) => this.before.attackers(p.square, this.foe).length === 1 && has(this.before.attackers(p.square, this.foe), to) && this.before.exchange(p.square, this.me) === 0 && this.after.exchange(p.square, this.me) > 0);
				if (freed) this.add("removes_defender", {
					type: captured,
					square: to
				}, [freed]);
			}
			if (reply && answer && parseUci(reply).to === to) {
				const taker = this.after.get(parseUci(reply).from);
				const next = this.playLine([reply, answer]);
				if (taker && next) {
					const takerRef = {
						type: taker.type,
						square: parseUci(reply).from
					};
					const goal = parseUci(answer).to;
					const prize = this.after.get(goal);
					const guarded = this.after.attacks(takerRef.square).includes(goal);
					const stillGuarded = this.after.move(takerRef.square, to).attacks(to).includes(goal);
					if (!this.isSafe && guarded && !stillGuarded && (next.isCheckmate() || prize && prize.type !== "p")) this.add("deflection", takerRef);
					else if (!this.isSafe && (taker.type === "k" || taker.type === "q") && goal !== to && next.isCheck()) this.add("decoy", takerRef);
				}
			}
			const duties = new Map();
			for (const p of foeTargets) {
				const guards = this.after.attackers(p.square, this.foe);
				if (guards.length === 1 && this.after.attackers(p.square, this.me).length > 0) duties.set(guards[0].square, [...duties.get(guards[0].square) ?? [], p]);
			}
			for (const [square, wards] of duties) {
				if (wards.length < 2) continue;
				if (!wards.every((w) => this.before.attackers(w.square, this.me).length > 0)) this.add("overload", {
					type: this.after.get(square).type,
					square
				}, wards);
			}
			if (!captured) {
				const cut = foeTargets.find((p) => this.before.exchange(p.square, this.me) === 0 && this.after.exchange(p.square, this.me) > 0 && this.before.attackers(p.square, this.foe).some((guard) => !has(this.after.attackers(p.square, this.foe), guard.square) && this.before.attacks(guard.square).includes(to)));
				if (cut) this.add("interference", this.piece, [cut]);
			}
			const { previous } = this.context;
			if (previous?.captured && to !== previous.to && this.before.exchange(previous.to, this.me) > 0) {
				if (this.givesCheck || this.found.some((m) => ["mate_threat", "attacks_queen"].includes(m.code))) this.add("zwischenzug", this.piece);
			}
			this.sacrifices();
		}
		sacrifices() {
			if (this.piece.type === "p") {
				const isOffered = this.after.exchange(this.move.to, this.foe) === 1;
				if (this.inOpening && isOffered && !this.move.captured) this.add("gambit", this.piece);
			}
			const line = this.context.line ?? [];
			if (line.length < 2) return;
			const offer = findSacrifice({
				fenBefore: this.move.before,
				fenAfter: this.move.after,
				line
			});
			if (!offer) return;
			const { piece, net } = offer;
			const old = this.before.get(piece.square);
			if (piece.square !== this.move.to && old?.color === this.me && this.before.exchange(piece.square, this.foe) >= net) return;
			if (piece.type === "q") this.add("sacrifice_queen", piece);
			else if (piece.type === "r") this.add(net <= 2 ? "sacrifice_exchange" : "sacrifice_rook", piece);
			else this.add("sacrifice_piece", piece);
		}
		playLine(moves) {
			const chess = new Chess(this.move.after);
			try {
				for (const uci of moves) chess.move(parseUci(uci));
				return chess;
			} catch {
				return null;
			}
		}
		defence() {
			const { from, to, piece, captured } = this.move;
			if (this.before.inCheck(this.me)) {
				const checkers = this.before.attackers(this.before.king(this.me), this.foe);
				if (has(checkers, to)) this.add("captures_checker", checkers[0]);
				else if (piece === "k") this.add("escapes_check");
				else this.add("blocks_check", this.piece);
				return;
			}
			const inDanger = (board, square) => board.exchange(square, this.foe) >= 2;
			if (piece !== "p" && piece !== "k" && inDanger(this.before, from) && this.isSafe && !captured) this.add("saves_piece", this.piece);
			for (const own of this.after.pieces(this.me)) {
				if (own.square === to || own.type === "k" || own.type === "p") continue;
				if (!inDanger(this.before, own.square) || inDanger(this.after, own.square)) continue;
				const oldAttackers = this.before.attackers(own.square, this.foe);
				const newAttackers = this.after.attackers(own.square, this.foe);
				if (captured && has(oldAttackers, to)) this.add("removes_attacker", {
					type: captured,
					square: to
				}, [own]);
				else if (newAttackers.length < oldAttackers.length) this.add("blocks_attack", this.piece, [own]);
				else if (this.after.attacks(to).includes(own.square)) this.add("defends_piece", this.piece, [own]);
				break;
			}
			if (hasMateInOne(passMove(this.move.before)) && !hasMateInOne(this.chessAfter)) this.add("parries_mate", this.piece);
			const wasPinned = this.before.pinned(this.me).filter((l) => l.front.type !== "p");
			const stillPinned = this.after.pinned(this.me);
			const freed = wasPinned.find((l) => l.front.square !== from && !stillPinned.some((s) => s.front.square === l.front.square));
			if (freed) this.add("unpins", freed.front);
			if (piece === "p" && relativeRank(to, this.me) === 3) {
				const king = this.before.king(this.me);
				const flights = (board) => board.attacks(king).filter((square) => relativeRank(square, this.me) === 2 && !board.get(square) && board.attackers(square, this.foe).length === 0).length;
				if (relativeRank(king, this.me) === 1 && fileOf(king) !== 3 && fileOf(king) !== 4 && flights(this.before) === 0 && flights(this.after) > 0) this.add("luft");
			}
		}
		king() {
			const { from, to, piece, captured } = this.move;
			if (this.move.isKingsideCastle()) this.add("castle_short");
			if (this.move.isQueensideCastle()) this.add("castle_long");
			const endgame = this.after.isEndgame();
			const rights = (fen) => {
				return [...fen.split(" ")[2]].filter((c) => c !== "-" && c === c.toUpperCase() === (this.me === "w")).length;
			};
			const castled = this.move.isKingsideCastle() || this.move.isQueensideCastle();
			if (!castled && !endgame && rights(this.move.before) > 0 && rights(this.move.after) === 0) this.add("loses_castling");
			if (piece === "k" && !castled) {
				if (!endgame && relativeRank(from, this.me) === 1 && relativeRank(to, this.me) > 1) this.add("king_exposed");
				if (endgame) {
					const fromCenter = (square) => Math.max(Math.abs(fileOf(square) - 3.5), Math.abs(rankOf(square) - 4.5));
					if (fromCenter(to) < fromCenter(from)) this.add("king_activity");
					const foeKing = this.after.king(this.foe);
					const onlyPawns = [...this.after.pieces("w"), ...this.after.pieces("b")].every((p) => p.type === "k" || p.type === "p");
					const df = Math.abs(fileOf(to) - fileOf(foeKing));
					const dr = Math.abs(rankOf(to) - rankOf(foeKing));
					if (onlyPawns && (df === 0 && dr === 2 || df === 2 && dr === 0)) this.add("opposition");
					const passer = this.after.pieces(this.me, "p").find((p) => this.after.isPassed(p.square, this.me) && distance(p.square, to) === 1 && distance(p.square, from) > 1);
					if (passer) this.add("king_escorts_passer", passer);
				}
			}
			const ownKing = this.after.king(this.me);
			const foeKing = this.after.king(this.foe);
			const shield = (king, color, square) => relativeRank(king, color) <= 2 && Math.abs(fileOf(king) - 3.5) > 1 && Math.abs(fileOf(square) - fileOf(king)) <= 1;
			const queensOn = this.after.pieces(this.foe, "q").length > 0;
			if (piece === "p" && queensOn && relativeRank(from, this.me) === 2 && shield(ownKing, this.me, from) && !captured && !this.found.some((m) => m.code === "luft")) this.add("weakens_king", this.piece);
			if (piece === "p" && !captured && relativeRank(to, this.me) >= 4 && shield(foeKing, this.foe, to) && Math.abs(fileOf(ownKing) - fileOf(to)) >= 3 && !endgame) this.add("pawn_storm", this.piece);
			if (captured === "p" && !endgame && relativeRank(to, this.foe) <= 3 && shield(foeKing, this.foe, to)) this.add("breaks_king_shield", {
				type: "p",
				square: to
			});
			if (piece !== "p" && piece !== "k" && !endgame && !this.givesCheck) {
				const zone = [foeKing, ...this.after.attacks(foeKing)];
				const hits = (board, square) => board.attacks(square).some((s) => zone.includes(s));
				const helpers = this.after.pieces(this.me).filter((p) => p.type !== "p" && p.type !== "k" && p.square !== to && hits(this.after, p.square));
				if (this.isSafe && hits(this.after, to) && !hits(this.before, from) && helpers.length >= 1) this.add("attacks_king_zone", this.piece, helpers.slice(0, 1));
			}
			if (piece === "r" && endgame && !this.givesCheck) {
				const between = (board, rook) => {
					const k = board.king(this.foe);
					return Math.abs(rankOf(rook) - rankOf(k)) === 1 || Math.abs(fileOf(rook) - fileOf(k)) === 1;
				};
				if (this.isSafe && between(this.after, to) && !between(this.before, from)) this.add("cuts_off_king", this.piece);
			}
		}
		development() {
			const { from, to, piece, captured } = this.move;
			if (this.inOpening) {
				const home = HOME_MINORS[this.me];
				const undeveloped = Object.entries(home).filter(([square, type]) => {
					const p = this.after.get(square);
					return p?.color === this.me && p.type === type;
				}).length;
				if (home[from] === piece) {
					if (piece === "n") this.add("develops_knight", this.piece);
					else if ([
						"b2",
						"g2",
						"b7",
						"g7"
					].includes(to)) this.add("fianchetto", this.piece);
					else this.add("develops_bishop", this.piece);
				} else if (!captured && !this.givesCheck && undeveloped >= 3) {
					if (piece === "q") this.add("early_queen", this.piece);
					else if ((piece === "n" || piece === "b") && this.before.exchange(from, this.foe) === 0) this.add("moves_twice", this.piece);
				}
				if (piece === "p" && CENTER.includes(to) && relativeRank(to, this.me) === 4) this.add("center_pawn", this.piece);
			}
			if (piece === "p" && !captured) {
				const target = this.after.attacks(to).find((square) => CENTER.includes(square) && this.after.get(square)?.color === this.foe && this.after.get(square)?.type === "p");
				if (target && !CENTER.includes(to)) this.add("undermines_center", this.piece, [{
					type: "p",
					square: target
				}]);
				const opened = this.after.pieces(this.me, "b").find((bishop) => {
					return this.after.attacks(bishop.square).length - this.before.attacks(bishop.square).length >= 3 && this.before.attacks(bishop.square).includes(from);
				});
				if (opened) this.add("opens_bishop", opened);
				if (relativeRank(to, this.me) === 3 && (fileOf(to) === 0 || fileOf(to) === 7)) {
					const guarded = this.after.attacks(to)[0];
					const visitor = this.foePieces("b", "n").find((p) => this.after.attacks(p.square).includes(guarded));
					if (visitor) this.add("prevents_pin", this.piece, [visitor]);
				}
			}
			const rooks = (board) => {
				const back = board.pieces(this.me, "r").filter((p) => relativeRank(p.square, this.me) === 1);
				return back.length === 2 && board.isClear(back[0].square, back[1].square);
			};
			if (piece !== "r" && !this.after.isEndgame() && rooks(this.after) && !rooks(this.before)) this.add("connects_rooks");
			if (piece !== "p" && piece !== "k" && !captured && !this.givesCheck && relativeRank(from, this.me) >= 4 && relativeRank(to, this.me) <= relativeRank(from, this.me) - 2) this.add("retreat", this.piece);
		}
		activity() {
			const { from, to, piece } = this.move;
			const file = fileOf(to);
			const movedFile = fileOf(from) !== file || relativeRank(from, this.me) !== relativeRank(to, this.me);
			if (piece === "r" || this.move.isQueensideCastle() || this.move.isKingsideCastle()) {
				const rook = piece === "r" ? to : squareAt(this.move.isKingsideCastle() ? 5 : 3, rankOf(to));
				const rookFile = fileOf(rook);
				const own = this.after.pawnFiles(this.me).includes(rookFile);
				const foe = this.after.pawnFiles(this.foe).includes(rookFile);
				const ref = {
					type: "r",
					square: rook
				};
				if (!(piece === "r" && fileOf(from) === rookFile) && !own) this.add(foe ? "semi_open_file" : "open_file", ref);
				if (piece === "r" && relativeRank(to, this.me) === 7 && relativeRank(from, this.me) !== 7 && this.isSafe) {
					if (relativeRank(this.after.king(this.foe), this.foe) === 1 || this.foePieces("p").some((p) => relativeRank(p.square, this.foe) === 2)) this.add("seventh_rank", ref);
				}
				if (piece === "r") {
					const partner = this.after.pieces(this.me, "r").find((r) => r.square !== to && this.after.attacks(to).includes(r.square));
					const wasLinked = partner && this.before.attacks(from).includes(partner.square) && relativeRank(from, this.me) !== 1;
					if (partner && !wasLinked && (fileOf(partner.square) === file || relativeRank(to, this.me) === 7)) this.add("doubles_rooks", ref);
					const passer = this.after.pieces(this.me, "p").find((p) => fileOf(p.square) === file && this.after.isPassed(p.square, this.me) && relativeRank(p.square, this.me) > relativeRank(to, this.me) && this.after.isClear(to, p.square));
					if (passer && fileOf(from) !== file) this.add("rook_behind_passer", ref, [passer]);
				}
			}
			if ((piece === "q" || piece === "b" || piece === "r") && movedFile) {
				const diagonalMate = this.after.pieces(this.me, piece === "b" ? "q" : "b").find((p) => this.onDiagonal(to, p.square) && this.after.isClear(to, p.square));
				if (piece !== "r" && diagonalMate && !(this.onDiagonal(from, diagonalMate.square) && this.before.isClear(from, diagonalMate.square)) && this.pointsAt(to, diagonalMate.square)) this.add("battery_diagonal", this.piece, [diagonalMate]);
				const fileMate = this.after.pieces(this.me, piece === "r" ? "q" : "r").find((p) => fileOf(p.square) === file && this.after.isClear(to, p.square));
				if (piece !== "b" && fileMate && fileOf(from) !== file && !this.after.pawnFiles(this.me).includes(file)) this.add("battery_file", this.piece, [fileMate]);
			}
			if (piece === "n") {
				const rank = relativeRank(to, this.me);
				const guarded = this.after.attackers(to, this.me).some((p) => p.type === "p");
				const canBeChased = this.foePieces("p").some((p) => Math.abs(fileOf(p.square) - file) === 1 && relativeRank(p.square, this.me) > rank);
				if (rank >= 4 && rank <= 6 && guarded && !canBeChased && file > 0 && file < 7) this.add("knight_outpost", this.piece);
				else if (CENTER.includes(to) && this.isSafe) this.add("knight_center", this.piece);
				else if ((file === 0 || file === 7) && !this.move.captured && this.realTargets().length === 0) this.add("knight_rim", this.piece);
			}
			if (piece === "b" && !this.inOpening) {
				const diagonal = LONG_DIAGONALS.find((d) => d.includes(to) && !d.includes(from));
				if (diagonal && this.after.attacks(to).filter((square) => diagonal.includes(square)).length >= 5) this.add("long_diagonal", this.piece);
			}
		}
		onDiagonal(a, b) {
			return Math.abs(fileOf(a) - fileOf(b)) === Math.abs(rankOf(a) - rankOf(b));
		}
		pointsAt(a, b) {
			const front = relativeRank(a, this.me) > relativeRank(b, this.me) ? a : b;
			const back = front === a ? b : a;
			return this.after.attacks(front).some((square) => relativeRank(square, this.me) >= 6 && this.onDiagonal(square, back) && !this.after.attacks(back).includes(square) && Math.sign(fileOf(square) - fileOf(front)) === Math.sign(fileOf(front) - fileOf(back)));
		}
		pawns() {
			const { from, to, piece, captured } = this.move;
			const passers = this.after.pieces(this.me, "p").filter((p) => this.after.isPassed(p.square, this.me));
			const oldPassers = this.before.pieces(this.me, "p").filter((p) => this.before.isPassed(p.square, this.me));
			if (piece === "p" && !this.move.promotion) {
				const passed = this.after.isPassed(to, this.me);
				const wasPassed = this.before.isPassed(from, this.me);
				if (passed && wasPassed && relativeRank(to, this.me) >= 5) this.add("pushes_passer", this.piece);
				if (passed && this.after.attackers(to, this.me).some((p) => p.type === "p") && relativeRank(to, this.me) >= 4) this.add("protected_passer", this.piece);
				const neighbour = passers.find((p) => p.square !== to && Math.abs(fileOf(p.square) - fileOf(to)) === 1 && Math.abs(rankOf(p.square) - rankOf(to)) <= 1);
				if (passed && neighbour) this.add("connected_passers", this.piece, [neighbour]);
			}
			const created = passers.find((p) => relativeRank(p.square, this.me) >= 4 && !oldPassers.some((o) => o.square === (p.square === to ? from : p.square)));
			if (created) this.add("creates_passer", created);
			if (piece !== "p") {
				const blocked = this.foePieces("p").find((p) => squareAt(fileOf(p.square), rankOf(p.square) + (this.foe === "w" ? 1 : -1)) === to && relativeRank(p.square, this.foe) >= 4 && this.after.isPassed(p.square, this.foe));
				if (blocked) this.add("blockades_passer", this.piece, [blocked]);
			}
			const doubled = (board, color) => {
				const files = board.pawnFiles(color);
				return files.length - new Set(files).size;
			};
			const isolated = (board, color) => {
				const files = board.pawnFiles(color);
				return board.pieces(color, "p").filter((p) => !files.some((f) => Math.abs(f - fileOf(p.square)) === 1));
			};
			if (piece === "p" && captured) {
				if (doubled(this.after, this.me) > doubled(this.before, this.me)) this.add("doubles_own_pawns", this.piece);
				const lonely = isolated(this.after, this.me);
				const known = isolated(this.before, this.me);
				const fresh = lonely.find((p) => !has(known, p.square) && !(p.square === to && has(known, from)));
				if (fresh) this.add("isolates_own_pawn", fresh);
			}
			if (captured === "p") {
				const known = isolated(this.before, this.foe);
				const fresh = isolated(this.after, this.foe).find((p) => !has(known, p.square));
				if (fresh) this.add("isolates_enemy_pawn", fresh);
			}
			const [reply] = this.context.line ?? [];
			if (captured && reply && parseUci(reply).to === to && this.after.get(parseUci(reply).from)?.type === "p") {
				if (doubled(this.after.move(parseUci(reply).from, to), this.foe) > doubled(this.after, this.foe)) this.add("doubles_enemy_pawns", {
					type: "p",
					square: to
				});
			}
			if (piece === "p" && !captured) {
				const contact = this.after.attacks(to).filter((square) => this.after.get(square)?.color === this.foe && this.after.get(square)?.type === "p");
				const alreadyNamed = this.found.some((m) => m.code === "undermines_center");
				if (contact.length > 0 && !alreadyNamed && relativeRank(to, this.me) >= 4) this.add("pawn_break", this.piece, [{
					type: "p",
					square: contact[0]
				}]);
				else if (contact.length === 0 && relativeRank(to, this.me) === 5 && this.isSafe && !this.after.isEndgame()) this.add("gains_space", this.piece);
			}
		}
		blunders() {
			if (this.found.some((m) => m.code.startsWith("sacrifice"))) return;
			const gained = this.move.captured ? VALUE[this.move.captured] : 0;
			const loss = this.after.exchange(this.move.to, this.foe);
			if (this.piece.type !== "p" && loss - gained >= 2) {
				this.add("hangs_moved_piece", this.piece);
				return;
			}
			const legal = new Set(this.chessAfter.moves({ verbose: true }).map((reply) => reply.to));
			const worst = this.after.pieces(this.me).filter((p) => p.square !== this.move.to && p.type !== "p" && p.type !== "k" && legal.has(p.square)).map((p) => ({
				p,
				loss: this.after.exchange(p.square, this.foe)
			})).filter((v) => v.loss - gained >= 2).sort((a, b) => b.loss - a.loss)[0];
			if (!worst) return;
			const wasHanging = this.before.exchange(worst.p.square, this.foe) >= 2;
			this.add(wasHanging ? "leaves_hanging" : "undefends_piece", worst.p);
		}
	};
	function detectMotifs(fen, uci, context = {}) {
		return new Detector(new Chess(fen).move(parseUci(uci)), context).run();
	}
	var PIECES$2 = {
		k: {
			nom: "король",
			gen: "короля",
			acc: "короля",
			ins: "королём",
			feminine: false
		},
		q: {
			nom: "ферзь",
			gen: "ферзя",
			acc: "ферзя",
			ins: "ферзём",
			feminine: false
		},
		r: {
			nom: "ладья",
			gen: "ладьи",
			acc: "ладью",
			ins: "ладьёй",
			feminine: true
		},
		b: {
			nom: "слон",
			gen: "слона",
			acc: "слона",
			ins: "слоном",
			feminine: false
		},
		n: {
			nom: "конь",
			gen: "коня",
			acc: "коня",
			ins: "конём",
			feminine: false
		},
		p: {
			nom: "пешка",
			gen: "пешки",
			acc: "пешку",
			ins: "пешкой",
			feminine: true
		}
	};
	var pieceName = (type, form) => PIECES$2[type][form];
	var isFeminine = (type) => PIECES$2[type].feminine;
	var pieceAt = (piece, form) => `${PIECES$2[piece.type][form]} ${piece.square}`;
	function joinAnd(items) {
		if (items.length < 2) return items[0] ?? "";
		return `${items.slice(0, -1).join(", ")} и ${items.at(-1)}`;
	}
	function plural(count, one, few, many) {
		const tens = Math.abs(count) % 100;
		const units = tens % 10;
		if (tens > 10 && tens < 20) return many;
		if (units === 1) return one;
		return units >= 2 && units <= 4 ? few : many;
	}
	var LETTERS = {
		a: "а",
		b: "бэ",
		c: "цэ",
		d: "дэ",
		e: "е",
		f: "эф",
		g: "жэ",
		h: "аш"
	};
	var spokenSquare = (square) => `${LETTERS[square[0]]} ${square[1]}`;
	var SAN = /(?<![\p{L}\d])(?:(O-O-O|O-O)|([KQRBN])?([a-h])?([1-8])?(x)?([a-h][1-8])(?:=([QRBN]))?)([+#])?(?![\p{L}\d])/gu;
	function toSpeech(text) {
		return text.replace(/\s*\([+−]?(?:М?\d+(?:,\d+)?|[01]-[01])\)/g, "").replace(/(?<!\p{L})\d+(?:\.|…)\s*(?=[KQRBNOa-h])/gu, "").replace(SAN, (_all, castle, piece, file, rank, takes, square, promotion, mark) => {
			const ending = mark === "#" ? ", мат" : mark === "+" ? ", шах" : "";
			if (castle) return (castle === "O-O" ? "короткая рокировка" : "длинная рокировка") + ending;
			return [
				piece && PIECES$2[piece.toLowerCase()].nom,
				file && LETTERS[file],
				rank,
				takes && "бьёт",
				spokenSquare(square),
				promotion && PIECES$2[promotion.toLowerCase()].nom
			].filter(Boolean).join(" ") + ending;
		}).replace(/«([a-h])»/g, (_all, file) => LETTERS[file]).replace(/\*/g, "").replace(/\s+/g, " ").trim();
	}
	var main = (m) => m.piece;
	var target = (m, i = 0) => m.targets[i];
	var underFire = (m) => joinAnd(m.targets.map((t) => pieceAt(t, "nom")));
	var line = (m) => `«${main(m).square[0]}»`;
	var PHRASES = {
		checkmate: {
			kind: "tactic",
			weight: 200,
			say: "ставит мат"
		},
		back_rank_mate: {
			kind: "tactic",
			weight: 200,
			say: "ставит мат по последней горизонтали: король заперт своими пешками"
		},
		smothered_mate: {
			kind: "tactic",
			weight: 200,
			say: "ставит спёртый мат конём: король заперт своими фигурами"
		},
		supported_queen_mate: {
			kind: "tactic",
			weight: 200,
			say: "ставит мат ферзём вплотную к королю"
		},
		pawn_mate: {
			kind: "tactic",
			weight: 200,
			say: "ставит мат пешкой"
		},
		stalemate: {
			kind: "minus",
			weight: 200,
			say: "приводит к ничейному пату"
		},
		dead_draw: {
			kind: "position",
			weight: 150,
			say: "оставляет на доске ничейный материал"
		},
		repetition: {
			kind: "position",
			weight: 150,
			say: "делает ничью третьим повторением позиции"
		},
		double_check: {
			kind: "attack",
			weight: 88,
			group: "check",
			say: "даёт двойной шах"
		},
		discovered_check: {
			kind: "attack",
			weight: 82,
			group: "check",
			say: (m) => `открывает шах со стороны ${pieceAt(main(m), "gen")}`
		},
		check: {
			kind: "attack",
			weight: 40,
			group: "check",
			say: "даёт шах"
		},
		wins_free_piece: {
			kind: "tactic",
			weight: 86,
			group: "capture",
			say: (m) => `забирает ${pieceAt(main(m), "acc")}`
		},
		wins_free_pawn: {
			kind: "tactic",
			weight: 60,
			group: "capture",
			say: (m) => `забирает пешку ${main(m).square}`
		},
		wins_exchange: {
			kind: "tactic",
			weight: 80,
			group: "capture",
			say: "выигрывает качество"
		},
		wins_material: {
			kind: "tactic",
			weight: 78,
			group: "capture",
			say: (m) => `выгодно забирает ${pieceAt(main(m), "acc")}`
		},
		trade_queens: {
			kind: "position",
			weight: 48,
			group: "capture",
			say: "разменивает ферзей"
		},
		trade_rooks: {
			kind: "position",
			weight: 38,
			group: "capture",
			say: "разменивает ладьи"
		},
		trade_minors: {
			kind: "position",
			weight: 34,
			group: "capture",
			say: "разменивает лёгкие фигуры"
		},
		recapture: {
			kind: "position",
			weight: 32,
			group: "capture",
			say: (m) => `бьёт в ответ на ${main(m).square}`
		},
		gives_bishop_pair: {
			kind: "minus",
			weight: 30,
			say: "отдаёт преимущество двух слонов"
		},
		breaks_bishop_pair: {
			kind: "position",
			weight: 36,
			say: "лишает соперника преимущества двух слонов"
		},
		en_passant: {
			kind: "position",
			weight: 42,
			say: "берёт пешку на проходе"
		},
		captures_to_center: {
			kind: "position",
			weight: 26,
			say: "бьёт пешкой в сторону центра"
		},
		simplifies_ahead: {
			kind: "position",
			weight: 52,
			say: "упрощает игру с лишним материалом"
		},
		opposite_bishops: {
			kind: "position",
			weight: 44,
			say: "оставляет на доске разноцветных слонов"
		},
		promotion: {
			kind: "tactic",
			weight: 90,
			group: "pawn",
			say: "проводит пешку в ферзи"
		},
		underpromotion: {
			kind: "tactic",
			weight: 90,
			group: "pawn",
			say: (m) => `превращает пешку в ${pieceName(main(m).type, "acc")}`
		},
		promotion_threat: {
			kind: "attack",
			weight: 76,
			group: "pawn",
			say: "грозит провести пешку в ферзи"
		},
		fork_knight: {
			kind: "tactic",
			weight: 85,
			group: "double",
			say: (m) => `ставит вилку конём: под ударом ${underFire(m)}`
		},
		fork_bishop: {
			kind: "tactic",
			weight: 83,
			group: "double",
			say: (m) => `наносит двойной удар слоном: под ударом ${underFire(m)}`
		},
		fork_rook: {
			kind: "tactic",
			weight: 82,
			group: "double",
			say: (m) => `наносит двойной удар ладьёй: под ударом ${underFire(m)}`
		},
		fork_queen: {
			kind: "tactic",
			weight: 82,
			group: "double",
			say: (m) => `наносит двойной удар ферзём: под ударом ${underFire(m)}`
		},
		fork_pawn: {
			kind: "tactic",
			weight: 84,
			group: "double",
			say: (m) => `ставит вилку пешкой: под ударом ${underFire(m)}`
		},
		fork_king: {
			kind: "tactic",
			weight: 72,
			group: "double",
			say: (m) => `нападает королём сразу на две цели: под ударом ${underFire(m)}`
		},
		royal_fork: {
			kind: "tactic",
			weight: 95,
			group: "double",
			say: "ставит вилку королю и ферзю"
		},
		pin_absolute: {
			kind: "tactic",
			weight: 68,
			group: "line",
			say: (m) => `связывает ${pieceAt(target(m), "acc")} с королём`
		},
		pin_to_queen: {
			kind: "tactic",
			weight: 62,
			group: "line",
			say: (m) => `связывает ${pieceAt(target(m), "acc")} с ферзём`
		},
		pin_to_rook: {
			kind: "tactic",
			weight: 56,
			group: "line",
			say: (m) => `связывает ${pieceAt(target(m), "acc")} с ладьёй`
		},
		skewer: {
			kind: "tactic",
			weight: 84,
			group: "line",
			say: (m) => `наносит сквозной удар: под боем ${pieceAt(target(m), "nom")}, а за ${isFeminine(target(m).type) ? "ней" : "ним"} ${pieceAt(target(m, 1), "nom")}`
		},
		discovered_attack: {
			kind: "tactic",
			weight: 79,
			say: (m) => `вскрывает нападение: ${pieceAt(main(m), "nom")} бьёт на ${pieceAt(target(m), "acc")}`
		},
		attacks_queen: {
			kind: "attack",
			weight: 58,
			group: "threat",
			say: (m) => `нападает на ${pieceAt(target(m), "acc")}`
		},
		attacks_rook: {
			kind: "attack",
			weight: 54,
			group: "threat",
			say: (m) => `нападает на ${pieceAt(target(m), "acc")}`
		},
		attacks_loose_piece: {
			kind: "attack",
			weight: 50,
			group: "threat",
			say: (m) => `нападает на ${pieceAt(target(m), "acc")}`
		},
		attacks_pinned_piece: {
			kind: "attack",
			weight: 57,
			group: "threat",
			say: (m) => `усиливает давление на ${isFeminine(target(m).type) ? "связанную" : "связанного"} ${pieceAt(target(m), "acc")}`
		},
		traps_piece: {
			kind: "tactic",
			weight: 87,
			group: "threat",
			say: (m) => `ловит ${pieceAt(target(m), "acc")}`
		},
		traps_queen: {
			kind: "tactic",
			weight: 94,
			group: "threat",
			say: (m) => `ловит ${pieceAt(target(m), "acc")}`
		},
		mate_threat: {
			kind: "attack",
			weight: 80,
			say: "грозит матом следующим ходом"
		},
		counter_threat: {
			kind: "attack",
			weight: 66,
			group: "threat",
			say: (m) => `создаёт встречное нападение на ${pieceAt(target(m), "acc")}`
		},
		removes_defender: {
			kind: "tactic",
			weight: 81,
			say: (m) => `уничтожает защитника ${pieceAt(target(m), "gen")}`
		},
		deflection: {
			kind: "tactic",
			weight: 89,
			group: "idea",
			say: (m) => `отвлекает ${pieceAt(main(m), "acc")} от защиты`
		},
		decoy: {
			kind: "tactic",
			weight: 88,
			group: "idea",
			say: (m) => `завлекает ${pieceAt(main(m), "acc")} под следующий удар`
		},
		overload: {
			kind: "tactic",
			weight: 74,
			group: "idea",
			say: (m) => `перегружает ${pieceAt(main(m), "acc")}: ${isFeminine(main(m).type) ? "она одна" : "он один"} защищает ${joinAnd(m.targets.map((t) => pieceAt(t, "acc")))}`
		},
		interference: {
			kind: "tactic",
			weight: 82,
			group: "idea",
			say: (m) => `перекрывает защиту ${pieceAt(target(m), "gen")}`
		},
		zwischenzug: {
			kind: "tactic",
			weight: 77,
			group: "idea",
			say: "вставляет промежуточный ход вместо немедленного взятия"
		},
		sacrifice_queen: {
			kind: "tactic",
			weight: 99,
			group: "sacrifice",
			say: "жертвует ферзя"
		},
		sacrifice_rook: {
			kind: "tactic",
			weight: 96,
			group: "sacrifice",
			say: "жертвует ладью"
		},
		sacrifice_exchange: {
			kind: "tactic",
			weight: 93,
			group: "sacrifice",
			say: "жертвует качество"
		},
		sacrifice_piece: {
			kind: "tactic",
			weight: 94,
			group: "sacrifice",
			say: (m) => `жертвует ${pieceName(main(m).type, "acc")}`
		},
		gambit: {
			kind: "attack",
			weight: 55,
			group: "sacrifice",
			say: "предлагает пешку в духе гамбита"
		},
		escapes_check: {
			kind: "defence",
			weight: 30,
			group: "check-answer",
			say: "уводит короля из-под шаха"
		},
		blocks_check: {
			kind: "defence",
			weight: 31,
			group: "check-answer",
			say: (m) => `закрывает короля от шаха ${pieceName(main(m).type, "ins")}`
		},
		captures_checker: {
			kind: "defence",
			weight: 45,
			group: "check-answer",
			say: "снимает шах взятием"
		},
		saves_piece: {
			kind: "defence",
			weight: 53,
			group: "save",
			say: (m) => `уводит ${pieceName(main(m).type, "acc")} из-под удара`
		},
		defends_piece: {
			kind: "defence",
			weight: 52,
			group: "save",
			say: (m) => `защищает ${pieceAt(target(m), "acc")}`
		},
		removes_attacker: {
			kind: "defence",
			weight: 64,
			group: "save",
			say: (m) => `снимает нападение на ${pieceAt(target(m), "acc")}`
		},
		blocks_attack: {
			kind: "defence",
			weight: 51,
			group: "save",
			say: (m) => `перекрывает нападение на ${pieceAt(target(m), "acc")}`
		},
		parries_mate: {
			kind: "defence",
			weight: 83,
			say: "отражает угрозу мата"
		},
		unpins: {
			kind: "defence",
			weight: 47,
			say: (m) => `освобождает ${pieceAt(main(m), "acc")} от связки`
		},
		luft: {
			kind: "defence",
			weight: 35,
			say: "делает форточку королю"
		},
		castle_short: {
			kind: "defence",
			weight: 56,
			say: "прячет короля короткой рокировкой"
		},
		castle_long: {
			kind: "defence",
			weight: 56,
			say: "прячет короля длинной рокировкой"
		},
		loses_castling: {
			kind: "minus",
			weight: 50,
			say: "лишает короля рокировки"
		},
		king_exposed: {
			kind: "minus",
			weight: 62,
			say: "слишком рано выводит короля из укрытия"
		},
		king_activity: {
			kind: "position",
			weight: 37,
			say: "активизирует короля"
		},
		opposition: {
			kind: "position",
			weight: 59,
			say: "занимает оппозицию"
		},
		king_escorts_passer: {
			kind: "position",
			weight: 49,
			say: (m) => `подводит короля к проходной ${main(m).square}`
		},
		weakens_king: {
			kind: "minus",
			weight: 46,
			say: "ослабляет пешечное прикрытие своего короля"
		},
		pawn_storm: {
			kind: "attack",
			weight: 46,
			say: "ведёт пешку на короля соперника"
		},
		attacks_king_zone: {
			kind: "attack",
			weight: 53,
			say: (m) => `подключает ${pieceName(main(m).type, "acc")} к атаке на короля`
		},
		breaks_king_shield: {
			kind: "attack",
			weight: 65,
			say: "разрушает пешечное прикрытие короля"
		},
		cuts_off_king: {
			kind: "position",
			weight: 47,
			say: "отрезает короля соперника ладьёй"
		},
		develops_knight: {
			kind: "position",
			weight: 33,
			group: "develop",
			say: "развивает коня"
		},
		develops_bishop: {
			kind: "position",
			weight: 33,
			group: "develop",
			say: "развивает слона"
		},
		fianchetto: {
			kind: "position",
			weight: 34,
			group: "develop",
			say: "выводит слона на большую диагональ"
		},
		early_queen: {
			kind: "minus",
			weight: 42,
			say: "выводит ферзя раньше лёгких фигур"
		},
		moves_twice: {
			kind: "minus",
			weight: 33,
			say: "тратит второй ход на ту же фигуру вместо развития новой"
		},
		center_pawn: {
			kind: "position",
			weight: 36,
			group: "center",
			say: "занимает центр пешкой"
		},
		undermines_center: {
			kind: "position",
			weight: 43,
			group: "center",
			say: (m) => `подрывает центральную пешку ${target(m).square}`
		},
		connects_rooks: {
			kind: "position",
			weight: 29,
			say: "связывает ладьи"
		},
		opens_bishop: {
			kind: "position",
			weight: 27,
			say: (m) => `открывает дорогу слону ${main(m).square}`
		},
		prevents_pin: {
			kind: "defence",
			weight: 28,
			say: (m) => `не пускает фигуры соперника на ${pinSquare(main(m).square)}`
		},
		retreat: {
			kind: "position",
			weight: 18,
			say: (m) => `отводит ${pieceName(main(m).type, "acc")} назад`
		},
		open_file: {
			kind: "position",
			weight: 45,
			group: "file",
			say: (m) => `ставит ладью на открытую линию ${line(m)}`
		},
		semi_open_file: {
			kind: "position",
			weight: 36,
			group: "file",
			say: (m) => `ставит ладью на полуоткрытую линию ${line(m)}`
		},
		seventh_rank: {
			kind: "attack",
			weight: 61,
			group: "file",
			say: (m) => `вторгается ладьёй на ${main(m).square[1] === "7" ? "седьмую" : "вторую"} горизонталь`
		},
		doubles_rooks: {
			kind: "position",
			weight: 48,
			group: "file",
			say: "сдваивает ладьи"
		},
		battery_diagonal: {
			kind: "attack",
			weight: 49,
			say: "выстраивает ферзя и слона в батарею по диагонали"
		},
		battery_file: {
			kind: "position",
			weight: 46,
			group: "file",
			say: "выстраивает ферзя и ладью в батарею по вертикали"
		},
		rook_behind_passer: {
			kind: "position",
			weight: 50,
			group: "file",
			say: (m) => `ставит ладью позади проходной ${target(m).square}`
		},
		knight_outpost: {
			kind: "position",
			weight: 55,
			group: "knight",
			say: (m) => `занимает конём форпост ${main(m).square}`
		},
		knight_center: {
			kind: "position",
			weight: 37,
			group: "knight",
			say: (m) => `ставит коня в центр на ${main(m).square}`
		},
		knight_rim: {
			kind: "minus",
			weight: 26,
			group: "knight",
			say: "уводит коня на край доски"
		},
		long_diagonal: {
			kind: "position",
			weight: 38,
			say: "ставит слона на большую диагональ"
		},
		creates_passer: {
			kind: "position",
			weight: 57,
			group: "pawn",
			say: (m) => `создаёт проходную пешку ${main(m).square}`
		},
		pushes_passer: {
			kind: "position",
			weight: 51,
			group: "pawn",
			say: "продвигает проходную пешку"
		},
		protected_passer: {
			kind: "position",
			weight: 58,
			group: "pawn",
			say: (m) => `получает защищённую проходную на ${main(m).square}`
		},
		connected_passers: {
			kind: "position",
			weight: 63,
			group: "pawn",
			say: "получает две связанные проходные"
		},
		blockades_passer: {
			kind: "defence",
			weight: 44,
			say: (m) => `блокирует проходную ${target(m).square}`
		},
		doubles_enemy_pawns: {
			kind: "position",
			weight: 41,
			group: "structure",
			say: "сдваивает пешки соперника"
		},
		doubles_own_pawns: {
			kind: "minus",
			weight: 29,
			group: "structure",
			say: "сдваивает собственные пешки"
		},
		isolates_enemy_pawn: {
			kind: "position",
			weight: 39,
			group: "structure",
			say: (m) => `оставляет пешку ${main(m).square} соперника без соседок`
		},
		isolates_own_pawn: {
			kind: "minus",
			weight: 28,
			group: "structure",
			say: (m) => `изолирует свою пешку ${main(m).square}`
		},
		pawn_break: {
			kind: "position",
			weight: 40,
			group: "center",
			say: (m) => `вскрывает игру ударом по пешке ${target(m).square}`
		},
		gains_space: {
			kind: "position",
			weight: 31,
			group: "center",
			say: "захватывает пространство"
		},
		hangs_moved_piece: {
			kind: "minus",
			weight: 92,
			group: "hang",
			say: (m) => `ставит ${pieceAt(main(m), "acc")} под бой`
		},
		undefends_piece: {
			kind: "minus",
			weight: 91,
			group: "hang",
			say: (m) => `оставляет ${pieceAt(main(m), "acc")} под боем`
		},
		leaves_hanging: {
			kind: "minus",
			weight: 90,
			group: "hang",
			say: (m) => `не спасает ${pieceAt(main(m), "acc")} от взятия`
		}
	};
	function pinSquare(pawn) {
		return (fileOf(pawn) === 0 ? "b" : "g") + (pawn[1] === "3" ? "4" : "5");
	}
	var TONE_BONUS = {
		friendly: {},
		strict: {
			position: 12,
			defence: 6
		},
		tactical: {
			attack: 18,
			tactic: 10
		}
	};
	function describeMotif(motif) {
		const { say } = PHRASES[motif.code];
		return typeof say === "string" ? say : say(motif);
	}
	function pickMotifs(motifs, tone, limit, kinds) {
		const score = (m) => PHRASES[m.code].weight + (TONE_BONUS[tone][PHRASES[m.code].kind] ?? 0);
		const groups = new Set();
		return motifs.filter((m) => kinds ? kinds.includes(PHRASES[m.code].kind) : PHRASES[m.code].kind !== "minus").sort((a, b) => score(b) - score(a)).filter((m) => {
			const group = PHRASES[m.code].group ?? m.code;
			if (groups.has(group)) return false;
			groups.add(group);
			return true;
		}).slice(0, limit);
	}
	var VERDICTS = {
		friendly: {
			trilliant: ["Невероятная находка!", "Такие ходы запоминают надолго!"],
			brilliant: ["Блестяще!", "Очень красиво!"],
			great: ["Замечательный ход!", "Отличное решение в сложный момент!"],
			best: [
				"Сильнейший ход.",
				"Точно сыграно.",
				"Лучше не придумать."
			],
			excellent: ["Отличный ход.", "Очень хорошо."],
			good: ["Неплохой ход.", "Нормальное продолжение."],
			book: ["Теоретический ход.", "Это известная теория."],
			tricky: ["Хитро!", "Интересная ловушка."],
			inaccuracy: ["Небольшая неточность.", "Можно было точнее."],
			mistake: ["Это ошибка.", "Здесь стоило подумать ещё."],
			blunder: ["Увы, это зевок.", "Обидный зевок."]
		},
		strict: {
			trilliant: ["Триллиантовый ход."],
			brilliant: ["Блестящий ход."],
			great: ["Единственное верное решение."],
			best: ["Сильнейший ход."],
			excellent: ["Хороший ход."],
			good: ["Приемлемо."],
			book: ["Теория."],
			tricky: ["Практичный, но не лучший ход."],
			inaccuracy: ["Неточность."],
			mistake: ["Ошибка."],
			blunder: ["Зевок."]
		},
		tactical: {
			trilliant: ["Вот это удар!"],
			brilliant: ["Блестящий удар!", "Красота атаки!"],
			great: ["Точно в цель!"],
			best: ["Сильнейший ход.", "В самую точку."],
			excellent: ["Энергично сыграно."],
			good: ["Можно и так, но не хватает остроты.", "Слишком спокойно, но терпимо."],
			book: ["Теория."],
			tricky: ["Обожаю такие ловушки!"],
			inaccuracy: ["Инициатива уходит.", "Неточность."],
			mistake: ["Удар пропущен.", "Ошибка."],
			blunder: ["Зевок!", "Грубый просмотр!"]
		}
	};
	function compareWithBest(move, previous, tone) {
		const best = move.linesBefore[0];
		const bestEval = evalText(best, move.color);
		if (move.playedUci === move.bestUci) return `${move.playedSan} и есть лучший ход (${bestEval}).`;
		const why = say(pickMotifs(detectMotifs(move.fenBefore, move.bestUci, {
			line: best.pvUci.slice(1),
			previous: asPrevious(previous),
			ply: move.ply
		}), tone, 2));
		return `Сыграно ${move.playedSan} (${evalText(move.evalAfter, move.color)}). Лучший ход ${move.bestSan} (${bestEval})${why ? `: ${why}` : ""}.`;
	}
	var isBad = (badge) => badge === "inaccuracy" || badge === "mistake" || badge === "blunder";
	function asPrevious(move) {
		if (!move) return null;
		const to = move.playedUci.slice(2, 4);
		const lost = Board.fromFen(move.fenBefore).get(to)?.type;
		return {
			to,
			captured: move.playedSan.includes("x"),
			...lost && { lost }
		};
	}
	function collectFacts({ move, previous, isRepetition }) {
		const last = asPrevious(previous);
		const replies = move.evalAfter.pvUci;
		const bestLine = move.linesBefore[0].pvUci;
		const isBest = move.playedUci === move.bestUci;
		const played = detectMotifs(move.fenBefore, move.playedUci, {
			line: replies,
			previous: last,
			ply: move.ply,
			isRepetition: isRepetition ?? false
		});
		return {
			played,
			best: isBest ? played : detectMotifs(move.fenBefore, move.bestUci, {
				line: bestLine.slice(1),
				previous: last,
				ply: move.ply
			}),
			reply: replies[0] ? detectMotifs(move.fenAfter, replies[0], {
				line: replies.slice(1),
				previous: asPrevious(move),
				ply: move.ply + 1
			}) : [],
			replySan: move.evalAfter.pvSan[0] ?? null
		};
	}
	function say(motifs) {
		const phrases = motifs.map(describeMotif);
		const simple = phrases.filter((phrase) => !/[:,]/.test(phrase));
		const long = phrases.find((phrase) => /[:,]/.test(phrase));
		return joinAnd(long ? [...simple, long] : simple);
	}
	var inMoves = (n) => `${n} ${plural(n, "ход", "хода", "ходов")}`;
	function standing(winPct) {
		if (winPct >= 85) return {
			was: "Партия была выиграна",
			now: "победа близка"
		};
		if (winPct >= 62) return {
			was: "Был явный перевес",
			now: "перевес уже невелик"
		};
		if (winPct > 38) return {
			was: "Игра была равной",
			now: "шансы равны"
		};
		if (winPct > 15) return {
			was: "Положение было трудным",
			now: "приходится защищаться"
		};
		return {
			was: "Положение было тяжёлым",
			now: "партия проиграна"
		};
	}
	function failedSacrifice(motif, move) {
		if (!motif.code.startsWith("sacrifice")) return motif;
		const isMoved = motif.piece?.square === move.playedUci.slice(2, 4);
		return {
			...motif,
			code: isMoved ? "hangs_moved_piece" : "undefends_piece"
		};
	}
	function mateProblem(move, facts) {
		const best = move.linesBefore[0];
		const after = move.evalAfter;
		if (after.mateIn !== null && after.mateIn < 0 && !(best.mateIn !== null && best.mateIn < 0)) return `Теперь соперник ставит мат в ${inMoves(-after.mateIn)}, начиная с ${facts.replySan}.`;
		if (best.mateIn !== null && best.mateIn > 0 && !(after.mateIn !== null && after.mateIn > 0)) return `Упущен мат в ${inMoves(best.mateIn)}.`;
		return null;
	}
	function whyBad(move, facts, tone) {
		const best = move.linesBefore[0];
		const after = move.evalAfter;
		const mate = mateProblem(move, facts);
		if (mate) return mate;
		const punish = pickMotifs(facts.reply, tone, 1, ["tactic", "attack"]).filter((m) => PHRASES[m.code].weight >= 50);
		if (punish.length > 0 && facts.replySan) return `Соперник отвечает ${facts.replySan} и ${say(punish)}.`;
		const from = standing(best.winPct);
		const to = standing(after.winPct);
		if (from.was !== to.was) return `${from.was}, а теперь ${to.now}.`;
		return `Оценка меняется с ${evalText(best, move.color)} на ${evalText(after, move.color)}.`;
	}
	function formatLine(fen, sans, limit = 6) {
		const [, turn, , , , fullmove] = fen.split(" ");
		let number = Number(fullmove);
		let white = turn === "w";
		return sans.slice(0, limit).map((san, i) => {
			const prefix = white ? `${number}. ` : i === 0 ? `${number}… ` : "";
			if (!white) number += 1;
			white = !white;
			return prefix + san;
		}).join(" ");
	}
	var findShare = ({ pro }) => pro.humanFindPct < 1 ? "меньше 1%" : `${Math.round(pro.humanFindPct)}%`;
	var isRare = (move) => [
		"trilliant",
		"brilliant",
		"great"
	].includes(move.badge) && move.pro !== null && move.pro.humanFindPct <= 15;
	function humanContext(move, elo) {
		const { pro } = move;
		if (!pro) return null;
		const favourite = pro.amateurTopMoves[0];
		const parts = [`Так сыграли бы ${findShare(move)} игроков с рейтингом около ${elo}.`];
		if (favourite && favourite.uci !== move.playedUci) parts.push(`Чаще всего здесь выбирают ${favourite.san} (${Math.round(favourite.probability * 100)}%).`);
		else if (favourite && isBad(move.badge)) parts.push("Это типичная ошибка: рука сама тянется к этому ходу.");
		if (pro.sharpness > 55) parts.push("Позиция критически острая: почти любой другой ход меняет результат.");
		return parts.join(" ");
	}
	function explainMove(input) {
		const { move, tone } = input;
		const facts = collectFacts(input);
		const bad = isBad(move.badge);
		const isBest = move.playedUci === move.bestUci;
		const best = move.linesBefore[0];
		const bestText = `${move.bestSan} (${evalText(best, move.color)})`;
		const pluses = pickMotifs(facts.played, tone, 3);
		const honest = bad ? pluses.filter((m) => PHRASES[m.code].kind !== "tactic") : pluses;
		const minuses = pickMotifs(bad ? facts.played.map((m) => failedSacrifice(m, move)) : facts.played, tone, 2, ["minus"]).filter((m) => PHRASES[m.code].group !== "hang" || bad);
		const better = pickMotifs(facts.best, tone, 2);
		const verdicts = VERDICTS[tone][move.badge];
		const short = [verdicts[move.ply % verdicts.length]];
		if (bad) {
			const hang = minuses.find((m) => PHRASES[m.code].group === "hang");
			short.push(hang && !mateProblem(move, facts) ? `${move.playedSan} ${describeMotif(hang)}.` : whyBad(move, facts, tone));
			short.push(better.length > 0 ? `Сильнее ${bestText}: ${say(better.slice(0, 1))}.` : `Сильнее ${bestText}.`);
		} else if (move.badge === "book" && input.openingRu) short.push(`${input.openingRu}.`);
		else {
			if (honest.length > 0) short.push(`${move.playedSan} ${say(honest.slice(0, 2))}.`);
			if (isRare(move)) short.push(`Его нашли бы лишь ${findShare(move)} игроков.`);
			if (move.badge === "tricky") short.push(`Объективно сильнее ${bestText}, но сопернику теперь легко ошибиться.`);
			else if (!isBest && move.winLossPct > 1.5) short.push(`Чуть точнее ${bestText}.`);
		}
		const sections = [];
		const add = (title, ...sentences) => {
			const text = sentences.filter(Boolean).join(" ");
			if (text) sections.push({
				title,
				text
			});
		};
		add("Что сделал ход", honest.length > 0 && `${move.playedSan} ${say(honest)}.`, honest.length === 0 && !bad && `${move.playedSan} не меняет оценку: ${evalText(move.evalAfter, move.color)}.`, minuses.length > 0 && `${honest.length > 0 ? "Минус:" : move.playedSan} ${say(minuses)}.`);
		if (bad) add("В чём проблема", whyBad(move, facts, tone));
		if (!isBest) add(bad ? "Как было лучше" : "Другой сильный ход", better.length > 0 ? `${bestText}: ${say(better)}.` : `${bestText}.`, best.pvSan.length > 1 && `Вариант: ${formatLine(move.fenBefore, best.pvSan)}.`);
		else if (move.evalAfter.pvSan.length > 1) {
			const line = best.pvSan.length > 1 ? best.pvSan : [move.playedSan, ...move.evalAfter.pvSan];
			add("Как продолжить", `Главный вариант: ${formatLine(move.fenBefore, line)}.`);
		}
		if (facts.replySan && move.evalAfter.mateIn !== 0) {
			const threat = pickMotifs(facts.reply, tone, 2);
			add("Лучший ответ соперника", threat.length > 0 ? `${facts.replySan} ${say(threat)}.` : `${facts.replySan}.`);
		}
		add("Как играют люди", humanContext(move, input.elo));
		return {
			motifs: [...new Set(facts.played.map((motif) => motif.code))],
			short: short.join(" "),
			sections,
			detailed: sections.map(({ title, text }) => `${title}. ${text}`).join("\n")
		};
	}
	function hashText(text) {
		let a = 0xdeadbeef;
		let b = 0x41c6ce57;
		for (let i = 0; i < text.length; i += 1) {
			const code = text.charCodeAt(i);
			a = Math.imul(a ^ code, 0x9e3779b1);
			b = Math.imul(b ^ code, 0x5f356495);
		}
		a = Math.imul(a ^ a >>> 16, 0x85ebca6b) ^ Math.imul(b ^ b >>> 13, 0xc2b2ae35);
		b = Math.imul(b ^ b >>> 16, 0x85ebca6b) ^ Math.imul(a ^ a >>> 13, 0xc2b2ae35);
		return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
	}
	function gameIdOf(game) {
		return hashText(`${`${game.white.name}|${game.black.name}`.toLowerCase()}|${game.initialFen}|${game.moves.map((move) => move.uci).join(" ")}`);
	}
	var NO_NICKS = {
		chesscom: "",
		lichess: ""
	};
	var loadNicks = () => ({
		...NO_NICKS,
		...readSetting("nicks", {})
	});
	var saveNicks = (nicks) => writeSetting("nicks", nicks);
	function ownSide(game, nicks, bottom) {
		const own = [nicks.chesscom, nicks.lichess].filter(Boolean).map((nick) => nick.toLowerCase());
		if (own.length === 0) return bottom;
		if (own.includes(game.white.name.toLowerCase())) return "w";
		return own.includes(game.black.name.toLowerCase()) ? "b" : null;
	}
	function collectFinds(review, side) {
		const { game, id: gameId } = review;
		const [player, opponent] = side === "w" ? [game.white, game.black] : [game.black, game.white];
		return review.moves.flatMap((move) => {
			if (move.color !== side || move.badge !== "trilliant" && move.badge !== "brilliant") return [];
			return [{
				id: `${gameId}:${move.ply}`,
				gameId,
				ply: move.ply,
				savedAt: review.savedAt,
				badge: move.badge,
				san: move.playedSan,
				uci: move.playedUci,
				color: move.color,
				fenBefore: move.fenBefore,
				fenAfter: move.fenAfter,
				fragment: formatLine(move.fenBefore, [move.playedSan, ...move.evalAfter.pvSan], 6),
				pgn: game.pgn,
				player: player.name,
				opponent: opponent.name,
				date: game.date,
				humanFindPct: move.pro?.humanFindPct ?? null,
				sharpness: move.pro?.sharpness ?? null
			}];
		});
	}
	var STORED_PV = 10;
	var trimReview = (review) => ({
		...review,
		moves: review.moves.map(trimMove)
	});
	function trimMove(move) {
		const trim = (line) => ({
			...line,
			pvUci: line.pvUci.slice(0, STORED_PV),
			pvSan: line.pvSan.slice(0, STORED_PV)
		});
		return {
			...move,
			linesBefore: move.linesBefore.map(trim),
			evalAfter: trim(move.evalAfter)
		};
	}
	async function saveReview(review, side) {
		await putReviews([trimReview(review)]);
		return saveFinds(review, side);
	}
	async function saveFinds(review, side) {
		if (!side) return 0;
		const finds = collectFinds(review, side);
		await replaceGameFinds(review.id, finds);
		if (hasSharedStorage()) writeSetting("collectionVersions", {
			...readSetting("collectionVersions", {}),
			[review.id]: review.savedAt
		});
		await syncSharedFinds();
		return finds.length;
	}
	function latestFinds(finds, versions) {
		const latest = new Map(Object.entries(versions));
		for (const { gameId, savedAt } of finds) latest.set(gameId, Math.max(latest.get(gameId) ?? 0, savedAt));
		return finds.filter((find) => find.savedAt >= latest.get(find.gameId));
	}
	var isFind = (value) => {
		const find = value;
		return typeof find?.id === "string" && typeof find.gameId === "string" && typeof find.san === "string" && typeof find.uci === "string" && typeof find.fenBefore === "string" && typeof find.fenAfter === "string" && typeof find.pgn === "string" && typeof find.savedAt === "number" && Number.isInteger(find.ply) && find.ply > 0 && (find.badge === "trilliant" || find.badge === "brilliant");
	};
	async function syncSharedFinds() {
		if (!hasSharedStorage()) return;
		const shared = readSetting("collection", []).filter(isFind);
		const local = await getFinds();
		const merged = new Map(local.map((find) => [find.id, find]));
		for (const find of shared) if ((merged.get(find.id)?.savedAt ?? 0) < find.savedAt) merged.set(find.id, find);
		const kept = latestFinds([...merged.values()], readSetting("collectionVersions", {}));
		const keptIds = new Set(kept.map((find) => find.id));
		await deleteFinds(local.filter((find) => !keptIds.has(find.id)).map((find) => find.id));
		await putFinds(kept);
		writeSetting("collection", kept);
	}
	var PORTABLE_SETTINGS = [
		"nicks",
		"coach",
		"depthProfile",
		"voice"
	];
	async function exportBackup() {
		const settings = {};
		for (const key of PORTABLE_SETTINGS) {
			const value = readSetting(key, null);
			if (value !== null) settings[key] = value;
		}
		return {
			format: "chess-pro-coach",
			version: 1,
			exportedAt: new Date().toISOString(),
			finds: await getFinds(),
			reviews: await getReviews(),
			coaches: await getCoaches(),
			settings
		};
	}
	var isAnalyzedMove = (value) => {
		const move = value;
		return typeof move?.playedUci === "string" && typeof move.fenBefore === "string" && Array.isArray(move.linesBefore) && move.linesBefore.length > 0 && Array.isArray(move.evalAfter?.pvSan) && (move.pro === null || Array.isArray(move.pro?.amateurTopMoves));
	};
	var isReview = (value) => {
		const review = value;
		return typeof review?.id === "string" && typeof review.savedAt === "number" && typeof review.game?.pgn === "string" && Array.isArray(review.game.moves) && Array.isArray(review.moves) && review.moves.length === review.game.moves.length && review.moves.every(isAnalyzedMove) && typeof review.accuracy === "object" && typeof review.opening === "object";
	};
	var isCoach = (value) => {
		const coach = value;
		return typeof coach?.id === "string" && typeof coach.nameRu === "string" && typeof coach.avatarDataUrl === "string" && coach.avatarDataUrl.startsWith("data:image/");
	};
	async function importBackup(text) {
		let backup;
		try {
			backup = JSON.parse(text);
		} catch {
			throw new Error("Это не файл JSON или он повреждён.");
		}
		if (backup?.format !== "chess-pro-coach") throw new Error("Это файл другой программы.");
		if (backup.version !== 1) throw new Error("Файл создан более новой версией. Обновите скрипт.");
		const newer = (incoming, current) => {
			const known = new Map(current.map((item) => [item.id, item.savedAt]));
			return incoming.filter((item) => (known.get(item.id) ?? 0) < item.savedAt);
		};
		const known = await getReviews();
		const versions = Object.fromEntries(known.map((review) => [review.id, review.savedAt]));
		const local = await getFinds();
		const incoming = (backup.finds ?? []).filter(isFind);
		const kept = new Set(latestFinds([...local, ...incoming], versions));
		await deleteFinds(local.filter((find) => !kept.has(find)).map((find) => find.id));
		const finds = newer(incoming, local).filter((find) => kept.has(find));
		const reviews = newer((backup.reviews ?? []).filter(isReview), known);
		await putFinds(finds);
		await putReviews(reviews);
		for (const coach of (backup.coaches ?? []).filter(isCoach)) await putCoach(coach);
		for (const key of PORTABLE_SETTINGS) if (backup.settings && key in backup.settings) writeSetting(key, backup.settings[key]);
		await syncSharedFinds();
		return {
			finds: finds.length,
			reviews: reviews.length
		};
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
	function sharpness(gap, blunderProbability) {
		return clamp(0, 100, Math.round(1.1 * gap + 55 * blunderProbability));
	}
	function lineGap({ winBefore, winSecond }) {
		return winSecond === null ? 0 : Math.max(0, winBefore - winSecond);
	}
	function isTrilliant(f) {
		if (f.humanProbability === null) return false;
		return f.isEngineBest && f.deltaW <= 2 && lineGap(f) >= 12 && f.winBefore >= 15 && f.winBefore <= 88 && f.humanProbability <= (f.isSacrifice ? .08 : .05);
	}
	function isBrilliant(f) {
		if (f.winSecond === null) return false;
		const isNeeded = f.winBefore <= 88 || f.isEngineBest;
		if (f.isSacrifice && isNeeded && f.deltaW <= 3 && f.winAfter >= 45) return true;
		return f.isEngineBest && f.humanProbability !== null && f.deltaW <= 2 && lineGap(f) >= 8 && f.humanProbability <= .12 && f.winBefore >= 20 && f.winBefore <= 85;
	}
	function isGreat(f) {
		if (!f.isEngineBest || f.winSecond === null || f.isRecapture || lineGap(f) < 12) return false;
		if (f.humanProbability !== null && f.humanProbability > .7) return false;
		const saves = f.winBefore >= 45 && f.winSecond <= 40;
		const hardDefence = f.winBefore < 50 && f.humanProbability !== null && f.humanProbability <= .2;
		return f.punishesError || saves || hardDefence;
	}
	function isTricky(f) {
		return f.deltaW >= 3 && f.deltaW <= 10 && f.trickGain !== null && f.trickGain >= .15;
	}
	function classifyFull(f) {
		if (f.inBook) return "book";
		if (isTrilliant(f)) return "trilliant";
		if (isBrilliant(f)) return "brilliant";
		if (isGreat(f)) return "great";
		if (isTricky(f)) return "tricky";
		return classifyMove(f.deltaW, f.isEngineBest);
	}
	var EXPECTED_ACCURACY_AT_1500 = 74;
	var EXPECTED_ACCURACY_PER_POINT = .006;
	function expectedAccuracy(elo) {
		return EXPECTED_ACCURACY_AT_1500 + (elo - 1500) * EXPECTED_ACCURACY_PER_POINT;
	}
	function gameElo(baseElo, accuracy, moveCount) {
		const confidence = Math.min(1, moveCount / 12);
		const shift = (accuracy - expectedAccuracy(baseElo)) * 22 * confidence;
		return Math.round(clamp(400, 2900, baseElo + shift));
	}
	function moveRatingDelta(accuracy, expectedHumanAccuracy, positionSharpness) {
		const factor = .5 + 1.5 * positionSharpness / 100;
		return Math.round((accuracy - expectedHumanAccuracy) * factor) + 0;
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
	async function runPool(engines, items, task) {
		let next = 0;
		await Promise.all(engines.map(async (engine) => {
			while (next < items.length) await task(engine, items[next++]);
		}));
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
			const ending = terminalLine(replay, i === total - 1);
			if (ending) positions[i] = [ending];
		}
		const terminal = new Set(positions.flatMap((lines, i) => lines ? [i] : []));
		const moves = game.moves.map(() => null);
		let done = terminal.size;
		let work = total;
		const search = (engine, i, extraDepth = 0) => engine.analyse({
			initialFen: game.initialFen,
			movesUci: movesUci.slice(0, i),
			depth: depth + extraDepth,
			movetimeMs: movetimeMs * (extraDepth > 0 ? 2 : 1),
			signal
		});
		const rebuildAround = (i) => {
			for (const index of [i - 1, i]) {
				const before = positions[index];
				const after = positions[index + 1];
				const move = game.moves[index];
				if (move && before && after) moves[index] = buildMove(move, before, after);
			}
		};
		const report = () => onProgress?.(done, work + 1, [...moves]);
		const blocks = [];
		for (let i = 0; i < total; i += 1) {
			if (terminal.has(i)) continue;
			const block = blocks.at(-1);
			if (block && block.length < BLOCK_SIZE) block.push(i);
			else blocks.push([i]);
		}
		await runPool(engines, blocks, async (engine, block) => {
			for (const i of block) {
				positions[i] = await search(engine, i);
				done += 1;
				rebuildAround(i);
				report();
			}
		});
		const deepened = new Set();
		for (;;) {
			const queue = new Set();
			for (let i = game.moves.length - 1; i >= 0; i -= 1) {
				if (!contradicts(game.moves[i], positions[i], positions[i + 1])) continue;
				if (queue.has(i + 1)) continue;
				if (!deepened.has(i)) queue.add(i);
				else if (!deepened.has(i + 1) && !terminal.has(i + 1)) queue.add(i + 1);
			}
			if (queue.size === 0) break;
			work += queue.size;
			report();
			await runPool(engines, [...queue], async (engine, i) => {
				positions[i] = await search(engine, i, RECHECK_EXTRA_DEPTH);
				deepened.add(i);
				done += 1;
				rebuildAround(i);
				report();
			});
		}
		onProgress?.(work, work, [...moves]);
		const result = moves;
		return {
			moves: result,
			accuracy: gameAccuracy(positions.map((lines, i) => {
				const color = i < game.moves.length ? game.moves[i].color : opposite(game.moves.at(-1).color);
				const win = winPctFromScore(lines[0]);
				return color === "w" ? win : 100 - win;
			}), result),
			positions
		};
	}
	var opposite = (color) => color === "w" ? "b" : "w";
	var ENDPOINT = "https://explorer.lichess.org/lichess";
	var CACHE_MS = 2592e6;
	var RATE_LIMIT_PAUSE_MS = 6e4;
	var RATING_GROUPS = [
		0,
		1e3,
		1200,
		1400,
		1600,
		1800,
		2e3,
		2200,
		2500
	];
	function ratingGroup(elo) {
		return RATING_GROUPS.findLast((group) => group <= elo) ?? 0;
	}
	var CASTLING = {
		e1h1: "e1g1",
		e1a1: "e1c1",
		e8h8: "e8g8",
		e8a8: "e8c8"
	};
	function parseExplorer(data, legalUci) {
		const response = data;
		if (!response || !Array.isArray(response.moves)) return null;
		const games = (entry) => entry.white + entry.draws + entry.black;
		const total = games(response);
		const legal = new Set(legalUci);
		const listed = response.moves.reduce((sum, move) => sum + games(move), 0);
		const share = new Map();
		for (const move of response.moves) {
			const castling = CASTLING[move.uci];
			const uci = !legal.has(move.uci) && castling ? castling : move.uci;
			if (listed > 0 && legal.has(uci)) share.set(uci, games(move) / listed);
		}
		return {
			total,
			share
		};
	}
	var LichessExplorer = class {
		token;
		pausedUntil = 0;
		problem = null;
		constructor(token) {
			this.token = token;
		}
		async stats(fen, elo, legalUci) {
			if (this.problem) return null;
			assertAnalysisAllowed();
			const position = fen.split(" ").slice(0, 4).join(" ");
			const group = ratingGroup(elo);
			const key = `${group}|${position}`;
			const cached = await getExplorer(key).catch(() => void 0);
			if (cached && Date.now() - cached.savedAt < CACHE_MS) return parseExplorer(cached.data, legalUci);
			if (Date.now() < this.pausedUntil) return null;
			const query = new URLSearchParams({
				variant: "standard",
				fen: `${position} 0 1`,
				speeds: "blitz,rapid,classical",
				ratings: String(group),
				moves: "30",
				topGames: "0",
				recentGames: "0"
			});
			try {
				const { status, data } = await requestJson(`${ENDPOINT}?${query}`, { headers: { Authorization: `Bearer ${this.token}` } });
				if (status === 401 || status === 403) this.problem = "Lichess не принял токен: проверьте его в настройках.";
				else if (status === 429) this.pausedUntil = Date.now() + RATE_LIMIT_PAUSE_MS;
				if (status !== 200) return null;
				const stats = parseExplorer(data, legalUci);
				if (stats) await putExplorer(key, {
					savedAt: Date.now(),
					data
				}).catch(() => void 0);
				return stats;
			} catch {
				this.pausedUntil = Date.now() + RATE_LIMIT_PAUSE_MS;
				return null;
			}
		}
	};
	function mergePredictions(maia, stats) {
		if (stats.total < 100) return maia;
		const weight = stats.total / (stats.total + 300);
		return maia.map((move) => ({
			...move,
			probability: (1 - weight) * move.probability + weight * (stats.share.get(move.uci) ?? 0),
			source: "hybrid"
		})).sort((a, b) => b.probability - a.probability);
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
	var jsContent = "(function() {\n	// node_modules/onnxruntime-web/dist/ort.wasm.bundle.min.mjs\n	/*!\n	* ONNX Runtime Web v1.31.1\n	* Copyright (c) Microsoft Corporation. All rights reserved.\n	* Licensed under the MIT License.\n	*/\n	var nr = Object.defineProperty;\n	var hs = Object.getOwnPropertyDescriptor;\n	var ws = Object.getOwnPropertyNames;\n	var bs = Object.prototype.hasOwnProperty;\n	var or = ((r) => typeof require < \"u\" ? require : typeof Proxy < \"u\" ? new Proxy(r, { get: (t, a) => (typeof require < \"u\" ? require : t)[a] }) : r)(function(r) {\n		if (typeof require < \"u\") return require.apply(this, arguments);\n		throw Error(\"Dynamic require of \\\"\" + r + \"\\\" is not supported\");\n	});\n	var M = (r, t, a) => () => {\n		if (a) throw a[0];\n		try {\n			return r && (t = r(r = 0)), t;\n		} catch (u) {\n			throw a = [u], u;\n		}\n	};\n	var pt = (r, t) => {\n		for (var a in t) nr(r, a, {\n			get: t[a],\n			enumerable: !0\n		});\n	}, ys = (r, t, a, u) => {\n		if (t && typeof t == \"object\" || typeof t == \"function\") for (let o of ws(t)) !bs.call(r, o) && o !== a && nr(r, o, {\n			get: () => t[o],\n			enumerable: !(u = hs(t, o)) || u.enumerable\n		});\n		return r;\n	};\n	var ar = (r) => ys(nr({}, \"__esModule\", { value: !0 }), r);\n	var Qe, Le, gn, et, En, Tn, Sn, mt = M(() => {\n		\"use strict\";\n		Qe = /* @__PURE__ */ new Map(), Le = [], gn = /* @__PURE__ */ new WeakMap(), et = (r, t, a) => {\n			if (t && typeof t.init == \"function\" && typeof t.createInferenceSessionHandler == \"function\") {\n				let u = Qe.get(r);\n				if (u === void 0) Qe.set(r, {\n					backend: t,\n					priority: a\n				});\n				else {\n					if (u.priority > a) return;\n					if (u.priority === a && u.backend !== t) throw new Error(`cannot register backend \"${r}\" using priority ${a}`);\n				}\n				if (a >= 0) {\n					let o = Le.indexOf(r);\n					o !== -1 && Le.splice(o, 1);\n					for (let d = 0; d < Le.length; d++) if (Qe.get(Le[d]).priority <= a) {\n						Le.splice(d, 0, r);\n						return;\n					}\n					Le.push(r);\n				}\n				return;\n			}\n			throw new TypeError(\"not a valid backend\");\n		}, En = async (r) => {\n			let t = Qe.get(r);\n			if (!t) return \"backend not found.\";\n			if (t.initialized) return t.backend;\n			if (t.aborted) return t.error;\n			{\n				let a = !!t.initPromise;\n				try {\n					if (!a) {\n						let u = t.backend, o = gn.get(u);\n						t.initPromise = o ? o.then(async () => u.init(r), async () => u.init(r)) : u.init(r), gn.set(u, t.initPromise);\n					}\n					return await t.initPromise, t.initialized = !0, t.backend;\n				} catch (u) {\n					return a || (t.error = `${u}`, t.aborted = !0), t.error;\n				} finally {\n					delete t.initPromise;\n				}\n			}\n		}, Tn = async (r) => {\n			let t = r.executionProviders || [], a = t.map((l) => typeof l == \"string\" ? l : l.name), u = a.length === 0 ? Le : a, o, d = [], w = /* @__PURE__ */ new Set();\n			for (let l of u) {\n				let m = await En(l);\n				typeof m == \"string\" ? d.push({\n					name: l,\n					err: m\n				}) : (o || (o = m), o === m && w.add(l));\n			}\n			if (!o) throw new Error(`no available backend found. ERR: ${d.map((l) => `[${l.name}] ${l.err}`).join(\", \")}`);\n			for (let { name: l, err: m } of d) a.includes(l) && console.warn(`removing requested execution provider \"${l}\" from session options because it is not available: ${m}`);\n			let c = t.filter((l) => w.has(typeof l == \"string\" ? l : l.name));\n			return [o, new Proxy(r, { get: (l, m) => m === \"executionProviders\" ? c : Reflect.get(l, m) })];\n		}, Sn = async () => {\n			let r = [];\n			for (let a of Le) {\n				if (typeof Qe.get(a).backend.createLoraAdapterHandler != \"function\") continue;\n				let u = await En(a);\n				if (typeof u != \"string\") return u;\n				r.push({\n					name: a,\n					err: u\n				});\n			}\n			let t = r.length === 0 ? \"\" : ` ERR: ${r.map((a) => `[${a.name}] ${a.err}`).join(\", \")}`;\n			throw new Error(`no available backend supports LoRA adapters.${t}`);\n		};\n	});\n	var vn = M(() => {\n		\"use strict\";\n		mt();\n	});\n	var An, On = M(() => {\n		\"use strict\";\n		An = \"1.31.1\";\n	});\n	var In, K, sr = M(() => {\n		\"use strict\";\n		On();\n		In = \"warning\", K = {\n			wasm: {},\n			webgl: {},\n			webgpu: {},\n			versions: { common: An },\n			set logLevel(r) {\n				if (r !== void 0) {\n					if (typeof r != \"string\" || [\n						\"verbose\",\n						\"info\",\n						\"warning\",\n						\"error\",\n						\"fatal\"\n					].indexOf(r) === -1) throw new Error(`Unsupported logging level: ${r}`);\n					In = r;\n				}\n			},\n			get logLevel() {\n				return In;\n			}\n		};\n		Object.defineProperty(K, \"logLevel\", { enumerable: !0 });\n	});\n	var Y, Ln = M(() => {\n		\"use strict\";\n		sr();\n		Y = K;\n	});\n	var Bn, _n, de, le, De, Pe, ht = M(() => {\n		\"use strict\";\n		sr();\n		Bn = (r, t) => {\n			(typeof K.trace > \"u\" ? !K.wasm.trace : !K.trace) || console.timeStamp(`${r}::ORT::${t}`);\n		}, _n = (r, t) => {\n			let a = (/* @__PURE__ */ new Error()).stack?.split(/\\r\\n|\\r|\\n/g) || [], u = !1;\n			for (let o = 0; o < a.length; o++) {\n				if (u && !a[o].includes(\"TRACE_FUNC\")) {\n					let d = `FUNC_${r}::${a[o].trim().split(\" \")[1]}`;\n					t && (d += `::${t}`), Bn(\"CPU\", d);\n					return;\n				}\n				a[o].includes(\"TRACE_FUNC\") && (u = !0);\n			}\n		}, de = (r) => {\n			(typeof K.trace > \"u\" ? !K.wasm.trace : !K.trace) || _n(\"BEGIN\", r);\n		}, le = (r) => {\n			(typeof K.trace > \"u\" ? !K.wasm.trace : !K.trace) || _n(\"END\", r);\n		}, De = (r) => {\n			(typeof K.trace > \"u\" ? !K.wasm.trace : !K.trace) || console.time(`ORT::${r}`);\n		}, Pe = (r) => {\n			(typeof K.trace > \"u\" ? !K.wasm.trace : !K.trace) || console.timeEnd(`ORT::${r}`);\n		};\n	});\n	var We, ir = M(() => {\n		\"use strict\";\n		mt();\n		ht();\n		We = class r {\n			constructor(t, a) {\n				this.backend = t, this.handler = a;\n			}\n			static async create(t) {\n				if (de(), typeof t != \"string\" && !(t instanceof Uint8Array)) throw new TypeError(\"Unexpected argument[0]: must be 'path' or 'buffer'.\");\n				let a = await Sn(), u = await a.createLoraAdapterHandler(t);\n				return le(), new r(a, u);\n			}\n			async release() {\n				return this.handler.dispose();\n			}\n		};\n	});\n	var Dn, Pn, xn = M(() => {\n		\"use strict\";\n		Dn = (r, t) => {\n			let a = typeof document < \"u\" ? document.createElement(\"canvas\") : new OffscreenCanvas(1, 1);\n			a.width = r.dims[3], a.height = r.dims[2];\n			let u = a.getContext(\"2d\");\n			if (u != null) {\n				let o, d;\n				t?.tensorLayout !== void 0 && t.tensorLayout === \"NHWC\" ? (o = r.dims[2], d = r.dims[3]) : (o = r.dims[3], d = r.dims[2]);\n				let w = t?.format !== void 0 ? t.format : \"RGB\", c = t?.norm, l, m;\n				c === void 0 || c.mean === void 0 ? l = [\n					255,\n					255,\n					255,\n					255\n				] : typeof c.mean == \"number\" ? l = [\n					c.mean,\n					c.mean,\n					c.mean,\n					c.mean\n				] : (l = [\n					c.mean[0],\n					c.mean[1],\n					c.mean[2],\n					0\n				], c.mean[3] !== void 0 && (l[3] = c.mean[3])), c === void 0 || c.bias === void 0 ? m = [\n					0,\n					0,\n					0,\n					0\n				] : typeof c.bias == \"number\" ? m = [\n					c.bias,\n					c.bias,\n					c.bias,\n					c.bias\n				] : (m = [\n					c.bias[0],\n					c.bias[1],\n					c.bias[2],\n					0\n				], c.bias[3] !== void 0 && (m[3] = c.bias[3]));\n				let h = d * o, g = 0, y = h, T = h * 2, S = -1;\n				w === \"RGBA\" ? (g = 0, y = h, T = h * 2, S = h * 3) : w === \"RGB\" ? (g = 0, y = h, T = h * 2) : w === \"RBG\" && (g = 0, T = h, y = h * 2);\n				for (let U = 0; U < d; U++) for (let $ = 0; $ < o; $++) {\n					let v = (r.data[g++] - m[0]) * l[0], O = (r.data[y++] - m[1]) * l[1], R = (r.data[T++] - m[2]) * l[2], C = S === -1 ? 255 : (r.data[S++] - m[3]) * l[3];\n					u.fillStyle = \"rgba(\" + v + \",\" + O + \",\" + R + \",\" + C + \")\", u.fillRect($, U, 1, 1);\n				}\n				if (\"toDataURL\" in a) return a.toDataURL();\n				throw new Error(\"toDataURL is not supported\");\n			} else throw new Error(\"Can not access image data\");\n		}, Pn = (r, t) => {\n			let a = typeof document < \"u\" ? document.createElement(\"canvas\").getContext(\"2d\") : new OffscreenCanvas(1, 1).getContext(\"2d\"), u;\n			if (a != null) {\n				let o, d, w;\n				t?.tensorLayout !== void 0 && t.tensorLayout === \"NHWC\" ? (o = r.dims[2], d = r.dims[1], w = r.dims[3]) : (o = r.dims[3], d = r.dims[2], w = r.dims[1]);\n				let c = t !== void 0 && t.format !== void 0 ? t.format : \"RGB\", l = t?.norm, m, h;\n				l === void 0 || l.mean === void 0 ? m = [\n					255,\n					255,\n					255,\n					255\n				] : typeof l.mean == \"number\" ? m = [\n					l.mean,\n					l.mean,\n					l.mean,\n					l.mean\n				] : (m = [\n					l.mean[0],\n					l.mean[1],\n					l.mean[2],\n					255\n				], l.mean[3] !== void 0 && (m[3] = l.mean[3])), l === void 0 || l.bias === void 0 ? h = [\n					0,\n					0,\n					0,\n					0\n				] : typeof l.bias == \"number\" ? h = [\n					l.bias,\n					l.bias,\n					l.bias,\n					l.bias\n				] : (h = [\n					l.bias[0],\n					l.bias[1],\n					l.bias[2],\n					0\n				], l.bias[3] !== void 0 && (h[3] = l.bias[3]));\n				let g = d * o;\n				if (t !== void 0 && (t.format !== void 0 && w === 4 && t.format !== \"RGBA\" || w === 3 && t.format !== \"RGB\" && t.format !== \"BGR\")) throw new Error(\"Tensor format doesn't match input tensor dims\");\n				let y = 4, T = 0, S = 1, U = 2, $ = 3, v = 0, O = g, R = g * 2, C = -1;\n				c === \"RGBA\" ? (v = 0, O = g, R = g * 2, C = g * 3) : c === \"RGB\" ? (v = 0, O = g, R = g * 2) : c === \"RBG\" && (v = 0, R = g, O = g * 2), u = a.createImageData(o, d);\n				for (let G = 0; G < d * o; T += y, S += y, U += y, $ += y, G++) u.data[T] = (r.data[v++] - h[0]) * m[0], u.data[S] = (r.data[O++] - h[1]) * m[1], u.data[U] = (r.data[R++] - h[2]) * m[2], u.data[$] = C === -1 ? 255 : (r.data[C++] - h[3]) * m[3];\n			} else throw new Error(\"Can not access image data\");\n			return u;\n		};\n	});\n	var ur, Un, Cn, Mn, Rn, Nn, Fn = M(() => {\n		\"use strict\";\n		wt();\n		ur = (r, t) => {\n			if (r === void 0) throw new Error(\"Image buffer must be defined\");\n			if (t.height === void 0 || t.width === void 0) throw new Error(\"Image height and width must be defined\");\n			if (t.tensorLayout === \"NHWC\") throw new Error(\"NHWC Tensor layout is not supported yet\");\n			let { height: a, width: u } = t, o = t.norm ?? {\n				mean: 255,\n				bias: 0\n			}, d, w;\n			typeof o.mean == \"number\" ? d = [\n				o.mean,\n				o.mean,\n				o.mean,\n				o.mean\n			] : d = [\n				o.mean[0],\n				o.mean[1],\n				o.mean[2],\n				o.mean[3] ?? 255\n			], typeof o.bias == \"number\" ? w = [\n				o.bias,\n				o.bias,\n				o.bias,\n				o.bias\n			] : w = [\n				o.bias[0],\n				o.bias[1],\n				o.bias[2],\n				o.bias[3] ?? 0\n			];\n			let c = t.format !== void 0 ? t.format : \"RGBA\", l = t.tensorFormat !== void 0 && t.tensorFormat !== void 0 ? t.tensorFormat : \"RGB\", m = a * u, h = l === \"RGBA\" ? new Float32Array(m * 4) : new Float32Array(m * 3), g = 4, y = 0, T = 1, S = 2, U = 3, $ = 0, v = m, O = m * 2, R = -1;\n			c === \"RGB\" && (g = 3, y = 0, T = 1, S = 2, U = -1), l === \"RGBA\" ? R = m * 3 : l === \"RBG\" ? ($ = 0, O = m, v = m * 2) : l === \"BGR\" && (O = 0, v = m, $ = m * 2);\n			for (let G = 0; G < m; G++, y += g, S += g, T += g, U += g) h[$++] = (r[y] + w[0]) / d[0], h[v++] = (r[T] + w[1]) / d[1], h[O++] = (r[S] + w[2]) / d[2], R !== -1 && U !== -1 && (h[R++] = (r[U] + w[3]) / d[3]);\n			return l === \"RGBA\" ? new re(\"float32\", h, [\n				1,\n				4,\n				a,\n				u\n			]) : new re(\"float32\", h, [\n				1,\n				3,\n				a,\n				u\n			]);\n		}, Un = async (r, t) => {\n			let a = typeof HTMLImageElement < \"u\" && r instanceof HTMLImageElement, u = typeof ImageData < \"u\" && r instanceof ImageData, o = typeof ImageBitmap < \"u\" && r instanceof ImageBitmap, d = typeof r == \"string\", w, c = t ?? {}, l = () => {\n				if (typeof document < \"u\") return document.createElement(\"canvas\");\n				if (typeof OffscreenCanvas < \"u\") return new OffscreenCanvas(1, 1);\n				throw new Error(\"Canvas is not supported\");\n			}, m = (h) => typeof HTMLCanvasElement < \"u\" && h instanceof HTMLCanvasElement || h instanceof OffscreenCanvas ? h.getContext(\"2d\") : null;\n			if (a) {\n				let h = l();\n				h.width = r.width, h.height = r.height;\n				let g = m(h);\n				if (g != null) {\n					let y = r.height, T = r.width;\n					if (t !== void 0 && t.resizedHeight !== void 0 && t.resizedWidth !== void 0 && (y = t.resizedHeight, T = t.resizedWidth), t !== void 0) {\n						if (c = t, t.tensorFormat !== void 0) throw new Error(\"Image input config format must be RGBA for HTMLImageElement\");\n						c.tensorFormat = \"RGBA\", c.height = y, c.width = T;\n					} else c.tensorFormat = \"RGBA\", c.height = y, c.width = T;\n					g.drawImage(r, 0, 0), w = g.getImageData(0, 0, T, y).data;\n				} else throw new Error(\"Can not access image data\");\n			} else if (u) {\n				let h, g;\n				if (t !== void 0 && t.resizedWidth !== void 0 && t.resizedHeight !== void 0 ? (h = t.resizedHeight, g = t.resizedWidth) : (h = r.height, g = r.width), t !== void 0 && (c = t), c.format = \"RGBA\", c.height = h, c.width = g, t !== void 0) {\n					let y = l();\n					y.width = g, y.height = h;\n					let T = m(y);\n					if (T != null) T.putImageData(r, 0, 0), w = T.getImageData(0, 0, g, h).data;\n					else throw new Error(\"Can not access image data\");\n				} else w = r.data;\n			} else if (o) {\n				if (t === void 0) throw new Error(\"Please provide image config with format for Imagebitmap\");\n				let h = l();\n				h.width = r.width, h.height = r.height;\n				let g = m(h);\n				if (g != null) {\n					let y = r.height, T = r.width;\n					return g.drawImage(r, 0, 0, T, y), w = g.getImageData(0, 0, T, y).data, c.height = y, c.width = T, ur(w, c);\n				} else throw new Error(\"Can not access image data\");\n			} else {\n				if (d) return new Promise((h, g) => {\n					let y = l(), T = m(y);\n					if (!r || !T) return g();\n					let S = new Image();\n					S.crossOrigin = \"Anonymous\", S.src = r, S.onload = () => {\n						y.width = S.width, y.height = S.height, T.drawImage(S, 0, 0, y.width, y.height);\n						let U = T.getImageData(0, 0, y.width, y.height);\n						c.height = y.height, c.width = y.width, h(ur(U.data, c));\n					};\n				});\n				throw new Error(\"Input data provided is not supported - aborted tensor creation\");\n			}\n			if (w !== void 0) return ur(w, c);\n			throw new Error(\"Input data provided is not supported - aborted tensor creation\");\n		}, Cn = (r, t) => {\n			let { width: a, height: u, download: o, dispose: d } = t;\n			return new re({\n				location: \"texture\",\n				type: \"float32\",\n				texture: r,\n				dims: [\n					1,\n					u,\n					a,\n					4\n				],\n				download: o,\n				dispose: d\n			});\n		}, Mn = (r, t) => {\n			let { dataType: a, dims: u, download: o, dispose: d } = t;\n			return new re({\n				location: \"gpu-buffer\",\n				type: a ?? \"float32\",\n				gpuBuffer: r,\n				dims: u,\n				download: o,\n				dispose: d\n			});\n		}, Rn = (r, t) => {\n			let { dataType: a, dims: u, download: o, dispose: d } = t;\n			return new re({\n				location: \"ml-tensor\",\n				type: a ?? \"float32\",\n				mlTensor: r,\n				dims: u,\n				download: o,\n				dispose: d\n			});\n		}, Nn = (r, t, a) => new re({\n			location: \"cpu-pinned\",\n			type: r,\n			data: t,\n			dims: a ?? [t.length]\n		});\n	});\n	var xe, tt, kn, Wn, Gn = M(() => {\n		\"use strict\";\n		xe = /* @__PURE__ */ new Map([\n			[\"float32\", Float32Array],\n			[\"uint8\", Uint8Array],\n			[\"int8\", Int8Array],\n			[\"uint16\", Uint16Array],\n			[\"int16\", Int16Array],\n			[\"int32\", Int32Array],\n			[\"bool\", Uint8Array],\n			[\"float64\", Float64Array],\n			[\"uint32\", Uint32Array],\n			[\"int4\", Uint8Array],\n			[\"uint4\", Uint8Array]\n		]), tt = /* @__PURE__ */ new Map([\n			[Float32Array, \"float32\"],\n			[Uint8Array, \"uint8\"],\n			[Int8Array, \"int8\"],\n			[Uint16Array, \"uint16\"],\n			[Int16Array, \"int16\"],\n			[Int32Array, \"int32\"],\n			[Float64Array, \"float64\"],\n			[Uint32Array, \"uint32\"]\n		]), kn = !1, Wn = () => {\n			if (!kn) {\n				kn = !0;\n				let r = typeof BigInt64Array < \"u\" && BigInt64Array.from, t = typeof BigUint64Array < \"u\" && BigUint64Array.from, a = globalThis.Float16Array, u = typeof a < \"u\" && a.from;\n				r && (xe.set(\"int64\", BigInt64Array), tt.set(BigInt64Array, \"int64\")), t && (xe.set(\"uint64\", BigUint64Array), tt.set(BigUint64Array, \"uint64\")), u ? (xe.set(\"float16\", a), tt.set(a, \"float16\")) : xe.set(\"float16\", Uint16Array);\n			}\n		};\n	});\n	var $n, Hn, zn = M(() => {\n		\"use strict\";\n		wt();\n		$n = (r) => {\n			let t = 1;\n			for (let a = 0; a < r.length; a++) {\n				let u = r[a];\n				if (typeof u != \"number\" || !Number.isSafeInteger(u)) throw new TypeError(`dims[${a}] must be an integer, got: ${u}`);\n				if (u < 0) throw new RangeError(`dims[${a}] must be a non-negative integer, got: ${u}`);\n				t *= u;\n			}\n			return t;\n		}, Hn = (r, t) => {\n			switch (r.location) {\n				case \"cpu\": return new re(r.type, r.data, t);\n				case \"cpu-pinned\": return new re({\n					location: \"cpu-pinned\",\n					data: r.data,\n					type: r.type,\n					dims: t\n				});\n				case \"texture\": return new re({\n					location: \"texture\",\n					texture: r.texture,\n					type: r.type,\n					dims: t\n				});\n				case \"gpu-buffer\": return new re({\n					location: \"gpu-buffer\",\n					gpuBuffer: r.gpuBuffer,\n					type: r.type,\n					dims: t\n				});\n				case \"ml-tensor\": return new re({\n					location: \"ml-tensor\",\n					mlTensor: r.mlTensor,\n					type: r.type,\n					dims: t\n				});\n				default: throw new Error(`tensorReshape: tensor location ${r.location} is not supported`);\n			}\n		};\n	});\n	var re, wt = M(() => {\n		\"use strict\";\n		xn();\n		Fn();\n		Gn();\n		zn();\n		re = class {\n			constructor(t, a, u) {\n				Wn();\n				let o, d;\n				if (typeof t == \"object\" && \"location\" in t) switch (this.dataLocation = t.location, o = t.type, d = t.dims, t.location) {\n					case \"cpu-pinned\": {\n						let c = xe.get(o);\n						if (!c) throw new TypeError(`unsupported type \"${o}\" to create tensor from pinned buffer`);\n						if (!(t.data instanceof c)) throw new TypeError(`buffer should be of type ${c.name}`);\n						this.cpuData = t.data;\n						break;\n					}\n					case \"texture\":\n						if (o !== \"float32\") throw new TypeError(`unsupported type \"${o}\" to create tensor from texture`);\n						this.gpuTextureData = t.texture, this.downloader = t.download, this.disposer = t.dispose;\n						break;\n					case \"gpu-buffer\":\n						if (o !== \"float32\" && o !== \"float16\" && o !== \"int32\" && o !== \"int64\" && o !== \"uint32\" && o !== \"uint8\" && o !== \"bool\" && o !== \"uint4\" && o !== \"int4\") throw new TypeError(`unsupported type \"${o}\" to create tensor from gpu buffer`);\n						this.gpuBufferData = t.gpuBuffer, this.downloader = t.download, this.disposer = t.dispose;\n						break;\n					case \"ml-tensor\":\n						if (o !== \"float32\" && o !== \"float16\" && o !== \"int32\" && o !== \"int64\" && o !== \"uint32\" && o !== \"uint64\" && o !== \"int8\" && o !== \"uint8\" && o !== \"bool\" && o !== \"uint4\" && o !== \"int4\") throw new TypeError(`unsupported type \"${o}\" to create tensor from MLTensor`);\n						this.mlTensorData = t.mlTensor, this.downloader = t.download, this.disposer = t.dispose;\n						break;\n					default: throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`);\n				}\n				else {\n					let c, l;\n					if (typeof t == \"string\") if (o = t, l = u, t === \"string\") {\n						if (!Array.isArray(a)) throw new TypeError(\"A string tensor's data must be a string array.\");\n						c = a;\n					} else {\n						let m = xe.get(t);\n						if (m === void 0) throw new TypeError(`Unsupported tensor type: ${t}.`);\n						if (Array.isArray(a)) {\n							if (t === \"float16\" && m === Uint16Array || t === \"uint4\" || t === \"int4\") throw new TypeError(`Creating a ${t} tensor from number array is not supported. Please use ${m.name} as data.`);\n							t === \"uint64\" || t === \"int64\" ? c = m.from(a, BigInt) : c = m.from(a);\n						} else if (a instanceof m) c = a;\n						else if (a instanceof Uint8ClampedArray) if (t === \"uint8\") c = Uint8Array.from(a);\n						else throw new TypeError(\"A Uint8ClampedArray tensor's data must be type of uint8\");\n						else if (t === \"float16\" && a instanceof Uint16Array && m !== Uint16Array) c = new globalThis.Float16Array(a.buffer, a.byteOffset, a.length);\n						else throw new TypeError(`A ${o} tensor's data must be type of ${m}`);\n					}\n					else if (l = a, Array.isArray(t)) {\n						if (t.length === 0) throw new TypeError(\"Tensor type cannot be inferred from an empty array.\");\n						let m = typeof t[0];\n						if (m === \"string\") o = \"string\", c = t;\n						else if (m === \"boolean\") o = \"bool\", c = Uint8Array.from(t);\n						else throw new TypeError(`Invalid element type of data array: ${m}.`);\n					} else if (t instanceof Uint8ClampedArray) o = \"uint8\", c = Uint8Array.from(t);\n					else {\n						let m = tt.get(t.constructor);\n						if (m === void 0) throw new TypeError(`Unsupported type for tensor data: ${t.constructor}.`);\n						o = m, c = t;\n					}\n					if (l === void 0) l = [c.length];\n					else if (!Array.isArray(l)) throw new TypeError(\"A tensor's dims must be a number array\");\n					d = l, this.cpuData = c, this.dataLocation = \"cpu\";\n				}\n				let w = $n(d);\n				if (this.cpuData && w !== this.cpuData.length && !((o === \"uint4\" || o === \"int4\") && Math.ceil(w / 2) === this.cpuData.length)) throw new Error(`Tensor's size(${w}) does not match data length(${this.cpuData.length}).`);\n				this.type = o, this.dims = d, this.size = w;\n			}\n			static async fromImage(t, a) {\n				return Un(t, a);\n			}\n			static fromTexture(t, a) {\n				return Cn(t, a);\n			}\n			static fromGpuBuffer(t, a) {\n				return Mn(t, a);\n			}\n			static fromMLTensor(t, a) {\n				return Rn(t, a);\n			}\n			static fromPinnedBuffer(t, a, u) {\n				return Nn(t, a, u);\n			}\n			toDataURL(t) {\n				return Dn(this, t);\n			}\n			toImageData(t) {\n				return Pn(this, t);\n			}\n			get data() {\n				if (this.ensureValid(), !this.cpuData) throw new Error(\"The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.\");\n				return this.cpuData;\n			}\n			get location() {\n				return this.dataLocation;\n			}\n			get texture() {\n				if (this.ensureValid(), !this.gpuTextureData) throw new Error(\"The data is not stored as a WebGL texture.\");\n				return this.gpuTextureData;\n			}\n			get gpuBuffer() {\n				if (this.ensureValid(), !this.gpuBufferData) throw new Error(\"The data is not stored as a WebGPU buffer.\");\n				return this.gpuBufferData;\n			}\n			get mlTensor() {\n				if (this.ensureValid(), !this.mlTensorData) throw new Error(\"The data is not stored as a WebNN MLTensor.\");\n				return this.mlTensorData;\n			}\n			async getData(t) {\n				switch (this.ensureValid(), this.dataLocation) {\n					case \"cpu\":\n					case \"cpu-pinned\": return this.data;\n					case \"texture\":\n					case \"gpu-buffer\":\n					case \"ml-tensor\":\n						if (!this.downloader) throw new Error(\"The current tensor is not created with a specified data downloader.\");\n						if (this.isDownloading) throw new Error(\"The current tensor is being downloaded.\");\n						try {\n							this.isDownloading = !0;\n							let a = await this.downloader();\n							return this.downloader = void 0, this.dataLocation = \"cpu\", this.cpuData = a, t && this.disposer && (this.disposer(), this.disposer = void 0), a;\n						} finally {\n							this.isDownloading = !1;\n						}\n					default: throw new Error(`cannot get data from location: ${this.dataLocation}`);\n				}\n			}\n			dispose() {\n				if (this.isDownloading) throw new Error(\"The current tensor is being downloaded.\");\n				this.disposer && (this.disposer(), this.disposer = void 0), this.cpuData = void 0, this.gpuTextureData = void 0, this.gpuBufferData = void 0, this.mlTensorData = void 0, this.downloader = void 0, this.isDownloading = void 0, this.dataLocation = \"none\";\n			}\n			ensureValid() {\n				if (this.dataLocation === \"none\") throw new Error(\"The tensor is disposed.\");\n			}\n			reshape(t) {\n				if (this.ensureValid(), this.downloader || this.disposer) throw new Error(\"Cannot reshape a tensor that owns GPU resource.\");\n				return Hn(this, t);\n			}\n		};\n	});\n	var pe, fr = M(() => {\n		\"use strict\";\n		wt();\n		pe = re;\n	});\n	var bt, jn = M(() => {\n		\"use strict\";\n		mt();\n		ir();\n		fr();\n		ht();\n		bt = class r {\n			constructor(t, a) {\n				this.handler = t, this.backend = a;\n			}\n			async run(t, a, u) {\n				de(), De(\"InferenceSession.run\");\n				let o = {}, d = {};\n				if (typeof t != \"object\" || t === null || t instanceof pe || Array.isArray(t)) throw new TypeError(\"'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.\");\n				let w = !0;\n				if (typeof a == \"object\") {\n					if (a === null) throw new TypeError(\"Unexpected argument[1]: cannot be null.\");\n					if (a instanceof pe) throw new TypeError(\"'fetches' cannot be a Tensor\");\n					if (Array.isArray(a)) {\n						if (a.length === 0) throw new TypeError(\"'fetches' cannot be an empty array.\");\n						w = !1;\n						for (let h of a) {\n							if (typeof h != \"string\") throw new TypeError(\"'fetches' must be a string array or an object.\");\n							if (this.outputNames.indexOf(h) === -1) throw new RangeError(`'fetches' contains invalid output name: ${h}.`);\n							o[h] = null;\n						}\n						if (typeof u == \"object\" && u !== null) d = u;\n						else if (typeof u < \"u\") throw new TypeError(\"'options' must be an object.\");\n					} else {\n						let h = !1, g = Object.getOwnPropertyNames(a);\n						for (let y of this.outputNames) if (g.indexOf(y) !== -1) {\n							let T = a[y];\n							(T === null || T instanceof pe) && (h = !0, w = !1, o[y] = T);\n						}\n						if (h) {\n							if (typeof u == \"object\" && u !== null) d = u;\n							else if (typeof u < \"u\") throw new TypeError(\"'options' must be an object.\");\n						} else d = a;\n					}\n				} else if (typeof a < \"u\") throw new TypeError(\"Unexpected argument[1]: must be 'fetches' or 'options'.\");\n				for (let h of this.inputNames) if (typeof t[h] > \"u\") throw new Error(`input '${h}' is missing in 'feeds'.`);\n				if (w) for (let h of this.outputNames) o[h] = null;\n				let c;\n				if (d.activeLoraAdapters !== void 0) {\n					if (!Array.isArray(d.activeLoraAdapters)) throw new TypeError(\"'activeLoraAdapters' must be an array.\");\n					c = d.activeLoraAdapters.map((h) => {\n						if (!(h instanceof We)) throw new TypeError(\"'activeLoraAdapters' must be an array of LoraAdapter objects.\");\n						if (h.backend !== this.backend) throw new Error(\"LoRA adapter was created by a different backend than the session.\");\n						return h.handler;\n					});\n				}\n				let l = await this.handler.run(t, o, d, c), m = {};\n				for (let h in l) if (Object.hasOwnProperty.call(l, h)) {\n					let g = l[h];\n					g instanceof pe ? m[h] = g : m[h] = new pe(g.type, g.data, g.dims);\n				}\n				return Pe(\"InferenceSession.run\"), le(), m;\n			}\n			async release() {\n				return this.handler.dispose();\n			}\n			static async create(t, a, u, o) {\n				de(), De(\"InferenceSession.create\");\n				let d, w = {};\n				if (typeof t == \"string\") {\n					if (d = t, typeof a == \"object\" && a !== null) w = a;\n					else if (typeof a < \"u\") throw new TypeError(\"'options' must be an object.\");\n				} else if (t instanceof Uint8Array) {\n					if (d = t, typeof a == \"object\" && a !== null) w = a;\n					else if (typeof a < \"u\") throw new TypeError(\"'options' must be an object.\");\n				} else if (t instanceof ArrayBuffer || typeof SharedArrayBuffer < \"u\" && t instanceof SharedArrayBuffer) {\n					let h = t, g = 0, y = t.byteLength;\n					if (typeof a == \"object\" && a !== null) w = a;\n					else if (typeof a == \"number\") {\n						if (g = a, !Number.isSafeInteger(g)) throw new RangeError(\"'byteOffset' must be an integer.\");\n						if (g < 0 || g >= h.byteLength) throw new RangeError(`'byteOffset' is out of range [0, ${h.byteLength}).`);\n						if (y = t.byteLength - g, typeof u == \"number\") {\n							if (y = u, !Number.isSafeInteger(y)) throw new RangeError(\"'byteLength' must be an integer.\");\n							if (y <= 0 || g + y > h.byteLength) throw new RangeError(`'byteLength' is out of range (0, ${h.byteLength - g}].`);\n							if (typeof o == \"object\" && o !== null) w = o;\n							else if (typeof o < \"u\") throw new TypeError(\"'options' must be an object.\");\n						} else if (typeof u < \"u\") throw new TypeError(\"'byteLength' must be a number.\");\n					} else if (typeof a < \"u\") throw new TypeError(\"'options' must be an object.\");\n					d = new Uint8Array(h, g, y);\n				} else throw new TypeError(\"Unexpected argument[0]: must be 'path' or 'buffer'.\");\n				let [c, l] = await Tn(w), m = await c.createInferenceSessionHandler(d, l);\n				return Pe(\"InferenceSession.create\"), le(), new r(m, c);\n			}\n			startProfiling() {\n				this.handler.startProfiling();\n			}\n			endProfiling() {\n				this.handler.endProfiling();\n			}\n			get inputNames() {\n				return this.handler.inputNames;\n			}\n			get outputNames() {\n				return this.handler.outputNames;\n			}\n			get inputMetadata() {\n				return this.handler.inputMetadata;\n			}\n			get outputMetadata() {\n				return this.handler.outputMetadata;\n			}\n		};\n	});\n	var gs, Vn = M(() => {\n		\"use strict\";\n		jn();\n		gs = bt;\n	});\n	var Es, Yn = M(() => {\n		\"use strict\";\n		ir();\n		Es = We;\n	});\n	var qn = M(() => {\n		\"use strict\";\n	});\n	var Jn = M(() => {\n		\"use strict\";\n	});\n	var Zn = M(() => {\n		\"use strict\";\n	});\n	var Xn = M(() => {\n		\"use strict\";\n	});\n	pt({}, {\n		InferenceSession: () => gs,\n		LoraAdapter: () => Es,\n		TRACE: () => Bn,\n		TRACE_EVENT_BEGIN: () => De,\n		TRACE_EVENT_END: () => Pe,\n		TRACE_FUNC_BEGIN: () => de,\n		TRACE_FUNC_END: () => le,\n		Tensor: () => pe,\n		env: () => Y,\n		registerBackend: () => et\n	});\n	var Te = M(() => {\n		\"use strict\";\n		vn();\n		Ln();\n		Vn();\n		Yn();\n		fr();\n		qn();\n		Jn();\n		ht();\n		Zn();\n		Xn();\n	});\n	var yt = M(() => {\n		\"use strict\";\n	});\n	var to = {};\n	pt(to, { default: () => Ts });\n	var Qn, eo, Ts, ro = M(() => {\n		\"use strict\";\n		dr();\n		Ue();\n		gt();\n		Qn = \"ort-wasm-proxy-worker\", eo = globalThis.self?.name === Qn;\n		eo && (self.onmessage = (r) => {\n			let { type: t, in: a } = r.data;\n			try {\n				switch (t) {\n					case \"init-wasm\":\n						Et(a.wasm).then(() => {\n							Tt(a).then(() => {\n								postMessage({ type: t });\n							}, (u) => {\n								postMessage({\n									type: t,\n									err: u\n								});\n							});\n						}, (u) => {\n							postMessage({\n								type: t,\n								err: u\n							});\n						});\n						break;\n					case \"init-ep\": {\n						let { epName: u, env: o } = a;\n						St(o, u).then(() => {\n							postMessage({ type: t });\n						}, (d) => {\n							postMessage({\n								type: t,\n								err: d\n							});\n						});\n						break;\n					}\n					case \"copy-from\": {\n						let { buffer: u } = a, o = rt(u);\n						postMessage({\n							type: t,\n							out: o\n						});\n						break;\n					}\n					case \"create\": {\n						let { model: u, options: o } = a;\n						vt(u, o).then((d) => {\n							postMessage({\n								type: t,\n								out: d\n							});\n						}, (d) => {\n							postMessage({\n								type: t,\n								err: d\n							});\n						});\n						break;\n					}\n					case \"release\":\n						At(a), postMessage({ type: t });\n						break;\n					case \"run\": {\n						let { sessionId: u, inputIndices: o, inputs: d, outputIndices: w, options: c } = a;\n						Ot(u, o, d, w, new Array(w.length).fill(null), c).then((l) => {\n							l.some((m) => m[3] !== \"cpu\") ? postMessage({\n								type: t,\n								err: \"Proxy does not support non-cpu tensor location.\"\n							}) : postMessage({\n								type: t,\n								out: l\n							}, Lt([...d, ...l]));\n						}, (l) => {\n							postMessage({\n								type: t,\n								err: l\n							});\n						});\n						break;\n					}\n					case \"end-profiling\": It(a), postMessage({ type: t });\n				}\n			} catch (u) {\n				postMessage({\n					type: t,\n					err: u\n				});\n			}\n		});\n		Ts = eo ? null : (r) => new Worker(r ?? se, {\n			type: \"module\",\n			name: Qn\n		});\n	});\n	var oo = {};\n	pt(oo, { default: () => Ss });\n	async function no(r = {}) {\n		var t = r, a = !!globalThis.window, u = !!globalThis.WorkerGlobalScope, o = u && self.name?.startsWith(\"em-pthread\");\n		t.mountExternalData = (e, n) => {\n			e.startsWith(\"./\") && (e = e.substring(2)), (t.$b || (t.$b = /* @__PURE__ */ new Map())).set(e, n);\n		}, t.unmountExternalData = () => {\n			delete t.$b, delete t.uc, delete t.tc, delete t.vc;\n		}, globalThis.SharedArrayBuffer ?? new WebAssembly.Memory({\n			initial: 0,\n			maximum: 0,\n			shared: !0\n		}).buffer.constructor;\n		var d, w, c = (e, n) => {\n			throw n;\n		}, l = self.location.href, m = \"\";\n		if (a || u) {\n			try {\n				m = new URL(\".\", l).href;\n			} catch {}\n			u && (w = (e) => {\n				var n = new XMLHttpRequest();\n				return n.open(\"GET\", e, !1), n.responseType = \"arraybuffer\", n.send(null), new Uint8Array(n.response);\n			}), d = async (e) => {\n				if (G(e)) return new Promise((i, s) => {\n					var f = new XMLHttpRequest();\n					f.open(\"GET\", e, !0), f.responseType = \"arraybuffer\", f.onload = () => {\n						f.status == 200 || f.status == 0 && f.response ? i(f.response) : s(f.status);\n					}, f.onerror = s, f.send(null);\n				});\n				var n = await fetch(e, { credentials: \"same-origin\" });\n				if (n.ok) return n.arrayBuffer();\n				throw Error(n.status + \" : \" + n.url);\n			};\n		}\n		var h, g, y, T, S, U, $ = console.log.bind(console), v = console.error.bind(console), O = $, R = v, C = !1, G = (e) => e.startsWith(\"file://\");\n		function b() {\n			Oe.buffer != H.buffer && ne();\n		}\n		if (o) {\n			let e = function(n) {\n				try {\n					var i = n.data, s = i.Yb;\n					if (s === \"load\") {\n						let f = [];\n						self.onmessage = (p) => f.push(p), U = () => {\n							postMessage({ Yb: \"loaded\" });\n							for (let p of f) e(p);\n							self.onmessage = e;\n						};\n						for (let p of i.ic) t[p] && !t[p].proxy || (t[p] = (...E) => {\n							postMessage({\n								Yb: \"callHandler\",\n								hc: p,\n								args: E\n							});\n						}, p == \"print\" && (O = t[p]), p == \"printErr\" && (R = t[p]));\n						Oe = i.nc, ne(), g = i.oc, q(), lt();\n					} else if (s === \"run\") {\n						(function(f) {\n							var p = (b(), J)[f + 52 >>> 2 >>> 0];\n							f = (b(), J)[f + 56 >>> 2 >>> 0], pn(p, p - f), _(p);\n						})(i.Xb), Kt(i.Xb, 0, 0, 1, 0, 0), Tr(), Vt(i.Xb), Q ||= !0;\n						try {\n							$o(i.lc, i.bc);\n						} catch (f) {\n							if (f != \"unwind\") throw f;\n						}\n					} else i.target !== \"setimmediate\" && (s === \"checkMailbox\" ? Q && ut() : s && (R(`worker: received unknown command ${s}`), R(i)));\n				} catch (f) {\n					throw un(), f;\n				}\n			};\n			var Q = !1;\n			self.onunhandledrejection = (n) => {\n				throw n.reason || n;\n			}, self.onmessage = e;\n		}\n		var H, ue, he, I, J, Re, z, j, Ne, L = !1;\n		function ne() {\n			var e = Oe.buffer;\n			t.HEAP8 = H = new Int8Array(e), he = new Int16Array(e), t.HEAPU8 = ue = new Uint8Array(e), new Uint16Array(e), t.HEAP32 = I = new Int32Array(e), t.HEAPU32 = J = new Uint32Array(e), Re = new Float32Array(e), z = new Float64Array(e), j = new BigInt64Array(e), new BigUint64Array(e);\n		}\n		function Je() {\n			L = !0, o ? U() : Ie.Wa();\n		}\n		function oe(e) {\n			throw R(e = \"Aborted(\" + e + \")\"), C = !0, e = new WebAssembly.RuntimeError(e + \". Build with -sASSERTIONS for more info.\"), S?.(e), e;\n		}\n		function we() {\n			return { a: {\n				V: Ia,\n				f: Ho,\n				v: zo,\n				e: jo,\n				k: Vo,\n				g: Yo,\n				L: qo,\n				b: Jo,\n				G: Zo,\n				ua: Br,\n				j: Xo,\n				N: Pr,\n				La: xr,\n				qa: Ur,\n				sa: Cr,\n				Ma: Mr,\n				Ja: Rr,\n				Ca: Nr,\n				Ia: Fr,\n				$: kr,\n				ra: Wr,\n				oa: Gr,\n				Ka: $r,\n				pa: Hr,\n				Ra: Ko,\n				Fa: Qo,\n				ma: ta,\n				va: ra,\n				ja: na,\n				X: oa,\n				Ea: Vt,\n				Oa: aa,\n				za: sa,\n				Aa: ia,\n				Ba: ua,\n				xa: Yr,\n				ya: qr,\n				ka: Jr,\n				Ta: ca,\n				Qa: pa,\n				M: ma,\n				Y: ha,\n				Pa: da,\n				F: wa,\n				Na: ba,\n				na: ya,\n				u: fa,\n				H: ga,\n				T: ct,\n				la: Ta,\n				da: Ea,\n				Va: Sa,\n				Ga: Kr,\n				Ha: Qr,\n				ta: V,\n				I: en,\n				wa: tn,\n				_: rn,\n				Da: nn,\n				Z: on,\n				aa: cs,\n				O: as,\n				ba: fs,\n				P: os,\n				w: Ya,\n				d: Da,\n				m: Ba,\n				n: La,\n				q: Ga,\n				ca: ts,\n				E: es,\n				o: Ca,\n				Q: rs,\n				C: ss,\n				J: Qa,\n				ea: Ka,\n				W: xa,\n				z: $a,\n				ga: Ja,\n				R: Xa,\n				ha: qa,\n				y: ja,\n				D: ns,\n				c: _a,\n				r: Ua,\n				i: Pa,\n				Ua: ds,\n				l: Ra,\n				p: Na,\n				s: Ma,\n				t: Fa,\n				x: Ha,\n				S: Va,\n				A: is,\n				K: za,\n				B: us,\n				ia: Wa,\n				U: ka,\n				fa: Za,\n				h: Aa,\n				a: Oe,\n				Sa: ye\n			} };\n		}\n		async function q() {\n			function e(s, f) {\n				return Ie = s.exports, Ie = (function() {\n					var p = Ie, E = (B) => () => B() >>> 0, A = (B) => (N) => B(N) >>> 0;\n					return (p = Object.assign({}, p)).Bb = E(p.Bb), p.Db = A(p.Db), p.Rb = A(p.Rb), p.Sb = E(p.Sb), p.Wb = A(p.Wb), p;\n				})(), Ze.push(Ie.Eb), s = Ie, t._OrtInit = s.Xa, t._OrtGetLastError = s.Ya, t._OrtCreateSessionOptions = s.Za, t._OrtAppendExecutionProvider = s._a, t._OrtGetEpDevices = s.$a, t._OrtEpDevice_EpName = s.ab, t._OrtAppendExecutionProviderV2 = s.bb, t._OrtAddFreeDimensionOverride = s.cb, t._OrtAddSessionConfigEntry = s.db, t._OrtReleaseSessionOptions = s.eb, t._OrtCreateSession = s.fb, t._OrtReleaseSession = s.gb, t._OrtGetInputOutputCount = s.hb, t._OrtGetInputOutputMetadata = s.ib, t._OrtFree = s.jb, t._OrtCreateTensor = s.kb, t._OrtGetTensorData = s.lb, t._OrtReleaseTensor = s.mb, t._OrtCreateLoraAdapter = s.nb, t._OrtReleaseLoraAdapter = s.ob, t._OrtCreateRunOptions = s.pb, t._OrtAddRunConfigEntry = s.qb, t._OrtRunOptionsAddActiveLoraAdapter = s.rb, t._OrtReleaseRunOptions = s.sb, t._OrtCreateBinding = s.tb, t._OrtBindInput = s.ub, t._OrtBindOutput = s.vb, t._OrtClearBoundOutputs = s.wb, t._OrtReleaseBinding = s.xb, t._OrtRunWithBinding = s.yb, t._OrtRun = s.zb, t._OrtEndProfiling = s.Ab, dt = s.Bb, an = t._free = s.Cb, sn = t._malloc = s.Db, Kt = s.Gb, un = s.Hb, fn = s.Ib, cn = s.Jb, Qt = s.Kb, dn = s.Lb, ln = s.Mb, P = s.Nb, Ke = s.Ob, pn = s.Pb, _ = s.Qb, er = s.Rb, D = s.Sb, mn = s.Tb, tr = s.Ub, hn = s.Vb, wn = s.Wb, bn = s.Fb, g = f, Ie;\n			}\n			var n, i = we();\n			return t.instantiateWasm ? new Promise((s) => {\n				t.instantiateWasm(i, (f, p) => {\n					s(e(f, p));\n				});\n			}) : o ? e(new WebAssembly.Instance(g, we()), g) : (Ne ??= t.locateFile ? t.locateFile ? t.locateFile(\"ort-wasm-simd-threaded.wasm\", m) : m + \"ort-wasm-simd-threaded.wasm\" : \"\", n = await (async function(s) {\n				var f = Ne;\n				if (!h && !G(f)) try {\n					var p = fetch(f, { credentials: \"same-origin\" });\n					return await WebAssembly.instantiateStreaming(p, s);\n				} catch (E) {\n					R(`wasm streaming compile failed: ${E}`), R(\"falling back to ArrayBuffer instantiation\");\n				}\n				return (async function(E, A) {\n					try {\n						var B = await (async function(N) {\n							if (!h) try {\n								var te = await d(N);\n								return new Uint8Array(te);\n							} catch {}\n							if (N == Ne && h) N = new Uint8Array(h);\n							else {\n								if (!w) throw \"both async and sync fetching of the wasm failed\";\n								N = w(N);\n							}\n							return N;\n						})(E);\n						return await WebAssembly.instantiate(B, A);\n					} catch (N) {\n						R(`failed to asynchronously prepare wasm: ${N}`), oe(N);\n					}\n				})(f, s);\n			})(i), e(n.instance, n.module));\n		}\n		class X {\n			name = \"ExitStatus\";\n			constructor(n) {\n				this.message = `Program terminated with exit(${n})`, this.status = n;\n			}\n		}\n		var Gt = (e) => {\n			e.terminate(), e.onmessage = () => {};\n		}, Fe = [], be = 0, ve = null, at = (e) => {\n			ee.length == 0 && (vr(), Sr(ee[0]));\n			var n = ee.pop();\n			if (!n) return 6;\n			me.push(n), Ae[e.Xb] = n, n.Xb = e.Xb;\n			var i = {\n				Yb: \"run\",\n				lc: e.kc,\n				bc: e.bc,\n				Xb: e.Xb\n			};\n			return n.postMessage(i, e.fc), 0;\n		}, ae = 0, F = (e, n, ...i) => {\n			var s, f = 16 * i.length, p = D(), E = er(f), A = E >>> 3;\n			for (s of i) typeof s == \"bigint\" ? ((b(), j)[A++ >>> 0] = 1n, (b(), j)[A++ >>> 0] = s) : ((b(), j)[A++ >>> 0] = 0n, (b(), z)[A++ >>> 0] = s);\n			return e = fn(e, 0, f, E, n), _(p), e;\n		};\n		function ye(e) {\n			if (o) return F(0, 1, e);\n			if (y = e, !(0 < ae)) {\n				for (var n of me) Gt(n);\n				for (n of ee) Gt(n);\n				ee = [], me = [], Ae = {}, C = !0;\n			}\n			c(0, new X(e));\n		}\n		function Z(e) {\n			if (o) return F(1, 0, e);\n			V(e);\n		}\n		var V = (e) => {\n			if (y = e, o) throw Z(e), \"unwind\";\n			ye(e);\n		}, ee = [], me = [], Ze = [], Ae = {}, Er = (e) => {\n			var n = e.Xb;\n			delete Ae[n], ee.push(e), me.splice(me.indexOf(e), 1), e.Xb = 0, cn(n);\n		};\n		function Tr() {\n			Ze.forEach((e) => e());\n		}\n		var Sr = (e) => new Promise((n) => {\n			e.onmessage = (f) => {\n				var p = f.data;\n				if (f = p.Yb, p.ac && p.ac != dt()) {\n					var E = Ae[p.ac];\n					E ? E.postMessage(p, p.fc) : R(`Internal error! Worker sent a message \"${f}\" to target pthread ${p.ac}, but that thread no longer exists!`);\n				} else f === \"checkMailbox\" ? ut() : f === \"spawnThread\" ? at(p) : f === \"cleanupThread\" ? jt(() => {\n					Er(Ae[p.mc]);\n				}) : f === \"loaded\" ? (e.loaded = !0, n(e)) : p.target === \"setimmediate\" ? e.postMessage(p) : f === \"uncaughtException\" ? e.onerror(p.error) : f === \"callHandler\" ? t[p.hc](...p.args) : f && R(`worker sent an unknown command ${f}`);\n			}, e.onerror = (f) => {\n				throw R(`worker sent an error! ${f.filename}:${f.lineno}: ${f.message}`), f;\n			};\n			var i, s = [];\n			for (i of []) t.propertyIsEnumerable(i) && s.push(i);\n			e.postMessage({\n				Yb: \"load\",\n				ic: s,\n				nc: Oe,\n				oc: g\n			});\n		});\n		function vr() {\n			var e = new Worker((() => {\n				let n = URL;\n				return self.location.href > \"file:\" && self.location.href < \"file;\" ? new n(\"ort.wasm.bundle.min.mjs\", self.location.href) : new URL(self.location.href);\n			})(), {\n				type: \"module\",\n				workerData: \"em-pthread\",\n				name: \"em-pthread\"\n			});\n			ee.push(e);\n		}\n		var Oe, Ar = [], x = (e) => {\n			var n = Ar[e];\n			return n || (Ar[e] = n = bn.get(e)), n;\n		}, $o = (e, n) => {\n			ae = 0, e = x(e)(n), 0 < ae ? y = e : Qt(e);\n		}, st = [], it = 0;\n		function Ho(e) {\n			var n = new $t(e >>>= 0);\n			return (b(), H)[n.Zb + 12 >>> 0] == 0 && (Or(n, !0), it--), Ir(n, !1), st.push(n), wn(e);\n		}\n		var ke = 0, zo = () => {\n			P(0, 0);\n			var e = st.pop();\n			mn(e.cc), ke = 0;\n		};\n		function Or(e, n) {\n			n = n ? 1 : 0, (b(), H)[e.Zb + 12 >>> 0] = n;\n		}\n		function Ir(e, n) {\n			n = n ? 1 : 0, (b(), H)[e.Zb + 13 >>> 0] = n;\n		}\n		class $t {\n			constructor(n) {\n				this.cc = n, this.Zb = n - 24;\n			}\n		}\n		var Ht = (e) => {\n			var n = ke;\n			if (!n) return Ke(0), 0;\n			var i = new $t(n);\n			(b(), J)[i.Zb + 16 >>> 2 >>> 0] = n;\n			var s = (b(), J)[i.Zb + 4 >>> 2 >>> 0];\n			if (!s) return Ke(0), n;\n			for (var f of e) {\n				if (f === 0 || f === s) break;\n				if (hn(f, s, i.Zb + 16)) return Ke(f), n;\n			}\n			return Ke(s), n;\n		};\n		function jo() {\n			return Ht([]);\n		}\n		function Vo(e) {\n			return Ht([e >>> 0]);\n		}\n		function Yo(e, n, i, s) {\n			return Ht([\n				e >>> 0,\n				n >>> 0,\n				i >>> 0,\n				s >>> 0\n			]);\n		}\n		var qo = () => {\n			var e = st.pop();\n			e || oe(\"no exception to throw\");\n			var n = e.cc;\n			throw (b(), H)[e.Zb + 13 >>> 0] == 0 && (st.push(e), Ir(e, !0), Or(e, !1), it++), tr(n), ke = n;\n		};\n		function Jo(e, n, i) {\n			var s = new $t(e >>>= 0);\n			throw n >>>= 0, i >>>= 0, (b(), J)[s.Zb + 16 >>> 2 >>> 0] = 0, (b(), J)[s.Zb + 4 >>> 2 >>> 0] = n, (b(), J)[s.Zb + 8 >>> 2 >>> 0] = i, tr(e), it++, ke = e;\n		}\n		var Zo = () => it;\n		function Lr(e, n, i, s) {\n			return o ? F(2, 1, e, n, i, s) : Br(e, n, i, s);\n		}\n		function Br(e, n, i, s) {\n			if (e >>>= 0, n >>>= 0, i >>>= 0, s >>>= 0, !globalThis.SharedArrayBuffer) return 6;\n			var f = [];\n			return o && f.length === 0 ? Lr(e, n, i, s) : (e = {\n				kc: i,\n				Xb: e,\n				bc: s,\n				fc: f\n			}, o ? (e.Yb = \"spawnThread\", postMessage(e, f), 0) : at(e));\n		}\n		function Xo(e) {\n			throw ke ||= e >>> 0, ke;\n		}\n		var _r = globalThis.TextDecoder && new TextDecoder(), Dr = (e, n = 0, i, s) => {\n			var f = n >>>= 0;\n			if (i = f + i, s) s = i;\n			else {\n				for (; e[f] && !(f >= i);) ++f;\n				s = f;\n			}\n			if (16 < s - n && e.buffer && _r) return _r.decode(e.buffer instanceof ArrayBuffer ? e.subarray(n, s) : e.slice(n, s));\n			for (f = \"\"; n < s;) if (128 & (i = e[n++])) {\n				var p = 63 & e[n++];\n				if ((224 & i) == 192) f += String.fromCharCode((31 & i) << 6 | p);\n				else {\n					var E = 63 & e[n++];\n					65536 > (i = (240 & i) == 224 ? (15 & i) << 12 | p << 6 | E : (7 & i) << 18 | p << 12 | E << 6 | 63 & e[n++]) ? f += String.fromCharCode(i) : (i -= 65536, f += String.fromCharCode(55296 | i >> 10, 56320 | 1023 & i));\n				}\n			} else f += String.fromCharCode(i);\n			return f;\n		}, zt = (e, n, i) => (e >>>= 0) ? Dr((b(), ue), e, n, i) : \"\";\n		function Pr(e, n, i) {\n			return o ? F(3, 1, e, n, i) : 0;\n		}\n		function xr(e, n) {\n			if (o) return F(4, 1, e, n);\n		}\n		function Ur(e, n) {\n			if (o) return F(5, 1, e, n);\n		}\n		function Cr(e, n, i) {\n			if (o) return F(6, 1, e, n, i);\n		}\n		function Mr(e, n, i) {\n			return o ? F(7, 1, e, n, i) : 0;\n		}\n		function Rr(e, n) {\n			if (o) return F(8, 1, e, n);\n		}\n		function Nr(e, n, i) {\n			if (o) return F(9, 1, e, n, i);\n		}\n		function Fr(e, n, i, s) {\n			if (o) return F(10, 1, e, n, i, s);\n		}\n		function kr(e, n, i, s) {\n			if (o) return F(11, 1, e, n, i, s);\n		}\n		function Wr(e, n, i, s) {\n			if (o) return F(12, 1, e, n, i, s);\n		}\n		function Gr(e) {\n			if (o) return F(13, 1, e);\n		}\n		function $r(e, n) {\n			if (o) return F(14, 1, e, n);\n		}\n		function Hr(e, n, i) {\n			if (o) return F(15, 1, e, n, i);\n		}\n		var Ko = () => oe(\"\");\n		function Qo(e) {\n			Kt(e >>> 0, !u, 1, !a, 131072, !1), Tr();\n		}\n		var jt = (e) => {\n			if (!C) try {\n				if (e(), !(0 < ae)) try {\n					o ? dt() && Qt(y) : V(y);\n				} catch (n) {\n					n instanceof X || n == \"unwind\" || c(0, n);\n				}\n			} catch (n) {\n				n instanceof X || n == \"unwind\" || c(0, n);\n			}\n		}, ea = !Atomics.waitAsync || globalThis.navigator?.userAgent && 91 > Number((navigator.userAgent.match(/Chrom(e|ium)\\/([0-9]+)\\./) || [])[2]);\n		function Vt(e) {\n			e >>>= 0, ea || (Atomics.waitAsync((b(), I), e >>> 2, e).value.then(ut), e += 128, Atomics.store((b(), I), e >>> 2, 1));\n		}\n		var ut = () => jt(() => {\n			var e = dt();\n			e && (Vt(e), ln());\n		});\n		function ta(e, n) {\n			(e >>>= 0) == n >>> 0 ? setTimeout(ut) : o ? postMessage({\n				ac: e,\n				Yb: \"checkMailbox\"\n			}) : (e = Ae[e]) && e.postMessage({ Yb: \"checkMailbox\" });\n		}\n		var Yt = [];\n		function ra(e, n, i, s, f) {\n			for (n >>>= 0, f >>>= 0, Yt.length = 0, i = f >>> 3, s = f + s >>> 3; i < s;) {\n				var p = (b(), j)[i++ >>> 0] ? (b(), j)[i++ >>> 0] : (b(), z)[i++ >>> 0];\n				Yt.push(p);\n			}\n			return (n ? yn[n] : Oa[e])(...Yt);\n		}\n		var na = () => {\n			ae = 0;\n		};\n		function oa(e) {\n			e >>>= 0, o ? postMessage({\n				Yb: \"cleanupThread\",\n				mc: e\n			}) : Er(Ae[e]);\n		}\n		function aa(e) {}\n		function sa(e, n) {\n			e = -0x20000000000000 > e || 0x20000000000000 < e ? NaN : Number(e), n >>>= 0, e = /* @__PURE__ */ new Date(1e3 * e), (b(), I)[n >>> 2 >>> 0] = e.getUTCSeconds(), (b(), I)[n + 4 >>> 2 >>> 0] = e.getUTCMinutes(), (b(), I)[n + 8 >>> 2 >>> 0] = e.getUTCHours(), (b(), I)[n + 12 >>> 2 >>> 0] = e.getUTCDate(), (b(), I)[n + 16 >>> 2 >>> 0] = e.getUTCMonth(), (b(), I)[n + 20 >>> 2 >>> 0] = e.getUTCFullYear() - 1900, (b(), I)[n + 24 >>> 2 >>> 0] = e.getUTCDay(), e = (e.getTime() - Date.UTC(e.getUTCFullYear(), 0, 1, 0, 0, 0, 0)) / 864e5 | 0, (b(), I)[n + 28 >>> 2 >>> 0] = e;\n		}\n		var zr = (e) => e % 4 == 0 && (e % 100 != 0 || e % 400 == 0), jr = [\n			0,\n			31,\n			60,\n			91,\n			121,\n			152,\n			182,\n			213,\n			244,\n			274,\n			305,\n			335\n		], Vr = [\n			0,\n			31,\n			59,\n			90,\n			120,\n			151,\n			181,\n			212,\n			243,\n			273,\n			304,\n			334\n		];\n		function ia(e, n) {\n			e = -0x20000000000000 > e || 0x20000000000000 < e ? NaN : Number(e), n >>>= 0, e = /* @__PURE__ */ new Date(1e3 * e), (b(), I)[n >>> 2 >>> 0] = e.getSeconds(), (b(), I)[n + 4 >>> 2 >>> 0] = e.getMinutes(), (b(), I)[n + 8 >>> 2 >>> 0] = e.getHours(), (b(), I)[n + 12 >>> 2 >>> 0] = e.getDate(), (b(), I)[n + 16 >>> 2 >>> 0] = e.getMonth(), (b(), I)[n + 20 >>> 2 >>> 0] = e.getFullYear() - 1900, (b(), I)[n + 24 >>> 2 >>> 0] = e.getDay();\n			var i = (zr(e.getFullYear()) ? jr : Vr)[e.getMonth()] + e.getDate() - 1 | 0;\n			(b(), I)[n + 28 >>> 2 >>> 0] = i, (b(), I)[n + 36 >>> 2 >>> 0] = -60 * e.getTimezoneOffset(), i = new Date(e.getFullYear(), 6, 1).getTimezoneOffset();\n			var s = new Date(e.getFullYear(), 0, 1).getTimezoneOffset();\n			e = 0 | (i != s && e.getTimezoneOffset() == Math.min(s, i)), (b(), I)[n + 32 >>> 2 >>> 0] = e;\n		}\n		function ua(e) {\n			e >>>= 0;\n			var n = new Date((b(), I)[e + 20 >>> 2 >>> 0] + 1900, (b(), I)[e + 16 >>> 2 >>> 0], (b(), I)[e + 12 >>> 2 >>> 0], (b(), I)[e + 8 >>> 2 >>> 0], (b(), I)[e + 4 >>> 2 >>> 0], (b(), I)[e >>> 2 >>> 0], 0), i = (b(), I)[e + 32 >>> 2 >>> 0], s = n.getTimezoneOffset(), f = new Date(n.getFullYear(), 6, 1).getTimezoneOffset(), p = new Date(n.getFullYear(), 0, 1).getTimezoneOffset(), E = Math.min(p, f);\n			return 0 > i ? (b(), I)[e + 32 >>> 2 >>> 0] = +(f != p && E == s) : 0 < i != (E == s) && (f = Math.max(p, f), n.setTime(n.getTime() + 6e4 * ((0 < i ? E : f) - s))), (b(), I)[e + 24 >>> 2 >>> 0] = n.getDay(), i = (zr(n.getFullYear()) ? jr : Vr)[n.getMonth()] + n.getDate() - 1 | 0, (b(), I)[e + 28 >>> 2 >>> 0] = i, (b(), I)[e >>> 2 >>> 0] = n.getSeconds(), (b(), I)[e + 4 >>> 2 >>> 0] = n.getMinutes(), (b(), I)[e + 8 >>> 2 >>> 0] = n.getHours(), (b(), I)[e + 12 >>> 2 >>> 0] = n.getDate(), (b(), I)[e + 16 >>> 2 >>> 0] = n.getMonth(), (b(), I)[e + 20 >>> 2 >>> 0] = n.getYear(), e = n.getTime(), BigInt(isNaN(e) ? -1 : e / 1e3);\n		}\n		function Yr(e, n, i, s, f, p, E) {\n			return o ? F(16, 1, e, n, i, s, f, p, E) : -52;\n		}\n		function qr(e, n, i, s, f, p) {\n			if (o) return F(17, 1, e, n, i, s, f, p);\n		}\n		var Xe = {}, fa = () => performance.timeOrigin + performance.now();\n		function Jr(e, n) {\n			if (o) return F(18, 1, e, n);\n			if (Xe[e] && (clearTimeout(Xe[e].id), delete Xe[e]), !n) return 0;\n			return Xe[e] = {\n				id: setTimeout(() => {\n					delete Xe[e], jt(() => dn(e, performance.timeOrigin + performance.now()));\n				}, n),\n				wc: n\n			}, 0;\n		}\n		var Be = (e, n, i) => {\n			var s = (b(), ue);\n			if (n >>>= 0, 0 < i) {\n				var f = n;\n				i = n + i - 1;\n				for (var p = 0; p < e.length; ++p) {\n					var E = e.codePointAt(p);\n					if (127 >= E) {\n						if (n >= i) break;\n						s[n++ >>> 0] = E;\n					} else if (2047 >= E) {\n						if (n + 1 >= i) break;\n						s[n++ >>> 0] = 192 | E >> 6, s[n++ >>> 0] = 128 | 63 & E;\n					} else if (65535 >= E) {\n						if (n + 2 >= i) break;\n						s[n++ >>> 0] = 224 | E >> 12, s[n++ >>> 0] = 128 | E >> 6 & 63, s[n++ >>> 0] = 128 | 63 & E;\n					} else {\n						if (n + 3 >= i) break;\n						s[n++ >>> 0] = 240 | E >> 18, s[n++ >>> 0] = 128 | E >> 12 & 63, s[n++ >>> 0] = 128 | E >> 6 & 63, s[n++ >>> 0] = 128 | 63 & E, p++;\n					}\n				}\n				s[n >>> 0] = 0, e = n - f;\n			} else e = 0;\n			return e;\n		};\n		function ca(e, n, i, s) {\n			e >>>= 0, n >>>= 0, i >>>= 0, s >>>= 0;\n			var f = (/* @__PURE__ */ new Date()).getFullYear(), p = new Date(f, 0, 1).getTimezoneOffset();\n			f = new Date(f, 6, 1).getTimezoneOffset();\n			var E = Math.max(p, f);\n			(b(), J)[e >>> 2 >>> 0] = 60 * E, (b(), I)[n >>> 2 >>> 0] = +(p != f), e = (n = (A) => {\n				var B = Math.abs(A);\n				return `UTC${0 <= A ? \"-\" : \"+\"}${String(Math.floor(B / 60)).padStart(2, \"0\")}${String(B % 60).padStart(2, \"0\")}`;\n			})(p), n = n(f), f < p ? (Be(e, i, 17), Be(n, s, 17)) : (Be(e, s, 17), Be(n, i, 17));\n		}\n		var da = () => Date.now(), la = 1;\n		function pa(e, n, i) {\n			if (i >>>= 0, !(0 <= e && 3 >= e)) return 28;\n			if (e === 0) e = Date.now();\n			else {\n				if (!la) return 52;\n				e = performance.timeOrigin + performance.now();\n			}\n			return e = Math.round(1e6 * e), (b(), j)[i >>> 3 >>> 0] = BigInt(e), 0;\n		}\n		var qt = [];\n		function ma(e, n, i) {\n			e >>>= 0, n >>>= 0, i >>>= 0, qt.length = 0;\n			for (var s; s = (b(), ue)[n++ >>> 0];) {\n				var f = s != 105;\n				i += (f &= s != 112) && i % 8 ? 4 : 0, qt.push(s == 112 ? (b(), J)[i >>> 2 >>> 0] : s == 106 ? (b(), j)[i >>> 3 >>> 0] : s == 105 ? (b(), I)[i >>> 2 >>> 0] : (b(), z)[i >>> 3 >>> 0]), i += f ? 8 : 4;\n			}\n			return yn[e](...qt);\n		}\n		var ha = () => {};\n		function wa(e, n) {\n			return R(zt(e >>> 0, n >>> 0));\n		}\n		var ba = () => {\n			throw ae += 1, \"unwind\";\n		};\n		function ya() {\n			return 0xffff0000;\n		}\n		var ga = () => navigator.hardwareConcurrency, _e = {}, Jt = (e) => {\n			for (var n = 0, i = 0; i < e.length; ++i) {\n				var s = e.charCodeAt(i);\n				127 >= s ? n++ : 2047 >= s ? n += 2 : 55296 <= s && 57343 >= s ? (n += 4, ++i) : n += 3;\n			}\n			return n;\n		}, ft = (e) => {\n			var n;\n			return (n = /\\bwasm-function\\[\\d+\\]:(0x[0-9a-f]+)/.exec(e)) ? +n[1] : (n = /:(\\d+):\\d+(?:\\)|$)/.exec(e)) ? 0x80000000 | +n[1] : 0;\n		}, Zr = (e) => {\n			for (var n of e) (e = ft(n)) && (_e[e] = n);\n		};\n		function Ea() {\n			var e = Error().stack.toString().split(`\n`);\n			return e[0] == \"Error\" && e.shift(), Zr(e), _e.dc = ft(e[3]), _e.jc = e, _e.dc;\n		}\n		function ct(e) {\n			if (!(e = _e[e >>> 0])) return 0;\n			var n;\n			if (n = /^\\s+at .*\\.wasm\\.(.*) \\(.*\\)$/.exec(e)) e = n[1];\n			else if (n = /^\\s+at (.*) \\(.*\\)$/.exec(e)) e = n[1];\n			else {\n				if (!(n = /^(.+?)@/.exec(e))) return 0;\n				e = n[1];\n			}\n			an(ct.ec ?? 0), n = Jt(e) + 1;\n			var i = sn(n);\n			return i && Be(e, i, n), ct.ec = i, ct.ec;\n		}\n		function Ta(e) {\n			e >>>= 0;\n			var n = (b(), ue).length;\n			if (e <= n || 0xffff0000 < e) return !1;\n			for (var i = 1; 4 >= i; i *= 2) {\n				var s = n * (1 + .2 / i);\n				s = Math.min(s, e + 0x6000000);\n				e: {\n					s = (Math.min(0xffff0000, 65536 * Math.ceil(Math.max(e, s) / 65536)) - Oe.buffer.byteLength + 65535) / 65536 | 0;\n					try {\n						Oe.grow(s), ne();\n						var f = 1;\n						break e;\n					} catch {}\n					f = void 0;\n				}\n				if (f) return !0;\n			}\n			return !1;\n		}\n		function Sa(e, n, i) {\n			if (e >>>= 0, n >>>= 0, _e.dc == e) var s = _e.jc;\n			else (s = Error().stack.toString().split(`\n`))[0] == \"Error\" && s.shift(), Zr(s);\n			for (var f = 3; s[f] && ft(s[f]) != e;) ++f;\n			for (e = 0; e < i && s[e + f]; ++e) (b(), I)[n + 4 * e >>> 2 >>> 0] = ft(s[e + f]);\n			return e;\n		}\n		var Zt, Xt = {}, Xr = () => {\n			if (!Zt) {\n				var e, n = {\n					USER: \"web_user\",\n					LOGNAME: \"web_user\",\n					PATH: \"/\",\n					PWD: \"/\",\n					HOME: \"/home/web_user\",\n					LANG: (globalThis.navigator?.language ?? \"C\").replace(\"-\", \"_\") + \".UTF-8\",\n					_: \"./this.program\"\n				};\n				for (e in Xt) Xt[e] === void 0 ? delete n[e] : n[e] = Xt[e];\n				var i = [];\n				for (e in n) i.push(`${e}=${n[e]}`);\n				Zt = i;\n			}\n			return Zt;\n		};\n		function Kr(e, n) {\n			if (o) return F(19, 1, e, n);\n			e >>>= 0, n >>>= 0;\n			var i, s = 0, f = 0;\n			for (i of Xr()) {\n				var p = n + s;\n				(b(), J)[e + f >>> 2 >>> 0] = p, s += Be(i, p, 1 / 0) + 1, f += 4;\n			}\n			return 0;\n		}\n		function Qr(e, n) {\n			if (o) return F(20, 1, e, n);\n			e >>>= 0, n >>>= 0;\n			var i = Xr();\n			for (var s of ((b(), J)[e >>> 2 >>> 0] = i.length, e = 0, i)) e += Jt(s) + 1;\n			return (b(), J)[n >>> 2 >>> 0] = e, 0;\n		}\n		function en(e) {\n			return o ? F(21, 1, e) : 52;\n		}\n		function tn(e, n, i, s, f) {\n			return o ? F(22, 1, e, n, i, s, f) : 52;\n		}\n		function rn(e, n, i, s) {\n			return o ? F(23, 1, e, n, i, s) : 52;\n		}\n		function nn(e, n, i, s) {\n			return o ? F(24, 1, e, n, i, s) : 70;\n		}\n		var va = [\n			null,\n			[],\n			[]\n		];\n		function on(e, n, i, s) {\n			if (o) return F(25, 1, e, n, i, s);\n			n >>>= 0, i >>>= 0, s >>>= 0;\n			for (var f = 0, p = 0; p < i; p++) {\n				var E = (b(), J)[n >>> 2 >>> 0], A = (b(), J)[n + 4 >>> 2 >>> 0];\n				n += 8;\n				for (var B = 0; B < A; B++) {\n					var N = e, te = (b(), ue)[E + B >>> 0], ce = va[N];\n					te === 0 || te === 10 ? ((N === 1 ? O : R)(Dr(ce)), ce.length = 0) : ce.push(te);\n				}\n				f += A;\n			}\n			return (b(), J)[s >>> 2 >>> 0] = f, 0;\n		}\n		function Aa(e) {\n			return e >>> 0;\n		}\n		o || (function() {\n			for (var e = t.numThreads - 1; e--;) vr();\n			Fe.push(async () => {\n				var n = (async function() {\n					if (!o) return Promise.all(ee.map(Sr));\n				})();\n				be++, await n, --be == 0 && ve && (n = ve, ve = null, n());\n			});\n		})(), o || (Oe = new WebAssembly.Memory({\n			initial: 256,\n			maximum: 65536,\n			shared: !0\n		}), ne()), t.wasmBinary && (h = t.wasmBinary), t.stackSave = () => D(), t.stackRestore = (e) => _(e), t.stackAlloc = (e) => er(e), t.setValue = function(e, n, i = \"i8\") {\n			switch (i.endsWith(\"*\") && (i = \"*\"), i) {\n				case \"i1\":\n				case \"i8\":\n					(b(), H)[e >>> 0] = n;\n					break;\n				case \"i16\":\n					(b(), he)[e >>> 1 >>> 0] = n;\n					break;\n				case \"i32\":\n					(b(), I)[e >>> 2 >>> 0] = n;\n					break;\n				case \"i64\":\n					(b(), j)[e >>> 3 >>> 0] = BigInt(n);\n					break;\n				case \"float\":\n					(b(), Re)[e >>> 2 >>> 0] = n;\n					break;\n				case \"double\":\n					(b(), z)[e >>> 3 >>> 0] = n;\n					break;\n				case \"*\":\n					(b(), J)[e >>> 2 >>> 0] = n;\n					break;\n				default: oe(`invalid type for setValue: ${i}`);\n			}\n		}, t.getValue = function(e, n = \"i8\") {\n			switch (n.endsWith(\"*\") && (n = \"*\"), n) {\n				case \"i1\":\n				case \"i8\": return (b(), H)[e >>> 0];\n				case \"i16\": return (b(), he)[e >>> 1 >>> 0];\n				case \"i32\": return (b(), I)[e >>> 2 >>> 0];\n				case \"i64\": return (b(), j)[e >>> 3 >>> 0];\n				case \"float\": return (b(), Re)[e >>> 2 >>> 0];\n				case \"double\": return (b(), z)[e >>> 3 >>> 0];\n				case \"*\": return (b(), J)[e >>> 2 >>> 0];\n				default: oe(`invalid type for getValue: ${n}`);\n			}\n		}, t.UTF8ToString = zt, t.stringToUTF8 = Be, t.lengthBytesUTF8 = Jt;\n		var dt, an, sn, Kt, un, fn, cn, Qt, dn, ln, P, Ke, pn, _, er, D, mn, tr, hn, wn, bn, Ie, Oa = [\n			ye,\n			Z,\n			Lr,\n			Pr,\n			xr,\n			Ur,\n			Cr,\n			Mr,\n			Rr,\n			Nr,\n			Fr,\n			kr,\n			Wr,\n			Gr,\n			$r,\n			Hr,\n			Yr,\n			qr,\n			Jr,\n			Kr,\n			Qr,\n			en,\n			tn,\n			rn,\n			nn,\n			on\n		], yn = {\n			1078380: (e, n, i, s, f) => {\n				if (t === void 0 || !t.$b) return 1;\n				if ((e = zt(Number(e >>> 0))).startsWith(\"./\") && (e = e.substring(2)), !(e = t.$b.get(e))) return 2;\n				if (n = Number(n >>> 0), i = Number(i >>> 0), s = Number(s >>> 0), n + i > e.byteLength) return 3;\n				try {\n					let p = e.subarray(n, n + i);\n					switch (f) {\n						case 0:\n							(b(), ue).set(p, s >>> 0);\n							break;\n						case 1:\n							t.pc ? t.pc(s, p) : t.sc(s, p);\n							break;\n						default: return 4;\n					}\n					return 0;\n				} catch {\n					return 4;\n				}\n			},\n			1079204: () => typeof navigator < \"u\" && navigator.qc ? 1 : 0,\n			1079276: () => typeof wasmOffsetConverter < \"u\"\n		};\n		function Ia() {\n			return typeof wasmOffsetConverter < \"u\";\n		}\n		function La(e, n, i, s) {\n			var f = D();\n			try {\n				return x(e)(n, i, s);\n			} catch (p) {\n				if (_(f), p !== p + 0) throw p;\n				P(1, 0);\n			}\n		}\n		function Ba(e, n, i) {\n			var s = D();\n			try {\n				return x(e)(n, i);\n			} catch (f) {\n				if (_(s), f !== f + 0) throw f;\n				P(1, 0);\n			}\n		}\n		function _a(e) {\n			var n = D();\n			try {\n				x(e)();\n			} catch (i) {\n				if (_(n), i !== i + 0) throw i;\n				P(1, 0);\n			}\n		}\n		function Da(e, n) {\n			var i = D();\n			try {\n				return x(e)(n);\n			} catch (s) {\n				if (_(i), s !== s + 0) throw s;\n				P(1, 0);\n			}\n		}\n		function Pa(e, n, i) {\n			var s = D();\n			try {\n				x(e)(n, i);\n			} catch (f) {\n				if (_(s), f !== f + 0) throw f;\n				P(1, 0);\n			}\n		}\n		function xa(e, n, i, s) {\n			var f = D();\n			try {\n				return x(e)(n, i, s);\n			} catch (p) {\n				if (_(f), p !== p + 0) throw p;\n				P(1, 0);\n			}\n		}\n		function Ua(e, n) {\n			var i = D();\n			try {\n				x(e)(n);\n			} catch (s) {\n				if (_(i), s !== s + 0) throw s;\n				P(1, 0);\n			}\n		}\n		function Ca(e, n, i, s, f, p, E) {\n			var A = D();\n			try {\n				return x(e)(n, i, s, f, p, E);\n			} catch (B) {\n				if (_(A), B !== B + 0) throw B;\n				P(1, 0);\n			}\n		}\n		function Ma(e, n, i, s, f, p) {\n			var E = D();\n			try {\n				x(e)(n, i, s, f, p);\n			} catch (A) {\n				if (_(E), A !== A + 0) throw A;\n				P(1, 0);\n			}\n		}\n		function Ra(e, n, i, s) {\n			var f = D();\n			try {\n				x(e)(n, i, s);\n			} catch (p) {\n				if (_(f), p !== p + 0) throw p;\n				P(1, 0);\n			}\n		}\n		function Na(e, n, i, s, f) {\n			var p = D();\n			try {\n				x(e)(n, i, s, f);\n			} catch (E) {\n				if (_(p), E !== E + 0) throw E;\n				P(1, 0);\n			}\n		}\n		function Fa(e, n, i, s, f, p, E) {\n			var A = D();\n			try {\n				x(e)(n, i, s, f, p, E);\n			} catch (B) {\n				if (_(A), B !== B + 0) throw B;\n				P(1, 0);\n			}\n		}\n		function ka(e, n, i, s, f, p, E) {\n			var A = D();\n			try {\n				x(e)(n, i, s, f, p, E);\n			} catch (B) {\n				if (_(A), B !== B + 0) throw B;\n				P(1, 0);\n			}\n		}\n		function Wa(e, n, i, s, f, p, E, A) {\n			var B = D();\n			try {\n				x(e)(n, i, s, f, p, E, A);\n			} catch (N) {\n				if (_(B), N !== N + 0) throw N;\n				P(1, 0);\n			}\n		}\n		function Ga(e, n, i, s, f) {\n			var p = D();\n			try {\n				return x(e)(n, i, s, f);\n			} catch (E) {\n				if (_(p), E !== E + 0) throw E;\n				P(1, 0);\n			}\n		}\n		function $a(e, n, i) {\n			var s = D();\n			try {\n				return x(e)(n, i);\n			} catch (f) {\n				if (_(s), f !== f + 0) throw f;\n				P(1, 0);\n			}\n		}\n		function Ha(e, n, i, s, f, p, E, A) {\n			var B = D();\n			try {\n				x(e)(n, i, s, f, p, E, A);\n			} catch (N) {\n				if (_(B), N !== N + 0) throw N;\n				P(1, 0);\n			}\n		}\n		function za(e, n, i, s, f, p, E, A, B, N, te, ce) {\n			var ge = D();\n			try {\n				x(e)(n, i, s, f, p, E, A, B, N, te, ce);\n			} catch (Ee) {\n				if (_(ge), Ee !== Ee + 0) throw Ee;\n				P(1, 0);\n			}\n		}\n		function ja(e, n, i) {\n			var s = D();\n			try {\n				return x(e)(n, i);\n			} catch (f) {\n				if (_(s), f !== f + 0) throw f;\n				return P(1, 0), 0n;\n			}\n		}\n		function Va(e, n, i, s, f, p, E, A, B) {\n			var N = D();\n			try {\n				x(e)(n, i, s, f, p, E, A, B);\n			} catch (te) {\n				if (_(N), te !== te + 0) throw te;\n				P(1, 0);\n			}\n		}\n		function Ya(e) {\n			var n = D();\n			try {\n				return x(e)();\n			} catch (i) {\n				if (_(n), i !== i + 0) throw i;\n				P(1, 0);\n			}\n		}\n		function qa(e, n) {\n			var i = D();\n			try {\n				return x(e)(n);\n			} catch (s) {\n				if (_(i), s !== s + 0) throw s;\n				return P(1, 0), 0n;\n			}\n		}\n		function Ja(e, n, i, s) {\n			var f = D();\n			try {\n				return x(e)(n, i, s);\n			} catch (p) {\n				if (_(f), p !== p + 0) throw p;\n				P(1, 0);\n			}\n		}\n		function Za(e, n, i, s, f, p, E) {\n			var A = D();\n			try {\n				x(e)(n, i, s, f, p, E);\n			} catch (B) {\n				if (_(A), B !== B + 0) throw B;\n				P(1, 0);\n			}\n		}\n		function Xa(e) {\n			var n = D();\n			try {\n				return x(e)();\n			} catch (i) {\n				if (_(n), i !== i + 0) throw i;\n				return P(1, 0), 0n;\n			}\n		}\n		function Ka(e, n, i, s, f) {\n			var p = D();\n			try {\n				return x(e)(n, i, s, f);\n			} catch (E) {\n				if (_(p), E !== E + 0) throw E;\n				P(1, 0);\n			}\n		}\n		function Qa(e, n, i, s, f, p) {\n			var E = D();\n			try {\n				return x(e)(n, i, s, f, p);\n			} catch (A) {\n				if (_(E), A !== A + 0) throw A;\n				P(1, 0);\n			}\n		}\n		function es(e, n, i, s, f, p) {\n			var E = D();\n			try {\n				return x(e)(n, i, s, f, p);\n			} catch (A) {\n				if (_(E), A !== A + 0) throw A;\n				P(1, 0);\n			}\n		}\n		function ts(e, n, i, s, f, p) {\n			var E = D();\n			try {\n				return x(e)(n, i, s, f, p);\n			} catch (A) {\n				if (_(E), A !== A + 0) throw A;\n				P(1, 0);\n			}\n		}\n		function rs(e, n, i, s, f, p, E, A) {\n			var B = D();\n			try {\n				return x(e)(n, i, s, f, p, E, A);\n			} catch (N) {\n				if (_(B), N !== N + 0) throw N;\n				P(1, 0);\n			}\n		}\n		function ns(e, n, i, s, f) {\n			var p = D();\n			try {\n				return x(e)(n, i, s, f);\n			} catch (E) {\n				if (_(p), E !== E + 0) throw E;\n				return P(1, 0), 0n;\n			}\n		}\n		function os(e, n, i, s) {\n			var f = D();\n			try {\n				return x(e)(n, i, s);\n			} catch (p) {\n				if (_(f), p !== p + 0) throw p;\n				P(1, 0);\n			}\n		}\n		function as(e, n, i, s) {\n			var f = D();\n			try {\n				return x(e)(n, i, s);\n			} catch (p) {\n				if (_(f), p !== p + 0) throw p;\n				P(1, 0);\n			}\n		}\n		function ss(e, n, i, s, f, p, E, A, B, N, te, ce) {\n			var ge = D();\n			try {\n				return x(e)(n, i, s, f, p, E, A, B, N, te, ce);\n			} catch (Ee) {\n				if (_(ge), Ee !== Ee + 0) throw Ee;\n				P(1, 0);\n			}\n		}\n		function is(e, n, i, s, f, p, E, A, B, N, te) {\n			var ce = D();\n			try {\n				x(e)(n, i, s, f, p, E, A, B, N, te);\n			} catch (ge) {\n				if (_(ce), ge !== ge + 0) throw ge;\n				P(1, 0);\n			}\n		}\n		function us(e, n, i, s, f, p, E, A, B, N, te, ce, ge, Ee, ls, ps) {\n			var ms = D();\n			try {\n				x(e)(n, i, s, f, p, E, A, B, N, te, ce, ge, Ee, ls, ps);\n			} catch (rr) {\n				if (_(ms), rr !== rr + 0) throw rr;\n				P(1, 0);\n			}\n		}\n		function fs(e, n, i) {\n			var s = D();\n			try {\n				return x(e)(n, i);\n			} catch (f) {\n				if (_(s), f !== f + 0) throw f;\n				P(1, 0);\n			}\n		}\n		function cs(e, n, i) {\n			var s = D();\n			try {\n				return x(e)(n, i);\n			} catch (f) {\n				if (_(s), f !== f + 0) throw f;\n				P(1, 0);\n			}\n		}\n		function ds(e, n, i, s) {\n			var f = D();\n			try {\n				x(e)(n, i, s);\n			} catch (p) {\n				if (_(f), p !== p + 0) throw p;\n				P(1, 0);\n			}\n		}\n		function lt() {\n			if (0 < be) ve = lt;\n			else if (o) T?.(t), Je();\n			else {\n				for (var e = Fe; 0 < e.length;) e.shift()(t);\n				0 < be ? ve = lt : (t.calledRun = !0, C || (Je(), T?.(t)));\n			}\n		}\n		return o || (Ie = await q(), lt()), t.PTR_SIZE = 4, L ? t : new Promise((e, n) => {\n			T = e, S = n;\n		});\n	}\n	var Ss, vs, ao = M(() => {\n		\"use strict\";\n		Ss = no, vs = globalThis.self?.name?.startsWith(\"em-pthread\");\n		vs && no();\n	});\n	var uo, pr, As, se, fo, lr, Os, Is, co, Ls, so, lo, io, po, gt = M(() => {\n		\"use strict\";\n		yt();\n		uo = typeof location > \"u\" ? void 0 : location.origin, pr = self.location.href > \"file:\" && self.location.href < \"file;\", As = () => {\n			if (pr) return new URL(new URL(\"ort.wasm.bundle.min.mjs\", self.location.href).href, uo).href;\n			return self.location.href;\n		}, se = As(), fo = () => {\n			if (se && !se.startsWith(\"blob:\")) return se.substring(0, se.lastIndexOf(\"/\") + 1);\n		}, lr = (r, t) => {\n			try {\n				let a = t ?? se;\n				return (a ? new URL(r, a) : new URL(r)).origin === uo;\n			} catch {\n				return !1;\n			}\n		}, Os = (r, t) => {\n			let a = t ?? se;\n			try {\n				return (a ? new URL(r, a) : new URL(r)).href;\n			} catch {\n				return;\n			}\n		}, Is = (r, t) => `${t ?? \"./\"}${r}`, co = async (r) => {\n			let a = await (await fetch(r, { credentials: \"same-origin\" })).blob();\n			return URL.createObjectURL(a);\n		}, Ls = async (r) => (await import(\n			/*webpackIgnore:true*/\n			/*@vite-ignore*/\n			r\n)).default, so = (ro(), ar(to)).default, lo = async () => {\n			if (!se) throw new Error(\"Failed to load proxy worker: cannot determine the script source URL.\");\n			if (lr(se)) return [void 0, so()];\n			let r = await co(se);\n			return [r, so(r)];\n		}, io = (ao(), ar(oo)).default, po = async (r, t, a, u) => {\n			let o = io && !(r || t);\n			if (o) if (se) o = lr(se) || u && !a;\n			else if (u && !a) o = !0;\n			else throw new Error(\"cannot determine the script source URL.\");\n			if (o) return [void 0, io];\n			{\n				let d = \"ort-wasm-simd-threaded.mjs\", w = r ?? Os(d, t), c = a && w && !lr(w, t), l = c ? await co(w) : w ?? Is(d, t);\n				return [c ? l : void 0, await Ls(l)];\n			}\n		};\n	});\n	var mr, hr, Bt, mo, Bs, _s, Ds, Et, k, Ue = M(() => {\n		\"use strict\";\n		gt();\n		hr = !1, Bt = !1, mo = !1, Bs = () => {\n			if (typeof SharedArrayBuffer > \"u\") return !1;\n			try {\n				return typeof MessageChannel < \"u\" && new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)), WebAssembly.validate(new Uint8Array([\n					0,\n					97,\n					115,\n					109,\n					1,\n					0,\n					0,\n					0,\n					1,\n					4,\n					1,\n					96,\n					0,\n					0,\n					3,\n					2,\n					1,\n					0,\n					5,\n					4,\n					1,\n					3,\n					1,\n					1,\n					10,\n					11,\n					1,\n					9,\n					0,\n					65,\n					0,\n					254,\n					16,\n					2,\n					0,\n					26,\n					11\n				]));\n			} catch {\n				return !1;\n			}\n		}, _s = () => {\n			try {\n				return WebAssembly.validate(new Uint8Array([\n					0,\n					97,\n					115,\n					109,\n					1,\n					0,\n					0,\n					0,\n					1,\n					4,\n					1,\n					96,\n					0,\n					0,\n					3,\n					2,\n					1,\n					0,\n					10,\n					30,\n					1,\n					28,\n					0,\n					65,\n					0,\n					253,\n					15,\n					253,\n					12,\n					0,\n					0,\n					0,\n					0,\n					0,\n					0,\n					0,\n					0,\n					0,\n					0,\n					0,\n					0,\n					0,\n					0,\n					0,\n					0,\n					253,\n					186,\n					1,\n					26,\n					11\n				]));\n			} catch {\n				return !1;\n			}\n		}, Ds = () => {\n			try {\n				return WebAssembly.validate(new Uint8Array([\n					0,\n					97,\n					115,\n					109,\n					1,\n					0,\n					0,\n					0,\n					1,\n					5,\n					1,\n					96,\n					0,\n					1,\n					123,\n					3,\n					2,\n					1,\n					0,\n					10,\n					19,\n					1,\n					17,\n					0,\n					65,\n					1,\n					253,\n					15,\n					65,\n					2,\n					253,\n					15,\n					65,\n					3,\n					253,\n					15,\n					253,\n					147,\n					2,\n					11\n				]));\n			} catch {\n				return !1;\n			}\n		}, Et = async (r) => {\n			if (hr) return Promise.resolve();\n			if (Bt) throw new Error(\"multiple calls to 'initializeWebAssembly()' detected.\");\n			if (mo) throw new Error(\"previous call to 'initializeWebAssembly()' failed.\");\n			Bt = !0;\n			let t = r.initTimeout, a = r.numThreads;\n			if (r.simd !== !1) {\n				if (r.simd === \"relaxed\") {\n					if (!Ds()) throw new Error(\"Relaxed WebAssembly SIMD is not supported in the current environment.\");\n				} else if (!_s()) throw new Error(\"WebAssembly SIMD is not supported in the current environment.\");\n			}\n			let u = Bs();\n			a > 1 && !u && (typeof self < \"u\" && !self.crossOriginIsolated && console.warn(\"env.wasm.numThreads is set to \" + a + \", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info.\"), console.warn(\"WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading.\"), r.numThreads = a = 1);\n			let o = r.wasmPaths, d = typeof o == \"string\" ? o : void 0, w = o?.mjs, c = w?.href ?? w, l = o?.wasm, m = l?.href ?? l, h = r.wasmBinary, [g, y] = await po(c, d, a > 1, !!h || !!m), T = !1, S = [];\n			if (t > 0 && S.push(new Promise((U) => {\n				setTimeout(() => {\n					T = !0, U();\n				}, t);\n			})), S.push(new Promise((U, $) => {\n				let v = { numThreads: a };\n				if (h) v.wasmBinary = h, v.locateFile = (O) => O;\n				else if (m || d) v.locateFile = (O) => m ?? d + O;\n				else if (c && c.indexOf(\"blob:\") !== 0) v.locateFile = (O) => new URL(O, c).href;\n				else if (g) {\n					let O = fo();\n					O && (v.locateFile = (R) => O + R);\n				}\n				y(v).then((O) => {\n					Bt = !1, hr = !0, mr = O, U(), g && URL.revokeObjectURL(g);\n				}, (O) => {\n					Bt = !1, mo = !0, $(O);\n				});\n			})), await Promise.race(S), T) throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`);\n		}, k = () => {\n			if (hr && mr) return mr;\n			throw new Error(\"WebAssembly is not initialized yet.\");\n		};\n	});\n	var ie, nt, W, _t = M(() => {\n		\"use strict\";\n		Ue();\n		ie = (r, t) => {\n			let a = k(), u = a.lengthBytesUTF8(r) + 1, o = a._malloc(u);\n			return a.stringToUTF8(r, o, u), t.push(o), o;\n		}, nt = (r, t, a, u) => {\n			if (typeof r == \"object\" && r !== null) {\n				if (a.has(r)) throw new Error(\"Circular reference in options\");\n				a.add(r);\n			}\n			Object.entries(r).forEach(([o, d]) => {\n				let w = t ? t + o : o;\n				if (typeof d == \"object\") nt(d, w + \".\", a, u);\n				else if (typeof d == \"string\" || typeof d == \"number\") u(w, d.toString());\n				else if (typeof d == \"boolean\") u(w, d ? \"1\" : \"0\");\n				else throw new Error(`Can't handle extra config type: ${typeof d}`);\n			});\n		}, W = (r) => {\n			let t = k(), a = t.stackSave();\n			try {\n				let u = t.PTR_SIZE, o = t.stackAlloc(2 * u);\n				t._OrtGetLastError(o, o + u);\n				let d = Number(t.getValue(o, u === 4 ? \"i32\" : \"i64\")), w = t.getValue(o + u, \"*\"), c = w ? t.UTF8ToString(w) : \"\";\n				throw new Error(`${r} ERROR_CODE: ${d}, ERROR_MESSAGE: ${c}`);\n			} finally {\n				t.stackRestore(a);\n			}\n		};\n	});\n	var ho, wo = M(() => {\n		\"use strict\";\n		Ue();\n		_t();\n		ho = (r, t) => {\n			let a = k(), u = 0, o = [], d = r || {};\n			try {\n				if (r?.logSeverityLevel === void 0) d.logSeverityLevel = 2;\n				else if (typeof r.logSeverityLevel != \"number\" || !Number.isInteger(r.logSeverityLevel) || r.logSeverityLevel < 0 || r.logSeverityLevel > 4) throw new Error(`log severity level is not valid: ${r.logSeverityLevel}`);\n				if (r?.logVerbosityLevel === void 0) d.logVerbosityLevel = 0;\n				else if (typeof r.logVerbosityLevel != \"number\" || !Number.isInteger(r.logVerbosityLevel)) throw new Error(`log verbosity level is not valid: ${r.logVerbosityLevel}`);\n				r?.terminate === void 0 && (d.terminate = !1);\n				let w = 0;\n				r?.tag !== void 0 && (w = ie(r.tag, o)), u = a._OrtCreateRunOptions(d.logSeverityLevel, d.logVerbosityLevel, !!d.terminate, w), u === 0 && W(\"Can't create run options.\"), r?.extra !== void 0 && nt(r.extra, \"\", /* @__PURE__ */ new WeakSet(), (c, l) => {\n					let m = ie(c, o), h = ie(l, o);\n					a._OrtAddRunConfigEntry(u, m, h) !== 0 && W(`Can't set a run config entry: ${c} - ${l}.`);\n				});\n				for (let c of t) a._OrtRunOptionsAddActiveLoraAdapter(u, c) !== 0 && W(\"Can't add an active LoRA adapter.\");\n				return [u, o];\n			} catch (w) {\n				throw u !== 0 && a._OrtReleaseRunOptions(u), o.forEach((c) => a._free(c)), w;\n			}\n		};\n	});\n	var Ps, xs, Us, Ge, Cs, bo, yo = M(() => {\n		\"use strict\";\n		Ue();\n		_t();\n		Ps = (r) => {\n			switch (r) {\n				case \"disabled\": return 0;\n				case \"basic\": return 1;\n				case \"extended\": return 2;\n				case \"layout\": return 3;\n				case \"all\": return 99;\n				default: throw new Error(`unsupported graph optimization level: ${r}`);\n			}\n		}, xs = (r) => {\n			switch (r) {\n				case \"sequential\": return 0;\n				case \"parallel\": return 1;\n				default: throw new Error(`unsupported execution mode: ${r}`);\n			}\n		}, Us = (r) => {\n			r.extra || (r.extra = {}), r.extra.session || (r.extra.session = {});\n			let t = r.extra.session;\n			t.use_ort_model_bytes_directly || (t.use_ort_model_bytes_directly = \"1\"), r.executionProviders && r.executionProviders.some((a) => (typeof a == \"string\" ? a : a.name) === \"webgpu\") && (r.enableMemPattern = !1);\n		}, Ge = (r, t, a, u) => {\n			let o = ie(t, u), d = ie(a, u);\n			k()._OrtAddSessionConfigEntry(r, o, d) !== 0 && W(`Can't set a session config entry: ${t} - ${a}.`);\n		}, Cs = async (r, t, a) => {\n			let u = t.executionProviders;\n			for (let o of u) {\n				let d = typeof o == \"string\" ? o : o.name, w = [];\n				switch (d) {\n					case \"webnn\":\n						if (d = \"WEBNN\", Ge(r, \"session.disable_quant_qdq\", \"1\", a), Ge(r, \"session.disable_qdq_constant_folding\", \"1\", a), typeof o != \"string\") {\n							let T = o?.deviceType;\n							T && Ge(r, \"deviceType\", T, a);\n						}\n						break;\n					case \"webgpu\":\n						if (d = \"JS\", typeof o != \"string\") {\n							let y = o;\n							if (y?.preferredLayout) {\n								if (y.preferredLayout !== \"NCHW\" && y.preferredLayout !== \"NHWC\") throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${y.preferredLayout}`);\n								Ge(r, \"preferredLayout\", y.preferredLayout, a);\n							}\n						}\n						break;\n					case \"wasm\":\n					case \"cpu\": continue;\n					default: throw new Error(`not supported execution provider: ${d}`);\n				}\n				let l = w.length, m = 0, h = 0;\n				if (l > 0) {\n					m = k()._malloc(l * k().PTR_SIZE), a.push(m), h = k()._malloc(l * k().PTR_SIZE), a.push(h);\n					for (let y = 0; y < l; y++) k().setValue(m + y * k().PTR_SIZE, w[y][0], \"*\"), k().setValue(h + y * k().PTR_SIZE, w[y][1], \"*\");\n				}\n				let g;\n				{\n					let y = ie(d, a);\n					g = await k()._OrtAppendExecutionProvider(r, y, m, h, l);\n				}\n				g !== 0 && W(`Can't append execution provider: ${d}.`);\n			}\n		}, bo = async (r) => {\n			let t = k(), a = 0, u = [], o = r || {};\n			Us(o);\n			try {\n				let d = Ps(o.graphOptimizationLevel ?? \"all\"), w = xs(o.executionMode ?? \"sequential\"), c = typeof o.logId == \"string\" ? ie(o.logId, u) : 0, l = o.logSeverityLevel ?? 2;\n				if (!Number.isInteger(l) || l < 0 || l > 4) throw new Error(`log severity level is not valid: ${l}`);\n				let m = o.logVerbosityLevel ?? 0;\n				if (!Number.isInteger(m) || m < 0 || m > 4) throw new Error(`log verbosity level is not valid: ${m}`);\n				let h = typeof o.optimizedModelFilePath == \"string\" ? ie(o.optimizedModelFilePath, u) : 0;\n				if (a = t._OrtCreateSessionOptions(d, !!o.enableCpuMemArena, !!o.enableMemPattern, w, !!o.enableProfiling, 0, c, l, m, h), a === 0 && W(\"Can't create session options.\"), o.executionProviders && await Cs(a, o, u), o.enableGraphCapture !== void 0) {\n					if (typeof o.enableGraphCapture != \"boolean\") throw new Error(`enableGraphCapture must be a boolean value: ${o.enableGraphCapture}`);\n					Ge(a, \"enableGraphCapture\", o.enableGraphCapture.toString(), u);\n				}\n				if (o.freeDimensionOverrides) for (let [g, y] of Object.entries(o.freeDimensionOverrides)) {\n					if (typeof g != \"string\") throw new Error(`free dimension override name must be a string: ${g}`);\n					if (typeof y != \"number\" || !Number.isInteger(y) || y < 0) throw new Error(`free dimension override value must be a non-negative integer: ${y}`);\n					let T = ie(g, u);\n					t._OrtAddFreeDimensionOverride(a, T, y) !== 0 && W(`Can't set a free dimension override: ${g} - ${y}.`);\n				}\n				return o.extra !== void 0 && nt(o.extra, \"\", /* @__PURE__ */ new WeakSet(), (g, y) => {\n					Ge(a, g, y, u);\n				}), [a, u];\n			} catch (d) {\n				throw a !== 0 && t._OrtReleaseSessionOptions(a) !== 0 && W(\"Can't release session options.\"), u.forEach((w) => t._free(w)), d;\n			}\n		};\n	});\n	var $e, Dt, He, go, Eo, Pt, xt, To, wr = M(() => {\n		\"use strict\";\n		$e = (r) => {\n			switch (r) {\n				case \"int8\": return 3;\n				case \"uint8\": return 2;\n				case \"bool\": return 9;\n				case \"int16\": return 5;\n				case \"uint16\": return 4;\n				case \"int32\": return 6;\n				case \"uint32\": return 12;\n				case \"float16\": return 10;\n				case \"float32\": return 1;\n				case \"float64\": return 11;\n				case \"string\": return 8;\n				case \"int64\": return 7;\n				case \"uint64\": return 13;\n				case \"int4\": return 22;\n				case \"uint4\": return 21;\n				default: throw new Error(`unsupported data type: ${r}`);\n			}\n		}, Dt = (r) => {\n			switch (r) {\n				case 3: return \"int8\";\n				case 2: return \"uint8\";\n				case 9: return \"bool\";\n				case 5: return \"int16\";\n				case 4: return \"uint16\";\n				case 6: return \"int32\";\n				case 12: return \"uint32\";\n				case 10: return \"float16\";\n				case 1: return \"float32\";\n				case 11: return \"float64\";\n				case 8: return \"string\";\n				case 7: return \"int64\";\n				case 13: return \"uint64\";\n				case 22: return \"int4\";\n				case 21: return \"uint4\";\n				default: throw new Error(`unsupported data type: ${r}`);\n			}\n		}, He = (r, t) => {\n			let a = [\n				-1,\n				4,\n				1,\n				1,\n				2,\n				2,\n				4,\n				8,\n				-1,\n				1,\n				2,\n				8,\n				4,\n				8,\n				-1,\n				-1,\n				-1,\n				-1,\n				-1,\n				-1,\n				-1,\n				.5,\n				.5\n			][r], u = typeof t == \"number\" ? t : t.reduce((o, d) => o * d, 1);\n			return a > 0 ? Math.ceil(u * a) : void 0;\n		}, go = (r) => {\n			switch (r) {\n				case \"float16\": return typeof Float16Array < \"u\" ? Float16Array : Uint16Array;\n				case \"float32\": return Float32Array;\n				case \"uint8\": return Uint8Array;\n				case \"int8\": return Int8Array;\n				case \"uint16\": return Uint16Array;\n				case \"int16\": return Int16Array;\n				case \"int32\": return Int32Array;\n				case \"bool\": return Uint8Array;\n				case \"float64\": return Float64Array;\n				case \"uint32\": return Uint32Array;\n				case \"int64\": return BigInt64Array;\n				case \"uint64\": return BigUint64Array;\n				default: throw new Error(`unsupported type: ${r}`);\n			}\n		}, Eo = (r) => {\n			switch (r) {\n				case \"verbose\": return 0;\n				case \"info\": return 1;\n				case \"warning\": return 2;\n				case \"error\": return 3;\n				case \"fatal\": return 4;\n				default: throw new Error(`unsupported logging level: ${r}`);\n			}\n		}, Pt = (r) => r === \"float32\" || r === \"float16\" || r === \"int32\" || r === \"int64\" || r === \"uint32\" || r === \"uint8\" || r === \"bool\" || r === \"uint4\" || r === \"int4\", xt = (r) => r === \"float32\" || r === \"float16\" || r === \"int32\" || r === \"int64\" || r === \"uint32\" || r === \"uint64\" || r === \"int8\" || r === \"uint8\" || r === \"bool\" || r === \"uint4\" || r === \"int4\", To = (r) => {\n			switch (r) {\n				case \"none\": return 0;\n				case \"cpu\": return 1;\n				case \"cpu-pinned\": return 2;\n				case \"texture\": return 3;\n				case \"gpu-buffer\": return 4;\n				case \"ml-tensor\": return 5;\n				default: throw new Error(`unsupported data location: ${r}`);\n			}\n		};\n	});\n	var Me, Ut = M(() => {\n		\"use strict\";\n		yt();\n		Me = async (r) => {\n			if (typeof r == \"string\") {\n				let t = await fetch(r);\n				if (!t.ok) throw new Error(`failed to load external data file: ${r}`);\n				let a = t.headers.get(\"Content-Length\"), u = a ? parseInt(a, 10) : 0;\n				if (u < 0x40000000) return new Uint8Array(await t.arrayBuffer());\n				{\n					if (!t.body) throw new Error(`failed to load external data file: ${r}, no response body.`);\n					let o = t.body.getReader(), d;\n					try {\n						d = new ArrayBuffer(u);\n					} catch (c) {\n						if (c instanceof RangeError) {\n							let l = Math.ceil(u / 65536);\n							d = new WebAssembly.Memory({\n								initial: l,\n								maximum: l\n							}).buffer;\n						} else throw c;\n					}\n					let w = 0;\n					for (;;) {\n						let { done: c, value: l } = await o.read();\n						if (c) break;\n						let m = l.byteLength;\n						new Uint8Array(d, w, m).set(l), w += m;\n					}\n					return new Uint8Array(d, 0, u);\n				}\n			} else return r instanceof Blob ? new Uint8Array(await r.arrayBuffer()) : r instanceof Uint8Array ? r : new Uint8Array(r);\n		};\n	});\n	var Ms, Tt, St, je, Rs, So, rt, vt, At, Ct, Ns, ze, Ao, Oo, vo, Ot, It, Lt, dr = M(() => {\n		\"use strict\";\n		Te();\n		wo();\n		yo();\n		wr();\n		Ue();\n		_t();\n		Ut();\n		Ms = (r, t) => {\n			k()._OrtInit(r, t) !== 0 && W(\"Can't initialize onnxruntime.\");\n		}, Tt = async (r) => {\n			Ms(r.wasm.numThreads, Eo(r.logLevel));\n		}, St = async (r, t) => {\n			k().asyncInit?.();\n			let a = r.webgpu.adapter;\n			if (t === \"webgpu\") {\n				if (typeof navigator > \"u\" || !navigator.gpu) throw new Error(\"WebGPU is not supported in current environment\");\n				if (a) {\n					if (typeof a.limits != \"object\" || typeof a.features != \"object\" || typeof a.requestDevice != \"function\") throw new Error(\"Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.\");\n				} else {\n					let u = r.webgpu.powerPreference;\n					if (u !== void 0 && u !== \"low-power\" && u !== \"high-performance\") throw new Error(`Invalid powerPreference setting: \"${u}\"`);\n					let o = r.webgpu.forceFallbackAdapter;\n					if (o !== void 0 && typeof o != \"boolean\") throw new Error(`Invalid forceFallbackAdapter setting: \"${o}\"`);\n					if (a = await navigator.gpu.requestAdapter({\n						powerPreference: u,\n						forceFallbackAdapter: o\n					}), !a) throw new Error(\"Failed to get GPU adapter. You may need to enable flag \\\"--enable-unsafe-webgpu\\\" if you are using Chrome.\");\n				}\n			}\n			if (t === \"webnn\" && (typeof navigator > \"u\" || !navigator.ml)) throw new Error(\"WebNN is not supported in current environment\");\n		}, je = /* @__PURE__ */ new Map(), Rs = (r) => {\n			let t = k(), a = t.stackSave();\n			try {\n				let u = t.PTR_SIZE, o = t.stackAlloc(2 * u);\n				t._OrtGetInputOutputCount(r, o, o + u) !== 0 && W(\"Can't get session input/output count.\");\n				let w = u === 4 ? \"i32\" : \"i64\";\n				return [Number(t.getValue(o, w)), Number(t.getValue(o + u, w))];\n			} finally {\n				t.stackRestore(a);\n			}\n		}, So = (r, t) => {\n			let a = k(), u = a.stackSave(), o = 0;\n			try {\n				let d = a.PTR_SIZE, w = a.stackAlloc(2 * d);\n				a._OrtGetInputOutputMetadata(r, t, w, w + d) !== 0 && W(\"Can't get session input/output metadata.\");\n				let l = Number(a.getValue(w, \"*\"));\n				o = Number(a.getValue(w + d, \"*\"));\n				let m = a.HEAP32[o / 4];\n				if (m === 0) return [l, 0];\n				let h = a.HEAPU32[o / 4 + 1], g = [];\n				for (let y = 0; y < h; y++) {\n					let T = Number(a.getValue(o + 8 + y * d, \"*\"));\n					g.push(T !== 0 ? a.UTF8ToString(T) : Number(a.getValue(o + 8 + (y + h) * d, \"*\")));\n				}\n				return [\n					l,\n					m,\n					g\n				];\n			} finally {\n				a.stackRestore(u), o !== 0 && a._OrtFree(o);\n			}\n		}, rt = (r) => {\n			let t = k(), a = t._malloc(r.byteLength);\n			if (a === 0) throw new Error(`Can't create a session. failed to allocate a buffer of size ${r.byteLength}.`);\n			return t.HEAPU8.set(r, a), [a, r.byteLength];\n		}, vt = async (r, t) => {\n			let a, u, o = k();\n			Array.isArray(r) ? [a, u] = r : r.buffer === o.HEAPU8.buffer ? [a, u] = [r.byteOffset, r.byteLength] : [a, u] = rt(r);\n			let d = 0, w = 0, l = [], m = [], h = [];\n			try {\n				if ([w, l] = await bo(t), t?.externalData && o.mountExternalData) {\n					let C = [];\n					for (let G of t.externalData) {\n						let b = typeof G == \"string\" ? G : G.path, Q = typeof G == \"string\" ? G : G.data;\n						C.push(Me(Q).then((H) => {\n							o.mountExternalData(b, H);\n						}));\n					}\n					await Promise.all(C);\n				}\n				for (let C of t?.executionProviders ?? []) if ((typeof C == \"string\" ? C : C.name) === \"webnn\") {\n					if (o.shouldTransferToMLTensor = !1, typeof C != \"string\") {\n						let b = C, Q = b?.context, H = b?.gpuDevice, ue = b?.deviceType, he = b?.powerPreference;\n						Q ? o.currentContext = Q : H ? o.currentContext = await o.webnnCreateMLContext(H) : o.currentContext = await o.webnnCreateMLContext({\n							deviceType: ue,\n							powerPreference: he\n						});\n					} else o.currentContext = await o.webnnCreateMLContext();\n					break;\n				}\n				d = await o._OrtCreateSession(a, u, w), o.webgpuOnCreateSession?.(d), d === 0 && W(\"Can't create a session.\"), o.jsepOnCreateSession?.(), o.currentContext && (o.webnnRegisterMLContext(d, o.currentContext), o.currentContext = void 0, o.shouldTransferToMLTensor = !0);\n				let [g, y] = Rs(d), T = !!t?.enableGraphCapture, S = [], U = [], $ = [], v = [];\n				for (let C = 0; C < g; C++) {\n					let [G, b, Q] = So(d, C);\n					G === 0 && W(\"Can't get an input name.\"), m.push(G);\n					let H = o.UTF8ToString(G);\n					S.push(H), $.push(b === 0 ? {\n						name: H,\n						isTensor: !1\n					} : {\n						name: H,\n						isTensor: !0,\n						type: Dt(b),\n						shape: Q\n					});\n				}\n				for (let C = 0; C < y; C++) {\n					let [G, b, Q] = So(d, C + g);\n					G === 0 && W(\"Can't get an output name.\"), h.push(G);\n					let H = o.UTF8ToString(G);\n					U.push(H), v.push(b === 0 ? {\n						name: H,\n						isTensor: !1\n					} : {\n						name: H,\n						isTensor: !0,\n						type: Dt(b),\n						shape: Q\n					});\n				}\n				return je.set(d, [\n					d,\n					m,\n					h,\n					null,\n					T,\n					!1\n				]), [\n					d,\n					S,\n					U,\n					$,\n					v\n				];\n			} catch (g) {\n				throw m.forEach((y) => o._OrtFree(y)), h.forEach((y) => o._OrtFree(y)), d !== 0 && o._OrtReleaseSession(d) !== 0 && W(\"Can't release session.\"), g;\n			} finally {\n				o._free(a), w !== 0 && o._OrtReleaseSessionOptions(w) !== 0 && W(\"Can't release session options.\"), l.forEach((g) => o._free(g)), o.unmountExternalData?.();\n			}\n		}, At = (r) => {\n			let t = k(), a = je.get(r);\n			if (!a) throw new Error(`cannot release session. invalid session id: ${r}`);\n			let [u, o, d, w, c] = a;\n			w && (c && t._OrtClearBoundOutputs(w.handle) !== 0 && W(\"Can't clear bound outputs.\"), t._OrtReleaseBinding(w.handle) !== 0 && W(\"Can't release IO binding.\")), t.jsepOnReleaseSession?.(r), t.webnnOnReleaseSession?.(r), t.webgpuOnReleaseSession?.(r), o.forEach((l) => t._OrtFree(l)), d.forEach((l) => t._OrtFree(l)), t._OrtReleaseSession(u) !== 0 && W(\"Can't release session.\"), je.delete(r);\n		}, Ct = /* @__PURE__ */ new Map(), Ns = 1, ze = /* @__PURE__ */ new Map(), Ao = (r) => {\n			let t = k(), a = t._malloc(r.byteLength);\n			if (a === 0) throw new Error(`Can't create a LoRA adapter. failed to allocate a buffer of size ${r.byteLength}.`);\n			try {\n				t.HEAPU8.set(r, a);\n				let u = t._OrtCreateLoraAdapter(a, r.byteLength);\n				u === 0 && W(\"Can't create a LoRA adapter.\");\n				let o = Ns++;\n				return Ct.set(o, u), o;\n			} finally {\n				t._free(a);\n			}\n		}, Oo = (r) => {\n			let t = k(), a = Ct.get(r);\n			if (a === void 0) throw new Error(`cannot release LoRA adapter. invalid adapter id: ${r}`);\n			if (ze.has(r)) throw new Error(`cannot release LoRA adapter. the adapter is used by a run in progress. adapter id: ${r}`);\n			t._OrtReleaseLoraAdapter(a) !== 0 && W(\"Can't release LoRA adapter.\"), Ct.delete(r);\n		}, vo = async (r, t, a, u, o, d, w = !1) => {\n			if (!r) {\n				t.push(0);\n				return;\n			}\n			let c = k(), l = c.PTR_SIZE, m = r[0], h = r[1], g = r[3], y = g, T, S;\n			if (m === \"string\" && (g === \"gpu-buffer\" || g === \"ml-tensor\")) throw new Error(\"String tensor is not supported on GPU.\");\n			if (w && g !== \"gpu-buffer\") throw new Error(`External buffer must be provided for input/output index ${d} when enableGraphCapture is true.`);\n			if (g === \"gpu-buffer\") {\n				let v = r[2].gpuBuffer;\n				S = He($e(m), h);\n				{\n					let O = c.jsepRegisterBuffer;\n					if (!O) throw new Error(\"Tensor location \\\"gpu-buffer\\\" is not supported without using WebGPU.\");\n					T = O(u, d, v, S);\n				}\n			} else if (g === \"ml-tensor\") {\n				let v = r[2].mlTensor;\n				S = He($e(m), h);\n				let O = c.webnnRegisterMLTensor;\n				if (!O) throw new Error(\"Tensor location \\\"ml-tensor\\\" is not supported without using WebNN.\");\n				T = O(u, v, $e(m), h);\n			} else {\n				let v = r[2];\n				if (Array.isArray(v)) {\n					S = l * v.length, T = c._malloc(S), a.push(T);\n					for (let O = 0; O < v.length; O++) {\n						if (typeof v[O] != \"string\") throw new TypeError(`tensor data at index ${O} is not a string`);\n						c.setValue(T + O * l, ie(v[O], a), \"*\");\n					}\n				} else {\n					let O = c.webnnIsGraphInput, R = c.webnnIsGraphOutput;\n					if (m !== \"string\" && O && R) {\n						let C = c.UTF8ToString(o);\n						if (O(u, C) || R(u, C)) {\n							let G = $e(m);\n							S = He(G, h), y = \"ml-tensor\";\n							let b = c.webnnCreateTemporaryTensor, Q = c.webnnUploadTensor;\n							if (!b || !Q) throw new Error(\"Tensor location \\\"ml-tensor\\\" is not supported without using WebNN.\");\n							let H = await b(u, G, h);\n							Q(H, new Uint8Array(v.buffer, v.byteOffset, v.byteLength)), T = H;\n						} else S = v.byteLength, T = c._malloc(S), a.push(T), c.HEAPU8.set(new Uint8Array(v.buffer, v.byteOffset, S), T);\n					} else S = v.byteLength, T = c._malloc(S), a.push(T), c.HEAPU8.set(new Uint8Array(v.buffer, v.byteOffset, S), T);\n				}\n			}\n			let U = c.stackSave(), $ = c.stackAlloc(4 * h.length);\n			try {\n				h.forEach((O, R) => c.setValue($ + R * l, O, l === 4 ? \"i32\" : \"i64\"));\n				let v = c._OrtCreateTensor($e(m), T, S, $, h.length, To(y));\n				v === 0 && W(`Can't create tensor for input/output. session=${u}, index=${d}.`), t.push(v);\n			} finally {\n				c.stackRestore(U);\n			}\n		}, Ot = async (r, t, a, u, o, d, w = []) => {\n			let c = k(), l = c.PTR_SIZE, m = je.get(r);\n			if (!m) throw new Error(`cannot run inference. invalid session id: ${r}`);\n			let h = m[0], g = m[1], y = m[2], T = m[3], S = m[4];\n			m[5];\n			let $ = [];\n			if (w.length > 0) {\n				if (T) throw new Error(\"LoRA adapters are not supported for a session that uses IO binding, e.g. when an output is preferred to be on GPU, or when the WebNN execution provider produces an output.\");\n				for (let z of w) {\n					let j = Ct.get(z);\n					if (j === void 0) throw new Error(`cannot run inference. invalid LoRA adapter id: ${z}`);\n					$.push(j);\n				}\n			}\n			let v = t.length, O = u.length, R = 0, C = [], G = [], b = [], Q = [], H = [], ue = c.stackSave(), he = c.stackAlloc(v * l), I = c.stackAlloc(v * l), J = c.stackAlloc(O * l), Re = c.stackAlloc(O * l);\n			try {\n				for (let L of w) ze.set(L, (ze.get(L) ?? 0) + 1);\n				[R, C] = ho(d, $), De(\"wasm prepareInputOutputTensor\");\n				for (let L = 0; L < v; L++) await vo(a[L], G, Q, r, g[t[L]], t[L], S);\n				for (let L = 0; L < O; L++) await vo(o[L], b, Q, r, y[u[L]], v + u[L], S);\n				Pe(\"wasm prepareInputOutputTensor\");\n				for (let L = 0; L < v; L++) c.setValue(he + L * l, G[L], \"*\"), c.setValue(I + L * l, g[t[L]], \"*\");\n				for (let L = 0; L < O; L++) c.setValue(J + L * l, b[L], \"*\"), c.setValue(Re + L * l, y[u[L]], \"*\");\n				c.jsepOnRunStart?.(h), c.webnnOnRunStart?.(h);\n				let z;\n				z = await c._OrtRun(h, I, he, v, Re, O, J, R), z !== 0 && W(\"failed to call OrtRun().\");\n				let j = [], Ne = [];\n				De(\"wasm ProcessOutputTensor\");\n				for (let L = 0; L < O; L++) {\n					let ne = Number(c.getValue(J + L * l, \"*\"));\n					if (ne === b[L] || H.includes(b[L])) {\n						j.push(o[L]), ne !== b[L] && c._OrtReleaseTensor(ne) !== 0 && W(\"Can't release tensor.\");\n						continue;\n					}\n					let Je = c.stackSave(), oe = c.stackAlloc(4 * l), we = !1, q, X = 0;\n					try {\n						c._OrtGetTensorData(ne, oe, oe + l, oe + 2 * l, oe + 3 * l) !== 0 && W(`Can't access output tensor data on index ${L}.`);\n						let Fe = l === 4 ? \"i32\" : \"i64\", be = Number(c.getValue(oe, Fe));\n						X = c.getValue(oe + l, \"*\");\n						let ve = c.getValue(oe + l * 2, \"*\"), at = Number(c.getValue(oe + l * 3, Fe)), ae = [];\n						for (let Z = 0; Z < at; Z++) ae.push(Number(c.getValue(ve + Z * l, Fe)));\n						c._OrtFree(ve) !== 0 && W(\"Can't free memory for tensor dims.\");\n						let F = ae.reduce((Z, V) => Z * V, 1);\n						q = Dt(be);\n						let ye = T?.outputPreferredLocations[u[L]];\n						if (q === \"string\") {\n							if (ye === \"gpu-buffer\" || ye === \"ml-tensor\") throw new Error(\"String tensor is not supported on GPU.\");\n							let Z = [];\n							for (let V = 0; V < F; V++) {\n								let ee = c.getValue(X + V * l, \"*\"), me = c.getValue(X + (V + 1) * l, \"*\"), Ze = V === F - 1 ? void 0 : me - ee;\n								Z.push(c.UTF8ToString(ee, Ze));\n							}\n							j.push([\n								q,\n								ae,\n								Z,\n								\"cpu\"\n							]);\n						} else if (ye === \"gpu-buffer\" && F > 0) {\n							let Z = c.jsepGetBuffer;\n							if (!Z) throw new Error(\"preferredLocation \\\"gpu-buffer\\\" is not supported without using WebGPU.\");\n							let V = Z(X), ee = He(be, F);\n							if (ee === void 0 || !Pt(q)) throw new Error(`Unsupported data type: ${q}`);\n							we = !0, j.push([\n								q,\n								ae,\n								{\n									gpuBuffer: V,\n									download: c.jsepCreateDownloader(V, ee, q),\n									dispose: () => {\n										c._OrtReleaseTensor(ne) !== 0 && W(\"Can't release tensor.\");\n									}\n								},\n								\"gpu-buffer\"\n							]);\n						} else if (ye === \"ml-tensor\" && F > 0) {\n							let Z = c.webnnEnsureTensor, V = c.webnnIsGraphInputOutputTypeSupported;\n							if (!Z || !V) throw new Error(\"preferredLocation \\\"ml-tensor\\\" is not supported without using WebNN.\");\n							if (He(be, F) === void 0 || !xt(q)) throw new Error(`Unsupported data type: ${q}`);\n							if (!V(r, q, !1)) throw new Error(`preferredLocation \"ml-tensor\" for ${q} output is not supported by current WebNN Context.`);\n							let me = await Z(r, X, be, ae, !1);\n							we = !0, j.push([\n								q,\n								ae,\n								{\n									mlTensor: me,\n									download: c.webnnCreateMLTensorDownloader(X, q),\n									dispose: () => {\n										c.webnnReleaseTensorId(X), c._OrtReleaseTensor(ne);\n									}\n								},\n								\"ml-tensor\"\n							]);\n						} else if (ye === \"ml-tensor-cpu-output\" && F > 0) {\n							let Z = c.webnnCreateMLTensorDownloader(X, q)(), V = j.length;\n							we = !0, Ne.push((async () => {\n								let ee = [V, await Z];\n								return c.webnnReleaseTensorId(X), c._OrtReleaseTensor(ne), ee;\n							})()), j.push([\n								q,\n								ae,\n								[],\n								\"cpu\"\n							]);\n						} else {\n							let V = new (go(q))(F);\n							new Uint8Array(V.buffer, V.byteOffset, V.byteLength).set(c.HEAPU8.subarray(X, X + V.byteLength)), j.push([\n								q,\n								ae,\n								V,\n								\"cpu\"\n							]);\n						}\n					} finally {\n						c.stackRestore(Je), q === \"string\" && X && c._free(X), we || c._OrtReleaseTensor(ne);\n					}\n				}\n				T && !S && (c._OrtClearBoundOutputs(T.handle) !== 0 && W(\"Can't clear bound outputs.\"), je.set(r, [\n					h,\n					g,\n					y,\n					T,\n					S,\n					!1\n				]));\n				for (let [L, ne] of await Promise.all(Ne)) j[L][2] = ne;\n				return Pe(\"wasm ProcessOutputTensor\"), j;\n			} finally {\n				c.webnnOnRunEnd?.(h), c.stackRestore(ue), G.forEach((z) => c._OrtReleaseTensor(z)), b.forEach((z) => c._OrtReleaseTensor(z)), Q.forEach((z) => c._free(z)), R !== 0 && c._OrtReleaseRunOptions(R), C.forEach((z) => c._free(z));\n				for (let z of w) {\n					let j = ze.get(z) - 1;\n					j === 0 ? ze.delete(z) : ze.set(z, j);\n				}\n			}\n		}, It = (r) => {\n			let t = k(), a = je.get(r);\n			if (!a) throw new Error(\"invalid session id\");\n			let u = a[0], o = t._OrtEndProfiling(u);\n			o === 0 && W(\"Can't get an profile file name.\"), t._OrtFree(o);\n		}, Lt = (r) => {\n			let t = [];\n			for (let a of r) {\n				let u = a[2];\n				!Array.isArray(u) && \"buffer\" in u && t.push(u.buffer);\n			}\n			return t;\n		};\n	});\n	var Se, fe, ot, Rt, Nt, Mt, br, yr, Ve, Ye, ks, Io, Lo, Bo, _o, Do, Po, xo, Uo, Co, Ft = M(() => {\n		\"use strict\";\n		Te();\n		dr();\n		Ue();\n		gt();\n		Ut();\n		Se = () => !!Y.wasm.proxy && typeof document < \"u\", ot = !1, Rt = !1, Nt = !1, yr = /* @__PURE__ */ new Map(), Ve = (r, t) => {\n			let a = yr.get(r);\n			a ? a.push(t) : yr.set(r, [t]);\n		}, Ye = () => {\n			if (ot || !Rt || Nt || !fe) throw new Error(\"worker not ready\");\n		}, ks = (r) => {\n			switch (r.data.type) {\n				case \"init-wasm\":\n					ot = !1, r.data.err ? (Nt = !0, br[1](r.data.err)) : (Rt = !0, br[0]()), Mt && (URL.revokeObjectURL(Mt), Mt = void 0);\n					break;\n				case \"init-ep\":\n				case \"copy-from\":\n				case \"create\":\n				case \"release\":\n				case \"run\":\n				case \"end-profiling\": {\n					let t = yr.get(r.data.type);\n					r.data.err ? t.shift()[1](r.data.err) : t.shift()[0](r.data.out);\n					break;\n				}\n			}\n		}, Io = async () => {\n			if (!Rt) {\n				if (ot) throw new Error(\"multiple calls to 'initWasm()' detected.\");\n				if (Nt) throw new Error(\"previous call to 'initWasm()' failed.\");\n				if (ot = !0, Se()) return new Promise((r, t) => {\n					fe?.terminate(), lo().then(([a, u]) => {\n						try {\n							fe = u, fe.onerror = (d) => t(d), fe.onmessage = ks, br = [r, t];\n							let o = {\n								type: \"init-wasm\",\n								in: Y\n							};\n							!o.in.wasm.wasmPaths && (a || pr) && (o.in.wasm.wasmPaths = { wasm: \"\" }), fe.postMessage(o), Mt = a;\n						} catch (o) {\n							t(o);\n						}\n					}, t);\n				});\n				try {\n					await Et(Y.wasm), await Tt(Y), Rt = !0;\n				} catch (r) {\n					throw Nt = !0, r;\n				} finally {\n					ot = !1;\n				}\n			}\n		}, Lo = async (r) => {\n			if (Se()) return Ye(), new Promise((t, a) => {\n				Ve(\"init-ep\", [t, a]);\n				let u = {\n					type: \"init-ep\",\n					in: {\n						epName: r,\n						env: Y\n					}\n				};\n				fe.postMessage(u);\n			});\n			await St(Y, r);\n		}, Bo = async (r) => Se() ? (Ye(), new Promise((t, a) => {\n			Ve(\"copy-from\", [t, a]);\n			let u = {\n				type: \"copy-from\",\n				in: { buffer: r }\n			};\n			fe.postMessage(u, [r.buffer]);\n		})) : rt(r), _o = async (r, t) => {\n			if (Se()) {\n				if (t?.preferredOutputLocation) throw new Error(\"session option \\\"preferredOutputLocation\\\" is not supported for proxy.\");\n				return Ye(), new Promise((a, u) => {\n					Ve(\"create\", [a, u]);\n					let o = {\n						type: \"create\",\n						in: {\n							model: r,\n							options: { ...t }\n						}\n					}, d = [];\n					r instanceof Uint8Array && d.push(r.buffer), fe.postMessage(o, d);\n				});\n			} else return vt(r, t);\n		}, Do = async (r) => {\n			if (Se()) return Ye(), new Promise((t, a) => {\n				Ve(\"release\", [t, a]);\n				let u = {\n					type: \"release\",\n					in: r\n				};\n				fe.postMessage(u);\n			});\n			At(r);\n		}, Po = async (r) => {\n			if (Se()) throw new Error(\"LoRA adapter is not supported for proxy.\");\n			let t = typeof r == \"string\" ? await Me(r) : r;\n			return Ao(t);\n		}, xo = async (r) => {\n			if (Se()) throw new Error(\"LoRA adapter is not supported for proxy.\");\n			Oo(r);\n		}, Uo = async (r, t, a, u, o, d, w) => {\n			if (Se()) {\n				if (w.length > 0) throw new Error(\"LoRA adapter is not supported for proxy.\");\n				if (a.some((c) => c[3] !== \"cpu\")) throw new Error(\"input tensor on GPU is not supported for proxy.\");\n				if (o.some((c) => c)) throw new Error(\"pre-allocated output tensor is not supported for proxy.\");\n				return Ye(), new Promise((c, l) => {\n					Ve(\"run\", [c, l]);\n					let m = a, h = {\n						type: \"run\",\n						in: {\n							sessionId: r,\n							inputIndices: t,\n							inputs: m,\n							outputIndices: u,\n							options: d\n						}\n					};\n					fe.postMessage(h, Lt(m));\n				});\n			} else return Ot(r, t, a, u, o, d, w);\n		}, Co = async (r) => {\n			if (Se()) return Ye(), new Promise((t, a) => {\n				Ve(\"end-profiling\", [t, a]);\n				let u = {\n					type: \"end-profiling\",\n					in: r\n				};\n				fe.postMessage(u);\n			});\n			It(r);\n		};\n	});\n	var qe, gr = M(() => {\n		\"use strict\";\n		Te();\n		Ft();\n		qe = class {\n			async loadAdapter(t) {\n				de(), this.adapterId = await Po(t), le();\n			}\n			async dispose() {\n				return xo(this.adapterId);\n			}\n		};\n	});\n	var Mo, Ws, kt, Ro = M(() => {\n		\"use strict\";\n		Te();\n		gr();\n		Ft();\n		wr();\n		yt();\n		Ut();\n		Mo = (r, t) => {\n			switch (r.location) {\n				case \"cpu\": return [\n					r.type,\n					r.dims,\n					r.data,\n					\"cpu\"\n				];\n				case \"gpu-buffer\": return [\n					r.type,\n					r.dims,\n					{ gpuBuffer: r.gpuBuffer },\n					\"gpu-buffer\"\n				];\n				case \"ml-tensor\": return [\n					r.type,\n					r.dims,\n					{ mlTensor: r.mlTensor },\n					\"ml-tensor\"\n				];\n				default: throw new Error(`invalid data location: ${r.location} for ${t()}`);\n			}\n		}, Ws = (r) => {\n			switch (r[3]) {\n				case \"cpu\": return new pe(r[0], r[2], r[1]);\n				case \"gpu-buffer\": {\n					let t = r[0];\n					if (!Pt(t)) throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);\n					let { gpuBuffer: a, download: u, dispose: o } = r[2];\n					return pe.fromGpuBuffer(a, {\n						dataType: t,\n						dims: r[1],\n						download: u,\n						dispose: o\n					});\n				}\n				case \"ml-tensor\": {\n					let t = r[0];\n					if (!xt(t)) throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);\n					let { mlTensor: a, download: u, dispose: o } = r[2];\n					return pe.fromMLTensor(a, {\n						dataType: t,\n						dims: r[1],\n						download: u,\n						dispose: o\n					});\n				}\n				default: throw new Error(`invalid data location: ${r[3]}`);\n			}\n		}, kt = class {\n			async fetchModelAndCopyToWasmMemory(t) {\n				return Bo(await Me(t));\n			}\n			async loadModel(t, a) {\n				de();\n				let u;\n				typeof t == \"string\" ? u = await this.fetchModelAndCopyToWasmMemory(t) : u = t, [this.sessionId, this.inputNames, this.outputNames, this.inputMetadata, this.outputMetadata] = await _o(u, a), le();\n			}\n			async dispose() {\n				return Do(this.sessionId);\n			}\n			async run(t, a, u, o = []) {\n				de();\n				let d = o.map((S) => {\n					if (!(S instanceof qe)) throw new Error(\"LoRA adapter was not created by the WebAssembly backend.\");\n					return S.adapterId;\n				}), w = [], c = [];\n				Object.entries(t).forEach((S) => {\n					let U = S[0], $ = S[1], v = this.inputNames.indexOf(U);\n					if (v === -1) throw new Error(`invalid input '${U}'`);\n					w.push($), c.push(v);\n				});\n				let l = [], m = [];\n				Object.entries(a).forEach((S) => {\n					let U = S[0], $ = S[1], v = this.outputNames.indexOf(U);\n					if (v === -1) throw new Error(`invalid output '${U}'`);\n					l.push($), m.push(v);\n				});\n				let h = w.map((S, U) => Mo(S, () => `input \"${this.inputNames[c[U]]}\"`)), g = l.map((S, U) => S ? Mo(S, () => `output \"${this.outputNames[m[U]]}\"`) : null), y = await Uo(this.sessionId, c, h, m, g, u, d), T = {};\n				for (let S = 0; S < y.length; S++) T[this.outputNames[m[S]]] = l[S] ?? Ws(y[S]);\n				return le(), T;\n			}\n			startProfiling() {}\n			endProfiling() {\n				Co(this.sessionId);\n			}\n		};\n	});\n	var No, Fo = M(() => {\n		\"use strict\";\n		No = (r) => {\n			if (r?.epContextDataRead) throw new Error(\"session option \\\"epContextDataRead\\\" is not supported by ONNX Runtime Web\");\n		};\n	});\n	var Wo = {};\n	pt(Wo, {\n		OnnxruntimeWebAssemblyBackend: () => Wt,\n		initializeFlags: () => ko,\n		wasmBackend: () => Gs\n	});\n	var ko, Wt, Gs, Go = M(() => {\n		\"use strict\";\n		Te();\n		gr();\n		Ft();\n		Ro();\n		Fo();\n		ko = () => {\n			(typeof Y.wasm.initTimeout != \"number\" || Y.wasm.initTimeout < 0) && (Y.wasm.initTimeout = 0);\n			let r = Y.wasm.simd;\n			if (typeof r != \"boolean\" && r !== void 0 && r !== \"fixed\" && r !== \"relaxed\" && (console.warn(`Property \"env.wasm.simd\" is set to unknown value \"${r}\". Reset it to \\`false\\` and ignore SIMD feature checking.`), Y.wasm.simd = !1), typeof Y.wasm.proxy != \"boolean\" && (Y.wasm.proxy = !1), typeof Y.wasm.trace != \"boolean\" && (Y.wasm.trace = !1), typeof Y.wasm.numThreads != \"number\" || !Number.isInteger(Y.wasm.numThreads) || Y.wasm.numThreads <= 0) if (typeof self < \"u\" && !self.crossOriginIsolated) Y.wasm.numThreads = 1;\n			else {\n				let t = typeof navigator > \"u\" ? or(\"node:os\").cpus().length : navigator.hardwareConcurrency;\n				Y.wasm.numThreads = Math.min(4, Math.ceil((t || 1) / 2));\n			}\n		}, Wt = class {\n			async init(t) {\n				ko(), await Io(), await Lo(t);\n			}\n			async createInferenceSessionHandler(t, a) {\n				No(a);\n				let u = new kt();\n				return await u.loadModel(t, a), u;\n			}\n			async createLoraAdapterHandler(t) {\n				let a = new qe();\n				return await a.loadAdapter(t), a;\n			}\n		}, Gs = new Wt();\n	});\n	Te();\n	Te();\n	Te();\n	var Kn = \"1.31.1\";\n	{\n		let r = (Go(), ar(Wo)).wasmBackend;\n		et(\"cpu\", r, 10), et(\"wasm\", r, 10);\n	}\n	Object.defineProperty(Y.versions, \"web\", {\n		value: Kn,\n		enumerable: !0\n	});\n	// src/core/maia.worker.ts\n	/** Однопоточный инференс Maia. Все байты приходят из основного потока, сеть не нужна. */\n	let session = null;\n	async function handle(request) {\n		if (request.type === \"init\") {\n			Y.wasm.numThreads = 1;\n			Y.wasm.wasmBinary = request.wasm;\n			session = await gs.create(new Uint8Array(request.model), { executionProviders: [\"wasm\"] });\n			return null;\n		}\n		const { tokens, selfElo, oppoElo } = request;\n		const size = selfElo.length;\n		const elo = (values) => new pe(\"int64\", BigInt64Array.from(values, (value) => BigInt(value)), [size]);\n		return (await session.run({\n			tokens: new pe(\"float32\", tokens, [\n				size,\n				64,\n				96\n			]),\n			self_elo: elo(selfElo),\n			oppo_elo: elo(oppoElo)\n		})).logits_move.data.slice();\n	}\n	self.onmessage = async ({ data }) => {\n		let reply;\n		try {\n			reply = {\n				id: data.id,\n				logits: await handle(data)\n			};\n		} catch (error) {\n			reply = {\n				id: data.id,\n				logits: null,\n				error: error.message\n			};\n		}\n		self.postMessage(reply, { transfer: reply.logits ? [reply.logits.buffer] : [] });\n	};\n})();\n";
	var blob = typeof self !== "undefined" && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", jsContent], { type: "text/javascript;charset=utf-8" });
	function WorkerWrapper(options) {
		let objURL;
		try {
			objURL = blob && (self.URL || self.webkitURL).createObjectURL(blob);
			if (!objURL) throw "";
			const worker = new Worker(objURL, { name: options?.name });
			worker.addEventListener("error", () => {
				(self.URL || self.webkitURL).revokeObjectURL(objURL);
			});
			return worker;
		} catch (e) {
			return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(jsContent), { name: options?.name });
		}
	}
	var SQUARES = 64;
	var PIECES$1 = 12;
	var TOKENS_PER_POSITION = 512 * PIECES$1;
	var MOVE_LOGITS = 4352;
	var PIECE_ORDER = "pnbrqk";
	function writeBoard(fen, slot, out) {
		const [placement, turn] = fen.split(" ");
		const black = turn === "b";
		placement.split("/").forEach((row, index) => {
			const rank = black ? index : 7 - index;
			let file = 0;
			for (const symbol of row) {
				if (symbol >= "1" && symbol <= "8") {
					file += Number(symbol);
					continue;
				}
				const lower = symbol.toLowerCase();
				const isBlackPiece = symbol === lower;
				const channel = PIECE_ORDER.indexOf(lower) + (isBlackPiece === black ? 0 : 6);
				out[(rank * 8 + file) * 8 * PIECES$1 + slot * PIECES$1 + channel] = 1;
				file += 1;
			}
		});
	}
	function encodePosition(fens, out) {
		const recent = fens.slice(-8);
		const padding = 8 - recent.length;
		for (let slot = 0; slot < 8; slot += 1) writeBoard(recent[Math.max(0, slot - padding)], slot, out);
	}
	function moveIndex(uci, turn) {
		const file = (at) => uci.charCodeAt(at) - 97;
		const rank = (at) => turn === "w" ? Number(uci[at]) - 1 : 8 - Number(uci[at]);
		if (uci.length > 4) return 4096 + 32 * file(0) + 4 * file(2) + "qrbn".indexOf(uci[4]);
		return (rank(1) * 8 + file(0)) * SQUARES + rank(3) * 8 + file(2);
	}
	function legalProbabilities(logits, indices) {
		const values = indices.map((index) => logits[index]);
		const max = Math.max(...values);
		const weights = values.map((value) => Math.exp(value - max));
		const sum = weights.reduce((total, weight) => total + weight, 0);
		return weights.map((weight) => weight / sum);
	}
	var MAIA_MODEL = {
		name: "maia3_5m.onnx",
		size: 22550022,
		sha256: "f7bd01b3e41dceb5e93eb9f4c61e9c4db8b35411effd1d8c984b006cd74bb804",
		urls: ["https://cdn.jsdelivr.net/npm/maia3-js@0.2.0/models/maia3_5m.onnx"]
	};
	var ORT_WASM = {
		name: "ort-wasm-simd-threaded.wasm",
		size: 0xe29354,
		sha256: "4b884c203b0fa48d057be3332c65513ff85aa3c5bddd6946acc0fab7ecda001d",
		urls: ["https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/ort-wasm-simd-threaded.wasm"]
	};
	var BATCH_SIZE = 8;
	var REPLY_TIMEOUT_MS = 6e4;
	var MIN_ELO = 600;
	var MAX_ELO = 2600;
	var clampElo = (elo) => Math.round(Math.min(MAX_ELO, Math.max(MIN_ELO, elo)));
	var MaiaEngine = class MaiaEngine {
		worker;
		pending = new Map();
		nextId = 1;
		failure = null;
		constructor(worker) {
			this.worker = worker;
			worker.onmessage = ({ data }) => {
				const request = this.pending.get(data.id);
				this.pending.delete(data.id);
				if (data.error) request?.reject(new Error(data.error));
				else request?.resolve(data);
			};
			worker.onerror = (event) => {
				event.preventDefault();
				this.fail(new Error(event.message || "сбой потока Maia"));
			};
		}
		static async create(signal, onProgress) {
			assertAnalysisAllowed();
			const loaded = {
				model: 0,
				wasm: 0
			};
			const report = (file) => (fraction) => {
				loaded[file] = fraction;
				const total = MAIA_MODEL.size + ORT_WASM.size;
				onProgress?.((loaded.model * MAIA_MODEL.size + loaded.wasm * ORT_WASM.size) / total);
			};
			const [model, wasm] = await Promise.all([loadBinary(MAIA_MODEL, report("model")), loadBinary(ORT_WASM, report("wasm"))]);
			signal.throwIfAborted();
			assertAnalysisAllowed();
			const engine = new MaiaEngine(new WorkerWrapper());
			signal.addEventListener("abort", () => engine.dispose(), { once: true });
			try {
				await engine.request({
					type: "init",
					model,
					wasm
				}, [model, wasm]);
				return engine;
			} catch (error) {
				engine.dispose();
				throw error;
			}
		}
		async predict(queries, signal) {
			const results = [];
			for (let start = 0; start < queries.length; start += BATCH_SIZE) {
				signal.throwIfAborted();
				assertAnalysisAllowed();
				const batch = queries.slice(start, start + BATCH_SIZE);
				const tokens = new Float32Array(batch.length * TOKENS_PER_POSITION);
				batch.forEach((query, i) => {
					encodePosition(query.fens, tokens.subarray(i * TOKENS_PER_POSITION, (i + 1) * TOKENS_PER_POSITION));
				});
				const { logits } = await this.request({
					type: "run",
					tokens,
					selfElo: batch.map((query) => clampElo(query.selfElo)),
					oppoElo: batch.map((query) => clampElo(query.oppoElo))
				}, [tokens.buffer]);
				batch.forEach((query, i) => {
					results.push(decode(query, logits.subarray(i * MOVE_LOGITS, (i + 1) * MOVE_LOGITS)));
				});
			}
			return results;
		}
		dispose() {
			this.fail(new Error("Maia выгружена"));
			this.worker.terminate();
		}
		request(message, transfer) {
			if (this.failure) return Promise.reject(this.failure);
			const id = this.nextId++;
			return new Promise((resolve, reject) => {
				const timer = setTimeout(() => {
					this.pending.delete(id);
					reject(new Error("Maia не отвечает"));
				}, REPLY_TIMEOUT_MS);
				this.pending.set(id, {
					resolve: (reply) => (clearTimeout(timer), resolve(reply)),
					reject: (error) => (clearTimeout(timer), reject(error))
				});
				this.worker.postMessage({
					...message,
					id
				}, transfer);
			});
		}
		fail(error) {
			this.failure = error;
			for (const { reject } of this.pending.values()) reject(error);
			this.pending.clear();
		}
	};
	function decode({ fens, legalMoves }, logits) {
		if (legalMoves.length === 0) return [];
		const turn = fens.at(-1).split(" ")[1];
		const probabilities = legalProbabilities(logits, legalMoves.map((move) => moveIndex(move.uci, turn)));
		return legalMoves.map((move, i) => ({
			...move,
			probability: probabilities[i],
			source: "maia"
		})).sort((a, b) => b.probability - a.probability);
	}
	var eco_default = "A00	Амстердамская атака	14q4fc0\nA00	Валенсийский дебют	1uqsp5b\nA00	Венгерское начало	ahirlz 1cm58du 1rwpcgx 19i2xdj ahphw0 1y845ys 1mmge8 q48guu 9te5ua 17y4dv5 161q1nt c072va z5ct19 17dkxye 1pqpesc siatg4 fhqbkm\nA00	Венгерское начало: гамбит Пахмана	vlypej\nA00	Венгерское начало: симметричный вариант	t0xz22\nA00	Глобальный дебют	ml7jvl\nA00	Дебют Амара	fqrmdf 1dj2qvp aiw1a2\nA00	Дебют Андерсена	o6c9wj 1tghezl\nA00	Дебют Барнса	1qwzml9 67os68 19inge0 npuevs fyqk7l\nA00	Дебют Гроба	19ih2aj t1p2y8 63l5du 17ua1s5 14xg96g 1x8axig oeqy4f m05479 1v3wezd\nA00	Дебют Гроба: гамбит Гроба	1rvexud\nA00	Дебют Гроба: гамбит Гроба, гамбит Басмана	h1f9l0\nA00	Дебют Гроба: гамбит Гроба, гамбит Кереса	lj4ela\nA00	Дебют Гроба: гамбит Гроба, гамбит Рихтера — Гроба	gbhyae\nA00	Дебют Гроба: гамбит Гроба, гамбит Фрица	1ahvp0m 16lq22v\nA00	Дебют Гроба: гамбит Зильберминца	5phg42 x2lzjj 1gvfo9u\nA00	Дебют Гроба: защита Кина	78em7u\nA00	Дебют Гроба: защита Кина, главная линия	3uyo3q\nA00	Дебют Дуркина	xdsipz 1kjem78 jyit83 6clk5e\nA00	Дебют Кадаша	6ukt4h 1evle6 1gqbbie j3cfn vl49sw r4y9fa 17u2zep 1chenuw 65qwcq\nA00	Дебют Клеменца	93ckkn 1o4p4vn\nA00	Дебют Мизеса	18wko0l 10vqy53 1t7j1ik 8iye9f\nA00	Дебют Сарагосса	16zdfx3\nA00	Дебют Сокольского	w2oxup 26irta ztqrzp m9rvs8 ntsxhz oslxpb dz2im 1il3yra 5nap1a 1h0vbbg opsvtg 1123p2e k5bxl 9wxym3 1rcxuqj yz8zfg 178uwqf 1wdswds 1keb6o2 1y0micx 1lh759f cjas5q 114i00w\nA00	Дебют Сокольского: балтийская защита	jrc2v8\nA00	Дебют Сокольского: гамбит Тартаковера	e6v5gt\nA00	Дебют Сокольского: симметричный вариант	795946\nA00	Дебют Уэра	1ckifnl fojcty j8u91l f94j9y aqm3uu d387hz\nA00	Дебют Уэра: фланговый гамбит	14leotz\nA00	Дебют ван 'т Крёйса	5loc8f 1imn2ib 106e01o 6k5c1e 2rcsrc\nA00	Дебют ван Геета	brjos3 1px8iwd 5tuslo 1pwfcri 1ua98sw 1xj4lic k64anr 1d31s8k 195flu6 1cvozv7 be274m 1p44o01 1t73ku4 hulon4 c5d8ra g4ur4e 1w0ew5f 1aywou1 td5rdn 1ombwoi 188u63b 1uhliyq ibk4ub emxedz 1bh5atk ajr4c8 1etiuhj 1cwg0j3 1rvyx04\nA00	Дебют ван Геета: новосибирский вариант	5ir75n\nA00	Нерегулярное начало	2rgax 136y3wf 5azj8k\nA00	Построение 1. a3 и 2. h3: классическая защита	u6fwfs\nA01	Дебют Ларсена	1l083nx ugspbt 1a8isd2 fxxgip mdf9kl\nA01	Дебют Ларсена: английский вариант	1pecia4\nA01	Дебют Ларсена: гамбит Пахмана	1phriq5\nA01	Дебют Ларсена: голландский вариант	o9m4q2\nA01	Дебют Ларсена: классический вариант	1ld1rfm\nA01	Дебют Ларсена: польский вариант	tsdv2y\nA01	Дебют Ларсена: симметричный вариант	1j8yppq\nA01	Дебют Ларсена: современный вариант	1v673d0 4uj8x4 57uy6r 5r6vsy\nA02	Дебют Бёрда	bhyppt 1jiw6f3 4yfwnw 14ctu0 r9tk06 pgen38 1swby9z 139olyu 7kq2ct 514vmi 1rbc24u fj86eb\nA02	Дебют Бёрда: гамбит Ласкера	kswlmd\nA02	Дебют Бёрда: гамбит Фрома	1uyr0r4 karlb 1p56osu 6ne2n2\nA02	Дебют Бёрда: гамбит Фрома, вариант Ласкера	1uv823f\nA02	Дебют Бёрда: гамбит Шлехтера	1wd5gfn\nA03	Дебют Бёрда	f6811v 1p4583p t6xnqz 1elhaas ykv2my\nA03	Дебют Бёрда: вариант Ласкера	gtetl2\nA03	Дебют Бёрда: голландский вариант	eo1oam 15f9bu3\nA04	Дебют Цукерторта	gct3op otlve ab0nz8 3hgn1w pmx7gu 14yvjls 6jym7o 1d4drm1 appqjb 9p4ij6 4l7kdi hv8dmk 1gh8zm2 1pc6itk vvth2o 12ru5jk ea18zo nd57ck 1gvw4s bhbb4j 1yvf2vy 9b6bvm\nA04	Дебют Цукерторта: голландский вариант	cnb0s6\nA04	Дебют Цукерторта: защита Басмана	1ko8bx8\nA04	Дебют Цукерторта: защита Уэйда	1lcgi66\nA04	Защита Цукерторта	1ejns3k 13n2724\nA04	Система Колле	dzo1y3\nA04	Современная защита	gh9alm jhbed0 7o7hrp\nA05	Дебют Сокольского: система Цукерторта	pkjzuv\nA05	Дебют Цукерторта	1sa3quq xk0vi0 74c6a0 1djtv4z 77f2a7\nA05	Дебют Цукерторта: гамбит Лембергера	15585id\nA05	Дебют Цукерторта: спокойная система	gyjtjj\nA05	Староиндийское начало	1y4wz7s 1xf4i4u 6xywrp\nA05	Староиндийское начало: вариант Смыслова	1yyuz8t\nA05	Староиндийское начало: вариант Спасского	er1o74\nA06	Дебют Ларсена	15xdzxv 1bftek7\nA06	Дебют Ларсена: классический вариант	chigd7\nA06	Дебют Цукерторта	dxus26 11c4e7q unao03 10rwvt8 1a482eb dxytr gu89dd ije4h3 11x8m1j\nA06	Дебют Цукерторта: гамбит Пахмана	1bn6puw\nA07	Венгерское начало	jfepyy\nA07	Староиндийское начало	1512sfj 4ri8js y3o0ty siix3 3zphbv 12owk7x 16f6y0s 184yvmo 14r18vc\nA07	Староиндийское начало: вариант Кереса	1c0avws 1iw3jg0 yzmaws 1mnafxc\nA07	Староиндийское начало: двойное фианкетто	fc59ra\nA07	Староиндийское начало: система Пахмана	1i4vdu6\nA07	Староиндийское начало: сицилианский вариант	seynlo\nA07	Староиндийское начало: югославский вариант	1szopkg 5v2u5x\nA08	Дебют Цукерторта	lbx4wl rak782 yg9fsr 1bfqzar\nA08	Староиндийское начало: сицилианский вариант	ctxed4 1nijjk9 1ogzon9\nA08	Староиндийское начало: французский вариант	1aac14u\nA09	Дебют Рети	1lv97i1 bif5eu 1j0q8rx 95qnsb\nA09	Дебют Рети: гамбит Зильберминца	10rfioq\nA09	Дебют Рети: гамбит Рети, вариант Кереса	zwifph\nA09	Дебют Рети: закрытый вариант	wmsam6 bxdvfy 1dd05be\nA10	Английское начало	j29j1n 1r8sk3 svd260 1r73p40 u1i2nb m6537p r50z6j 18k82x2 1mbde6e 8zp1de o8uyiw kqz8o2\nA10	Английское начало: англо-скандинавская защита	db1zg8 rho82n 1dki07c spib39\nA10	Английское начало: гамбит Зильберминца	2ydi3w\nA10	Английское начало: гамбит Уэйда	zfkj6n\nA10	Английское начало: гамбит Яниша	13if49c\nA10	Английское начало: королевский английский вариант, система Ботвинника	1pizsnv\nA11	Английское начало	13tx7fa\nA11	Дебют Рети: англо-славянский вариант	1mewt02 1eqzs4h 1w2a5b7 1r0s0w 1e0p32f 1x076z0\nA11	Дебют Рети: англо-славянский вариант, система Гуревича	1rbhdt7 1o3ftl1 1xld9c9 61fzzk 10jo4mc\nA12	Дебют Рети: англо-славянский вариант	ud95xl 1mnzyt8 stfjwo eehhj9 1ta7i9t 6c637b 1av8cbb\nA12	Дебют Рети: англо-славянский вариант, вариант Боголюбова	1bbl66x 1a2aqig ty2cn0 gjh44t\nA12	Дебют Рети: англо-славянский вариант, вариант Капабланки	15oqbi6 1gi3uh7 1tzxrxl\nA12	Дебют Рети: англо-славянский вариант, нью-йоркская система	o2r5qy 1vk59cn 1q588h1\nA12	Дебют Рети: англо-славянский вариант, система Торре	lqhxl8 ki8ohl 1r1q099 11dfv0r\nA13	Английское начало	1dzg0mg 1owz3pk\nA13	Английское начало: гамбит Романишина	785ibi\nA13	Английское начало: защита 1…e6	f51pny f7awy3 hail4o 40qzsw 1b1zu4f 1acupgn m1fbe6 5bkkox\nA13	Английское начало: защита 1…e6, защита Боголюбова	7k0j7k\nA13	Английское начало: защита 1…e6, защита Тарраша	105fwq4\nA13	Английское начало: защита 1…e6, каталонская защита	1tcfn9b 21kov8 oeyaoe\nA14	Английское начало: защита 1…e6	jzhvl9 wqxzos fs2fn7 1f2sjkc 1jgc4tr 1hsm9nh 12b5f0d pfqga6 17is4p4\nA14	Английское начало: защита 1…e6, защита Кереса	60cy20\nA14	Дебют Рети: англо-славянский вариант	1yy2m73\nA14	Дебют Рети: англо-славянский вариант, вариант Боголюбова	1foezim\nA15	Английское начало	1is8gcf 1enc5jh\nA15	Английское начало: англо-индийская защита	31ypy4 1inphzd 4856ay ho1s8w 19bf92o ysfmny frkwva 12wf6u8 7i9gs6 t4fr1i jxve0g\nA15	Английское начало: англо-индийская защита, вариант Романишина	1v1ta0y\nA15	Английское начало: англо-индийская защита, вариант королевского коня	clf4y5\nA16	Английское начало	10o76mo 1ir4v2o\nA16	Английское начало: англо-индийская защита	12msn0v mxyzse 13pllh6 1jxet8b\nA16	Английское начало: англо-индийская защита, вариант ферзевого коня	5ild9j\nA17	Английское начало: англо-индийская защита	rm0hbk pydx8e ocj5um 1k8pgnu dhjion eow5qd\nA18	Английское начало: вариант Микенаса — Карлса	1uga3od h0rpo 1x02trf\nA19	Английское начало	12mmc42\nA19	Английское начало: англо-индийская защита, вариант Флора — Микенаса — Карлса	4dlg3m\nA20	Английское начало	14u9tb0\nA20	Английское начало: королевский английский вариант	2yrlui c465ss\nA20	Английское начало: королевский английский вариант, вариант Нимцовича	v29azr\nA20	Английское начало: королевский английский вариант, вариант Нимцовича — Флора	1xoviu2\nA21	Английское начало: королевский английский вариант	1c899l 2tx2p6 n470ui\nA21	Английское начало: королевский английский вариант, защита Кереса	638ncy\nA21	Английское начало: королевский английский вариант, защита Смыслова	1m33cqk\nA21	Английское начало: королевский английский вариант, сицилианская с переменой цветов	1fkf6xl\nA22	Английское начало	qpj18h 1bj4fgi u6jd95\nA22	Английское начало: королевский английский вариант	rx2uug\nA22	Английское начало: королевский английский вариант, вариант двух коней	tfhbbu 12dcbd6\nA22	Английское начало: королевский английский вариант, вариант двух коней, система Смыслова	107knjg\nA22	Английское начало: королевский английский вариант, гамбит Бельона	1lr7q28\nA23	Английское начало: королевский английский вариант, вариант двух коней, вариант Кереса	w7wx8u 324ad8\nA24	Английское начало: королевский английский вариант, вариант двух коней	1pu8z2\nA25	Английское начало: закрытый вариант, вариант Тайманова	kta4nz q7y8is\nA25	Английское начало: королевский английский вариант	15bapug 1r8wngg\nA25	Английское начало: королевский английский вариант, вариант Тайманова	t8jhb2\nA25	Английское начало: королевский английский вариант, закрытая система	1upcvdd\nA25	Английское начало: королевский английский вариант, закрытая сицилианская с переменой цветов	69fhxo hov2vl 6cv5sx u5d5c 1y75f1d\nA26	Английское начало: королевский английский вариант, закрытая система	1ssx2w6\nA26	Английское начало: королевский английский вариант, система Ботвинника	1cje9kp\nA27	Английское начало: королевский английский вариант	1occobf\nA28	Английское начало	152qf4t\nA28	Английское начало: королевский английский вариант, вариант четырёх коней	1g5ch8u mqfilq 1jlfxfu 14eak4j\nA28	Английское начало: королевский английский вариант, вариант четырёх коней, продолжение Корчного	6fa7c7\nA28	Английское начало: королевский английский вариант, вариант четырёх коней, спокойное продолжение	30jm1l v5lr0v h8nhn9\nA29	Английское начало: королевский английский вариант, вариант четырёх коней	caitfz 18k0qc0 1chc8x5 1shh4m4 hmlpdt 13jixkp 7noz3b f1l0uj u0ny4 k0xey6 dwycce 17nlof0 227mga 121piba\nA30	Английское начало	9lok9m\nA30	Английское начало: симметричный вариант	x3qd4y vyt3r3 16g8sjp\nA30	Английское начало: симметричный вариант, система «Ёж»	1t8lppw\nA30	Английское начало: фланговый гамбит	1o73pqd\nA31	Английское начало: симметричный вариант	1igfh1t 14osho4\nA32	Английское начало: симметричный вариант	1ldcus\nA33	Английское начало: симметричный вариант	l94nn6 kg6hz4\nA34	Английское начало: симметричный вариант	1fu35g7\nA34	Английское начало: симметричный вариант, вариант Рубинштейна	1tbtl4m 18ycecy\nA34	Английское начало: симметричный вариант, вариант с фианкетто	17fj1m1\nA34	Английское начало: симметричный вариант, вариант трёх коней	1thzwe1\nA34	Английское начало: симметричный вариант, основное продолжение	1atoks1\nA35	Английское начало: симметричный вариант	1arb92s\nA35	Английское начало: симметричный вариант, вариант двух коней	12yhrg4\nA35	Английское начало: симметричный вариант, вариант четырёх коней	2636hi o9yu6m\nA36	Английское начало: симметричный вариант	1q5hzof 6oo15i\nA36	Английское начало: симметричный вариант, система Ботвинника	1j2bgn9\nA36	Английское начало: симметричный вариант, система Ботвинника с переменой цветов	ue95l4\nA37	Английское начало: симметричный вариант	kaglnf 158p0h 1aak4ir\nA37	Английское начало: симметричный вариант, система Ботвинника с переменой цветов	2ioyoa uxptka 1ey76ss uuele3 30gm79 16bo646\nA38	Английское начало: симметричный вариант	1sqozfy 1li9o30\nA38	Английское начало: симметричный вариант, двойное фианкетто	12cdjtc\nA39	Английское начало: симметричный вариант, вариант Мекинга	1trfsgs\nA40	Австралийская защита	13g1ss8\nA40	Английская защита	6qxl6a 1ob45g6 1up8hne 1d9q66t 154ebil l2lf1u sjgg13\nA40	Гамбит Энглунда	93wrm0 tvxbcr mipvrd p4rqot oh5o31 1yz9ctt 1ws4bf4\nA40	Гамбит Энглунда: гамбит Зильберминца	s4kzfd\nA40	Гамбит Энглунда: главная линия	1y9nxbj\nA40	Дебют ферзевых пешек	zg7rqh i9no8m\nA40	Дебют ферзевых пешек: современная защита	10kehmc\nA40	Заирская защита	vtfz62\nA40	Защита «Птеродактиль»	x5a26k pwjdr6 1kaay0m gz7w7m 1nf0ztk 1ka5oq3\nA40	Защита Бенони	1ougdss\nA40	Защита Борга	wjece8\nA40	Защита Горвица	10ah2f0\nA40	Защита Горвица: гамбит Зильберминца	10xz9eo\nA40	Защита Кереса	miy38e\nA40	Защита Кереса: защита Кереса	1j5m4ef\nA40	Защита Микенаса	1qbb6us jfc0ke vwe6i4 1dm15ht\nA40	Защита Монтевидео	424bo4\nA40	Отказанный гамбит Энглунда	8dkzi1 1q17p4a 1xronzh qqxdor 1tu8tbd cooc9m 18g54z5\nA40	Польская защита	1ymttda 16g8yl6\nA40	Система Колле	1xzirpu 14yctvy\nA40	Славяно-индийская защита	wwxzfy\nA40	Современная защита	oeqdzi 1medeot\nA41	Дебют Цукерторта: защита Уэйда	1235vr3\nA41	Дебют ферзевых пешек	167x0uy\nA41	Дебют ферзевых пешек: вариант Россолимо	4x1i9u\nA41	Древнеиндийская защита	blr6sn\nA41	Защита 1…d6	q9xh2i 14jp6aj mue8kp\nA41	Защита Робача: вариант Россолимо	1t5f81e\nA41	Защита Уэйда	d7z7zs\nA41	Современная защита	93kjpi 1s2mg2i\nA42	Защита «Птеродактиль»	14bz1uo 1cz5sdy\nA42	Современная защита	14rjp3o\nA42	Современная защита: вариант Авербаха	8e1fi9\nA42	Современная защита: вариант Котова	jaoal0\nA42	Современная защита: система Авербаха	15gyroj\nA43	Дебют ферзевых пешек	2vvtw\nA43	Защита Бенони	1jxdc4m vr4qdx jb99w6 x3gt13 12w782d 1fgwau1 102mgrl 1jyxh26 13vdme2 hesazy 1ppw33d m1rupa 2ekr3j\nA43	Защита Бенони: старый Бенони	slkwcw 7gbzh5 14o6esy 5ctyns\nA43	Защита Бенони: старый Бенони, вариант Шмида	1blsh50\nA43	Индийская защита	18p0bz4\nA44	Защита Бенони	j1g0rs\nA44	Защита Бенони: старый Бенони	1sgqiqc\nA45	Атака «Бледнолицый»	an3pif\nA45	Атака Тромповского	cfu27z y1gro 1pg01vp r396ex 8irv8r x4osrt dvwioi\nA45	Атака Тромповского: вариант отравленной пешки	j276zd\nA45	Атака Тромповского: классическая защита	1xlbs1i 1vfro7r\nA45	Атака амазонки	1i1ootr\nA45	Баскское начало	1l37mkn\nA45	Дебют «Утка»	1e0ok1v\nA45	Дебют ферзевых пешек	1jnq2rp\nA45	Дебют ферзевых пешек: вариант Чигорина	15p595i\nA45	Индийская защита	zg3iey apvrgl u2xhh1 1sufsuz jbmkm4 1mf4jlk 1jzi08o 12nxhhc 1ne79eo ki7xtj 12akdf4 q44q13 1ffnisv 6oi8so\nA45	Индийская защита: атака Тартаковера	46ulnt\nA45	Индийская защита: ускоренная лондонская система	1uezpgb\nA46	Атака Торре	1qbkp7n\nA46	Атака Торре: классическая защита	1b152ln\nA46	Атака Торре: классическая защита, вариант Нимцовича	2zn92s\nA46	Атака Торре: классическая защита, гамбит Петросяна	1kn53av\nA46	Дебют ферзевых пешек: атака Вересова, классическая защита	27ishf\nA46	Дебют ферзевых пешек: атака Торре, вариант Брейера	zhcwti\nA46	Защита Дёри	laxyvk\nA46	Индийская защита	1uudgfg j1qp57 1gsdpdu 9m8mku\nA46	Индийская защита: защита Уэйда — Тартаковера	1r339no\nA46	Индийская защита: лондонская система	12erkq7\nA46	Индийская защита: польский вариант	ifxe5w\nA46	Система Юсупова — Рубинштейна	1pfjftp\nA47	Индийская защита	1mvs718\nA47	Мариенбадская система	13wgk2m 1mub2sv\nA47	Псевдоновоиндийская защита	1m9n32k bcfh1m\nA48	Атака Торре: защита с фианкетто	xgybl3\nA48	Атака Торре: защита с фианкетто, вариант Эйве	1vbalam\nA48	Восточноиндийская защита	14nxt3q\nA48	Дебют ферзевых пешек: атака Барри	1dtlnvx 1ftl6m 1jbrh2x\nA48	Дебют ферзевых пешек: атака Барри, вариант Грюнфельда	1lz5tfv\nA48	Дебют ферзевых пешек: атака Торре, вариант Грюнфельда, главная линия	44idfu\nA48	Индийская защита: система Колле	rnxloi\nA48	Лондонская система	1n90iyz 1fqsy4v ogr698 fbfqet ba3mh3 199eivg zak03z\nA49	Индийская защита	5pr885\nA50	Индийская защита	1dro11m qgwhmw\nA50	Индийская защита: основное продолжение	16tztzb\nA50	Мексиканская защита	159raq4 1pvmzz3\nA50	Славяно-индийская защита	othbw0\nA50	Ускоренная новоиндийская защита	5xnu1c\nA51	Индийская защита: будапештский гамбит	4gsz2a 1xddfe e5nch3 19jstle 928ku\nA52	Индийская защита: будапештский гамбит, главная линия	1jrjhbr byzn9g\nA52	Индийская защита: будапештский гамбит, главная линия, вариант Алехина	urca60 16z0vem\nA52	Индийская защита: будапештский гамбит, главная линия, вариант Алехина, защита Тартаковера	1jkcll1\nA52	Индийская защита: будапештский гамбит, главная линия, вариант Рубинштейна	15ov9ci\nA53	Древнеиндийская защита	10llji0 1lhghtd\nA53	Древнеиндийская защита: вариант Яновского	1mvcyui 72ow9z\nA53	Древнеиндийская защита: вариант Яновского, вариант с фианкетто	131b22v\nA53	Древнеиндийская защита: вариант Яновского, главная линия	1f4kuen\nA53	Древнеиндийская защита: чешский вариант	80awg xvc2ji\nA54	Древнеиндийская защита	1wotrpi 42qf46\nA54	Древнеиндийская защита: вариант Дуза — Хотимирского	tjidtt\nA54	Древнеиндийская защита: вариант двух коней	11n1u63\nA55	Древнеиндийская защита: основное продолжение	e8k9tl\nA56	Защита «Гриф»	1slz9ew\nA56	Защита Бенони	kiobe my4sdy 1d0r9hu 2iul60 1il80t1\nA56	Защита Грюнфельда: вариант трёх коней	10fcqfv\nA57	Волжский гамбит	b97dp4 806l01 1vsdby7\nA57	Волжский гамбит: вариант Зайцева	1q5ohkl\nA57	Волжский гамбит: система Зайцева	yy8i6\nA57	Отказанный волжский гамбит	ncvk6v n9f79h 3f6gh7\nA57	Отказанный волжский гамбит: вариант Сосонко	1fxu8j7\nA57	Отказанный волжский гамбит: главная линия	1glli2z\nA57	Отказанный волжский гамбит: спокойное продолжение	1vuvffl\nA57	Принятый волжский гамбит	1pqn96f n97juw 1anfr9a\nA57	Принятый волжский гамбит: современный вариант	6b61p0\nA58	Волжский гамбит	lngu2y\nA58	Волжский гамбит: вариант с фианкетто	1ownp7i\nA58	Принятый волжский гамбит	8559sy pgvn9n\nA58	Принятый волжский гамбит: вариант с фианкетто	g7be3e\nA59	Волжский гамбит	13gvin6\nA59	Принятый волжский гамбит	m9gx4l 1qhj08 1b48mwg\nA60	Защита Бенони: современный вариант	m7l4gk 2vgh7u\nA61	Защита Бенони	dehaha 1fdfe1n\nA61	Защита Бенони: вариант Ульмана	mpyzb7\nA61	Защита Бенони: вариант с фианкетто	9bhrc7\nA62	Защита Бенони: вариант с фианкетто	ybpay\nA63	Защита Бенони: вариант с фианкетто	1lscvs9\nA64	Защита Бенони: вариант с фианкетто	11dp6ot\nA65	Защита Бенони	xah6r5 fklxq8 1kv4lah 56kaej 1tppetl x9kp7j 19jr86x kvhwf 1wym7vn\nA66	Защита Бенони	17re4hh\nA66	Защита Бенони: вариант Микенаса	nnzysz\nA67	Защита Бенони: вариант Тайманова	1j902f5\nA68	Защита Бенони: атака четырёх пешек	1rcg0jo oyy7dh\nA69	Защита Бенони: атака четырёх пешек, главная линия	12l2iti 1icvuvp 51kixu hflir9\nA70	Защита Бенони: классический вариант	ftkvp7 19bpyy1\nA70	Защита Бенони: классический вариант, традиционный вариант	1tfxazh\nA71	Защита Бенони: классический вариант	6vktrv\nA72	Защита Бенони: классический вариант	1qrztia\nA73	Защита Бенони: классический вариант, главная линия	1oqe668\nA74	Защита Бенони: классический вариант	1g07j5k\nA75	Защита Бенони: классический вариант	64u5ed\nA76	Защита Бенони: классический вариант, защита Черняка	1h4fxgx\nA77	Защита Бенони: классический вариант, защита Черняка, продолжение Таля	10bulvc 15lux5x\nA78	Защита Бенони: классический вариант, защита Черняка	7z6ehz\nA79	Защита Бенони: классический вариант, защита Черняка	1mytesq\nA80	Голландская защита	1y5sflq 13oqj31 48p7za 1kipzq3 9pf50f 1w1x5ct 17ibie9 1hvetkt 1cvu32j 1k4i43z fk3wpo 1apcoch p8chdb\nA80	Голландская защита: атака Корчного	yiwe03\nA80	Голландская защита: вариант Алапина	757tl7\nA80	Голландская защита: гамбит Крейчика	ijo7vt 5s775m\nA80	Голландская защита: гамбит Шпильмана	1whbihh\nA80	Дебют ферзевых пешек: атака Вересова	f8w712\nA81	Голландская защита	mq70y5 11hoq3u 574k2\nA81	Голландская защита: вариант Блэкберна	j3quu9\nA81	Голландская защита: ленинградский вариант, карлсбадский вариант	pr2hmz\nA82	Голландская защита	1agk2am 1dv47md\nA82	Голландская защита: гамбит Стаунтона	1ggj5a3 8kfs7y\nA82	Голландская защита: гамбит Стаунтона, вариант Тартаковера	mdhu3e\nA82	Защита 1…d6: защита Балога	16hofs\nA83	Голландская защита: гамбит Стаунтона	qle0s\nA83	Голландская защита: гамбит Стаунтона, вариант Алехина	1qlpws0\nA83	Голландская защита: гамбит Стаунтона, вариант Ласкера	1i7viim\nA83	Голландская защита: гамбит Стаунтона, вариант Нимцовича	1lqbnyj\nA83	Голландская защита: гамбит Стаунтона, вариант Чигорина	1n65cqj\nA84	Голландская защита	1w1tc03 7p1h08\nA84	Голландская защита: вариант Краузе	1t4um4e\nA84	Голландская защита: вариант Рубинштейна	14oa64f\nA84	Голландская защита: гамбит Бельона	1l2dncx\nA84	Голландская защита: классический вариант	klddfq\nA84	Голландская защита: основное продолжение	6ivgoo\nA85	Голландская защита: вариант ферзевого коня	1uce905\nA86	Голландская защита	9n0d2e\nA86	Голландская защита: вариант с фианкетто	1ofnoz1\nA86	Голландская защита: ленинградский вариант	tswu0\nA87	Голландская защита: ленинградский вариант	14lqg4h\nA88	Голландская защита: ленинградский вариант, варшавский вариант	1hr2mg3\nA89	Голландская защита: ленинградский вариант	1ofd6gf\nA90	Голландская защита	w15z3o yjbmbg\nA90	Голландская защита: вариант «каменная стена», современный вариант	1j87tzm\nA90	Голландская защита: классический вариант	1qtbbd5 c63frb\nA91	Голландская защита: классический вариант	1d9x65k\nA91	Голландская защита: классический вариант, атака Блэкберна	errl1l\nA92	Голландская защита: вариант «каменная стена»	fnnc5c auteer\nA92	Голландская защита: вариант Алехина	wyqxyv\nA92	Голландская защита: классический вариант	leo5bm\nA93	Голландская защита: вариант «каменная стена», вариант Ботвинника	56aum4\nA94	Голландская защита: вариант «каменная стена»	1ms6oko\nA95	Голландская защита: вариант «каменная стена»	1ivmgvf\nA95	Голландская защита: вариант «каменная стена», вариант Чеховера	1rfgfzg\nA96	Голландская защита: классический вариант	9muetd vi63s7 2137nl\nA97	Голландская защита: классический вариант, вариант Ильина — Женевского	6ofbf9 1onx56o\nA98	Голландская защита: классический вариант, вариант Ильина — Женевского	vleyta\nA99	Голландская защита: классический вариант, вариант Ильина — Женевского, современная главная линия	ne330u\nB00	Гамбит Дураса	1djm14o\nB00	Дебют Нимцовича	8ubqwu st6agp vf48ew frem7a 1bc8okr eme0mg scksld 1g7w0yq 307mu3 15ewowe 7uo6ko 7rmca5 4ev7y8 q9wyb4 8em8tp 1muclkz j60pn4 pi8grm\nB00	Дебют Нимцовича: вариант Брейера	1vhbrd8\nB00	Дебют Нимцовича: вариант Кеннеди	1lyc948 1unowu9 a6bn67 9jzx8b 17vsj29 1y3s3l4 eifwev\nB00	Дебют Нимцовича: вариант Кеннеди, атака Кереса	kzpv7d\nB00	Дебют Нимцовича: вариант Кеннеди, атака Паульсена	y9fzsv\nB00	Дебют Нимцовича: вариант Кеннеди, главная линия	a8dyx4\nB00	Дебют Нимцовича: вариант Микенаса	9dpj82\nB00	Дебют Нимцовича: скандинавский вариант	1ka5bma 1j7vgl7\nB00	Дебют Нимцовича: скандинавский вариант, вариант Боголюбова	1g0f89j 1p8po2t 60shbu 5aw3zi wm1rjy usavfu\nB00	Дебют Нимцовича: скандинавский вариант, вариант Боголюбова, гамбит Нимцовича	89r5z1\nB00	Дебют Нимцовича: скандинавский вариант, вариант Боголюбова, гамбит Рихтера	1e11y7m\nB00	Дебют Нимцовича: скандинавский вариант, закрытый вариант	1lgh057\nB00	Дебют Нимцовича: скандинавский вариант, разменный вариант	73kity\nB00	Дебют Нимцовича: скандинавский вариант, разменный вариант, гамбит Маршалла	7f8sjv\nB00	Дебют ван Геета	jsq1p6\nB00	Дебют королевской пешки	j10ebn\nB00	Защита 1…d6	1wrz6go qeleo5 bjb89j d6p0wt tfo44f\nB00	Защита «Гиппопотам»	6idnq 1ku5u14\nB00	Защита «Жареная лиса»	1y7j8my\nB00	Защита «Лев»	ka05lr\nB00	Защита «Лемминг»	8iwyrm\nB00	Защита Барнса	1xk0usc\nB00	Защита Борга	l98bii me55ck 1k7jmqo\nB00	Защита Борга: гамбит Зильберминца	cu7uo\nB00	Защита Голдсмита	1iaan1k 1akgdb4\nB00	Защита Карра	9u3rqe\nB00	Защита Карра: гамбит Зильберминца	9gltui\nB00	Защита Оуэна	1kn8yy4 1petaiq sr7v9j 1d6jo8o sncl3b 118q05i 210lgc\nB00	Защита Оуэна: гамбит Смита	1bkrdrl\nB00	Защита Пирца — Уфимцева	1dna4es 1vpsgpj qeyj44 11l89pn\nB00	Защита Святого Георгия	62l1h2 ztxk8g\nB00	Защита Святого Георгия: гамбит Зильберминца	1etp8um\nB00	Защита Святого Георгия: польский вариант	1wej0nc\nB00	Защита Уэра	ej6go4 1v1bou2\nB01	Дебют ван Геета: защита Грюнфельда	6ez8ym\nB01	Скандинавская защита	1lo3ir4 1hzcwmt 1nrv41n otrhbf 1c1ea8m 4rubjv 9ffmlq 1u9ilr8 1dnl32i iow1dc huq6l3 1cx6iem 1jo0fgo 1q2l272 1wvz9os 1rmgku\nB01	Скандинавская защита: вариант Бронштейна	43lo9i\nB01	Скандинавская защита: вариант Грюнфельда	1j23tyn\nB01	Скандинавская защита: вариант Ласкера	19fm3ml\nB01	Скандинавская защита: вариант Маршалла	gxap90\nB01	Скандинавская защита: вариант Рихтера	1kvqifm j5n8xj\nB01	Скандинавская защита: гамбит Блэкберна	13a9fz5\nB01	Скандинавская защита: гамбит Зильберминца	6nll1t\nB01	Скандинавская защита: главная линия	muwgi8\nB01	Скандинавская защита: главная линия, вариант Мизеса	7x23ie\nB01	Скандинавская защита: главная линия, гамбит Леонгардта	tyw1vh\nB01	Скандинавская защита: классический вариант	3hbnua\nB01	Скандинавская защита: контратака Андерсена	wygs3i 1s01u42 1vvm467 1j0zpqs\nB01	Скандинавская защита: португальский гамбит	r1by6z qsymgw b4azes unqt6p i3m79e 119b4u emef9g 4xwdw6\nB01	Скандинавская защита: португальский гамбит, классический вариант	f2km8k\nB01	Скандинавская защита: современный вариант	1pp6l6l 9vrvgg\nB01	Скандинавская защита: современный вариант, вариант Гипслиса	10u6ukw\nB01	Скандинавская защита: современный вариант, фланговый гамбит	1o3pi5p\nB02	Защита Алехина	1jhe3sk ydckz2 xy7zjj 18jcx95 1ac28l9 1glhckn ypmu32 173tq8g 1pb6abc 7qlfe6 mh4ds4 wfgiqp\nB02	Защита Алехина: атака Земиша	b3obx3\nB02	Защита Алехина: атака двух пешек	1w7ke8j 1gw5mmx\nB02	Защита Алехина: атака двух пешек, вариант Ласкера	pe5mer\nB02	Защита Алехина: атака двух пешек, вариант Микенаса	ju0niy\nB02	Защита Алехина: вариант Кмоха	d6gy7z\nB02	Защита Алехина: вариант Крейчика	1xno4v3\nB02	Защита Алехина: вариант Крейчика, гамбит Крейчика	l4mvl3\nB02	Защита Алехина: вариант Мароци	1je477j\nB02	Защита Алехина: вариант Штейнера	cm5u6b\nB02	Защита Алехина: гамбит Шпильмана	gzzt8n\nB02	Защита Алехина: основное продолжение	b6wpto\nB02	Защита Алехина: скандинавский вариант	47slqg sr4e9z 5l3ut0\nB03	Защита Алехина	u50iib q8g7xc 1958ubb 1idfjf5 qtr8ao\nB03	Защита Алехина: атака четырёх пешек	1qve8gl bi0u6g\nB03	Защита Алехина: атака четырёх пешек, вариант Ильина — Женевского	emxw4o\nB03	Защита Алехина: атака четырёх пешек, вариант Корчного	1f16qrl\nB03	Защита Алехина: атака четырёх пешек, вариант Тартаковера	mq0fal\nB03	Защита Алехина: атака четырёх пешек, вариант Трифуновича	150r976\nB03	Защита Алехина: атака четырёх пешек, вариант с фианкетто	3a5uls\nB03	Защита Алехина: атака четырёх пешек, главная линия	1v7npk7\nB03	Защита Алехина: вариант Балога	1jfzycj\nB03	Защита Алехина: разменный вариант	1e8bb0a 4wfcqi\nB03	Защита Алехина: разменный вариант, вариант Карпова	17hg5s0\nB03	Защита Алехина: современный вариант, гамбит Алехина	akqjvd\nB04	Защита Алехина: современный вариант	1pytz9z 148ipbi 44q4rc\nB04	Защита Алехина: современный вариант, вариант Кереса	1oib9h5\nB04	Защита Алехина: современный вариант, вариант Ларсена	1kn7oeh\nB04	Защита Алехина: современный вариант, вариант Шмида	vpekpa\nB05	Защита Алехина: современный вариант, атака Витолиньша	jtadr\nB05	Защита Алехина: современный вариант, вариант Алехина	ev13j9\nB05	Защита Алехина: современный вариант, вариант Панова	14tzf25\nB05	Защита Алехина: современный вариант, вариант Флора	17e0h82\nB05	Защита Алехина: современный вариант, главная линия	1wmnuo6\nB06	Защита 1…d6	9yialk\nB06	Защита «Птеродактиль»	86r9ii kkaxl2 l52tnm 1wff5tm 1gnn024 18hnkvb 184z1fn 19km2pd 8xkttq 1jmv7te b7iszx 1hb1wkb 3ufyde oh42g3 12hynao jirqa9 evaxkw kerqnq\nB06	Современная защита	1fouo8u 152iqcg cwvotz 10kgnrr lyen8s 19dg8cj hd8457 15fvh5u 1f08vbi 1r9maw3 rnbmbc bfvnze 1d08456 178ia8p 1uko6ga jbe8h6 yj6w4x ql190d s2s0mr v49wdh\nB06	Современная защита: вариант двух коней	14mc5or\nB06	Современная защита: вариант двух коней, вариант Саттлса	75n6m2\nB06	Современная защита: вариант двух коней, вариант Саттлса, гамбит Таля	1qkdj1t\nB06	Современная защита: защита Гургенидзе	1rdydpw\nB06	Современная защита: защита Монгредьена	bcnk8u nklrvw\nB07	Дебют королевской пешки: защита Мароци	twqtfm\nB07	Защита «Лев»	1n2zvfa g92sil 1e830dk 12gomu4\nB07	Защита «Лев»: штыковая атака	171924z\nB07	Защита Пирца — Уфимцева	1us6h5c 8qgn2r 1umzvc0 huqfbr o4t1zp\nB07	Защита Пирца — Уфимцева: вариант Бирна	1wvvej1\nB07	Защита Пирца — Уфимцева: система Свешникова	mn3ot9\nB07	Защита Пирца — Уфимцева: система Холмова	rv85kn\nB07	Защита Пирца — Уфимцева: штыковая атака	13aniht\nB07	Современная защита	1o7ygcx\nB07	Чешская защита	ezireg\nB08	Защита Пирца — Уфимцева: классический вариант	14mpv8h hhv5j2\nB08	Защита Пирца — Уфимцева: классический вариант, вариант Шлехтера	110ewp7\nB08	Защита Пирца — Уфимцева: классический вариант, спокойная система	18ldzxx 1ym68t7 3x31a5\nB08	Защита Пирца — Уфимцева: классический вариант, спокойная система, продолжение Чигорина	l9lpwj\nB09	Защита Пирца — Уфимцева: австрийская атака	co7xhb yty25o 1m1qpkk vdp8xr 1s4f4n 2gbdft\nB09	Защита Пирца — Уфимцева: австрийская атака, атака Унцикера	c3v6i7\nB09	Защита Пирца — Уфимцева: австрийская атака, атака Унцикера, вариант Бронштейна	8rkzi3\nB10	Защита Каро-Канн	1dv5zm6 8pk8kd relo4u 10wdzkr 1f76wf4 1hv4si1 16y2mw9 col9u8 kb3zxh gr9rou 1pavm43 1bk5qp1 25zzur 103645q 1dhkqxx zkqpgq mr8g5b 1fa899b\nB10	Защита Каро-Канн: атака Эйве	1w6hjuf\nB10	Защита Каро-Канн: атака двух коней	3rbwdx\nB10	Защита Каро-Канн: вариант Брейера	auajt9\nB10	Защита Каро-Канн: вариант Брейера, атака Штейна	nar0oq\nB10	Защита Каро-Канн: ускоренная атака Панова	if5kpl 1taz60q ppnyki pti0qb\nB10	Защита Каро-Канн: ускоренная атака Панова, открытый вариант	cvdmd4\nB10	Защита Каро-Канн: ускоренная атака Панова, современный вариант	1chftrt\nB10	Защита Каро-Канн: эндшпильный вариант	1vqtp2h\nB11	Защита Каро-Канн: атака двух коней	13jtgfs 1a38q27 ak2j0s\nB12	Защита Каро-Канн	16zalex 16yvgh2 1s76l3 prgpse 1r0os3s 13bhl2k hlip3w 1gujwwu 1rgi8ms\nB12	Защита Каро-Канн: атака Мизеса	u6ucbz\nB12	Защита Каро-Канн: вариант Мароци	1pdu9fd\nB12	Защита Каро-Канн: вариант Мароци, гамбит Мароци	1kzvej4\nB12	Защита Каро-Канн: гамбит Мизеса	uj8wtt\nB12	Защита Каро-Канн: закрытый вариант	uguk6f\nB12	Защита Каро-Канн: закрытый вариант, атака Принса	v3kyv1\nB12	Защита Каро-Канн: закрытый вариант, атака ван дер Вила	10nmkrp 1y2nac7 st4uy6\nB12	Защита Каро-Канн: закрытый вариант, вариант Бронштейна	13v8r8l\nB12	Защита Каро-Канн: закрытый вариант, вариант Таля	13k5mr3\nB12	Защита Каро-Канн: закрытый вариант, вариант Шорта	lz0xe3\nB12	Защита Каро-Канн: закрытый вариант, защита Ботвинника — Карлса	1f639hc\nB12	Защита Каро-Канн: закрытый вариант, штыковая атака	16zub81\nB12	Защита Каро-Канн: современный вариант	1sev9or\nB13	Защита Каро-Канн	17u5vrf\nB13	Защита Каро-Канн: атака Панова	9502u9 1vmcctb kp0z35\nB13	Защита Каро-Канн: атака Панова, современная защита	pxin82 10tu23e 1j9na52\nB13	Защита Каро-Канн: атака Панова, современная защита, продолжение Мизеса	7kfd64\nB13	Защита Каро-Канн: атака Панова, современная защита, продолжение Черняка	1j34dvq\nB13	Защита Каро-Канн: разменный вариант	1awfptm 1on1qle oq1rhh 1sx0siy 106c1rf\nB13	Защита Каро-Канн: разменный вариант, вариант Рубинштейна	16toxk5\nB14	Защита Каро-Канн: атака Панова	1rg50rc sppbis 1ro6iyc jabuzb\nB14	Защита Каро-Канн: атака Панова, главная линия	8c4902\nB14	Защита Каро-Канн: атака Панова, защита с фианкетто	11y2xzm 1qxas4f\nB15	Защита Каро-Канн	qvdni3 e0oey1 yhow4a 11m8uow 2x4tmj 1yfampw 153z06s\nB15	Защита Каро-Канн: вариант Тартаковера	hr9s5i plfgy\nB15	Защита Каро-Канн: гамбит Алехина	a9huwz\nB15	Защита Каро-Канн: главная линия	j8i30p\nB15	Защита Каро-Канн: контратака Гургенидзе	1mmam2o\nB15	Защита Каро-Канн: система Гургенидзе	6p7hrm\nB16	Защита Каро-Канн	1jloys4\nB16	Защита Каро-Канн: вариант Бронштейна — Ларсена	qhvjkg\nB17	Защита Каро-Канн: вариант Карпова	mycjay 17m8ema\nB17	Защита Каро-Канн: вариант Карпова, вариант Смыслова	1jfgyda\nB17	Защита Каро-Канн: вариант Карпова, вариант Смыслова, главная линия	pbj1kv\nB17	Защита Каро-Канн: вариант Карпова, современная главная линия	1latslt\nB17	Защита Каро-Канн: вариант Карпова, современный вариант	16w8q4d 1mcc13e\nB17	Защита Каро-Канн: вариант Карпова, современный вариант, атака Каспарова	laqf9p\nB18	Защита Каро-Канн	1jhwuwl\nB18	Защита Каро-Канн: классический вариант	12zyweg\nB18	Защита Каро-Канн: классический вариант, атака Мароци	1hoz5mn\nB18	Защита Каро-Канн: классический вариант, вариант Флора	5czw2b\nB18	Защита Каро-Канн: классический вариант, главная линия	5791wt\nB19	Защита Каро-Канн: классический вариант	44apxo 69baee\nB19	Защита Каро-Канн: классический вариант, вариант Сейравана	51lt58\nB19	Защита Каро-Канн: классический вариант, вариант Спасского	hgysd\nB20	Сицилианская защита	1utvf4q 1sxwemf ulrc0b 1woue75 1jwd8nj 9dx6bo 1144v2z 1rhfzf3 4b9m8u lz18ux xa7uun 1o0fjkv 1xeunvz\nB20	Сицилианская защита: атака Черняка	1tx69oz 1u51he4\nB20	Сицилианская защита: атака Эйве, гамбит Принса	1vfverj\nB20	Сицилианская защита: вариант Гроба	1pm7649\nB20	Сицилианская защита: вариант Кереса	1pks3ox\nB20	Сицилианская защита: вариант Стаунтона — Кохрена	18xdqqt\nB20	Сицилианская защита: фланговый гамбит	13ttwrz 1vypww6 11owia8 18ftfhp 1cw00ut\nB20	Сицилианская защита: фланговый гамбит, вариант Абрахамса	v0lzmc\nB20	Сицилианская защита: фланговый гамбит, вариант Маршалла	p4hcwq\nB20	Сицилианская защита: фланговый гамбит, карлсбадский вариант	10xn4hc\nB21	Дебют Бёрда: голландский вариант	tedt3v\nB21	Сицилианская защита	ixif7t 19c62i6\nB21	Сицилианская защита: атака Мак-Доннелла	enw9pd 1dgb2yi 1o0hty7 1itsvs0 4xe6ke z7kpvc 1bp9g5l\nB21	Сицилианская защита: атака Мак-Доннелла, гамбит Таля	14v3jlx\nB21	Сицилианская защита: гамбит Морры	gm96w5 efwy90\nB21	Сицилианская защита: гамбит Морфи	px4oh8 wm0apu\nB21	Сицилианская защита: отказанный гамбит Морры	1mnlmrj 1h4j4v9 1nvahap efj7en xotysf\nB21	Сицилианская защита: отказанный гамбит Морры, вариант Дюбуа	130oiiu\nB21	Сицилианская защита: принятый гамбит Морры	19ldg34 1q4j10 lel299 ssqrwz 179n1c3 1fg8wyf 22cfzz s9vsqr csu8l1 vmtoqr 1uncyb7 1nyg0kb 2g0peh\nB21	Сицилианская защита: принятый гамбит Морры, защита Ларсена	1lemvfd\nB21	Сицилианская защита: принятый гамбит Морры, защита Морфи	17rs7dv\nB21	Сицилианская защита: принятый гамбит Морры, защита с фианкетто	cp95m1 1h7h4rz 1rvi1cr 121pkwd\nB21	Сицилианская защита: принятый гамбит Морры, сибирский вариант	1cx80oj au9rtl\nB22	Сицилианская защита	1axhbwj\nB22	Сицилианская защита: вариант Алапина	1ifgvqx gf7w3r adry2b\nB22	Сицилианская защита: вариант Алапина, атака Штольца	ge0z29 cf23jo\nB22	Сицилианская защита: вариант Алапина, барменская защита	lmt9q8 qrnfh3 jcwhrh 1fn5dk8\nB22	Сицилианская защита: вариант Алапина, барменская защита, атака Милнера — Барри	11dwhxb\nB22	Сицилианская защита: вариант Алапина, барменская защита, современное продолжение	ikosu\nB22	Сицилианская защита: вариант Алапина, барменская защита, эндшпильный вариант	otwgld\nB22	Сицилианская защита: отложенный вариант Алапина	1h63x2c wo3f0j\nB23	Сицилианская защита: атака Гран-при	18gtert ipiywv\nB23	Сицилианская защита: закрытый вариант	wkt9qh vxgrms r7xw8v 18aecr8 18dy3kf 1oj5429 2lexqb b14263 19d0hos\nB23	Сицилианская защита: закрытый вариант, атака Гроба	tnhqiz\nB23	Сицилианская защита: закрытый вариант, вариант Карлсена	1rtz8lj\nB23	Сицилианская защита: закрытый вариант, защита Корчного	q509zi\nB24	Сицилианская защита: закрытый вариант	p06qxe 1nitefy\nB24	Сицилианская защита: закрытый вариант, вариант Смыслова	khsha1\nB24	Сицилианская защита: закрытый вариант, вариант с фианкетто	2vtihz\nB25	Сицилианская защита: закрытый вариант	d6auma a7t7gf\nB25	Сицилианская защита: закрытый вариант, защита Ботвинника	s94cce xnndw0 4behlc\nB26	Сицилианская защита: закрытый вариант	tg8pw1\nB27	Защита «Птеродактиль»	1a6p88d toco1f 1svyxks 1poedvy ac66pn 1xjxv24 1n2nowh\nB27	Сицилианская защита	2glrp3 aweu7q jlhvd6 11pl280 1uthz3d 7cdarg 1yy0mt2 5yoodw ykgz4u 1ew3c7k 3gwksk cn4bey xcerl2\nB27	Сицилианская защита: гиперускоренный дракон	1qwf6v6 1lv3lj\nB27	Современная защита	176lmha\nB28	Сицилианская защита: вариант О’Келли	y664pg 8wmc6x 1dyu1x5 1iqyng0 1ecmzcg 10fmd1c 1eeiqdh kr1ngd bfml86 1ck07ln 1791gfu 1hg2l98 79pr4l\nB28	Сицилианская защита: вариант О’Келли, построение Мароци	1n8bo03\nB28	Сицилианская защита: вариант О’Келли, построение Мароци, продолжение Паульсена	1win53s\nB28	Сицилианская защита: вариант О’Келли, построение Мароци, продолжение Робача	5xhpp6\nB28	Сицилианская защита: вариант О’Келли, система Кизерицкого	lhg7gh\nB28	Сицилианская защита: вариант О’Келли, система Рети	h6ll6f\nB28	Сицилианская защита: вариант О’Келли, спокойная система	1qzq8q1\nB28	Сицилианская защита: вариант О’Келли, фланговый гамбит	kg6exp\nB29	Сицилианская защита: вариант Нимцовича	1e00els\nB29	Сицилианская защита: вариант Нимцовича, главная линия	qsxszm\nB29	Сицилианская защита: вариант Нимцовича, закрытый вариант	hnj8s5 lrvvu9\nB29	Сицилианская защита: вариант Нимцовича, разменный вариант	7ohb5\nB30	Сицилианская защита	1h8hcgy 1kg5tpr\nB30	Сицилианская защита: атака Нежметдинова — Россолимо	rkteil pz3nbk 1ncjonf\nB30	Сицилианская защита: закрытый вариант	1iyz96i hrtu1o 11zbscg 1m6ptj6\nB31	Сицилианская защита: атака Нежметдинова — Россолимо, вариант Гургенидзе	1wbddi1\nB31	Сицилианская защита: атака Нежметдинова — Россолимо, вариант с фианкетто	viptnk 1f83z3t 14bqhfj\nB31	Сицилианская защита: атака Нежметдинова — Россолимо, вариант с фианкетто, гамбит Лутикова	v3wm01\nB32	Сицилианская защита	u9nw3u xfddv6 10wagl4 q2zh94 olmlxk\nB32	Сицилианская защита: вариант О’Келли, построение Мароци, продолжение Геллера	1gfs2s4\nB32	Сицилианская защита: вариант Флора	4nribc\nB32	Сицилианская защита: открытый вариант	132qml3 11ma8pl mz3ps1\nB32	Сицилианская защита: ускоренный дракон	kyio4\nB33	Сицилианская защита: вариант Ласкера — Пеликана	oeogyw\nB33	Сицилианская защита: вариант Ласкера — Пеликана, вариант Бёрда	1ak0v3q\nB33	Сицилианская защита: вариант Ласкера — Пеликана, вариант Свешникова	i5y4xe 10xnoxm nz8gmz 1a07dg\nB33	Сицилианская защита: вариант Ласкера — Пеликана, вариант Свешникова, новосибирский вариант	1ishknk\nB33	Сицилианская защита: вариант Ласкера — Пеликана, вариант Шлехтера	1suqip5\nB33	Сицилианская защита: вариант Ласкера — Пеликана, вариант отступления	v8r7cl\nB33	Сицилианская защита: вариант Ласкера — Пеликана, разменный вариант	169whqw\nB33	Сицилианская защита: открытый вариант	12vja90\nB34	Сицилианская защита: ускоренный дракон, разменный вариант	15yul84\nB34	Сицилианская защита: ускоренный дракон, современный вариант	1g5oy1p\nB35	Сицилианская защита: вариант дракона	544eco\nB35	Сицилианская защита: ускоренный дракон	bkvjvx\nB36	Сицилианская защита: ускоренный дракон, построение Мароци	4ud8c3\nB36	Сицилианская защита: ускоренный дракон, построение Мароци, вариант Гургенидзе	1fef18q\nB37	Сицилианская защита: ускоренный дракон, вариант Симагина	1jkitr0\nB37	Сицилианская защита: ускоренный дракон, построение Мароци	suebt6\nB38	Сицилианская защита: ускоренный дракон, построение Мароци	19r26j\nB39	Сицилианская защита: ускоренный дракон, построение Мароци, вариант Брейера	15b46xw\nB40	Сицилианская защита	nhr9xe 1ri59ys 1dztma8 f76gu6 cvjjd3\nB40	Сицилианская защита: вариант Алапина	1tr4dm\nB40	Сицилианская защита: вариант Кана, фланговая атака, вариант с фианкетто	185bhi1\nB40	Сицилианская защита: вариант Крамника	1buubcl\nB40	Сицилианская защита: вариант со связкой	1j1x3q4 pqkat8 9tdqx3\nB40	Сицилианская защита: защита Паульсена — Басмана	1juv1d0\nB40	Сицилианская защита: контратака Маршалла	cfvni6\nB40	Сицилианская защита: отложенный вариант Алапина	1ldeps3\nB40	Сицилианская защита: французский вариант	1wda94q sfyz2s cfyxmz\nB40	Сицилианская защита: французский вариант, открытый вариант	gwt31d\nB41	Сицилианская защита: вариант Кана	1ox3sd0\nB41	Сицилианская защита: вариант Кана, построение Мароци, вариант «Ёж»	w8qdp0\nB41	Сицилианская защита: вариант Кана, построение Мароци, вариант Бронштейна	apzdck 133yesh\nB41	Сицилианская защита: вариант Кана, построение Мароци, вариант Рети	15vxwkj\nB42	Сицилианская защита: вариант Кана	wm94va\nB42	Сицилианская защита: вариант Кана, вариант Гипслиса	5t2cgs\nB42	Сицилианская защита: вариант Кана, вариант Полугаевского	kn1xb2\nB42	Сицилианская защита: вариант Кана, современный вариант	1ewe5op\nB43	Сицилианская защита: вариант Кана	3skpxp 7136hp\nB43	Сицилианская защита: вариант Кана, фланговая атака	1jgqap0 1g7b8y5 60jq1h\nB44	Сицилианская защита: вариант Тайманова	1crc4e4 18fk5oi 1ktr1kj\nB44	Сицилианская защита: вариант Тайманова, современное продолжение	o6zp0r\nB45	Сицилианская защита: вариант Тайманова	joum91\nB45	Сицилианская защита: вариант четырёх коней	wxf50 16wm5dd 1vlopca 1qwgt0i\nB45	Сицилианская защита: вариант четырёх коней, разменный вариант	aj3t5w\nB46	Сицилианская защита: вариант Тайманова	5nai6u\nB47	Сицилианская защита: вариант Тайманова, вариант Бастрикова	ph2lro xp046n\nB48	Сицилианская защита: вариант Тайманова, вариант Бастрикова, английская атака	11bzt0p\nB49	Сицилианская защита: вариант Тайманова, вариант Бастрикова	1r9sxe9\nB50	Сицилианская защита	wdv4tl rwgzr yvittv anmdus nzkfsw 13kkut8 1n2b0rk\nB50	Сицилианская защита: гамбит Котова	fs1rve\nB50	Сицилианская защита: отложенный вариант Алапина	emvk8a v6qdal 9lor59\nB50	Сицилианская защита: фланговый гамбит	1qtzk99\nB51	Сицилианская защита: московский вариант	19tkmw7 1o7vn9t 126ulve\nB52	Сицилианская защита: московский вариант	bobc8v\nB52	Сицилианская защита: московский вариант, вариант Сокольского	oete8h\nB52	Сицилианская защита: московский вариант, главная линия	squeo6\nB53	Сицилианская защита: вариант Чеховера	19mrqut\nB53	Сицилианская защита: вариант Чеховера, защита Зайцева	rs9xn8\nB54	Сицилианская защита	d811r3 1q4tvya\nB54	Сицилианская защита: вариант Принса	1ox0rjb\nB54	Сицилианская защита: вариант дракона, ускоренный дракон	ig4teq\nB55	Сицилианская защита: вариант Принса	vw8qmp\nB56	Сицилианская защита	1qq7ydb\nB56	Сицилианская защита: вариант Купрейчика	1yhc5rc\nB56	Сицилианская защита: вариант Шпильмана	1yg8wqr\nB56	Сицилианская защита: классический вариант	g4ey48\nB56	Сицилианская защита: классический вариант, вариант с фианкетто	1idn931\nB57	Сицилианская защита	1yp0qnt\nB57	Сицилианская защита: классический вариант	q98a1e\nB57	Сицилианская защита: классический вариант, атака Созина	aul1s5\nB58	Сицилианская защита: вариант Болеславского	1oi4qiw 1m8z52o\nB58	Сицилианская защита: классический вариант	s7xxsf 1tvfsci\nB59	Сицилианская защита: вариант Болеславского	wrxirt\nB60	Сицилианская защита: вариант Рихтера — Раузера	1ry48tn\nB60	Сицилианская защита: вариант Рихтера — Раузера, вариант дракона	1nw3bgi\nB60	Сицилианская защита: вариант Рихтера — Раузера, современный вариант	1e31xfk\nB61	Сицилианская защита: вариант Рихтера — Раузера, современный вариант	84v3j\nB62	Сицилианская защита: вариант Рихтера — Раузера	r171ua 10ml8ff 12b2rof\nB62	Сицилианская защита: вариант Рихтера — Раузера, вариант Витолиньша	1q63z2b\nB62	Сицилианская защита: вариант Рихтера — Раузера, разменный вариант	1k3a0r6\nB63	Сицилианская защита: вариант Рихтера — Раузера	1wa6l8\nB63	Сицилианская защита: вариант Рихтера — Раузера, классический вариант	1s5vsry shmmwe\nB63	Сицилианская защита: вариант Рихтера — Раузера, традиционный вариант	i9o7mt\nB64	Сицилианская защита: вариант Рихтера — Раузера, классический вариант	12o9ibr 1p4quoy\nB65	Сицилианская защита: вариант Рихтера — Раузера, атака Раузера	1pih944\nB65	Сицилианская защита: вариант Рихтера — Раузера, классический вариант	13orfzg\nB66	Сицилианская защита: вариант Рихтера — Раузера	nhqedy\nB67	Сицилианская защита: вариант Рихтера — Раузера	z7cco8\nB68	Сицилианская защита: вариант Рихтера — Раузера	1evwwlo\nB69	Сицилианская защита: вариант Рихтера — Раузера	18jtndw\nB70	Сицилианская защита: вариант дракона	pht0ec\nB70	Сицилианская защита: вариант дракона, вариант с фианкетто	129iu49\nB70	Сицилианская защита: вариант дракона, классический вариант	1kivhur\nB71	Сицилианская защита: вариант дракона, вариант Левенфиша	mxcxhv\nB71	Сицилианская защита: вариант дракона, вариант Левенфиша, главная линия	1xlztrq\nB72	Сицилианская защита: вариант дракона	1hxkm55\nB72	Сицилианская защита: вариант дракона, классический вариант	j0ifjf 1r21pbc 1sgfvu9\nB72	Сицилианская защита: вариант дракона, классический вариант, амстердамский вариант	ea2e1\nB72	Сицилианская защита: вариант дракона, классический вариант, вариант Григорьева	kzjl8\nB73	Сицилианская защита: вариант дракона, классический вариант	1mjn9u5 1il7u0y 1hjdv3c\nB74	Сицилианская защита: вариант дракона, классический вариант	188mjed 81w2o6 163or0i\nB74	Сицилианская защита: вариант дракона, классический вариант, вариант Шпильмана	1rguxnw\nB74	Сицилианская защита: вариант дракона, классический вариант, продолжение Алехина	u7cetr\nB74	Сицилианская защита: вариант дракона, классический вариант, продолжение Мароци	ppicqt\nB74	Сицилианская защита: вариант дракона, классический вариант, продолжение Тартаковера	1ckhvun\nB75	Сицилианская защита: вариант дракона, югославская атака	p68zdk ae1hqr t0myfm\nB76	Сицилианская защита: вариант дракона, югославская атака	wvl8ok oonsfu\nB76	Сицилианская защита: вариант дракона, югославская атака, вариант Панова	1tjo52j\nB76	Сицилианская защита: вариант дракона, югославская атака, современное продолжение	132m6yc\nB77	Сицилианская защита: вариант дракона, югославская атака, вариант Бирна	zzkasq\nB77	Сицилианская защита: вариант дракона, югославская атака, вариант Сосонко	1ib8w4k\nB77	Сицилианская защита: вариант дракона, югославская атака, вариант Черняка	5mhlnm 14zncy6\nB77	Сицилианская защита: вариант дракона, югославская атака, главная линия	rg6sjl bi9ads 1qeclzp\nB78	Сицилианская защита: вариант дракона, югославская атака	93zms qfthyn 996b7v 35c6ju\nB79	Сицилианская защита: вариант дракона, югославская атака	6wkvow 11c59h7\nB80	Сицилианская защита: схевенингенский вариант	1mueohq\nB80	Сицилианская защита: схевенингенский вариант, английская атака	vesiqj\nB80	Сицилианская защита: схевенингенский вариант, вариант Витолиньша	l9eec1\nB80	Сицилианская защита: схевенингенский вариант, вариант с фианкетто	10swyf3\nB81	Сицилианская защита: схевенингенский вариант, атака Кереса	laqjo3\nB82	Сицилианская защита: схевенингенский вариант, атака Матановича	1biam8t\nB82	Сицилианская защита: схевенингенский вариант, вариант Таля	1jvm9qt\nB83	Сицилианская защита: схевенингенский вариант, классический вариант	vk0xrp\nB83	Сицилианская защита: схевенингенский вариант, современный вариант	lilbni 14agc3u 145zjx2\nB84	Сицилианская защита: вариант Найдорфа, схевенингенский вариант	mh6kto\nB84	Сицилианская защита: схевенингенский вариант, классический вариант	fjinha 3jx24k\nB85	Сицилианская защита: схевенингенский вариант	dbplnp\nB85	Сицилианская защита: схевенингенский вариант, классический вариант, вариант Паульсена	2amr3s q41oo9 1f9gon1\nB86	Сицилианская защита: атака Созина	1m074h3\nB87	Сицилианская защита: атака Созина	14tbg9c\nB88	Сицилианская защита: атака Созина, вариант Леонгардта	dhwzqs\nB88	Сицилианская защита: атака Созина, вариант Фишера	19bardx\nB89	Сицилианская защита: атака Велимировича	b24ql7\nB89	Сицилианская защита: атака Созина, главная линия	1f97r6b 10kdzgj\nB90	Сицилианская защита: вариант Найдорфа	174efo8 nvic1z 16utz8x 1dpjcmg\nB90	Сицилианская защита: вариант Найдорфа, английская атака	1gw1qr9 rmya4n d12mn1 f7itip 18tg65n mn6xu\nB90	Сицилианская защита: вариант Найдорфа, атака Липницкого	hd7pt1\nB90	Сицилианская защита: вариант Найдорфа, вариант Йейтса	8otik5\nB90	Сицилианская защита: схевенингенский вариант	x1jeit cvpe85\nB90	Сицилианская защита: схевенингенский вариант, английская атака	1pj63av\nB91	Сицилианская защита: вариант Найдорфа	g3n659\nB92	Сицилианская защита: вариант Найдорфа, вариант Опоченского	6zrjov d0g77j 10jflav\nB92	Сицилианская защита: вариант Найдорфа, вариант Опоченского, современное продолжение	pdzxmi\nB93	Сицилианская защита: вариант Найдорфа, амстердамский вариант	4hkvvz\nB94	Сицилианская защита: вариант Найдорфа	va9hor\nB94	Сицилианская защита: вариант Найдорфа, вариант Ивкова	vkg7yn\nB95	Сицилианская защита: вариант Найдорфа	oj2nn6\nB96	Сицилианская защита: вариант Найдорфа	196hug1 11zz9di\nB96	Сицилианская защита: вариант Найдорфа, вариант Полугаевского	jni7ak\nB96	Сицилианская защита: вариант Найдорфа, вариант Полугаевского, продолжение Симагина	bket2d\nB97	Сицилианская защита: вариант Найдорфа	hkk5jg\nB97	Сицилианская защита: вариант Найдорфа, вариант отравленной пешки	1l6r8qw\nB98	Сицилианская защита: вариант Найдорфа	72hqgo 1iy9lqu ymuw3m 1ujupci\nB99	Сицилианская защита: вариант Найдорфа, главная линия	18o5u9a\nC00	Защита 1…d6	v4ersa\nC00	Французская защита	hirjra 1xicwb6 19iym3m 3uk8i3 239w34 1qe0q4l 1d37wx4 qwxpj9 1071y8n p4h4ra s73dmy unimfc 1ws0391 xm75ut 19ooyla kcyu1v dhhulg q5pu0u 3o0nj3 wltrl1 18i2k1x 1dzxbcj 17gz0cy tcycqk zk05yc vjtl1 sdyjq2\nC00	Французская защита: атака Горвица	1jj5tz3 nj8f7p\nC00	Французская защита: атака Рети — Шпильмана	186gvg5\nC00	Французская защита: атака Стейница	1rc9lmr\nC00	Французская защита: вариант Лабурдонне	171s4qd tw0w63\nC00	Французская защита: вариант Пеликана	it4o8z\nC00	Французская защита: вариант Чигорина	1c2nsgn\nC00	Французская защита: вариант Шлехтера	33wglf\nC00	Французская защита: вариант Штейнера	5mu229\nC00	Французская защита: вариант двух коней	1ih28k1\nC00	Французская защита: гамбит Алапина	z4fzu5\nC00	Французская защита: гамбит Морфи	18baub7\nC00	Французская защита: основное продолжение	8de4u9\nC00	Французская защита: фланговый гамбит	1kptgm7\nC01	Французская защита: разменный вариант	wbkhem 19ykw3t gzvluz ngg6wt\nC01	Французская защита: разменный вариант, вариант Боголюбова	1900fmk\nC01	Французская защита: разменный вариант, вариант Свенониуса	1c69c71\nC02	Французская защита: закрытый вариант	1yooku3 104g8lk 4b4li9 mrz29k 5znyw2 14j8qjt xlgzfm 4m7uiw\nC02	Французская защита: закрытый вариант, атака Нимцовича	1fhmfkx\nC02	Французская защита: закрытый вариант, атака Паульсена	pot2tn\nC02	Французская защита: закрытый вариант, вариант Купрейчика	1jq6pd\nC02	Французская защита: закрытый вариант, вариант Стейница	12lj3fw\nC02	Французская защита: закрытый вариант, вариант Уэйда	11m2btk\nC02	Французская защита: закрытый вариант, вариант Эйве	1m5ylf8\nC02	Французская защита: закрытый вариант, гамбит Милнера — Барри	950kon qohqli 1a1d734 17n440y\nC02	Французская защита: закрытый вариант, гамбит Милнера — Барри, главная линия	1lbidjp\nC02	Французская защита: закрытый вариант, гамбит Нимцовича	1o77e1u\nC02	Французская защита: закрытый вариант, главная линия	ppp7b\nC02	Французская защита: закрытый вариант, система Нимцовича	1xy795b\nC03	Французская защита: вариант Тарраша	1oqj213 1bi755s 6v2kc4 13mw1p4\nC03	Французская защита: вариант Тарраша, вариант Морозевича	taa4m6\nC03	Французская защита: вариант Тарраша, современная система	1sd84u0\nC04	Французская защита: вариант Тарраша	9qus0m\nC05	Французская защита: вариант Тарраша	17wpztb\nC05	Французская защита: вариант Тарраша, вариант Ботвинника	1j6igsu\nC05	Французская защита: вариант Тарраша, закрытый вариант	1pcnfgw 16007tu\nC06	Французская защита: вариант Тарраша, закрытый вариант, главная линия	1xiplff\nC06	Французская защита: вариант Тарраша, ленинградский вариант	10wfjlm\nC07	Французская защита: вариант Тарраша	1yf2st9\nC07	Французская защита: вариант Тарраша, защита Чистякова	1jklytc\nC07	Французская защита: вариант Тарраша, защита Чистякова, современное продолжение	152hgb2\nC07	Французская защита: вариант Тарраша, открытая система	wu6ki4 8npqvh 1lg6n2v\nC07	Французская защита: вариант Тарраша, открытая система, продолжение Эйве — Кереса	1o4ym25\nC08	Французская защита: вариант Тарраша, открытая система	1yxebzi ory0ly\nC09	Французская защита: вариант Тарраша, открытая система, главная линия	1ie4b7e pqvtkj\nC10	Французская защита	nw63as\nC10	Французская защита: вариант Паульсена	8c4tuf\nC10	Французская защита: вариант Рубинштейна	3ft6sl 1wndf8o 1cl86ta 1yvc55c\nC10	Французская защита: вариант Рубинштейна, атака Каспарова	1irhjj9\nC10	Французская защита: вариант Рубинштейна, защита Блэкберна	a5bo46\nC10	Французская защита: вариант Рубинштейна, продолжение Капабланки	31yjv7\nC10	Французская защита: гамбит Маршалла	1dusjr4\nC11	Французская защита: вариант Геннебергера	1cx7l0n\nC11	Французская защита: вариант Стейница	16fdg96 gw5v01 xe6o0d 157sz7z 1s254o3 1vbtgrr 1k8hbhy 143t8in\nC11	Французская защита: вариант Стейница, вариант Болеславского	v1tnwd\nC11	Французская защита: классический вариант	h1bk84 3r5mh1 1ui4q5v\nC11	Французская защита: классический вариант, вариант Стейница	gn932t\nC11	Французская защита: классический вариант, отложенный размен	1tdqo5s\nC12	Французская защита: вариант Мак-Кетчона	1qy10fq 7mqy6z\nC12	Французская защита: вариант Мак-Кетчона, вариант Бернштейна	43ol3l\nC12	Французская защита: вариант Мак-Кетчона, вариант Боголюбова	1pxqvci\nC12	Французская защита: вариант Мак-Кетчона, вариант Григорьева	fr8j04\nC12	Французская защита: вариант Мак-Кетчона, вариант Дураса	1pyka9z\nC12	Французская защита: вариант Мак-Кетчона, вариант Ласкера	1nxd41l 1parzfk\nC12	Французская защита: вариант Мак-Кетчона, вариант Тартаковера	fg7hnc\nC12	Французская защита: вариант Мак-Кетчона, вариант Чигорина	o2sog2\nC12	Французская защита: вариант Мак-Кетчона, вариант Яновского	12cbj4p\nC12	Французская защита: вариант Мак-Кетчона, закрытый вариант	l7dxwr\nC12	Французская защита: вариант Мак-Кетчона, разменный вариант	lso6cu\nC12	Французская защита: классический вариант	17wer0x\nC13	Французская защита: атака Алехина — Шатара	1f62li3\nC13	Французская защита: атака Алехина — Шатара, вариант Брейера	1nh39bw\nC13	Французская защита: атака Алехина — Шатара, вариант Мароци	1ob09d6\nC13	Французская защита: атака Алехина — Шатара, вариант Тейхмана	5qd8ou\nC13	Французская защита: атака Алехина — Шатара, вариант Шпильмана	17k34k4\nC13	Французская защита: атака Алехина — Шатара, гамбит Альбина — Шатара	5f4ya9\nC13	Французская защита: классический вариант	12te0fe 1p06c1a 13omu2k\nC13	Французская защита: классический вариант, атака Рихтера	8t311e moi767\nC13	Французская защита: классический вариант, вариант Берна	16ole5p\nC13	Французская защита: классический вариант, вариант Берна, главная линия	dz08rm\nC13	Французская защита: классический вариант, вариант Берна, продолжение Морозевича	9jb944\nC13	Французская защита: классический вариант, вариант Тартаковера	2qwydc\nC13	Французская защита: классический вариант, основное продолжение	1dbiqlw\nC14	Французская защита: классический вариант	eovwor 7o47xo 1xv33o1\nC14	Французская защита: классический вариант, вариант Алапина	17vnudb\nC14	Французская защита: классический вариант, вариант Рубинштейна	g5kllr\nC14	Французская защита: классический вариант, вариант Стейница	1kpah7j\nC14	Французская защита: классический вариант, вариант Тарраша	1uud7b7\nC14	Французская защита: классический вариант, вариант Штальберга	15fnn97\nC15	Французская защита: вариант Винавера	1nfxyss 1drot16 20f1a1 1f70k90 4cyw8y 5v70w5 1esyjkh 6ci0u2\nC15	Французская защита: вариант Винавера, гамбит Алехина — Мароци	1les1jv\nC15	Французская защита: вариант Винавера, гамбит Алехина, вариант Алаторцева	17rrdlg\nC15	Французская защита: вариант Винавера, гамбит Алехина, вариант Кана	1vq6n0z\nC15	Французская защита: вариант Винавера, отложенный размен	gip2g\nC15	Французская защита: вариант Винавера, разменный вариант, атака Каналя	m8co05\nC15	Французская защита: вариант Мак-Кетчона	q37g69\nC16	Французская защита: вариант Винавера, вариант Петросяна	1ihriug\nC16	Французская защита: вариант Винавера, закрытый вариант	6snpw7\nC17	Французская защита: вариант Винавера	1tmogdt\nC17	Французская защита: вариант Винавера, вариант Боголюбова	p8hbbp 1snbrtr\nC17	Французская защита: вариант Винавера, вариант отступления	cert3c hphyj5\nC17	Французская защита: вариант Винавера, закрытый вариант	6buakg 1p6netv 1qqs64w\nC17	Французская защита: вариант Винавера, закрытый вариант, московский вариант	pzqqu1\nC18	Французская защита: вариант Винавера	q40v8y nazmhx 23qngi\nC18	Французская защита: вариант Винавера, вариант отравленной пешки	f4ghco 1dtq5ft 1nhzxpo 19vok81\nC18	Французская защита: вариант Винавера, вариант отравленной пешки, главная линия	wfd01d\nC18	Французская защита: вариант Винавера, варшавский вариант	1qjebcy\nC18	Французская защита: вариант Винавера, закрытый вариант	1v5dk3p 1oged4c cntw21 1uxpyy0 yjsed5 1bl19p4\nC18	Французская защита: вариант Винавера, классический вариант	1cba23g\nC19	Французская защита: вариант Винавера, закрытый вариант, вариант Смыслова	1fwhj7b 11cheou\nC19	Французская защита: вариант Винавера, позиционный вариант	1op87e5 efsomh styt5k 1geoe2z 15adj96 1t2xso2 1ooz8b3 fu8wnm 1bu2bkm 1k8u21j 1z0ofqx 1puoip8\nC20	Английское начало	5dn599\nC20	Атака «Бонгклауд»	zy3677\nC20	Дебют Барнса	kl2pfb\nC20	Дебют королевской пешки	5eq7wy xn9ojw jqad4c 17iwgeo 1iailvi r3k6td 1cdkwe5 1h4kkrd 19bdfup ze6ce0 a6n2hs 1tv7dyf 1fcx0r3 1omdfl9 1bkj2dr jyuanv krkjc5 zwmj55\nC20	Дебют королевской пешки: гамбит Филидора	kt6s93\nC20	Дебют королевской пешки: дебют Алапина	10veds9\nC20	Дебют королевской пешки: ранний выход ферзя	n66t7x 3t7ih2 1j05yvc\nC20	Португальское начало	5r6az9 1huvakz\nC20	Португальское начало: португальский гамбит	1hg7csl\nC20	Центральный дебют	aojg71\nC21	Отказанный северный гамбит	144j7yr\nC21	Принятый северный гамбит	152uku0 b9rb72\nC21	Принятый северный гамбит: защита Свенониуса	8jjgj\nC21	Принятый северный гамбит: защита Чигорина	8sc1ni\nC21	Принятый северный гамбит: защита Шлехтера	1celz1o\nC21	Принятый северный гамбит: классическая защита	lrr5mo\nC21	Северный гамбит	6v0h4s\nC21	Центральный дебют	13nu18d 1t1k4hn 91fk92 n8fcr0 1iv8w2i ch61sl 1anw8ya 1g9c4cm\nC21	Центральный дебют: вариант Кизерицкого	ji0vlg gr1u1p 1scjpfu\nC22	Центральный дебют	2ww45x gjnjf1\nC22	Центральный дебют: вариант Бергера	151ee74\nC22	Центральный дебют: вариант Купрейчика	183saf4\nC22	Центральный дебют: вариант Л’Эрме	1043n8k\nC22	Центральный дебют: вариант Харузека	1460y0k\nC22	Центральный дебют: основное продолжение	x1224g\nC23	Дебют слона	hmc83d 1cac8lk 1c5fl2o 1xionk5 hu6cf7 3yd5u8 148d014 syzauh 1yx5cnc 18y8pvv t08dvh 14hib1p 1ptbfox 1j2mypz 1blm38b 1l4gqwb 1qdyble\nC23	Дебют слона: вариант Филидора	12btouz\nC23	Дебют слона: гамбит Андерсена	7ksth\nC23	Дебют слона: гамбит Мак-Доннелла	1sgntat co4q56 qdyrp8\nC23	Дебют слона: гамбит Штейна	vbiv8j\nC23	Дебют слона: контратака Филидора	6dola4\nC24	Дебют слона	dvjm70 1i9c1en 1ebbhe4\nC24	Дебют слона: берлинская защита	182s5ua\nC24	Дебют слона: берлинская защита, гамбит Греко	oaxjix\nC24	Дебют слона: гамбит Крейчика	120iesr\nC24	Дебют слона: гамбит Пахмана	1toigza\nC24	Дебют слона: гамбит Понциани	1swd2kl\nC24	Дебют слона: гамбит Урусова, вариант Панова	1qgp47g\nC24	Дебют слона: защита Паульсена	rl8clk\nC25	Венская партия	17r9rsh 16ejh49 1hdnhc5 1tkpq6j 1w3bg06 1x1eyxi ta3pfo 7qhhar f5qr70\nC25	Венская партия: вариант Паульсена	1e650v3 198s2ra mjyymq\nC25	Венская партия: вариант Стэнли	tojjzn\nC25	Венская партия: гамбит Пирса	tlqvh7\nC25	Венская партия: защита Андерсена	c7mguo\nC25	Венская партия: контргамбит Филидора	18gd8km\nC25	Венский гамбит	l41qht 1tir2ro 1unrbmd 2v7uj2 12caobg gmbeny 1o0mnjv\nC25	Венский гамбит: гамбит Пирса	a3ghpm\nC25	Венский гамбит: гамбит Стейница	2tz61g k3q1qz w93bhr\nC25	Венский гамбит: гамбит Стейница, главная линия	12x2jqq\nC25	Венский гамбит: гамбит Стейница, защита Паульсена	5w40jd\nC25	Венский гамбит: гамбит Стейница, защита Цукерторта	11yjdev\nC25	Венский гамбит: защита Каннингема	dldfd3\nC26	Венская партия	u8ostb\nC26	Венская партия: вариант Мизеса	5jzrd5 t28red\nC26	Венская партия: вариант Паульсена	89y25y\nC26	Венская партия: вариант Стэнли	10jsz2d 1g4jstm 936xi0\nC26	Венская партия: вариант Фалькбеера	7ku3bm\nC26	Дебют слона	4rllqb\nC26	Дебют слона: гамбит Горвица	1kz2lee\nC27	Венская партия	1jjagb2\nC27	Венская партия: вариант «Франкенштейн — Дракула»	ds78hj\nC27	Венская партия: вариант Стэнли	oft489\nC27	Венская партия: вариант Стэнли, вариант «Франкенштейн — Дракула»	yypz0n\nC27	Венская партия: вариант Стэнли, вариант Алехина	1i5hm9b\nC27	Дебют слона	1ivw8je 6peoev\nC28	Венская партия: вариант Стэнли, вариант трёх коней	1xmy2se\nC28	Венская партия: вариант Стэнли, гамбит Бронштейна	1qzeuaw\nC28	Дебют слона	dr1l2x\nC29	Венская партия	idxy31\nC29	Венская партия: венский гамбит	q3c4t7 12vx727 1fda7yx\nC29	Венская партия: венский гамбит, атака Паульсена	gxdwtt\nC29	Венская партия: венский гамбит, вариант Барделебена	1i6m98z\nC29	Венская партия: венский гамбит, вариант Брейера	1vr3oui\nC29	Венская партия: венский гамбит, вариант Стейница	1xvcehz\nC29	Венская партия: венский гамбит, главная линия	1lx23as\nC29	Венская партия: венский гамбит, современный вариант	1i5w8kl\nC30	Королевский гамбит	3xzzax\nC30	Отказанный королевский гамбит	qprxb9 1a3apyq ey6303 h7bhts veuwhc 14sbwb2 p14hag 1ea92b4 osrfhh 1qsjg48 1ssj1z eeqw8 l64wpx 1kdfzr6 1tgjmac 1dj5tyu beh9bn zn47sc uwh3c2\nC30	Отказанный королевский гамбит: защита Кина	15m0k80\nC30	Отказанный королевский гамбит: защита Майлса	q9veko\nC30	Отказанный королевский гамбит: классический вариант	1p5kv60 1necx2b 155flk9 1pexwrr 13fttee\nC30	Отказанный королевский гамбит: классический вариант, атака Эйве	11l9c99\nC30	Отказанный королевский гамбит: классический вариант, вариант Рети	c3eke8\nC30	Отказанный королевский гамбит: классический вариант, вариант Свенониуса	1ypzywj\nC30	Отказанный королевский гамбит: классический вариант, вариант Ханхэма	14w5698\nC30	Отказанный королевский гамбит: классический вариант, контргамбит Рубинштейна	15ww698\nC31	Дебют ван Геета: защита Грюнфельда, гамбит Штейнера	1dry4g5\nC31	Отказанный королевский гамбит	1qzoywk\nC31	Отказанный королевский гамбит: контргамбит Фалькбеера	mr0keo 2nq2xd 19di0we 1rvjjp6\nC31	Отказанный королевский гамбит: контргамбит Фалькбеера, атака Андерсена	cpf40a\nC31	Отказанный королевский гамбит: контргамбит Фалькбеера, атака Блэкберна	kj8tn7\nC31	Отказанный королевский гамбит: контргамбит Фалькбеера, вариант Милнера — Барри	1u5tbkt\nC31	Отказанный королевский гамбит: контргамбит Фалькбеера, вариант Рубинштейна	1kb4kpm\nC31	Отказанный королевский гамбит: контргамбит Фалькбеера, гамбит Майлса	24fw9n\nC31	Отказанный королевский гамбит: контргамбит Фалькбеера, гамбит Харузека	1lb58gs\nC31	Отказанный королевский гамбит: контргамбит Фалькбеера, гамбит Харузека, защита Морфи	1hka2dp\nC31	Отказанный королевский гамбит: контргамбит Фалькбеера, контргамбит Нимцовича — Маршалла	7vayk9\nC31	Отказанный королевский гамбит: контргамбит Фалькбеера, продолжение Стаунтона	1y0za8d\nC32	Отказанный королевский гамбит: контргамбит Фалькбеера	vd3k5f\nC32	Отказанный королевский гамбит: контргамбит Фалькбеера, вариант Алапина	iuz3qd\nC32	Отказанный королевский гамбит: контргамбит Фалькбеера, вариант Тарраша	8axahf\nC32	Отказанный королевский гамбит: контргамбит Фалькбеера, вариант Харузека	icybdz\nC32	Отказанный королевский гамбит: контргамбит Фалькбеера, гамбит Харузека	q1wg5i 9c2p1w\nC32	Отказанный королевский гамбит: контргамбит Фалькбеера, гамбит Харузека, вариант Кереса	1ywlel8\nC32	Отказанный королевский гамбит: контргамбит Фалькбеера, гамбит Харузека, главная линия	1406d85\nC33	Принятый королевский гамбит	dlfh1n enwf64 5bro8q 1o7sfhg 8bqgqg 8f3e67 lxs502 1996qx2 1bizfuo ixwr10 1a3qeli whzm5u 15jj5em 13jqtae\nC33	Принятый королевский гамбит: гамбит Басмана	1kcli9e\nC33	Принятый королевский гамбит: гамбит Брейера	1ggc0dm\nC33	Принятый королевский гамбит: гамбит Тартаковера	1p1c2va 17a8fo2\nC33	Принятый королевский гамбит: гамбит слона	1c0g8bo 15771zg 8smfrv 8wdep7 nd3zue 1r221m1 f9bpb3 14tv5qd yie9fr 1xs17pk 7y7b15 1tf76f 1i6ztcp\nC33	Принятый королевский гамбит: гамбит слона, атака Мак-Доннелла	1ieg6g2 98hh2g\nC33	Принятый королевский гамбит: гамбит слона, атака Паульсена	ehqij0\nC33	Принятый королевский гамбит: гамбит слона, вариант Андерсена	129xzq8\nC33	Принятый королевский гамбит: гамбит слона, вариант Боголюбова	1pxjycy\nC33	Принятый королевский гамбит: гамбит слона, вариант Греко	tgbrvj\nC33	Принятый королевский гамбит: гамбит слона, вариант Коцио	1dpgvlp\nC33	Принятый королевский гамбит: гамбит слона, вариант Фрейзера	1gg8xt3\nC33	Принятый королевский гамбит: гамбит слона, гамбит Кизерицкого	1veyk3v\nC33	Принятый королевский гамбит: гамбит слона, защита Андерсена	hoz6nx\nC33	Принятый королевский гамбит: гамбит слона, защита Боголюбова	12u7tg9\nC33	Принятый королевский гамбит: гамбит слона, защита Коцио	wv789b\nC33	Принятый королевский гамбит: гамбит слона, защита Стейница	pn22kr\nC33	Принятый королевский гамбит: гамбит слона, классическая защита	7o15hd\nC33	Принятый королевский гамбит: гамбит слона, классическая защита, атака Коцио	13t7g7a\nC34	Принятый королевский гамбит	8nimvv 1rvgk4n rongo3 1l7lrs5 f3lq19\nC34	Принятый королевский гамбит: гамбит Греко	1a63rpn\nC34	Принятый королевский гамбит: гамбит королевского коня	1cpk9ll 1qco8rc\nC34	Принятый королевский гамбит: защита Фишера	5ypnc3 j8745s\nC34	Принятый королевский гамбит: защита Фишера, испанский вариант	1ntoaeo\nC34	Принятый королевский гамбит: защита Шаллопа	17jqo1n b53qz1\nC35	Принятый королевский гамбит: защита Каннингема	ym8krt 7gk30x\nC35	Принятый королевский гамбит: защита Каннингема, гамбит Бертена	1btdpl4 ql8m96\nC36	Принятый королевский гамбит	152apv0 vw5g30\nC36	Принятый королевский гамбит: современная защита	ym2fxz 1epvz3p\nC37	Принятый королевский гамбит	ga1sl6 wmw331 1rij4c2 1ykiavx u1swza 15nsx2d 452eje 1jxwhx4 1ygothk vzss4f 1tk975p 1rja9te urljvh 1uth41k\nC37	Принятый королевский гамбит: гамбит Котова	zlv688\nC37	Принятый королевский гамбит: гамбит Лолли	y7iflx z09b8\nC37	Принятый королевский гамбит: гамбит Мак-Доннелла	12i5h24\nC37	Принятый королевский гамбит: гамбит Муцио	1iw0dc1 1eouofd 1dm77i5 9c38t0\nC37	Принятый королевский гамбит: гамбит Муцио, защита Брентано	1wp07a7\nC37	Принятый королевский гамбит: гамбит Розентретера	1hx9vxq 4tthji p7rpxl\nC37	Принятый королевский гамбит: гамбит Розентретера, гамбит Бёрда	xp4620\nC37	Принятый королевский гамбит: гамбит Сальвио	1i8vq4y o707w3 qpa1fx 1lrpgcl\nC37	Принятый королевский гамбит: гамбит Сальвио, гамбит Кохрена	120lepz\nC37	Принятый королевский гамбит: гамбит Сальвио, контратака Андерсена	14zyik7\nC37	Принятый королевский гамбит: гамбит королевского коня	48ifio\nC38	Принятый королевский гамбит	rju852\nC38	Принятый королевский гамбит: гамбит Греко	1ssm2g6\nC38	Принятый королевский гамбит: гамбит Майета	1gpd4cs\nC38	Принятый королевский гамбит: гамбит Филидора	koymw6 4nbvp6\nC38	Принятый королевский гамбит: традиционный вариант	1ckmq7t\nC39	Принятый королевский гамбит	dhfpqe 15qk8b6 1kwx2hz ajp4iz v26pnp ip8yb5 14mesyh 13mtn2z 1iffo6m\nC39	Принятый королевский гамбит: гамбит Альгайера	1ayuqko 3k9jo4\nC39	Принятый королевский гамбит: гамбит Альгайера, атака Урусова	jij1h0\nC39	Принятый королевский гамбит: гамбит Кизерицкого	1b7ozrs 1qh4tbj 197m4gj 1rup4a1 1qs1m91 18pev22 2xnmad\nC39	Принятый королевский гамбит: гамбит Кизерицкого, берлинская защита	1aj4t23 pajx5i\nC39	Принятый королевский гамбит: гамбит Кизерицкого, берлинская защита, вариант Рубинштейна	bw2r94\nC39	Принятый королевский гамбит: гамбит Кизерицкого, гамбит Андерсена — Корделя	sc1usg\nC39	Принятый королевский гамбит: гамбит Кизерицкого, защита Андерсена	1ciec8i\nC39	Принятый королевский гамбит: гамбит Кизерицкого, защита Брентано	7y0hpj jhpktv\nC39	Принятый королевский гамбит: гамбит Кизерицкого, защита Брентано, вариант Каро	qhqidy\nC39	Принятый королевский гамбит: гамбит Кизерицкого, защита Паульсена	q8ntdt\nC39	Принятый королевский гамбит: гамбит Кизерицкого, защита Розенталя	w1ixgh\nC39	Принятый королевский гамбит: гамбит королевского коня	1i4gst0\nC40	Дебют королевского коня	bypf33\nC40	Дебют королевской пешки	rmtu52 1qhxkil 141mhlg twat96 14r5ox5 1ejraku\nC40	Дебют королевской пешки: защита Дамиано	y7gcvo\nC40	Дебют королевской пешки: защита Дамиано, гамбит Дамиано	1uo0zg2\nC40	Дебют королевской пешки: защита Дамиано, гамбит Дамиано, гамбит Чигорина	aznn5x\nC40	Защита Гундерама	r33bgu\nC40	Латышский гамбит	1jtu3bi 5ct730 tbuglq bfm06 1spwap5 kntwjp 1ll5g0z 1lqith3 v7biq3\nC40	Латышский гамбит: атака Майета	1y5bc51 16u0lyo 3ftybw rum4lo\nC40	Латышский гамбит: атака Майета, вариант отравленной пешки	1r0l1a1\nC40	Латышский гамбит: вариант Греко	429v71\nC40	Латышский гамбит: защита Фрейзера	10netaj\nC40	Принятый латышский гамбит	4mwvc8 19qtssg 7iupmp jw7bm\nC40	Принятый латышский гамбит: атака Бронштейна	95iubl\nC40	Принятый латышский гамбит: атака Нимцовича	xt55hb\nC40	Принятый латышский гамбит: вариант Леонгардта	1ekrnbv\nC40	Принятый латышский гамбит: гамбит Бронштейна	nb74bh\nC40	Принятый латышский гамбит: главная линия	xzjzby\nC40	Центральный контргамбит	16qevfy 114s8jq\nC40	Центральный контргамбит: гамбит Мароци	1fgmf7\nC40	Центральный контргамбит: контргамбит Паульсена	18dfon\nC41	Защита Филидора	115mghs fb9gdx ho55qz 1agjj3u 5bluz4 1mqglnf ncol12 5bqdy5 q06hls 176gnnr\nC41	Защита Филидора: атака Паульсена	76qpvg\nC41	Защита Филидора: вариант «Лев»	mhz2sq 1v1u730 19elrnc f1tswj gcoz7i 14zifvo 10snz97\nC41	Защита Филидора: вариант «Лев», вариант Созина	1y6vsyk\nC41	Защита Филидора: вариант Бергера	1hxj4tw\nC41	Защита Филидора: вариант Ларсена	yv2jpa\nC41	Защита Филидора: вариант Нимцовича	krxke0 1ycemp8 gpbuz7 wk7pmx\nC41	Защита Филидора: вариант Нимцовича, вариант Сокольского	a05asz\nC41	Защита Филидора: вариант Стейница	1htz2ff\nC41	Защита Филидора: вариант Ханхэма	1lu0kva y8veh9 swyshs\nC41	Защита Филидора: вариант Ханхэма, вариант Краузе	1ifq9ir\nC41	Защита Филидора: вариант Ханхэма, вариант Шлехтера	1mjyvjx\nC41	Защита Филидора: вариант Ханхэма, вариант Штейнера	vtsfb4\nC41	Защита Филидора: гамбит Альбина — Блэкберна	304msz\nC41	Защита Филидора: гамбит Бёрда	1ffapuc\nC41	Защита Филидора: гамбит Морфи	1imeho4\nC41	Защита Филидора: гамбит Филидора	13xds9w\nC41	Защита Филидора: контргамбит Филидора	1pntvgw 1t1q6of\nC41	Защита Филидора: контргамбит Филидора, вариант Бергера	1b13m5j\nC41	Защита Филидора: контргамбит Филидора, вариант Цукерторта	1y571wj\nC41	Защита Филидора: разменный вариант	9tnnoz t08qrb 15kzp2i\nC42	Русская партия	1l2hv1k 1q0jc5m el5qm7 1ecpmuu zq4dtw ier4l5 8b8pdy 48xuzb 7m0g9v 1amlj6r ezkyxv beeun 10eef3j sjbbbd\nC42	Русская партия: атака Коцио	13zjetx\nC42	Русская партия: атака Нимцовича	2r4kbp\nC42	Русская партия: атака Паульсена	14cdrsa\nC42	Русская партия: вариант Дамиано	bv64vg\nC42	Русская партия: вариант Дамиано, гамбит Холмова	1yha38s\nC42	Русская партия: гамбит Кохрена	9hze4h 158kdfy\nC42	Русская партия: гамбит Кохрена, центральный вариант	1i8js8\nC42	Русская партия: гамбит Стаффорда	l0pxil\nC42	Русская партия: итальянский вариант	4s7g6r\nC42	Русская партия: классическая атака	1uapqd5 6pndwz vic17u\nC42	Русская партия: классическая атака, вариант Бергера	mxlzk7\nC42	Русская партия: классическая атака, вариант Краузе	1w1xspr\nC42	Русская партия: классическая атака, вариант Мароци	syttps\nC42	Русская партия: классическая атака, вариант Маршалла	1joq7w 12lc9vx\nC42	Русская партия: классическая атака, вариант Стаунтона	1wrxk77\nC42	Русская партия: классическая атака, вариант Тарраша	k7tfrh\nC42	Русская партия: классическая атака, вариант Чигорина	yhe0ft 2xyd5w\nC42	Русская партия: классическая атака, вариант Чигорина, главная линия	r6yhwv\nC42	Русская партия: классическая атака, вариант Яниша	1jbkzfh\nC42	Русская партия: классическая атака, закрытый вариант	1amaeu8\nC42	Русская партия: классическая атака, ловушка Маршалла	2ko305\nC43	Дебют слона: гамбит Урусова	mj2vf0 1baspm\nC43	Русская партия: современная атака	11q7d0d 12h5lij 1vq5gjl\nC43	Русская партия: современная атака, вариант Барделебена	e4hk78\nC43	Русская партия: современная атака, вариант Стейница	66w1d4\nC43	Русская партия: современная атака, вариант Трифуновича	12vr0o0\nC43	Русская партия: современная атака, гамбит Таля	164xf76\nC43	Русская партия: современная атака, симметричный вариант	10pon3m\nC43	Русская партия: современная атака, центральная атака	17hddst\nC43	Русская партия: современная атака, центральный вариант	19vbmio\nC44	Дебют Понциани	6s4jkz ypftmd\nC44	Дебют Понциани: вариант Леонгардта	18m7jps\nC44	Дебют Понциани: вариант Рети	e7r9ds\nC44	Дебют Понциани: вариант Романишина	d591wy\nC44	Дебют Понциани: вариант Стейница	xsjk3o\nC44	Дебют Понциани: гамбит Вуковича	l73r0h\nC44	Дебют Понциани: гамбит Каро	1usi9au\nC44	Дебют Понциани: испанский вариант	lzq3b1\nC44	Дебют Понциани: испанский вариант, атака Гаррвица	1lpb5ef\nC44	Дебют Понциани: контратака Яниша	16vu5sm 9cs0cd 1h3ai44 1qgen7f\nC44	Дебют Понциани: контргамбит Понциани	u9ycds 1je0jjl\nC44	Дебют королевского коня	edgxrx\nC44	Дебют королевского коня: основное продолжение	1po4wq\nC44	Дебют королевской пешки	11fp4b9 zo46sn oolg6z 1vspdtj 1jjtmcn rz89zy 1zp6jt\nC44	Дрезденский дебют	14qj52\nC44	Ирландский гамбит	2a0m6w\nC44	Латышский гамбит	wl1y3w\nC44	Шотландская партия	7ga433 cgo0nl ww5cov tgb2lg 1o7yep2 tcp7gj 1qcyitu yg9xgo 1728yv1 13gfol8\nC44	Шотландская партия: вариант Кохрена	1bi6z6o\nC44	Шотландская партия: вариант Лолли	ps7h4l 1ho5721\nC44	Шотландская партия: гамбит Геринга	v0a8cu 1l4eabt\nC44	Шотландская партия: гамбит Геринга, вариант Барделебена	1eixe4r\nC44	Шотландская партия: гамбит Геринга, главная линия	1nsjewv\nC44	Шотландская партия: шотландский гамбит	1sede52 11mjm23 xutgjz e8442p 18qwfj7 1b2ivza\nC44	Шотландская партия: шотландский гамбит, вариант Кохрена — Андерсена	oz9sgj\nC44	Шотландская партия: шотландский гамбит, закрытый вариант	vx16do\nC45	Шотландская партия	1wzqb3d 1y7jvbd 1lsw0rl t107uh 1cvhl79 o8pgei 1735t8g uzw3ah 1r40cdw fzq7xz 1aux1gs\nC45	Шотландская партия: атака Горвица	1jmbom5\nC45	Шотландская партия: атака Горвица, вариант Блэкберна	vn3mc3\nC45	Шотландская партия: атака Паульсена	1a1fho5\nC45	Шотландская партия: вариант Мизеса	weuac1\nC45	Шотландская партия: вариант Паульсена	1xmb8d1\nC45	Шотландская партия: вариант Розенталя	2080uc\nC45	Шотландская партия: вариант Романишина	1cjfy6e\nC45	Шотландская партия: вариант Стейница	uptlve zz96tz\nC45	Шотландская партия: вариант Тартаковера	ulc3kj\nC45	Шотландская партия: вариант Фрейзера	yd7zmf\nC45	Шотландская партия: гамбит Алехина	1dv4jrz\nC45	Шотландская партия: классический вариант	yy1ut0 1jufdqj 1lwl2ge\nC45	Шотландская партия: классический вариант, атака Блэкберна	15c6paj\nC45	Шотландская партия: современная защита	mnclza\nC46	Дебют трёх коней	yo2moj 1lldua2\nC46	Дебют трёх коней: вариант Стейница — Розенталя	1yvliri\nC46	Дебют трёх коней: вариант Шлехтера	r8k7yu\nC46	Дебют трёх коней: защита Винавера	1dh2vk8\nC46	Дебют трёх коней: защита Стейница	9czepy\nC47	Дебют четырёх коней	1cf8c92 pp28lt 11c4zm3 o34625\nC47	Дебют четырёх коней: вариант Гунсберга	j341z3 1106atp\nC47	Дебют четырёх коней: гамбит «Хэллоуин»	1o02zyy aglpar t23lph\nC47	Дебют четырёх коней: итальянский вариант	sf9xgp\nC47	Дебют четырёх коней: итальянский вариант, гамбит Ноа	gshbrv\nC47	Дебют четырёх коней: система Глека	knhjo7 4s6hhh\nC47	Дебют четырёх коней: шотландский вариант	102fn7x 1yqnhby f3ccem fn4iq2\nC47	Дебют четырёх коней: шотландский вариант, гамбит Краузе	1gb2yhm\nC47	Дебют четырёх коней: шотландский вариант, гамбит Краузе, защита Леонгардта	ltkghf\nC47	Дебют четырёх коней: шотландский вариант, защита Шмида	184rk01\nC48	Дебют четырёх коней: испанский вариант	5z9yul 1riqmoo 3m8vyy\nC48	Дебют четырёх коней: испанский вариант, вариант Барделебена	tthkvh\nC48	Дебют четырёх коней: испанский вариант, вариант Рубинштейна	17f9okq fs9ikr 1brlg98\nC48	Дебют четырёх коней: испанский вариант, вариант Рубинштейна, вариант Геннебергера	19a21o3\nC48	Дебют четырёх коней: испанский вариант, вариант Рубинштейна, вариант Мароци	jk03lt\nC48	Дебют четырёх коней: испанский вариант, вариант Рубинштейна, вариант Маршалла	nf6z0c\nC48	Дебют четырёх коней: испанский вариант, вариант Рубинштейна, гамбит Маршалла	1szitmz\nC48	Дебют четырёх коней: испанский вариант, вариант Шпильмана	1nitz12\nC48	Дебют четырёх коней: испанский вариант, классический вариант	ao8jz6\nC49	Дебют четырёх коней: испанский вариант	11f4ovq ydk488 1o4y97a\nC49	Дебют четырёх коней: испанский вариант, вариант Алаторцева	130yrqx\nC49	Дебют четырёх коней: испанский вариант, вариант Нимцовича	1wf2ycx\nC49	Дебют четырёх коней: испанский вариант, вариант Свенониуса	1hjb5p1\nC49	Дебют четырёх коней: испанский вариант, вариант Яновского	srvz5u\nC49	Дебют четырёх коней: испанский вариант, контратака Гунсберга	1j105wx\nC49	Дебют четырёх коней: испанский вариант, симметричный вариант	15f7875 1faiqfx 1jngf4p 19hljye 135d35p 25xe6x\nC49	Дебют четырёх коней: испанский вариант, симметричный вариант, вариант Тарраша	1uslbz7\nC50	Дебют четырёх коней: итальянский вариант	1i5knkg\nC50	Итальянская партия	f6ts61 whc61g 1e4u345 1t2of78 1vavzte 199x1f6\nC50	Итальянская партия: венгерская защита	uwc1zc\nC50	Итальянская партия: венгерская защита, вариант Тартаковера	l51djh\nC50	Итальянская партия: гамбит Блэкберна — Костича	qf4jo6\nC50	Итальянская партия: гамбит Розентретера	2sigeh\nC50	Итальянская партия: джуоко пьяниссимо	100hatz 1xyhtop afg5z1 1tmqj0u 10ruog9 9o4j32 wb489y\nC50	Итальянская партия: джуоко пьяниссимо, вариант Дюбуа	sicj8a\nC50	Итальянская партия: джуоко пьяниссимо, вариант Каналя	wc6m8h\nC50	Итальянская партия: джуоко пьяно	1shwjw4\nC50	Итальянская партия: классический вариант, гамбит Альбина	6525mx\nC51	Итальянская партия	7bmppz\nC51	Итальянская партия: гамбит Эванса	1uvecqp 87y03z 6ntk1u wyo72i 1o46fi8 10om54s 12eoo6k rqkdf1\nC51	Итальянская партия: гамбит Эванса, атака Геринга	tcngb2\nC51	Итальянская партия: гамбит Эванса, атака Морфи	xae8f0\nC51	Итальянская партия: гамбит Эванса, атака Фрейзера	v3qf6y\nC51	Итальянская партия: гамбит Эванса, вариант Андерсена	1udbq9b\nC51	Итальянская партия: гамбит Эванса, вариант Андерсена, продолжение Корделя	1if76z7\nC51	Итальянская партия: гамбит Эванса, вариант Паульсена	n8odrv\nC51	Итальянская партия: гамбит Эванса, вариант Стейница	1qr25p2\nC51	Итальянская партия: гамбит Эванса, вариант Ульвестада	1i6m0ew\nC51	Итальянская партия: гамбит Эванса, защита Майета	1oi6pt3\nC51	Итальянская партия: гамбит Эванса, защита Мак-Доннелла	wbxxuz\nC51	Итальянская партия: гамбит Эванса, защита Мак-Доннелла, главная линия	1pfp2mb\nC51	Итальянская партия: отказанный гамбит Эванса	9r7e0q 1awh8n5 23fafk 1rp7btr 1fl2noo uczc3z\nC51	Итальянская партия: отказанный гамбит Эванса, вариант Корделя	15izuu3\nC51	Итальянская партия: отказанный гамбит Эванса, вариант Ланге	1cssfwz\nC51	Итальянская партия: отказанный гамбит Эванса, вариант Шоуолтера	1t7ofzx\nC52	Итальянская партия: гамбит Эванса	m943k7 1p67tyb 1rv6grh p71mej 1oycp6s axg1aw se1kbf 1ypckq0 t552pp 1ykakxw 1vvzd3\nC52	Итальянская партия: гамбит Эванса, атака Тартаковера	1bqiiy6\nC52	Итальянская партия: гамбит Эванса, вариант Алапина — Стейница	khz8m5\nC52	Итальянская партия: гамбит Эванса, вариант Левенфиша	17ro3ad\nC52	Итальянская партия: гамбит Эванса, вариант Сокольского	8sjrgy\nC52	Итальянская партия: гамбит Эванса, главная линия	18jxwmj\nC52	Итальянская партия: гамбит Эванса, защита Андерсена	1q0k6b8\nC52	Итальянская партия: гамбит Эванса, защита Бронштейна	sksc21\nC52	Итальянская партия: гамбит Эванса, защита Ласкера	ch5h19\nC52	Итальянская партия: гамбит Эванса, защита Мизеса	zjpk7y\nC52	Итальянская партия: гамбит Эванса, защита Пирса	gn7yok\nC52	Итальянская партия: гамбит Эванса, контргамбит Леонгардта	g7ce1b\nC53	Итальянская партия	1tfiy1x\nC53	Итальянская партия: классический вариант	f21zet 1i4942k rf69j9\nC53	Итальянская партия: классический вариант, вариант Лабурдонне	1bkjygs\nC53	Итальянская партия: классический вариант, вариант Местела	e3yhkx\nC53	Итальянская партия: классический вариант, вариант Тарраша	1uqbjhn\nC53	Итальянская партия: классический вариант, закрытый вариант	a5j6z8\nC54	Итальянская партия: джуоко пьяно	1lzej9f vna3bl 118o54d ywydqo l4iy6a\nC54	Итальянская партия: джуоко пьяно, вариант Бернштейна	1bvjvrw\nC54	Итальянская партия: джуоко пьяно, вариант Краузе	398wm8\nC54	Итальянская партия: джуоко пьяно, вариант Розентретера	9raote\nC54	Итальянская партия: джуоко пьяно, вариант Стейница	1xumqxy\nC54	Итальянская партия: классический вариант	3a2gtw 1v35qfl 1kmbzty\nC54	Итальянская партия: классический вариант, гамбит Греко	1vsqn98 15cb9fw 17lr2xf 1ltbjtd\nC54	Итальянская партия: классический вариант, гамбит Греко, вариант Андерсена	1tvgb7k\nC54	Итальянская партия: классический вариант, гамбит Греко, вариант Греко	5g8x64\nC54	Итальянская партия: классический вариант, гамбит Греко, главная линия	k6f3sw\nC54	Итальянская партия: классический вариант, гамбит Греко, современное продолжение	c1j3ng 1280giq\nC54	Итальянская партия: классический вариант, джуоко пьяниссимо	1s5cvap vssgkk 1d49uco w8cjpp 17g2et5 44hecu qhsh1s 12b8iik 1p6ufk9 1y7dnvr t9z264 1p1eqlj ec22cf 14um7t8 lv4v55 g396r5 y11mm7 1uolbw5 1pk2teb rqye9k s9s2he 1vws5m\nC54	Итальянская партия: классический вариант, джуоко пьяниссимо, вариант Альбина	m1pret\nC54	Итальянская партия: классический вариант, джуоко пьяниссимо, главная линия	ba1ove\nC54	Итальянская партия: классический вариант, центральная атака	12itrpr\nC55	Итальянская партия: защита двух коней	1hgjo 10ng4et 6zt38 17gcnt3 3l8cf6 7laxu6\nC56	Итальянская партия	1ecbevc\nC56	Итальянская партия: защита двух коней	xilr06 1rn8dau y9m3kb\nC56	Итальянская партия: защита двух коней, атака Макса Ланге	1r010y2 13f4bb\nC56	Итальянская партия: защита двух коней, атака Макса Ланге, вариант Бергера	u8f15g\nC56	Итальянская партия: защита двух коней, атака Макса Ланге, вариант Краузе	1fc2wfi\nC56	Итальянская партия: защита двух коней, атака Макса Ланге, вариант Рубинштейна	68as9j\nC56	Итальянская партия: защита двух коней, открытый вариант	9kfdo9\nC56	Итальянская партия: шотландский гамбит	srv4as m2e4lm 1l2943h 1042n05 1taxks8 l3wq9p\nC56	Итальянская партия: шотландский гамбит, атака Андерсена	ixtyxf\nC56	Итальянская партия: шотландский гамбит, атака Андерсена, главная линия	48ojak\nC56	Итальянская партия: шотландский гамбит, атака Макса Ланге	6t4uxd 6qckcf lgtya2\nC56	Итальянская партия: шотландский гамбит, атака Макса Ланге, защита Шпильмана	1k37cdn\nC56	Итальянская партия: шотландский гамбит, вариант Каналя	11fzp79\nC56	Итальянская партия: шотландский гамбит, защита Яновского	1ppy97l\nC57	Итальянская партия: защита двух коней	15o0pi8 p8ctsv 164xt59 ivv1ao\nC57	Итальянская партия: защита двух коней, атака 4. Ng5	161vim9\nC57	Итальянская партия: защита двух коней, атака 4. Ng5, основное продолжение	108p6a8\nC57	Итальянская партия: защита двух коней, атака «жареная печень»	15z6714\nC57	Итальянская партия: защита двух коней, атака Лолли	1fpzpkn\nC57	Итальянская партия: защита двух коней, вариант Тракслера	1m9hgq\nC57	Итальянская партия: защита двух коней, вариант Ульвестада	zxumbh y4dt29\nC57	Итальянская партия: защита двух коней, вариант Фрица	10fq6gl\nC57	Итальянская партия: защита двух коней, гамбит Понциани — Стейница	7lycsz\nC57	Итальянская партия: защита двух коней, контратака Тракслера	pitljc 1oc0ojc csp5zf 1uasopc\nC58	Итальянская партия: защита двух коней	1qbzbzu 12s58f8 jg6hwk\nC58	Итальянская партия: защита двух коней, вариант Блэкберна	zybsni\nC58	Итальянская партия: защита двух коней, вариант Мароци	isk89j\nC58	Итальянская партия: защита двух коней, защита Полерио	yvbb83 1wmwmq2 m6px9s\nC58	Итальянская партия: защита двух коней, защита Полерио, вариант Боголюбова	pjega2\nC58	Итальянская партия: защита двух коней, защита Полерио, вариант Кизерицкого	17jhdiu\nC59	Итальянская партия: защита двух коней	s9ap4m\nC59	Итальянская партия: защита двух коней, вариант Стейница	1hquti0\nC59	Итальянская партия: защита двух коней, защита Полерио	bzsj2n\nC59	Итальянская партия: защита двух коней, защита Полерио, вариант Геринга	9aywa3\nC60	Испанская партия	10ke1c5 1pe9tt6 t5gsb0 rgzu6 1ilaeu2 1xjjz7k tpk2ek u5sy5e 81v3sj mop9zo\nC60	Испанская партия: вариант отступления	7yhupk\nC60	Испанская партия: гамбит Брентано	gerv2k\nC60	Испанская партия: защита Алапина	10hqhnw\nC60	Испанская партия: защита Алапина, гамбит Алапина	1uuntqk\nC60	Испанская партия: защита Коцио	1xmcgye\nC60	Испанская партия: защита Коцио, вариант Паульсена	oq1mcy\nC60	Испанская партия: защита Коцио, гамбит Тартаковера	16brhpy\nC60	Испанская партия: защита с фианкетто	1mth5so 177xftq\nC61	Испанская партия: вариант Бёрда	153fbe8\nC61	Испанская партия: вариант Бёрда, вариант Паульсена	7c8p08\nC62	Испанская партия: защита Стейница	cf76w6 1pnjqvb 4710dk 1aerxfj\nC62	Испанская партия: защита Стейница, атака Нимцовича	1ob61z6\nC63	Испанская партия: защита Шлимана	sn2i6c 39mqll 1965prk nutaj7 1rpr3j1\nC63	Испанская партия: защита Шлимана, вариант Тартаковера	yjp3y4\nC63	Испанская партия: защита Шлимана, защита Костича	13jkdvg\nC63	Испанская партия: защита Шлимана, классический вариант	1fnwe8f\nC63	Испанская партия: защита Шлимана, разменный вариант	5ksfc4\nC64	Испанская партия: классическая защита	1qs98ej 1qymcr2\nC64	Испанская партия: классическая защита, вариант Зайцева	1rxvbcz\nC64	Испанская партия: классический вариант	vzpcda 18fmqg8 cqtp5n\nC64	Испанская партия: классический вариант, вариант Харузека	1oipuei\nC64	Испанская партия: классический вариант, гамбит Корделя	3kvizi\nC64	Испанская партия: классический вариант, современная главная линия	skrqfa\nC64	Испанская партия: классический вариант, центральный вариант	1kxivrz\nC65	Испанская партия	1pi8wso\nC65	Испанская партия: берлинская защита	1jxshy0 dck64d atvv36 184vyd6 1gzozde\nC65	Испанская партия: берлинская защита, антиберлинский вариант	8xyuz7 ksviqh x2utk1 acc7ns\nC65	Испанская партия: берлинская защита, антиберлинский вариант, вариант Андерсена	1b3okiu\nC65	Испанская партия: берлинская защита, антиберлинский вариант, вариант Дураса	1p7w9tf\nC65	Испанская партия: классический вариант, гамбит Цукерторта	1ciejdj\nC66	Испанская партия	1n6f5so\nC66	Испанская партия: берлинская защита	wyviyb 26nhba 1je9cdv 1hmvo4o\nC66	Испанская партия: берлинская защита, вариант «Ёж»	vau10u\nC66	Испанская партия: берлинская защита, ловушка Тарраша	10y1v7v\nC67	Испанская партия: берлинская защита	16nktr3 1s3zspt 1jgfh25\nC67	Испанская партия: берлинская защита, атака Винавера	1731cnb\nC67	Испанская партия: берлинская защита, бразильский вариант	fzxr4l o1zxf1\nC67	Испанская партия: берлинская защита, вариант Корделя	1fhzzyo\nC67	Испанская партия: берлинская защита, вариант Л’Эрме	z35lgf 1fd4psr 12yrxre\nC67	Испанская партия: берлинская защита, вариант Пильсбери	1z5a5v\nC67	Испанская партия: берлинская защита, вариант Розенталя	phtdmf\nC67	Испанская партия: берлинская защита, вариант Трифуновича	eif6ov\nC67	Испанская партия: берлинская защита, вариант Цукерторта	1hhvldh\nC67	Испанская партия: открытая берлинская защита, вариант Л’Эрме	1kzl2dj\nC67	Испанская партия: открытая берлинская защита, вариант Шоуолтера	55rw42\nC68	Испанская партия	6kgpy2\nC68	Испанская партия: разменный вариант	1tug16q\nC68	Испанская партия: разменный вариант, вариант Алехина	1cfg3eq\nC68	Испанская партия: разменный вариант, вариант Кереса	113rr3x\nC68	Испанская партия: разменный вариант, вариант Лутикова	1b9hejy\nC68	Испанская партия: разменный вариант, вариант Романовского	1avk6i7\nC69	Испанская партия: разменный вариант	1424b2w\nC69	Испанская партия: разменный вариант, вариант Бронштейна	qjdi9m\nC69	Испанская партия: разменный вариант, вариант Глигорича	v54jb2\nC69	Испанская партия: разменный вариант, гамбит Алапина	1vpjetm\nC69	Испанская партия: разменный вариант, основное продолжение	1yu3vx\nC70	Испанская партия	3rhu82\nC70	Испанская партия: защита Морфи	negcpw 1q9nkm0 12wei24 bpbco 1cocjom 1bpokto 1ys2huo\nC70	Испанская партия: защита Морфи, вариант Каро	swt7ng\nC70	Испанская партия: защита Морфи, защита Коцио	1xst9es\nC70	Испанская партия: защита Морфи, норвежский вариант	19jw0yo 17gmelg\nC71	Испанская партия: защита Морфи, улучшенная защита Стейница	11b4hhk 19f7sot kwfmd7\nC71	Испанская партия: ловушка «Ноев ковчег»	kzyg6u\nC72	Испанская партия: закрытый вариант	z30uh5\nC72	Испанская партия: защита Морфи, улучшенная защита Стейница	66gnql\nC73	Испанская партия: защита Морфи, улучшенная защита Стейница	14dk36h lreglk\nC74	Испанская партия: защита Морфи, улучшенная защита Стейница	4ztl3t l191qp qb2cjg\nC75	Испанская партия: защита Морфи, улучшенная защита Стейница	zagziq 1b8kcc8\nC76	Испанская партия: защита Морфи, улучшенная защита Стейница, вариант с фианкетто	14vwxmm\nC77	Испанская партия: атака Вормальда, вариант Грюнфельда	187zw1w\nC77	Испанская партия: защита Морфи	nf0mr4 148cl1d 1lm3liz\nC77	Испанская партия: защита Морфи, атака Вормальда	1vsg8m1\nC77	Испанская партия: защита Морфи, вариант Андерсена	e1g2wr\nC77	Испанская партия: защита Морфи, вариант Дураса	tadml7\nC77	Испанская партия: защита Морфи, вариант Тарраша	rebuv9\nC78	Испанская партия	m7behc 1qhl3q4\nC78	Испанская партия: вариант Рабиновича	1dkf8cd\nC78	Испанская партия: защита Морфи	o6oout d0f11m 1ew7bm4 s82jna 1kjt2j2\nC78	Испанская партия: защита Морфи, фланговая атака	6dtccx\nC79	Испанская партия: защита Морфи	12bwhfw ntlt2d\nC79	Испанская партия: улучшенная защита Стейница, вариант Болеславского	19e502d\nC79	Испанская партия: улучшенная защита Стейница, вариант Липницкого	qpohz8\nC80	Испанская партия: защита Морфи, вариант Тартаковера	6gx99g\nC80	Испанская партия: открытый вариант	sl4pzv 7arbok 1rdhafw cl9xoz 1387kqp ujeooa 1czf5l2 t26ibw e60ocv\nC80	Испанская партия: открытый вариант, вариант Бергера	2kxdn1\nC80	Испанская партия: открытый вариант, вариант Бернштейна	1hcxkup 13xi4tv\nC80	Испанская партия: открытый вариант, вариант Рихтера	1s876ce\nC80	Испанская партия: открытый вариант, вариант Цукерторта	wt21f8\nC80	Испанская партия: открытый вариант, гамбит Карпова	d4er55\nC80	Испанская партия: открытый вариант, главная линия	dlbej4\nC80	Испанская партия: открытый вариант, защита Шлехтера	1hfasus\nC81	Испанская партия: открытый вариант	172hw5f hcwo33 ttud8b\nC82	Испанская партия: открытый вариант	1nhcgyl 1y8ngnu 16tm02d s7gequ\nC82	Испанская партия: открытый вариант, берлинский вариант	1fsmvf8\nC82	Испанская партия: открытый вариант, итальянский вариант	z3uwuy\nC82	Испанская партия: открытый вариант, петербургский вариант	cbsxup\nC83	Испанская партия: открытый вариант	y2r02e 1ypkq6g\nC83	Испанская партия: открытый вариант, классическая защита	1u7liou 1hdn03k\nC83	Испанская партия: открытый вариант, классическая защита, главная линия	cr03w5\nC83	Испанская партия: открытый вариант, ловушка Тарраша	qewbqf\nC84	Испанская партия: закрытый вариант	1ihk6qk vg7d4k 1em8m2v\nC84	Испанская партия: закрытый вариант, атака Морфи	nn3bq5\nC84	Испанская партия: закрытый вариант, центральная атака	1aavrhj ji3a0g\nC85	Испанская партия: закрытый вариант	pr8sca\nC86	Испанская партия: закрытый вариант, атака Уоррала	1tnjg1 ddu1r1 15v6ueo nf3q60\nC87	Испанская партия: закрытый вариант, вариант Авербаха	7tetmo\nC88	Испанская партия: закрытый вариант	1kkbkhb gfj0ov ss9ol0 nxqgjv 1rcqcet 1mrd3t8\nC88	Испанская партия: закрытый вариант, вариант Леонгардта	x4ps4e\nC88	Испанская партия: закрытый вариант, гамбит Алехина	ncrcmw\nC88	Испанская партия: ловушка «Ноев ковчег»	1an1v8a\nC89	Испанская партия: контратака Маршалла	1j9fq5p zo16o5 64rzq0 692ftj\nC89	Испанская партия: контратака Маршалла, вариант Штейнера	w5002k\nC89	Испанская партия: контратака Маршалла, главная линия	15z6w63\nC89	Испанская партия: контратака Маршалла, главная линия, вариант Спасского	y7etbo\nC89	Испанская партия: контратака Маршалла, современная главная линия	17bpxdq\nC89	Испанская партия: контратака Маршалла, современный вариант	qk65du\nC90	Испанская партия: закрытый вариант	adoe6f gfw638 v5nyea\nC90	Испанская партия: закрытый вариант, вариант Лутикова	1dswz0m\nC91	Испанская партия: закрытый вариант, вариант Боголюбова	xisxep\nC91	Испанская партия: закрытый вариант, вариант Йейтса	40jkjy\nC91	Испанская партия: закрытый вариант, вариант Йейтса, атака Шорта	sjud02\nC92	Испанская партия: закрытый вариант	7obowy tfzelp\nC92	Испанская партия: закрытый вариант, вариант Карпова	14d2fq3\nC92	Испанская партия: закрытый вариант, вариант Холмова	16b2p1h\nC92	Испанская партия: закрытый вариант, система Зайцева	19jrwv3\nC92	Испанская партия: закрытый вариант, система Флора	1s5pdn9\nC93	Испанская партия: закрытый вариант, защита Смыслова	19oflqh\nC94	Испанская партия: закрытый вариант, защита Брейера	ow77m5\nC94	Испанская партия: закрытый вариант, защита Брейера, спокойный вариант	15ecjf4\nC95	Испанская партия: закрытый вариант	1ditsfe\nC95	Испанская партия: закрытый вариант, защита Брейера	11nv07r 1drl4oy n6qpqd\nC96	Испанская партия: закрытый вариант	97veur\nC96	Испанская партия: закрытый вариант, защита Кереса	xf9xm9\nC96	Испанская партия: закрытый вариант, защита Россолимо	ippyld\nC96	Испанская партия: закрытый вариант, защита Чигорина	1qm2pt8 1x2dtv5 1xmli0d\nC97	Испанская партия: закрытый вариант	1f1h6sd\nC97	Испанская партия: закрытый вариант, защита Чигорина	or384f 5d4983\nC98	Испанская партия: закрытый вариант, защита Чигорина	7nbij5 qvyc09\nC99	Испанская партия: закрытый вариант, защита Чигорина, система Панова	1s4paya\nD00	Атака амазонки	f9eg2b\nD00	Гамбит Блэкмара — Димера	1s58u0j 193d94n 1i9pdu8 iqnx7e 1x7zpdb 1rs36dq ppyulh 1wzuf5j m4nv2q 1de5b4k 2j0ak\nD00	Гамбит Блэкмара — Димера: атака Фрица	zex8rg\nD00	Гамбит Блэкмара — Димера: контргамбит Лембергера	1xmxjr5 nuj718 gum0k 14vyq5g\nD00	Гамбит Блэкмара — Димера: контргамбит Лембергера, гамбит Ланге	k86y1d\nD00	Гамбит Блэкмара — Димера: контргамбит Лембергера, эндшпильный вариант	1opwf7v\nD00	Дебют ферзевых пешек	1fbklva msrrj7 14iamo0 nh25i5 k02ejz nkai1l ejqhb5\nD00	Дебют ферзевых пешек: атака Левитского	j8pdqr 1obd7n4\nD00	Дебют ферзевых пешек: вариант Чигорина	1fju84p atiodk 1px16o2 t3xcby 1u82shm 5ie5ti eedog2\nD00	Дебют ферзевых пешек: вариант Чигорина, защита с фианкетто	t30bty\nD00	Дебют ферзевых пешек: ускоренная лондонская система	12xjyvr 1951k3a\nD00	Дебют ферзевых пешек: ускоренная лондонская система, контргамбит Стейница	fx33kw k9bxkh 17swraf\nD00	Отказанный гамбит Блэкмара — Димера	1gj4ngd 1tozntx 1yvzred lxjxnh vdf4hb rudo65 yyahv3 1i7u97\nD00	Отказанный гамбит Блэкмара — Димера: защита О’Келли	78p0yr\nD00	Принятый гамбит Блэкмара — Димера	54q00u 1yrr87 19zw0z5 nov84x 3w1wmv 5qnx93 nmg4br 1khodos z26koz xeqcf9\nD00	Принятый гамбит Блэкмара — Димера: защита Боголюбова	6wvslf 1oj81aj 1thx4bc j7metj\nD00	Принятый гамбит Блэкмара — Димера: защита Боголюбова, атака Нимцовича	1pn2pa6\nD00	Принятый гамбит Блэкмара — Димера: защита Тейхмана	wzj2vf 9z1cj6 wbdlmm\nD00	Принятый гамбит Блэкмара — Димера: защита Тейхмана, классический вариант	1klrn9g\nD00	Принятый гамбит Блэкмара — Димера: защита Эйве	1haak69 qcn1zg\nD00	Принятый гамбит Блэкмара — Димера: защита Эйве, гамбит Зильберминца	ayxreh\nD01	Дебют Вересова	11d2fb3 1qg6d4k 188mmci swd85e znzo4x 1kcybou\nD01	Дебют Вересова: вариант Вересова	1yx0nuy\nD01	Дебют Вересова: вариант Рихтера	1vchm6r\nD01	Система Раппорта — Джобавы	z9wpxf 1f67wxe ttfo3c 10tq6i1\nD02	Дебют ферзевых пешек	3k3khg 177qfpm\nD02	Дебют ферзевых пешек: атака Левитского, вариант Эйве, современное продолжение	161xl6s\nD02	Дебют ферзевых пешек: вариант Краузе	4pd74\nD02	Дебют ферзевых пешек: вариант Цукерторта	84emhj\nD02	Дебют ферзевых пешек: вариант Чигорина	1od2n1q\nD02	Дебют ферзевых пешек: контргамбит Зильберминца	sehriw\nD02	Дебют ферзевых пешек: лондонская система	102fbu5 14du2zf qlfssh yxk4vn 1hoj4ai 18gpnyb 1mksrpw\nD02	Дебют ферзевых пешек: симметричный вариант	u86kf0 1jw3oj7 15xlfou 1d09aak\nD02	Лондонская система: вариант отравленной пешки	6jdv0n\nD02	Отказанный ферзевый гамбит: балтийская защита	1gj5rws\nD03	Дебют ферзевых пешек: атака Торре	1k3vu29 bgt6vr 1jxk8un 18t8f3c 1qhpful g40kni m44u5o ftgm5y 517xnp 1oyz13j js3a4p 1790csk\nD03	Дебют ферзевых пешек: атака Торре, вариант Грюнфельда	1h9r7f2 1cznvkh\nD04	Дебют ферзевых пешек: система Колле	t4fn8j mjh400 11mz1gs\nD05	Дебют Рубинштейна	1iopubv lotdls 1xc457h 1pok2ig\nD05	Дебют Рубинштейна: защита Боголюбова	1jgo6q3\nD05	Дебют Рубинштейна: классическая защита	fhgunf\nD05	Дебют ферзевых пешек: вариант Цукерторта	1seeju9\nD05	Дебют ферзевых пешек: система Колле	geiipu 1q54est 1lsrjmt zyq4mc n5ml21 1o5i16f whp31n 1elgh2r\nD06	Отказанный ферзевый гамбит	b5isp8 uwqp1h 1e7ote7\nD06	Отказанный ферзевый гамбит: австрийская атака, контргамбит Сальвио	cm14od\nD06	Отказанный ферзевый гамбит: балтийская защита	1vcemg4 fwdcuy 1nzmmgy 1lod2m1 1kmtsyj\nD06	Отказанный ферзевый гамбит: гамбит Зильберминца	dnliv0\nD06	Отказанный ферзевый гамбит: защита Маршалла	kvmvkw yq4sap\nD06	Ферзевый гамбит	16pi7jv\nD07	Отказанный ферзевый гамбит: защита Чигорина	1bueepm 1uqyx37 hzf9pt 13qos8y 1nwasih psumqo 17l7dth\nD07	Отказанный ферзевый гамбит: защита Чигорина, вариант Яновского	1qi0l4w\nD07	Отказанный ферзевый гамбит: защита Чигорина, гамбит Тартаковера	12g02rm\nD07	Отказанный ферзевый гамбит: защита Чигорина, главная линия	9zu7ie\nD07	Отказанный ферзевый гамбит: защита Чигорина, главная линия, вариант Алехина	m2xx9z\nD07	Отказанный ферзевый гамбит: защита Чигорина, разменный вариант	nq5w0e 1qi8dra\nD08	Отказанный ферзевый гамбит: контргамбит Альбина	84noow 1xfo7sh mmdqqq\nD08	Отказанный ферзевый гамбит: контргамбит Альбина, вариант Балога	tzb3sj\nD08	Отказанный ферзевый гамбит: контргамбит Альбина, вариант Спасского	1m70eyj\nD08	Отказанный ферзевый гамбит: контргамбит Альбина, вариант Яновского	14u3m13\nD08	Отказанный ферзевый гамбит: контргамбит Альбина, защита Тартаковера	ahm6zn\nD08	Отказанный ферзевый гамбит: контргамбит Альбина, ловушка Ласкера	ffdouo\nD08	Отказанный ферзевый гамбит: контргамбит Альбина, современное продолжение	9jjoyw\nD09	Отказанный ферзевый гамбит: контргамбит Альбина, вариант с фианкетто	1akikrc k19s7j 99yebz j2i919\nD10	Славянская защита	jm36mu 18hgwvj 1058jod tqottd 12cwgl8\nD10	Славянская защита: контргамбит Винавера	oilcz4 1kww5mx\nD10	Славянская защита: разменный вариант	9atg7q 1093obv\nD11	Славянская защита	1qu3j2z\nD11	Славянская защита: вариант Брейера	15gg6vp\nD11	Славянская защита: современное продолжение	qhxmdp u0fo1 1a0z4tt 1sv83f7\nD11	Славянская защита: спокойный вариант	1y37dn3 171712k\nD12	Славянская защита: спокойный вариант	1sdt1vl\nD12	Славянская защита: спокойный вариант, амстердамский вариант	18s79f8\nD12	Славянская защита: спокойный вариант, защита Шаллопа	u9owee 8226kc\nD13	Славянская защита: разменный вариант	7647o\nD13	Славянская защита: разменный вариант, вариант Шаллопа	1e63u0l\nD14	Славянская защита: разменный вариант	1u69tac\nD14	Славянская защита: разменный вариант, вариант Трифуновича	1i10tqo\nD15	Славянская защита	1j5rduk\nD15	Славянская защита: атака двух коней	qqgnrv\nD15	Славянская защита: вариант Алехина	1s7b15g\nD15	Славянская защита: вариант Чебаненко	kcq3ks 1yjq6w0 fxz3xd\nD15	Славянская защита: вариант Шлехтера	1dizb72\nD15	Славянская защита: вариант трёх коней	1fr0nlx\nD15	Славянская защита: гамбит Геллера	1p1edrc 1uf69ai\nD16	Славянская защита	fl6lqt\nD16	Славянская защита: вариант Алапина	42cke6\nD16	Славянская защита: вариант Смыслова	ayqgen\nD16	Славянская защита: вариант Штейнера	jjjy9v\nD17	Славянская защита: чешский вариант	1dnahkz pcboes r0x7dx 11d2myo\nD17	Славянская защита: чешский вариант, атака Краузе	1xt1vpe 1ukzwls\nD17	Славянская защита: чешский вариант, карлсбадский вариант	6tgk8e\nD17	Славянская защита: чешский вариант, карлсбадский вариант, вариант Морозевича	ao1zns\nD18	Славянская защита: чешский вариант, вариант Ласкера	blqloj\nD18	Славянская защита: чешский вариант, классическая система	1f2et2y\nD19	Славянская защита: чешский вариант, голландский вариант	j2bdpf\nD19	Славянская защита: чешский вариант, голландский вариант, вариант Земиша	1m9lu4a\nD19	Славянская защита: чешский вариант, классическая система, главная линия	e8hhj6\nD20	Принятый ферзевый гамбит	1d583j9 15kacmk 1pm0mw1 qhbt0e 1dd8gjp\nD20	Принятый ферзевый гамбит: старый вариант	15s7dw2 vstyfm 1shs2zy 1qqvxi8\nD20	Принятый ферзевый гамбит: старый вариант, гамбит Корчного	1xs1s2u\nD20	Принятый ферзевый гамбит: центральный вариант, вариант Греко	9dxwcl\nD20	Принятый ферзевый гамбит: центральный вариант, защита Мак-Доннелла	1xm48wb kc13ij\nD20	Принятый ферзевый гамбит: центральный вариант, защита Рубинштейна	map7dj 7lri1x\nD20	Принятый ферзевый гамбит: центральный вариант, система Алехина	1j7u671\nD20	Принятый ферзевый гамбит: центральный вариант, современная защита	a3dftj\nD21	Принятый ферзевый гамбит	wr9jqd 1btue3x\nD21	Принятый ферзевый гамбит: вариант Розенталя	egfd6f\nD21	Принятый ферзевый гамбит: защита Алехина	x4faz8\nD21	Принятый ферзевый гамбит: защита Гунсберга	1whyxx3\nD21	Принятый ферзевый гамбит: основное продолжение	2906ry\nD22	Принятый ферзевый гамбит: защита Алехина	djicft v83jzd\nD22	Принятый ферзевый гамбит: защита Алехина, вариант Алаторцева	gr0zat\nD23	Принятый ферзевый гамбит	q84k5x\nD23	Принятый ферзевый гамбит: мангеймский вариант	1e0xq38 j5zr0r woicmx\nD24	Принятый ферзевый гамбит	7zkokk 1dkpdui\nD24	Принятый ферзевый гамбит: вариант Шоуолтера	420b72\nD24	Принятый ферзевый гамбит: защита Боголюбова	fz8j7a\nD24	Принятый ферзевый гамбит: защита Гунсберга	1ara7ef\nD25	Принятый ферзевый гамбит: вариант Смыслова	ixr7n3\nD25	Принятый ферзевый гамбит: вариант Яновского — Ларсена	1nwmzud\nD25	Принятый ферзевый гамбит: защита Винавера	83iinp\nD25	Принятый ферзевый гамбит: основное продолжение	wuc9us\nD26	Принятый ферзевый гамбит: классическая защита	k6cm58 zgzxw1\nD26	Принятый ферзевый гамбит: классическая защита, вариант Стейница	7hkxc\nD26	Принятый ферзевый гамбит: классическая защита, вариант Стейница, разменный вариант	1im061j\nD26	Принятый ферзевый гамбит: классический вариант, вариант Фурмана	zj1bet\nD26	Принятый ферзевый гамбит: основное продолжение	17t9v4u 1u8ocup 1avz3wd hh4tym t00o1r q1pngs\nD27	Принятый ферзевый гамбит: вариант Фурмана	lscr0\nD27	Принятый ферзевый гамбит: классическая защита	1wmwn25\nD27	Принятый ферзевый гамбит: классическая защита, вариант Рубинштейна	1kgtbv b6lyol\nD27	Принятый ферзевый гамбит: классическая защита, главная линия	1oxzwvs h7zhxh 1mlxfhm\nD28	Принятый ферзевый гамбит: классическая защита, система Алехина	rnswlh 1bhcugm\nD28	Принятый ферзевый гамбит: классический вариант, вариант Флора	1lki60m\nD29	Принятый ферзевый гамбит: классическая защита, система Алехина, вариант Смыслова	1htxg82\nD29	Принятый ферзевый гамбит: классическая защита, система Алехина, главная линия	rpvj50 901nv1\nD30	Отказанный ферзевый гамбит	1p2lzei 1xwh2zf qkk2h6\nD30	Отказанный ферзевый гамбит: вариант «каменная стена»	1xmor8g\nD30	Отказанный ферзевый гамбит: вариант Капабланки	ph2r8a 1u0z29r\nD30	Отказанный ферзевый гамбит: вариант Шпильмана	1oyloe2\nD30	Отказанный ферзевый гамбит: венский вариант	1if7wd8\nD30	Отказанный ферзевый гамбит: защита Тарраша	1piig12 rb95s3\nD30	Отказанный ферзевый гамбит: традиционный вариант	1nqvx6v 1n7kz81\nD30	Полуславянская защита: спокойный вариант	1x5ngif 1pmd9us\nD31	Отказанный ферзевый гамбит	1qza24p rcc861 1ns96rv\nD31	Отказанный ферзевый гамбит: вариант Алапина	1q5u59m\nD31	Отказанный ферзевый гамбит: вариант Харузека	edpegi 1an35yg\nD31	Отказанный ферзевый гамбит: вариант Яновского	s4wicc\nD31	Отказанный ферзевый гамбит: вариант ферзевого коня	n2oio3\nD31	Полуславянская защита	1fcwq8e bcm5om 17uo1hx 1c8fnis\nD31	Полуславянская защита: вариант Нотебоома	lelt9p 1x4ckhu 1r53ovg 1o0rsp5\nD31	Полуславянская защита: вариант Нотебоома, вариант Абрахамса	9hpf2x\nD31	Полуславянская защита: гамбит Маршалла	1pnzw0b 1631gkv 1tt3jr1\nD31	Полуславянская защита: гамбит Маршалла, главная линия	j50mc7\nD32	Защита Тарраша	1jvuhw8 bb8qci 1gkty63\nD32	Защита Тарраша: вариант двух коней	1kq1qjr\nD32	Защита Тарраша: гамбит Грюнфельда	1j0tmb4\nD32	Защита Тарраша: гамбит Маршалла	zvzlin\nD32	Защита Тарраша: гамбит Тарраша	cm5w7c\nD32	Защита Тарраша: симметричный вариант	wneyno 1hxfm70\nD32	Отказанный ферзевый гамбит: защита Тарраша	r7wwlu 26r0ni 14hh4x0 mbmlai\nD33	Защита Тарраша	vu03fq d7615g\nD33	Защита Тарраша: пражский вариант	1trd392\nD33	Защита Тарраша: система Рубинштейна	1v7e9on\nD33	Защита Тарраша: шведский вариант	bb10jm 1c5ndbt\nD34	Защита Тарраша: классический вариант	fm713t c6da65 t28of4 sulsln\nD34	Защита Тарраша: классический вариант, вариант Боголюбова	1wvdto9\nD34	Защита Тарраша: классический вариант, вариант Рети	1tuzafe\nD34	Защита Тарраша: классический вариант, вариант Спасского	uyeiv3\nD34	Защита Тарраша: классический вариант, главная линия	kr8lgp\nD34	Защита Тарраша: классический вариант, закрытый вариант	pfdjmr\nD34	Защита Тарраша: классический вариант, карлсбадский вариант	m9o1e6\nD34	Защита Тарраша: классический вариант, эндшпильный вариант	13lahsj\nD34	Защита Тарраша: пражский вариант, главная линия	4z32ac\nD34	Отказанный ферзевый гамбит: защита Тарраша, вариант Штольца	1mqxyi7\nD35	Отказанный ферзевый гамбит	10y8g44\nD35	Отказанный ферзевый гамбит: атака Гаррвица	sneg8r\nD35	Отказанный ферзевый гамбит: разменный вариант	de2yns 1uvf554 1ff5odu 9fiefd spsbyy\nD35	Отказанный ферзевый гамбит: разменный вариант, вариант Земиша	1p74cdz\nD35	Отказанный ферзевый гамбит: разменный вариант, вариант Карлсена	1oihe8g\nD35	Отказанный ферзевый гамбит: разменный вариант, позиционный вариант	4hsl2t 6gfbzk rdat5y 1qgu0dy\nD36	Отказанный ферзевый гамбит: разменный вариант, вариант Решевского	x09iuv 172kzg3 xy8jz9 1x2a0c5 1uwbz6l 1r5kiml 168rme3 1ki7obg byatjl 3wf3wc\nD37	Отказанный ферзевый гамбит	rwahw0 14xtvyz 1hglccn\nD37	Отказанный ферзевый гамбит: атака Гаррвица	19jwxj1 1pkb52q 18ngi02\nD37	Отказанный ферзевый гамбит: атака Гаррвица, главная линия	1jmucyu\nD37	Отказанный ферзевый гамбит: атака Гаррвица, защита двух коней	1i0k4oy 5di4y3\nD37	Отказанный ферзевый гамбит: атака Гаррвица, защита с фианкетто	19iemqi\nD37	Отказанный ферзевый гамбит: атака Гаррвица, ортодоксальная защита	11dasxo\nD37	Отказанный ферзевый гамбит: вариант Майлса	mpuckv\nD37	Отказанный ферзевый гамбит: вариант трёх коней	1miys1 1nh5qrc\nD37	Отказанный ферзевый гамбит: венский вариант, спокойный вариант	8zgleg\nD38	Отказанный ферзевый гамбит	dnskmk\nD38	Отказанный ферзевый гамбит: защита Рагозина	uxg5k\nD38	Отказанный ферзевый гамбит: защита Рагозина, вариант Алехина	bfxbox\nD39	Отказанный ферзевый гамбит: защита Рагозина, венский вариант	1uybp1r\nD40	Отказанный ферзевый гамбит: улучшенная защита Тарраша	1xckcdu nn8cs0 146mdov\nD40	Отказанный ферзевый гамбит: улучшенная защита Тарраша, вариант Левенфиша	19pz6fs\nD40	Отказанный ферзевый гамбит: улучшенная защита Тарраша, вариант Пильсбери	1xc4kld\nD40	Отказанный ферзевый гамбит: улучшенная защита Тарраша, симметричный вариант	1yj243h\nD41	Отказанный ферзевый гамбит: улучшенная защита Тарраша	dopogu xfy3ja thh7p rxqx7x 1v0237u\nD41	Отказанный ферзевый гамбит: улучшенная защита Тарраша, вариант Кмоха	7qkl5\nD41	Отказанный ферзевый гамбит: улучшенная защита Тарраша, вариант Пильсбери	1kzqvjz\nD41	Отказанный ферзевый гамбит: улучшенная защита Тарраша, разменный вариант	1mmvrdb oqtdwv\nD41	Отказанный ферзевый гамбит: улучшенная защита Тарраша, эндшпильный вариант	1ydospy\nD42	Отказанный ферзевый гамбит: улучшенная защита Тарраша, главная линия	cg795x\nD43	Полуславянская защита	hkgeeu 1f5242b\nD43	Полуславянская защита: антимосковский гамбит	1giehyf\nD43	Полуславянская защита: московский вариант	1x58em2\nD44	Полуславянская защита: вариант Ботвинника	v2lzxy vlcnz9 1hlvo9k 1pcfptb\nD44	Полуславянская защита: вариант Ботвинника, вариант Сабо	112aeh\nD44	Полуславянская защита: вариант Ботвинника, система Алаторцева	f3ljmk\nD44	Принятая полуславянская защита	bhx2gx\nD45	Полуславянская защита	z5kxdo 14cjetq\nD45	Полуславянская защита: вариант Штольца	1q6sc2t 1xj6i65 15o3sam 15u3y57 19lzyi5 1p32y7p\nD45	Полуславянская защита: вариант Штольца, центральный вариант	ifyf5n 64f5fw\nD45	Полуславянская защита: главная линия	1et22yd\nD45	Полуславянская защита: основное продолжение	1wgu8wa 1o0wl0u 1jqs8hr\nD45	Полуславянская защита: система Рубинштейна	1uxstp9\nD46	Полуславянская защита	11fws0c\nD46	Полуславянская защита: вариант Боголюбова	1ku26ak\nD46	Полуславянская защита: главная линия	z2mr9p 1wi4zta\nD46	Полуславянская защита: защита Чигорина	1ij7lha z0dypf 1qbrglj 17mfhcf 1a62eyr t6c109 1fbmnru 10hjfeu\nD47	Полуславянская защита	1lqzk9d\nD47	Полуславянская защита: меранский вариант	1t72boc\nD47	Полуславянская защита: меранский вариант, вариант Лундина	uqy220\nD47	Полуславянская защита: меранский вариант, вариант Уэйда	w9faqy 15bsre3\nD47	Полуславянская защита: меранский вариант, вариант Уэйда, вариант Ларсена	1m0hndy\nD48	Полуславянская защита: меранский вариант	1ap0qia 1knfao2 52mru9 c0ggz8 1yycnv5 1pt9tik 1sl5ws7\nD48	Полуславянская защита: меранский вариант, старый вариант	hec6bl\nD49	Полуславянская защита: меранский вариант	48tnil 8qjmba\nD49	Полуславянская защита: меранский вариант, вариант Рабиновича	68mwqi\nD49	Полуславянская защита: меранский вариант, вариант Созина	1b5w7lf 1i6ix1q\nD49	Полуславянская защита: меранский вариант, вариант Штальберга	li4ig0\nD50	Отказанный ферзевый гамбит	enj66y 1eln7ye 15vkpy3 1azwx6b\nD50	Отказанный ферзевый гамбит: современный вариант	1o1eod\nD50	Отказанный ферзевый гамбит: улучшенная защита Тарраша, вариант Краузе	5ndhhx\nD51	Отказанный ферзевый гамбит	1vbs6iu tqj98k\nD51	Отказанный ферзевый гамбит: вариант Алехина	199do09\nD51	Отказанный ферзевый гамбит: вариант Капабланки	1ldwttt\nD51	Отказанный ферзевый гамбит: современный вариант	1tx5fn8 tjz57x 13zue4k\nD52	Отказанный ферзевый гамбит	ap6e99\nD52	Отказанный ферзевый гамбит: кембридж-спрингский вариант	1923sd0 1tz4dhk ei3iql\nD52	Отказанный ферзевый гамбит: кембридж-спрингский вариант, вариант Боголюбова	16thcll\nD52	Отказанный ферзевый гамбит: кембридж-спрингский вариант, вариант Капабланки	1pnjlty\nD52	Отказанный ферзевый гамбит: кембридж-спрингский вариант, вариант Рубинштейна	1l38zj\nD52	Отказанный ферзевый гамбит: кембридж-спрингский вариант, югославский вариант	19nkmri\nD53	Отказанный ферзевый гамбит	18w95hc ru5ftb kwcpy1 1tblqd3 121xhko nv5dmu\nD53	Отказанный ферзевый гамбит: вариант Ульмана	ikoy0c\nD53	Отказанный ферзевый гамбит: защита Ласкера	1jtk7qy\nD53	Отказанный ферзевый гамбит: современный вариант	z8ff8y\nD54	Отказанный ферзевый гамбит	1va17ji\nD55	Отказанный ферзевый гамбит	1h797c4 wh88vq 1f5nsni 5bfhqp\nD55	Отказанный ферзевый гамбит: атака Пильсбери	1frk8nf\nD55	Отказанный ферзевый гамбит: современный вариант	1xt83j\nD56	Отказанный ферзевый гамбит	5ya1r4\nD56	Отказанный ферзевый гамбит: защита Ласкера	nxtffg 4zdq5b\nD56	Отказанный ферзевый гамбит: защита Ласкера, вариант Тейхмана	1n8esz9\nD56	Отказанный ферзевый гамбит: защита Ласкера, русский вариант	ijagx7\nD57	Отказанный ферзевый гамбит: защита Ласкера, вариант Бернштейна	seie90 1ay3xc\nD57	Отказанный ферзевый гамбит: защита Ласкера, главная линия	1x4zxlu\nD58	Отказанный ферзевый гамбит: защита Тартаковера	drn7ze\nD58	Отказанный ферзевый гамбит: защита Тартаковера, разменный вариант	17kmfvo\nD59	Отказанный ферзевый гамбит: защита Тартаковера	1f8ei77 58oo26\nD60	Отказанный ферзевый гамбит: ортодоксальная защита	4fq0ro\nD60	Отказанный ферзевый гамбит: ортодоксальная защита, вариант Ботвинника	98ikyt 4l4ww8\nD60	Отказанный ферзевый гамбит: ортодоксальная защита, вариант Раузера	xtbbpt\nD61	Отказанный ферзевый гамбит: ортодоксальная защита, вариант Рубинштейна	qa48ib 3sm64q 16yius6 rb4h8h 12x2crg fqp8df\nD62	Отказанный ферзевый гамбит: ортодоксальная защита, вариант Рубинштейна, продолжение Флора	15qlagi\nD63	Отказанный ферзевый гамбит: ортодоксальная защита	1qd8vqh\nD63	Отказанный ферзевый гамбит: ортодоксальная защита, вариант Геннебергера	14ewtt 1phm938 1d7kvfp 1qzgz6a\nD63	Отказанный ферзевый гамбит: ортодоксальная защита, вариант Капабланки	qiozw8\nD63	Отказанный ферзевый гамбит: ортодоксальная защита, вариант Пильсбери	18zshq6\nD63	Отказанный ферзевый гамбит: ортодоксальная защита, главная линия	tqu9sg 11mvxf3 14gjp93\nD64	Отказанный ферзевый гамбит: ортодоксальная защита, атака Рубинштейна	105zhki 3ulin4 d9sgtv gwbqh\nD65	Отказанный ферзевый гамбит: ортодоксальная защита, атака Рубинштейна	8dag01 1lees3s\nD66	Отказанный ферзевый гамбит: ортодоксальная защита	1s5j5is 1eilcsu\nD66	Отказанный ферзевый гамбит: ортодоксальная защита, вариант с фианкетто	1rw52v1\nD67	Отказанный ферзевый гамбит: ортодоксальная защита	6yb46d\nD67	Отказанный ферзевый гамбит: ортодоксальная защита, вариант Алехина	12801hs\nD67	Отказанный ферзевый гамбит: ортодоксальная защита, вариант Яновского	1dxg2g\nD67	Отказанный ферзевый гамбит: ортодоксальная защита, главная линия	1doejb0\nD67	Отказанный ферзевый гамбит: ортодоксальная защита, система Капабланки	frrpsx\nD68	Отказанный ферзевый гамбит: ортодоксальная защита, классический вариант	10ft23v 1er9ps 1s9e514\nD69	Отказанный ферзевый гамбит: ортодоксальная защита, классический вариант	1pf86t\nD70	Неогрюнфельд	pxistk 1hohrqo 1eosiq\nD71	Неогрюнфельд: разменный вариант	1xbiwd6 7ap7cj\nD72	Неогрюнфельд	1aapnlr\nD73	Неогрюнфельд	t2wt09\nD74	Неогрюнфельд: отложенный размен	mdq6vq\nD75	Неогрюнфельд: отложенный размен	163kb8m 1equg1v\nD76	Неогрюнфельд: отложенный размен	1fl37bt\nD77	Неогрюнфельд: классический вариант	13s13s4 f31mst\nD77	Неогрюнфельд: классический вариант, современная защита	12fdnbk\nD78	Неогрюнфельд: классический вариант	a1p7et\nD79	Неогрюнфельд	1dnfbux swsoyh fsxwyq 1o23ps1 1jrnw6a 1sezfj3 zsvrd8 cofz8z e8842o 2mgwyr\nD80	Защита Грюнфельда	1khc6oi 10jimzj 7b1sxz\nD80	Защита Грюнфельда: вариант Лундина	dfn79s\nD80	Защита Грюнфельда: вариант Лутикова	5yf8wn pyqsvj\nD80	Защита Грюнфельда: гамбит Зайцева	106j1op\nD81	Защита Грюнфельда: русский вариант	4u5mkb\nD82	Защита Грюнфельда: атака Бринкмана	1buknnp\nD83	Защита Грюнфельда: атака Бринкмана, гамбит Грюнфельда	187boxc\nD83	Защита Грюнфельда: атака Бринкмана, гамбит Грюнфельда, вариант Ботвинника	1oaergs\nD83	Защита Грюнфельда: атака Бринкмана, гамбит Грюнфельда, вариант Капабланки	qe92oc\nD83	Защита Грюнфельда: атака Бринкмана, гамбит Решевского	jkb1qw\nD84	Защита Грюнфельда: атака Бринкмана	4czwmg\nD85	Защита Грюнфельда: разменный вариант	swfghs 4qgmi9 qrxrms ot5xdm 1e3ms1h 1agxzam 1nkdut7\nD86	Защита Грюнфельда: разменный вариант	oz6rmc 1uu8jfm\nD86	Защита Грюнфельда: разменный вариант, вариант Ларсена	1rarsn2 e5bs5l\nD86	Защита Грюнфельда: разменный вариант, классический вариант	gypkej\nD87	Защита Грюнфельда: разменный вариант	yd4frj\nD87	Защита Грюнфельда: разменный вариант, вариант Спасского	l8p0mo\nD88	Защита Грюнфельда: разменный вариант, вариант Спасского	17ew8ps\nD89	Защита Грюнфельда: разменный вариант, вариант Сокольского	137dzcs\nD89	Защита Грюнфельда: разменный вариант, вариант Спасского	5uymvz\nD90	Защита Грюнфельда: вариант Флора	18ea4qz\nD90	Защита Грюнфельда: вариант трёх коней	dr2av 1clypiw\nD91	Защита Грюнфельда: вариант трёх коней, система Петросяна	zemrxn\nD92	Защита Грюнфельда: вариант трёх коней	z563bt\nD93	Защита Грюнфельда: вариант трёх коней, венгерский вариант	34ol3x\nD94	Защита Грюнфельда: вариант Макогонова	5xfefr\nD94	Защита Грюнфельда: вариант Опоченского	4h5kpn\nD94	Защита Грюнфельда: вариант трёх коней	z6zbz7 1pkyipf\nD94	Защита Грюнфельда: защита Смыслова	1g49c7h\nD94	Защита Грюнфельда: защита Флора	ex1mbr\nD95	Защита Грюнфельда: вариант Ботвинника	sm6b9w\nD95	Защита Грюнфельда: вариант Пахмана	1gy81h\nD95	Защита Грюнфельда: вариант трёх коней, венский вариант	ss9s9x\nD96	Защита Грюнфельда: русский вариант	k5k8pd\nD97	Защита Грюнфельда: русский вариант	fr7w11\nD97	Защита Грюнфельда: русский вариант, вариант Бирна	1cptihu\nD97	Защита Грюнфельда: русский вариант, вариант Левенфиша	4idhz2\nD97	Защита Грюнфельда: русский вариант, вариант Принса	19pxffc\nD97	Защита Грюнфельда: русский вариант, вариант Сабо	1vwmoa\nD97	Защита Грюнфельда: русский вариант, венгерский вариант	1h6kc4w\nD98	Защита Грюнфельда: русский вариант, вариант Кереса	18sqr0s\nD98	Защита Грюнфельда: русский вариант, вариант Смыслова	qh3ups\nD99	Защита Грюнфельда: русский вариант, вариант Смыслова	pq0ldr\nD99	Защита Грюнфельда: русский вариант, югославский вариант	1bpykmq\nE00	Индийская защита	axrwgv 1hsqoaz\nE00	Индийская защита: атака Сейравана	1qpt1ej\nE00	Каталонское начало	eu5113 1mqhobw 14t32j6\nE01	Каталонское начало: защита Тарраша	j8vfge\nE01	Каталонское начало: открытая защита	1y530jl\nE02	Каталонское начало: открытая защита	k26v3n\nE03	Каталонское начало: открытая защита	ta5qqd\nE03	Каталонское начало: открытая защита, вариант Алехина	1ot97z7\nE04	Каталонское начало: открытая защита	19fxzqm rj7bxl 1nbe4o9\nE05	Каталонское начало: открытая защита, классическое продолжение	1tnqz4b z6an6g\nE06	Каталонское начало: закрытый вариант	wqyxqt xx0st3 3iu357 102pt7d\nE07	Каталонское начало: закрытый вариант	igzhy5\nE07	Каталонское начало: закрытый вариант, вариант Ботвинника	8s454i\nE08	Каталонское начало: закрытый вариант	tuiozg 1gvb10m 1u0249n uinnts um9fx4 2pk1oa\nE08	Каталонское начало: закрытый вариант, гамбит Спасского	bfj51n\nE09	Каталонское начало: закрытый вариант, вариант Рабиновича	17h3h63\nE09	Каталонское начало: закрытый вариант, вариант Сокольского	1x23r3j\nE09	Каталонское начало: закрытый вариант, главная линия	1sigh72 1kcn1dt ztov02\nE09	Каталонское начало: закрытый вариант, традиционный вариант	1w1ntr\nE10	Индийская защита	1segno5 mgaa54 9kd01y\nE10	Контргамбит Блюменфельда	9dvkvu\nE10	Контргамбит Блюменфельда: вариант Дуза — Хотимирского	14cavhl\nE10	Контргамбит Блюменфельда: вариант Шпильмана	jjp3re\nE10	Принятый контргамбит Блюменфельда	1argbm1\nE11	Защита Боголюбова	11en1h6 157g434 f3db3a js43o3\nE11	Защита Боголюбова: вариант Витолиньша	1jn28k\nE11	Защита Боголюбова: вариант Грюнфельда	1dapi89\nE11	Защита Боголюбова: вариант Нимцовича	sd3kfe\nE11	Защита Боголюбова: вариант Уэйда — Смыслова	1tnu5z0\nE11	Защита Боголюбова: вариант отступления	13mgs0e v07psj 18kf2io h4au5y 1rhx8u2 1mfhvm3 1vx0pya 1r5z4vy el62yw kq9eb oszjsy meygfd\nE11	Защита Боголюбова: разменный вариант	2tui3b\nE12	Новоиндийская защита	w50vjy\nE12	Новоиндийская защита: вариант Каспарова	1yoh13x\nE12	Новоиндийская защита: вариант Каспарова — Петросяна	1n2u4yz wu096 1jtax2x 1ve9chf\nE12	Новоиндийская защита: вариант Каспарова — Петросяна, атака Каспарова	1x3kylj\nE12	Новоиндийская защита: вариант Каспарова — Петросяна, атака Петросяна	1ww06a5\nE12	Новоиндийская защита: вариант Каспарова — Петросяна, атака Романишина	1impn35\nE12	Новоиндийская защита: вариант Каспарова — Петросяна, вариант «Ёж»	et34n0\nE12	Новоиндийская защита: вариант Каспарова — Петросяна, вариант Андерссона	1224kzs\nE12	Новоиндийская защита: вариант Каспарова — Петросяна, главная линия	1lcuqky\nE12	Новоиндийская защита: вариант Каспарова — Петросяна, классический вариант	4l6ng4\nE12	Новоиндийская защита: вариант Каспарова — Петросяна, современный вариант	10z80io\nE12	Новоиндийская защита: вариант Каспарова, атака Ботвинника	68k65a\nE12	Новоиндийская защита: вариант Майлса	hji84p\nE12	Новоиндийская защита: вариант Петросяна	vhc9gf 1cvooom\nE13	Новоиндийская защита: вариант Каспарова	csumws\nE14	Новоиндийская защита	h3frzv 1l63m5i frldhu jwx4xy 152s0qu 151ux66 1r7u2fh 1ktbb9z cdqr6o 1dft24m 1vz1eev o4uqs1 wa9fof 1qmsk6s 1rnspko 1591o42 1aqvlpc\nE14	Новоиндийская защита: вариант Авербаха	qzp6aa\nE14	Новоиндийская защита: система Спасского	1ukmcfb 1vf3b7q 1roma89 8hpi68\nE15	Новоиндийская защита	8req0m\nE15	Новоиндийская защита: вариант с фианкетто	1052pi1 lbef9g rjk1q8 1kydcym 102n5i8\nE15	Новоиндийская защита: вариант с фианкетто, вариант Земиша	qyydty\nE15	Новоиндийская защита: вариант с фианкетто, вариант Нимцовича	1tuixtg 1bja0x5\nE15	Новоиндийская защита: вариант с фианкетто, вариант Нимцовича, атака Нимцовича	153inkv\nE15	Новоиндийская защита: вариант с фианкетто, вариант Нимцовича, спокойное продолжение	11y8gwd\nE15	Новоиндийская защита: вариант с фианкетто, вариант Рубинштейна	1wkxl86\nE16	Новоиндийская защита: вариант Йейтса	1ljz954\nE16	Новоиндийская защита: вариант Капабланки	1klw2gk nnod9m 17tf9z3 1ul9ebv\nE16	Новоиндийская защита: вариант Рюмина	p8vpui 183kxtq 1kaevr1\nE17	Новоиндийская защита	r2dw1l\nE17	Новоиндийская защита: вариант Опоченского	e3ijhz\nE17	Новоиндийская защита: вариант Эйве	9eo1aa\nE17	Новоиндийская защита: вариант с фианкетто, вариант Крамника	oljrb8\nE17	Новоиндийская защита: классический вариант	3kxwop\nE17	Новоиндийская защита: классический вариант, гамбит Полугаевского	8h459n\nE17	Новоиндийская защита: классический вариант, гамбит Тайманова	12vw2xv\nE17	Новоиндийская защита: традиционный вариант	15yr5pg\nE18	Новоиндийская защита: классический вариант	17n7fop\nE18	Новоиндийская защита: классический вариант, традиционный вариант	1612yd2\nE18	Новоиндийская защита: классический вариант, традиционный вариант, продолжение Нимцовича	a9fe39\nE19	Новоиндийская защита: классический вариант, традиционный вариант, главная линия	119mx90\nE20	Защита Нимцовича	1pbctxo 1jvzh11\nE20	Защита Нимцовича: атака Микенаса	fttiav\nE20	Защита Нимцовича: вариант Кмоха	17huav5\nE20	Защита Нимцовича: вариант Романишина	15t4rn9 h0qz81 hlcb1u\nE21	Защита Нимцовича: вариант трёх коней	4lo1ex tlav0q\nE21	Защита Нимцовича: вариант трёх коней, вариант Корчного	8oqarf\nE21	Защита Нимцовича: вариант трёх коней, вариант Эйве	64l32\nE22	Защита Нимцовича: вариант Шпильмана	fucv1\nE23	Защита Нимцовича: вариант Шпильмана, вариант Штальберга	14t084k 1f8a02v\nE23	Защита Нимцовича: вариант Шпильмана, гамбит Романовского	6so8tf\nE23	Защита Нимцовича: вариант Шпильмана, карлсбадский вариант	1tf5wsi\nE24	Защита Нимцовича: вариант Земиша	dtyuv3\nE24	Защита Нимцовича: вариант Земиша, вариант Ботвинника	14i6ilc\nE25	Защита Нимцовича: вариант Земиша	3iyiqq\nE25	Защита Нимцовича: вариант Земиша, вариант Кереса	1i1y2ny\nE25	Защита Нимцовича: вариант Земиша, вариант Романовского	hgwyzr\nE26	Защита Нимцовича: вариант Земиша	bj79tt\nE26	Защита Нимцовича: вариант Земиша, вариант О’Келли	9b7pm\nE27	Защита Нимцовича: вариант Земиша	108vu1m\nE28	Защита Нимцовича: вариант Земиша	n0asfh\nE29	Защита Нимцовича: вариант Земиша	u6ieqa\nE29	Защита Нимцовича: вариант Земиша, вариант Капабланки	sidv1u\nE30	Защита Нимцовича: ленинградский вариант	15dcgpn\nE30	Защита Нимцовича: ленинградский вариант, гамбит Авербаха	rb71ai\nE31	Защита Нимцовича: ленинградский вариант, защита Бенони	191v04a\nE32	Защита Нимцовича: классический вариант	1htwjet 17xy0mq\nE32	Защита Нимцовича: классический вариант, защита Кереса	dlwlm8\nE33	Защита Нимцовича: классический вариант, вариант Милнера — Барри	19i5mq6\nE33	Защита Нимцовича: классический вариант, цюрихский вариант	1jj8asi yynm8l 1gmcywr rhg793\nE34	Защита Нимцовича: классический вариант	f5itxa\nE34	Защита Нимцовича: классический вариант, вариант Ноа	2d9jpo\nE35	Защита Нимцовича: классический вариант, вариант Ноа	vcixwa\nE36	Защита Нимцовича: классический вариант, вариант Ноа	1xuy1jz\nE36	Защита Нимцовича: классический вариант, вариант Ноа, вариант Ботвинника	yymkj8\nE36	Защита Нимцовича: классический вариант, вариант Ноа, главная линия	r541bc\nE36	Защита Нимцовича: классический вариант, гамбит Романишина	46tsle\nE37	Защита Нимцовича: классический вариант, вариант Ноа	1h82io1 6t6yzk\nE37	Защита Нимцовича: классический вариант, современный вариант	9tdhje\nE38	Защита Нимцовича: классический вариант, берлинский вариант	16vobhi jae310\nE38	Защита Нимцовича: классический вариант, берлинский вариант, вариант Штейнера	1ms1wey\nE39	Защита Нимцовича: классический вариант, берлинский вариант	nwrico pzag5f\nE40	Защита Нимцовича: система Рубинштейна	97pczz\nE40	Защита Нимцовича: система Рубинштейна, вариант Тайманова	1kje37w\nE41	Защита Нимцовича: система Рубинштейна	3uy1c8\nE41	Защита Нимцовича: система Рубинштейна, вариант Хюбнера	16wo84e ls0k7b\nE42	Защита Нимцовича: система Рубинштейна, вариант Рубинштейна	12twvuh 1w04z0t\nE42	Защита Нимцовича: система Рубинштейна, вариант Рубинштейна, главная линия	n28q5z\nE43	Защита Нимцовича: петербургский вариант	g8ckm0 2t0ps9 1c7d4a8 3x08ue reums7 n75b8s ppqepq hlbs3 1r7f5mc bixpq1 1n1bac5 1ez74hm\nE44	Защита Нимцовича: петербургский вариант	w2wgh5 1ocpu2e xccap6\nE45	Защита Нимцовича: петербургский вариант, вариант Фишера	1tpenqa\nE46	Защита Нимцовича: вариант Решевского	1becsnp\nE46	Защита Нимцовича: вариант Симагина	1brdbua\nE46	Защита Нимцовича: основное продолжение	e9wdy8\nE47	Защита Нимцовича: основное продолжение	14ua88t\nE48	Защита Нимцовича: защита Рагозина	gm5oxi\nE48	Защита Нимцовича: основное продолжение, классическая защита	1lyhkz0\nE49	Защита Нимцовича: основное продолжение, система Ботвинника	c51seh\nE50	Защита Нимцовича	vbo5al\nE51	Защита Нимцовича: вариант Рагозина	t9yzee\nE51	Защита Нимцовича: основное продолжение	1557j1h\nE51	Защита Нимцовича: основное продолжение, вариант Рагозина	1m3edvo 1shkqmc jhhiph\nE52	Защита Нимцовича: основное продолжение, защита Шлехтера	hy9b9y idxnjr\nE53	Защита Нимцовича: основное продолжение, система Глигорича	1em5cfg 4bqhmv\nE53	Защита Нимцовича: основное продолжение, система Глигорича, вариант Кереса	1wyre2b\nE54	Защита Нимцовича: основное продолжение, система Глигорича, вариант Смыслова	1ewd65l\nE54	Защита Нимцовича: основное продолжение, система Глигорича, разменный вариант	1v6bt2w avxexc\nE55	Защита Нимцовича: основное продолжение, система Глигорича, вариант Бронштейна	sci1cx\nE56	Защита Нимцовича: основное продолжение, система Глигорича, защита Бернштейна	p83aah\nE57	Защита Нимцовича: основное продолжение, система Глигорича, защита Бернштейна	1hnu08\nE58	Защита Нимцовича: основное продолжение, защита Бернштейна	hhyt16\nE59	Защита Нимцовича: основное продолжение, защита Бернштейна	cukmm8 1a8w33y\nE60	Дебют ферзевых пешек	unkkt5\nE60	Защита Грюнфельда	1684x1k\nE60	Индийская защита	w3uqpa abrnqb 1r8w1kh 3lbigu hgx6fd avkjua\nE60	Староиндийская защита	w58vjt 1ns40we ro2pqu\nE60	Староиндийская защита: вариант с фианкетто	1o2v8dl 1czin17\nE60	Староиндийская защита: основное продолжение, вариант королевского коня	1m09k61\nE61	Староиндийская защита	twi36z 1vo4bor 11nqgl9 loqiis\nE61	Староиндийская защита: вариант Смыслова	4r32sl\nE61	Староиндийская защита: вариант с фианкетто	5ijozd\nE62	Староиндийская защита: вариант с фианкетто	1i5o6kf qw96xz 1bsejap\nE62	Староиндийская защита: вариант с фианкетто, вариант Симагина	1a36qpf\nE62	Староиндийская защита: вариант с фианкетто, защита Ларсена	159h34d\nE62	Староиндийская защита: вариант с фианкетто, карлсбадский вариант	1kai1j8\nE62	Староиндийская защита: вариант с фианкетто, система Ульмана — Сабо	1t8ktif\nE63	Староиндийская защита: вариант с фианкетто, вариант Панно	1hkwqz9 1qdexqz 34l3tr\nE63	Староиндийская защита: вариант с фианкетто, вариант Панно, продолжение Корчного	zfjriu\nE64	Староиндийская защита: вариант с фианкетто	154gcqa t0nx6g 1f1xnsf\nE64	Староиндийская защита: вариант с фианкетто, венгерский вариант	1trrhc3\nE64	Староиндийская защита: вариант с фианкетто, югославский вариант	qpara6\nE65	Староиндийская защита: вариант с фианкетто, югославский вариант	10s53v0 pna1a1\nE66	Староиндийская защита: вариант с фианкетто, югославский вариант	paph70\nE67	Староиндийская защита: вариант с фианкетто	1etg7c1 1o3ik3u\nE68	Староиндийская защита: вариант с фианкетто	11lq405\nE68	Староиндийская защита: вариант с фианкетто, классический вариант	1536zp4\nE69	Староиндийская защита: вариант с фианкетто	c67s1c\nE70	Староиндийская защита	1lelvd7 8j0glf\nE70	Староиндийская защита: основное продолжение	1en7y2h 1t96zxa\nE71	Староиндийская защита: вариант Макогонова	1u615lb\nE71	Староиндийская защита: система Карпова	n7mh63\nE72	Староиндийская защита	mx91yj\nE72	Староиндийская защита: основное продолжение	8s7eql\nE73	Староиндийская защита	veelf3\nE73	Староиндийская защита: вариант Авербаха	k25epn yvgric 1y22wqe 1pxukba\nE73	Староиндийская защита: вариант Авербаха, защита Геллера	jj3obk\nE73	Староиндийская защита: вариант Авербаха, современная защита	bs7hqm 5bxei\nE73	Староиндийская защита: основное продолжение	r1y1l\nE74	Староиндийская защита: вариант Авербаха, защита Бенони	1psffro\nE74	Староиндийская защита: вариант Авербаха, защита Бенони, закрытый вариант	1kgijor\nE74	Староиндийская защита: вариант Авербаха, защита Бенони, разменный вариант	1j61vmo\nE75	Староиндийская защита: вариант Авербаха, главная линия	xcvjfw\nE76	Староиндийская защита: атака четырёх пешек	7fih6z 16x2onl\nE76	Староиндийская защита: атака четырёх пешек, современная защита	1n2mh2s\nE77	Староиндийская защита	1gj4o2t\nE77	Староиндийская защита: атака четырёх пешек	c9ir5x cneg48 1rqmz5f\nE78	Староиндийская защита: атака четырёх пешек	1d8symf\nE79	Староиндийская защита: атака четырёх пешек, разменный вариант	1hpa9w9\nE80	Староиндийская защита: вариант Земиша	1s038y5\nE81	Староиндийская защита: атака Штейнера	6o5h09 oo20u3 13vqgdn 1dmfecs\nE81	Староиндийская защита: вариант Земиша	ubpm7d 1upwbw6 1yokg6s\nE81	Староиндийская защита: вариант Земиша, гамбит Земиша	k6e2mq\nE81	Староиндийская защита: вариант Земиша, защита Бирна	5028jg\nE82	Староиндийская защита: вариант Земиша, двойное фианкетто	fmoyeq\nE83	Староиндийская защита: вариант Земиша	2zk2cw 1puq3uy\nE83	Староиндийская защита: вариант Земиша, защита Йейтса	1cwaoyc\nE84	Староиндийская защита: вариант Земиша	14z9a2q\nE85	Староиндийская защита: вариант Земиша, ортодоксальный вариант	mzbdce\nE86	Староиндийская защита: вариант Земиша	1d2b2rg\nE87	Староиндийская защита: вариант Земиша, закрытый вариант	1v4t0fh\nE87	Староиндийская защита: вариант Земиша, защита Бронштейна	10obfnn\nE87	Староиндийская защита: вариант Земиша, ортодоксальный вариант, вариант Бронштейна	1hu4o4f\nE88	Староиндийская защита: вариант Земиша, закрытый вариант	1gnypnq\nE89	Староиндийская защита: вариант Земиша, закрытый вариант, главная линия	1bd6grt\nE90	Староиндийская защита	reki9p\nE90	Староиндийская защита: вариант Ларсена	oj9s5\nE90	Староиндийская защита: основное продолжение	z1jvkl\nE91	Староиндийская защита	5k4t2u\nE91	Староиндийская защита: ортодоксальный вариант	1pwzkzn\nE92	Староиндийская защита: вариант Петросяна	17ht81r\nE92	Староиндийская защита: вариант Петросяна, защита Штейна	1rqyrrw\nE92	Староиндийская защита: ортодоксальный вариант	x1bkyc\nE92	Староиндийская защита: ортодоксальный вариант, система Глигорича — Тайманова	1njz0cb\nE92	Староиндийская защита: разменный вариант	w5n0aw\nE93	Староиндийская защита: вариант Петросяна	1nonkjo\nE93	Староиндийская защита: вариант Петросяна, защита Кереса	ni34of\nE94	Староиндийская защита: ортодоксальный вариант	12wczju 1livnej z6px5f 1nnhcei 467iu5\nE94	Староиндийская защита: ортодоксальный вариант, защита Глека	gj5rdt\nE95	Староиндийская защита: ортодоксальный вариант	j08wb2\nE96	Староиндийская защита: ортодоксальный вариант	61u88f\nE97	Староиндийская защита: ортодоксальный вариант	e2izxl\nE97	Староиндийская защита: ортодоксальный вариант, атака Корчного	rl9nec\nE97	Староиндийская защита: ортодоксальный вариант, современная система	16i9myq\nE97	Староиндийская защита: ортодоксальный вариант, штыковая атака	13n8p3q mjrvwc 1bt9nie\nE98	Староиндийская защита: ортодоксальный вариант, классическая система	wh1b7w 1o0ssii zd5ejg\nE99	Староиндийская защита: ортодоксальный вариант, классическая система	7ywbzn\nE99	Староиндийская защита: ортодоксальный вариант, классическая система, атака Бенко	4sr0o6\n		1030o4g 103hczq 104lw9n 104ry9j 105ox1s 105xsdz 105xteh 105y06k 1065ez9 10689e0 106f4m3 106p6s 108beqq 108v1nm 109pl6v 109rpae 109syvb 109v5ch 10acm7x 10ad4ph 10as4zb 10atpj5 10c803w 10d2len 10dacl0 10dd5sg 10e0zym 10eha3s 10ej0gy 10f7660 10ftbik 10ig4ep 10irw4y 10j23rr 10li9vc 10nd37s 10nsfrv 10nti3b 10ohq4z 10qa230 10qrwt1 10qwzc0 10r2fyq 10rmeft 10s6kn3 10smq84 10uy7n3 10vemch 10w32aw 10w6k5s 10x2nnj 10xi8up 10ynp43 10z2l0r 10z5u2h 10zo165 110e029 1113n63 1117jsm 111tc8m 1125ihm 1125lhq 112qrga 112tqrs 1139zv6 113jw8l 114jl6y 114oexg 115oiw1 115snwe 11606vg 1164c5f 116w7o1 117amf3 1181kod 11847mk 118wv8l 1199yz5 119ajf 119klu3 119mlla 11a2jm7 11bp40v 11btz6k 11ccs2i 11cdzgj 11co35k 11dra2 11ds80 11duc53 11dx9wq 11f76df 11fcfkl 11g8vb 11gd3yh 11gjsn3 11goahk 11havxv 11i0xa 11i1gja 11jaay 11jnstl 11joojf 11kwj5m 11l1ss8 11m9bv3 11mbix2 11nvcxr 11o6amm 11p52hv 11q3l4s 11sbilc 11sj1ew 11sk1w6 11spx0t 11tdheu 11teju2 11uds51 11v9c8n 11vl25j 11vvv49 11wtoct 11xbyir 11xq2dq 11y0ui9 11y42wo 11ya7cb 11yn7bw 11ypxp9 11yt797 11yvs7 11z0o01 11z0t2c 11zjyj6 1218428 121ozpx 122egip 122w914 12434c6 12442pd 124y218 126v4jl 127gzou 127vu09 12865w1 128elw 129do7a 12cs6xt 12d1mkf 12d4pp7 12dcjsb 12dhrh9 12dotmx 12e4box 12ea007 12eo9vf 12fczb7 12gsiod 12iw3ta 12ix1oj 12kcu9c 12kqq4z 12kzqlk 12lcsx7 12lczzk 12n0gmi 12nc3oe 12of9ie 12pxe8g 12q4v5t 12ra6xt 12rs4y7 12si06v 12t14x4 12u4d5s 12ukjvk 12uspfi 12v7k8t 12v86so 12vn3e5 12vnve4 12vpc53 12xfgfc 12xfvsh 130qzab 1310k4l 1314tnf 132dddc 133258d 133insp 133vy9m 134htwh 1373u5e 1375mu1 1378fn2 139cmd0 13a3e5 13ae46r 13cup7h 13d82sw 13dawzt 13dkl3j 13ete4v 13f1se8 13gnqu6 13h8o15 13hd9qb 13lhs0e 13luj0x 13mn61v 13nbv4a 13nnmdv 13nr7vi 13r6hf2 13r7rb0 13rlfav 13rmby5 13sq0g1 13tf2ew 13tr244 13txxg1 13u0ft4 13umm3z 13uz7om 13vzbnt 13w8qkt 13w9i3h 13wpohy 13wxooi 13xe4a5 13xir9f 13xy993 13ydxde 13ymeo9 13ytxl7 13yw7x1 13z6e9t 140sntk 1428xx3 142w6s1 1438hho 144biux 144fktw 144g9zy 1451zyg 1462mw5 14664r4 147qds2 1487nsa 149zd7e 14aw4f9 14c4xkt 14dniwi 14dyz6l 14fmkif 14glw1f 14grf4c 14gtosz 14hqkj3 14j9crt 14l2jk7 14lac20 14lrahk 14n5wiz 14nt6gj 14ogab5 14olpz5 14oq1ft 14ox8v3 14oy5nv 14p7kwe 14p89je 14q34cm 14r9lj4 14s62vb 14tavcs 14teqgb 14ui9qj 14uqj53 14uxzb7 14v08xt 14v0vb5 14vp7uh 14vtx7i 14wwpu9 14xpjp7 14xrslh 14xs76n 14zuip2 14zv6i9 150di9g 150kfjs 150yxat 1515rwl 1518yyv 151mb8q 151qwrt 152hfbw 152hykz 152j34f 1548o31 15659g7 1565mum 156q8t6 156uvo 156zlus 157l8iz 157sk7q 158hxhr 159l5oi 159wxr4 15ayrh 15d4qdh 15dkveh 15dodek 15eayq9 15eyaya 15f413n 15f4h8w 15fc2fp 15fsn2t 15ft787 15fwmx9 15ge7kk 15gg2aq 15gg6x2 15grf2g 15gs4qt 15h6j23 15hendz 15ie70x 15iu5by 15j69i7 15jd9wm 15jg5nt 15jmyuj 15kabai 15l3y9m 15msx5f 15nufby 15oes8a 15ok7ob 15pwag8 15q6869 15qoggv 15qt7lj 15r67jc 15u3wpq 15vbfsf 15wa87c 15we2ty 15wmvoo 15xhpn7 15xhs5e 15xzl2i 15ymy56 15yyjxh 15zan4u 15zgxnj 160mgxn 160p0fp 161ljn 161tbd3 161vpxj 162fk70 162qpna 162sp8a 163xgoq 165rmnu 1674lvh 167ey1r 169huth 169ofu3 16b74ad 16bqj8z 16d5w4e 16dva9o 16e3n9x 16ekt4c 16fgpmu 16fgw8a 16fnqo3 16gd33l 16gwf21 16hcpy 16hhdzz 16i05c4 16ilrk3 16iq9w3 16j24y9 16jhur5 16jqhlw 16js3c4 16jw7tr 16kj1n6 16l9et3 16lwdjc 16m18pi 16m2xhc 16osln7 16p273 16pfniu 16q6f2l 16qvp9f 16rcb5p 16rxdmt 16sr6vd 16tc8o4 16u2kal 16u34ul 16u9940 16v4e10 16y76nf 16z2pr9 16zq9rf 17226h1 172newi 173g0bk 173re05 173strj 174552r 174fcas 174z9ev 175tn63 1777vfg 177chnf 177cst 177iw1n 177z2nh 179el39 17a6o07 17a9ziv 17cgpe2 17cqwa0 17cz9ko 17dajxw 17dcz5k 17dlhfe 17drqsv 17e1b1w 17gnb5c 17gr668 17hsnm9 17ie2d8 17ivmf4 17j99fk 17je46w 17jeueh 17jfk0h 17jwibs 17khock 17kjmnk 17ko4vf 17l3zya 17l5e5i 17ll8r7 17m71eo 17mrg9z 17mrtma 17mym0w 17o7sl9 17pz90b 17qaye9 17qfwkx 17qxu72 17somzy 17t5v01 17ta3b4 17thcsh 17tq1to 17txo51 17u01bz 17vbh7x 17whta3 17xl0no 17xq6fu 17yyjfc 1806l1w 1807cqj 180omhb 181aenf 182i5fz 182v6os 183hvu4 183iecn 183sxdd 1848uno 185pmt5 185ryzl 185ucdu 186kaxe 186miez 186p5dt 1870pbq 187shok 188snd8 188ufp5 189coqt 18auram 18b5igo 18bvdur 18c49e 18cfxaw 18dj7ha 18fqyqp 18gatjf 18gbif9 18gletj 18i2fvg 18i8ubr 18ibaba 18imu1t 18iw2y4 18j3t6a 18k1v1 18kfozt 18khoz2 18kr6we 18kyilb 18mb5d2 18mjlxg 18mncwy 18n9amc 18nqi2d 18o1veb 18odklk 18os8uz 18osjj5 18qllum 18qwyd3 18r6ser 18sqn7u 18sy1ii 18tulvk 18txn21 18u9lz3 18v45ab 18vd8k2 18w5gyw 18wdeb3 18wn0td 18xz236 18ynng2 192nk2d 192owla 1931rsv 193nse0 1949n15 194ecpp 194ikfe 194k3p7 194nmcz 195c8j2 195j35n 195p4vj 198w890 19ak5xz 19aosbh 19aq18e 19b197p 19bw78x 19bxwwe 19c93ix 19cyg69 19fnra4 19g7tpd 19hoxoz 19hp1se 19ifcxu 19iodr2 19j4esb 19k8qzo 19ksqao 19kuqt6 19lpqm 19m0jwl 19n8knd 19nexcv 19nxbfe 19o6lfw 19o95mm 19ovb4d 19ovtzh 19p61kk 19q32gi 19q5lra 19r4xfm 19rqk5h 19st770 19th5jr 19u9m9q 19umqa2 19uz11w 19vmr4j 19wih74 19xd6j7 19y8dwz 19yqky9 1a0yt9d 1a1kv1l 1a1qabb 1a21jrh 1a23cyt 1a2cusj 1a2ujks 1a3op4o 1a5244s 1a5oja 1a6kb0q 1a6l9qr 1a7x831 1a7xphh 1a8pvfo 1a8ylu0 1a980qu 1a9k8mt 1a9y45k 1aazt6d 1ac1exb 1acimhd 1aco72d 1ad8k8z 1aebpov 1af8yr3 1agfleh 1agvkcs 1ai272j 1aicvic 1aid2dd 1aj4xge 1aklmnk 1akr41j 1al5lu1 1an315l 1ankvvz 1anmr64 1anwfhh 1apacmy 1apsl56 1aq115p 1aq3dlb 1aqye0e 1ar10jm 1ardt8q 1arsvji 1as6x8h 1as70xa 1at6b70 1attekm 1au1g4i 1augiso 1augv37 1auodig 1avhews 1aw3pxh 1axfy72 1axv87s 1ayjpz0 1aymwky 1b09mth 1b0ml42 1b0mxuk 1b11vcm 1b1kp8f 1b1sn8c 1b1tawd 1b2ibls 1b2npke 1b45gta 1b50bm2 1b58uyd 1b653sw 1b80yx 1b8ka8i 1b8t3g2 1b8uyoi 1b9c7z5 1b9e5m9 1b9wcm0 1bagm3v 1bbc5lb 1bceprn 1bcw1ih 1bddi4m 1bea8ma 1bei8bv 1bf81qh 1bfk1ak 1bh7u8z 1bhoy22 1bi5zou 1biszrm 1bitclb 1bjfsy6 1bks9ot 1bkv0zh 1bljr4x 1blmh7m 1bm4unh 1bmixx8 1bmozow 1bmznpt 1bnq7nu 1bnw2wu 1bo7t8c 1boh7if 1bp0kel 1bpax4s 1bsla55 1btvle6 1bv69de 1bw2kxg 1bw6ddg 1bwsgqv 1bx0yk6 1bxlyjb 1bxt5b2 1by299n 1bz1tnd 1bzb8i0 1bzdtfv 1bzg75y 1c01vwj 1c0vacs 1c14t3r 1c1y4fu 1c27tgp 1c2x993 1c3c7nb 1c3f3ht 1c42ro5 1c445l5 1c4h2dg 1c6dk8s 1c6porh 1c7c1f7 1c7tcpv 1c7uiha 1c89qax 1c8dfy0 1c8i3sh 1c8s45h 1c8udac 1c9nmex 1ca5hjp 1cacbkm 1cad48s 1cbx84w 1cbzsl6 1cc1y72 1cck66d 1cdwnmu 1ce8joz 1ce9suo 1ceecpr 1cfjqbm 1cflld3 1cga19q 1cgkqip 1chogoq 1chopjm 1chq1gc 1chu3kz 1cjmcql 1cl8iye 1clyw6z 1cmisox 1cnkc2y 1cnzyzy 1coat40 1coj05h 1cp03z3 1cp1ue7 1cp9h2w 1cpcv1e 1cpfqlr 1cpwte 1cr9c3t 1cslo5e 1csz84f 1ct37m1 1ctzhha 1cuy5i 1cv1r7x 1cv4n17 1cwpxjy 1cx9puz 1cxavx5 1cytusb 1cz8n48 1czdhmj 1d025z9 1d1bkcn 1d1klwe 1d1n464 1d26eex 1d2zl5s 1d31424 1d3b1pt 1d3cny2 1d3zm3m 1d57zab 1d6u1xy 1d7ozs8 1d8luex 1d8md4g 1d9jvzn 1d9kiz3 1d9ttnz 1dbhfx5 1dbpy93 1dbwtwg 1dcmae8 1ddp1w8 1deh08r 1df77uf 1dfew0f 1dgesgf 1dgjzso 1dgnsys 1dgrtm2 1dh3u3t 1dh3xpp 1dhutih 1dikwz1 1diozwv 1diuks5 1djcsgu 1djdhr3 1dllwcf 1dlmw9n 1dmk8mv 1dnfvve 1dnpdbq 1donxj0 1dpc571 1drdd5r 1ds1gqp 1dsrgcc 1dtjplb 1dtkpmj 1dttzf0 1dtyczm 1duo11l 1dv0g7n 1dwdn9r 1dwnp51 1dxaqu8 1dxc4qx 1dxjv7b 1dy1fhs 1dyfnxj 1dzdgu9 1e0ycrc 1e1fnq5 1e1rbrc 1e211ss 1e281xr 1e28qwz 1e3wpa5 1e4lgze 1e4skp4 1e615hw 1e69g3e 1e6pu67 1e75cnu 1e7891d 1e7cuc8 1e7xzfr 1e8b344 1e8t3dy 1e98ufo 1ea7thw 1eavrld 1ebi38e 1ebn4ew 1ec3hga 1ecsafy 1ee6z0m 1ee7q2c 1eg1par 1eggfbf 1eh4iq4 1ehx6j8 1ehx6w0 1ehxa8w 1eilqlu 1ejge28 1ejosow 1ekioni 1eknzvi 1ekvo5y 1el4341 1elil1c 1emgwv0 1enh9x4 1ep8h6v 1epaxyg 1epica4 1epqg4b 1eps9sp 1epyewd 1eq1jb8 1eqfsi3 1es2rt8 1esg61z 1esl0g1 1etvhw3 1eu779w 1eulr8e 1evjjkn 1evzs0l 1ew0mny 1eyyoh8 1ezq7e 1ezyuqq 1ezzc3p 1f07ugt 1f0vatc 1f0zebx 1f1z5wg 1f2b9v 1f2q1v8 1f4kji3 1f4ttuy 1f5y1dl 1f67kwv 1f7k8nj 1f7zfjc 1f88i08 1f8hbhs 1fa59iz 1fblxcz 1fde6vr 1fdk1ee 1fdlixt 1fe4lr8 1fe6rm9 1ff6pam 1ffh8qa 1ffjoil 1ffpqoj 1ffyv79 1fh0xyo 1fh3r0l 1fhdtfs 1fht8ga 1fhz8zv 1fi0q8d 1fiwokc 1fjn8cu 1fjtnro 1fkfxua 1fkhu8m 1fl2lfa 1flcmbu 1flfyzn 1fn5r3p 1fn8ckw 1fpkyfq 1fpx1lh 1fq3yrx 1fqkyuz 1fqrb3f 1frll0z 1frohwq 1fs4iul 1fs6wfe 1ft5gq8 1ftffpa 1fvchpg 1fvmkup 1fwefar 1fwiqc2 1fx8std 1fxkp4d 1fyml2w 1fyw87j 1g0nfs6 1g1b37n 1g24uzj 1g2cf6e 1g2y62a 1g2yj9l 1g3gqj9 1g44chy 1g5auqc 1g5hepf 1g5tcmm 1g5y5dl 1g67031 1g6azx 1g7wz76 1g7xzz4 1g8on16 1g9qrrr 1galjvu 1gb9ncb 1gbchsg 1gcc8nc 1gd450m 1ge1xeu 1gegi2j 1gepnx3 1ggbeae 1ggwxj3 1gh3cej 1gh6nru 1gifzrb 1ginw29 1gis4zv 1gjacql 1gjg3qj 1gjmfv5 1gkf1ja 1glc6yu 1glhtuz 1glokl9 1gn8z80 1gnoas3 1gnt5v8 1go3894 1gogiuc 1gp6kwj 1gpawpt 1gpeks1 1gpkhtf 1gq4fg3 1gqugld 1gr6zwm 1grow80 1gscuy5 1gshxu2 1gtgv5c 1gtm4vb 1gtss2g 1guig1k 1guitot 1guvwiz 1gv3fph 1gvcstn 1gw9fss 1gwdw2b 1gx1n23 1gxf6y4 1gyc673 1gzedta 1gzog1l 1h0gr6s 1h0icok 1h10uky 1h1u2a9 1h5bijx 1h6b46y 1h6m7gy 1h6wlbw 1h73lu1 1h83v62 1h8tac8 1h95xev 1h9aomv 1h9dsyf 1hagn77 1hbak42 1hbg3t8 1hbkbpb 1hbl7dt 1hbzxnw 1hcrxco 1he2t8h 1hexncr 1hfh78b 1hhoi05 1hi4jjk 1hi88fr 1hjl683 1hjuh3s 1hjwmjy 1hjxebu 1hkhhra 1hmf1cp 1ho8uqz 1hoelc6 1hq9zf 1hqqrl3 1hqwp2c 1hs3rze 1hst6kq 1ht4coa 1huetlg 1hvtm07 1hvwixu 1hw05yp 1hwekao 1hwqzlu 1hwrb8q 1hzn5oe 1hzp62j 1hzvx9x 1i1e4as 1i1qtmg 1i33oxl 1i3auih 1i3vwxj 1i4j9jn 1i6j9g1 1i713xb 1i72exw 1i769l1 1i7ix81 1i95ydq 1i9d1jx 1i9e878 1i9p9a2 1iaaikw 1iap8bb 1ib7rz4 1ibq777 1icjo97 1icvwp6 1ida3pp 1idip33 1idxrth 1iepuhf 1iev55u 1iezq47 1if711q 1igbjob 1ige9ze 1igijsp 1ii19hs 1iiixov 1ij61qy 1ijobjk 1ik5j9y 1ik90u0 1ik9wj1 1ikfsyn 1ikg2ns 1iknt45 1ilr7h9 1ilvxj9 1ilxgrl 1imxo80 1in7w1s 1infv6d 1inrtmy 1io4wrw 1iof3fs 1ioimi5 1iox0mn 1iq1p6n 1iq5xxz 1iqwdxh 1iqzypj 1ir12pg 1irrdwq 1isequh 1it4rh7 1itxum2 1iucwj2 1iuqrdd 1iwav6s 1iwzz2d 1iy06jk 1iy4tgo 1iz1jxt 1izawbb 1izuy9s 1j168m8 1j1liaa 1j2ell 1j3ivny 1j49pon 1j51076 1j56q7x 1j5bb35 1j5hakj 1j6u5k3 1j77ws 1j7ra5i 1j87ysl 1j9ehyp 1j9inma 1j9j0gd 1ja6ot3 1ja7c79 1jbaw4x 1jbkkjg 1jbn5ba 1jbnbvm 1jc0sw4 1jcugt0 1jdayk2 1jdsxak 1jdtv9c 1jehhst 1jetm09 1jfbk1c 1jfovny 1jg7tgh 1jgn6re 1jh2b4m 1jh2vur 1jh6f3q 1jhggcb 1jhh3xh 1ji9pw1 1jie8lb 1jj8k00 1jjitkn 1jjmmtm 1jkspls 1jktdhf 1jku7nc 1jlako1 1jle8m3 1jlp29a 1jm094f 1jm9olc 1jnrrd8 1jnvuvt 1jpo5v 1jptbpz 1jpw4wq 1jqo3ez 1jrxzvy 1js8jhq 1jtv2fm 1juzflq 1jx17pf 1jx1xhr 1jxk4l3 1jxwhq4 1k0cxwd 1k0jo0h 1k13a7n 1k1re4q 1k3k4ql 1k3k8sq 1k43zry 1k4bzp8 1k4moi0 1k4olqu 1k4yoc3 1k56ng7 1k5oenj 1k60du6 1k69i0n 1k6u6jo 1k75x3n 1k76u94 1k7s6yh 1k8c6l8 1k8dv14 1k8k1sb 1k8ss4h 1k9bte2 1k9jr4b 1ka33vm 1kagz95 1kb6xgr 1kbsdag 1kbstws 1kbvol2 1kc4m9f 1kdp1xn 1kdr6og 1kdu9e9 1kf8f0 1kfacz1 1kg66dc 1kg993y 1kgw514 1kh41zj 1kh82m7 1khw6o 1ki9689 1kis81j 1kkffi9 1kl1x5r 1kl2e11 1klpwsb 1kltu33 1km558s 1kmnl0l 1knkm2n 1knlnet 1ko7qcx 1kopcl 1kotg8a 1kp0pms 1kqburz 1ks80vw 1kt1clq 1ktrw6w 1ktwkoj 1kurwb1 1kvxfoy 1kwq20e 1kwq8k3 1kxu0bw 1kyjdun 1kywfl6 1l00ulm 1l0qvhl 1l124ed 1l1lpwo 1l1rl69 1l1t5a9 1l28brx 1l4x859 1l5kle5 1l7321b 1l7k6vg 1l7zqlj 1l83z7g 1l8n9oi 1l9o5lz 1l9ptlg 1la3h6w 1latv18 1lb5jto 1lcehfa 1lcgh6t 1lcrow8 1ld8nn2 1ldjgvg 1leiaxw 1lfzrt7 1lgx4mm 1lhr7dl 1li22ed 1livwx5 1lj8exv 1ljmmyl 1ll1f9a 1loth1t 1lp1zn8 1lpg4le 1lq5zat 1lr6ds9 1lrnziw 1ls1djq 1lu1jf8 1luy1em 1lvbi41 1lvgcc3 1lyvgne 1lz7zet 1lz8kgo 1m0jd5a 1m0m3eb 1m0p9hk 1m11d6j 1m16d1p 1m1mk9j 1m2rtnm 1m2s8y2 1m37hml 1m3davl 1m4fhif 1m5461c 1m5togw 1m6mfdi 1m6rgxz 1m714xb 1m806ff 1m89cv2 1m8apl1 1m9d4u6 1ma5mrt 1matl1d 1mbz3k3 1mc0g9z 1mc8x4y 1mcsi39 1md489r 1mdeqt7 1me48st 1mgdmvl 1mk58ai 1mk8nuu 1mkgmiv 1mlm1yb 1mmfatn 1mmqhdp 1mn3cw6 1mo6qnu 1moynmp 1mp9k8j 1mpgtow 1mr099r 1mrnamj 1mrzgmp 1mss3bl 1mss8uf 1mu8qi5 1mud96f 1mxfar7 1mzpsxt 1mzqv1p 1n016qu 1n0kk2v 1n0rggx 1n15qgk 1n1fgo8 1n2rdsw 1n4iueb 1n4q15g 1n633t5 1n6d229 1n6wokr 1n72cfg 1n8n60w 1n8tbca 1n9921l 1n9milm 1n9ydeo 1n9ye1f 1na67pl 1na68n2 1naslpc 1ndx1v3 1ne1g23 1neyoov 1ngf95d 1ngx353 1nh1t39 1nhfsbr 1nhfvhq 1nhzmh9 1nhzyf4 1ni9zcc 1nj11af 1njj2yi 1njull2 1njvcb4 1nllv9t 1nlnk6r 1nlxacj 1nm6j9e 1nm6ncr 1nm8f5f 1nmux2d 1nnd9xw 1no1kp 1nomq1m 1noo3yn 1nqmoo4 1nras8g 1nrblw 1nuesl4 1nw5tvl 1nxdkcd 1nxkaou 1nxz9wi 1nyfhri 1nzektu 1o07xo0 1o0qc3f 1o0rrhg 1o13olj 1o1buvc 1o2jw92 1o303a0 1o33zbw 1o3x8li 1o4ct57 1o4equt 1o4qv8m 1o5d9g3 1o5fwze 1o5r1st 1o608m4 1o6rrna 1o7er28 1o7tco9 1o7xexu 1o8492c 1o8i77r 1o989r 1o9gikc 1o9yf4y 1oab8qg 1ob0gdq 1oc438l 1ocf9d2 1ocj5jt 1od61mc 1oe9bv8 1oekr1g 1og6ybf 1oio3yu 1oj3vey 1ojhsr9 1ol5z55 1olrydu 1olwqwf 1om8iol 1on3iy5 1oncn0l 1ons8bg 1opfagt 1opgfh9 1opomzl 1oq5ibb 1oqgid3 1oqxbp6 1ordoxy 1os4eb4 1ote8p 1otor01 1oty9jf 1ouk11h 1ovmi85 1ovonu3 1owha5f 1owr7on 1oxih8r 1oy9eut 1oyq6as 1oyta0j 1ozeub9 1ozm9ue 1oztipc 1ozvuxi 1ozx13t 1p15do8 1p1c3mb 1p4mrn9 1p5d7qh 1p5i2v4 1p6atwn 1p7q0mo 1p7su13 1p8ag 1p8hi5o 1p8ociz 1p985t2 1p9k4hy 1pbrir2 1pbxols 1pcmmtq 1pdhy21 1pe18oj 1pg2yx8 1pi6kdq 1pj6yax 1pjfoa8 1pkpdxr 1pl1pil 1pmu9p1 1pntb4h 1po2aat 1pq32ce 1pqh09o 1pr5sr8 1prbets 1pt5lpw 1ptbeig 1ptf8ey 1pum765 1puod04 1pusbgm 1pv7o1m 1pvjxjc 1pxysuk 1py8f2e 1pyd5v1 1pz220j 1pzbacl 1pzj0y 1pzveep 1q0lup4 1q0pcgp 1q1pda 1q1vkwh 1q2qca0 1q2z2r1 1q364an 1q381kv 1q393r5 1q4dgbb 1q5cn97 1q5wvs4 1q65iyf 1q6oezi 1q84hmu 1q8ly4k 1q9iosi 1qbk40q 1qcl6uo 1qedcp9 1qessnj 1qf0p3f 1qg5rdh 1qh7t4y 1qimarn 1qj339q 1qjohmc 1qk98f0 1qkxii2 1ql902g 1qmq3kr 1qmwhdd 1qn36wh 1qna6qk 1qoefb1 1qoqd3d 1qozz4q 1qpgaaw 1qpy4h8 1qqovr0 1qree3v 1qrsut3 1qs7d30 1qslnc9 1qss9ab 1qsxqv6 1qtm53n 1qudl4r 1qufb4s 1quyen0 1qv5vb3 1qx8rrg 1qxcaok 1qxt8z3 1qxzeyu 1qy4n9z 1qz5cqn 1qzlf91 1qzp4ii 1r0fb8 1r0u2v1 1r16wt8 1r1eo4a 1r1tfhg 1r2qph7 1r2qyx5 1r3lfri 1r3ohns 1r3wq9d 1r4smb7 1r5wz90 1r6qz46 1r737yx 1r7ok5q 1r8qw50 1r8xfrv 1r90lre 1r95ta0 1r9k75f 1rb7jox 1rbol9t 1rc20nc 1rcb121 1rd8gcu 1re8704 1reebfj 1rehvn3 1retfmo 1rf5gr6 1rf9vjd 1rg28rt 1rgikwq 1rh2it3 1ri8rur 1rig2vh 1rinrtx 1rio5cw 1rje8su 1rjfr66 1rjm3yj 1rjtfm8 1rk84w7 1rna2z3 1rnfiue 1ro3ztp 1rootu1 1rosm3f 1rq8rcp 1rqgm12 1rqixnj 1rr05ge 1rra48b 1rso6ko 1rtwob9 1ruj3mt 1rv1dnd 1rv35k7 1rwja7f 1rwn1b 1rxihbq 1rzgrw9 1s07nq5 1s1cn77 1s1iyl6 1s2awpm 1s366gg 1s3f3o 1s3n3e3 1s40cy4 1s4ispo 1s59oqo 1s5mzm5 1s634x 1s66fez 1s6are1 1s71ak6 1s9s5he 1sah4jt 1sapcrx 1sb1ugb 1sbka97 1se9m18 1sf7s8k 1sf8duq 1sg4rwi 1sg9r1r 1sgdxoc 1sged8e 1sgpgc2 1sha6sx 1sifgny 1siwgsq 1sjjjta 1sk1o3p 1sksa6f 1snjdh5 1snz8o5 1soczr0 1sodx4y 1soobj5 1spoba4 1spww4i 1sqhja2 1sry4r6 1ss5fr7 1ssp4xr 1ssqraq 1su04br 1suapp0 1susj4r 1sv9xwb 1sw3j3p 1swothe 1sxtif3 1sydp42 1syndh2 1szhlu6 1t02fv4 1t0995h 1t0hj8j 1t1og2m 1t1qpe3 1t2h07c 1t2i27j 1t2vd62 1t3vogz 1t3zp71 1t42rm9 1t486d1 1t4oys4 1t5aznu 1t6c5t0 1t7tlko 1t8xg34 1t9igva 1t9lk5l 1t9rzl5 1t9we8v 1t9ztho 1tamaja 1tdflve 1tdxsl4 1te7gch 1tf3alw 1tgqj7j 1tgw6hp 1ti3kas 1timbzw 1tjgwme 1tka30r 1tkxwli 1tl2p19 1tl3kib 1tmtqlz 1tnl5i1 1too20a 1tqmswy 1tsdwyr 1tsts7g 1tsw32r 1tsxiwa 1tte069 1tu70zx 1tuoc7f 1tvjocs 1tvzgri 1twe675 1tws428 1txtetx 1ty0n9w 1tyepl2 1tyhjxd 1tyklm5 1typua2 1tz78su 1tzhe4w 1u0pds0 1u110zz 1u18kqt 1u1uf3w 1u4on8r 1u4ussk 1u54p3p 1u5abrv 1u5swy7 1u6lrkw 1u6z5le 1u7tld6 1u864nf 1u97x8a 1u9e4ji 1u9j5p2 1u9s1jj 1ubpnm3 1ubt57r 1uc7w2h 1ucgiab 1ue231x 1uf40yb 1uh804i 1ui6vm9 1uiy7bx 1uj6v9c 1ujn1kk 1ukxc4s 1um2yr3 1umicvw 1umin1l 1ump8kl 1umqqwh 1umxpwt 1un1lgi 1up1cne 1uqcpwj 1utcvf2 1utvppe 1uuo9pd 1uwkpnu 1uwnx3r 1ux6hps 1uyza3t 1v1g49w 1v1mj2d 1v1yfsr 1v2h5u1 1v2t4fj 1v3ogjc 1v3u0cp 1v4jcl9 1v5oz7u 1v62b64 1v7kq4l 1v8bhdn 1v8xom0 1vch993 1ve4eoh 1vffjmh 1vfsp21 1vgo3m0 1vgtmlr 1vhbi7d 1vhycrr 1vi6kqy 1vilmrz 1vio2ps 1vipu4x 1vjy65n 1vlesmj 1vlkf7i 1vlp1t 1vmd0yl 1vmnhx0 1vmnpi3 1vn6h5l 1vpcmiq 1vph75j 1vpnwif 1vpqocz 1vpwys9 1vqx3un 1vr5s25 1vskwc1 1vt5lov 1vtegaa 1vtisfd 1vun4nf 1vv8kuq 1vvhabp 1vvu8nl 1vw0zsk 1vwy3xn 1vy2ar8 1vy397s 1vy44nu 1vyhflu 1vzd7i 1w08tbn 1w12bg7 1w3zn1b 1w4avnm 1w4ji6l 1w4r7z7 1w4xd1d 1w51aue 1w5lsce 1w654w1 1w6ygmg 1w7hus3 1w91kgp 1w9kbeq 1wa1rs6 1wa32uc 1was7fu 1wcxbu6 1wd5war 1wd92hv 1wdgcss 1wdj0k3 1wekiwx 1wexjq3 1wfyea 1wfzp8h 1wgk8p1 1wh9gjl 1whaoh5 1whvgak 1wjf34j 1wjha8b 1wjlzh0 1wjzzui 1wk6epo 1wlzjtt 1wn3p9s 1wn5lfm 1wnkf8s 1wongew 1wqbppz 1wqytgv 1wr8y68 1wrne4k 1wrqwm1 1wrsqul 1wrssnx 1wssxd1 1wtyx0 1wuxctt 1wv4tx7 1wvr982 1wvvxmt 1wweu8p 1wx5tgv 1wxwfvb 1x02ibj 1x09ehr 1x10rmc 1x1r711 1x21uex 1x3h9yu 1x4eo20 1x6fh6e 1x6k22r 1x6m2z 1x7ce41 1x808oh 1x80psn 1x81p7w 1x98iq2 1xbt2tw 1xcufzh 1xd60j 1xd7wwa 1xdqyq2 1xexo5j 1xfidyg 1xgmhes 1xheyow 1xhijwg 1xihtc1 1xlb74w 1xldlvy 1xmr53h 1xnqwrz 1xog71n 1xonahn 1xor2qz 1xp63gh 1xpzdxh 1xq1wb2 1xrbw07 1xrgygq 1xt68zm 1xtqwcb 1xu5g8j 1xusrm3 1xw9i6x 1xx7e8q 1xyj4nf 1xypyyl 1xyvkuz 1xyvoim 1xzkcux 1y09yss 1y1ocmm 1y2jb1q 1y39f61 1y3awvm 1y6z08m 1y7wgty 1y7znaj 1y937ql 1y9ci9t 1y9iojo 1ya6wsg 1ya7cgl 1yc2g1z 1ydfww 1ye1jk7 1yf0qxu 1yfj4d8 1yfvkh6 1yg3hq3 1yhu5cc 1yil69q 1yimdy 1yit22z 1yjf9v8 1ykv5f7 1ykyyfl 1ylv1zz 1yn46qc 1yn6ims 1ynai5g 1ynsjub 1yo1ix2 1ypzcnl 1yq9bm7 1yrcdwt 1yskf36 1ysqk2e 1ystwz7 1yt0jsv 1yuhg8o 1yviqq9 1yvpos9 1yvz8h0 1ywbgmm 1yx7gxb 1yy1gu1 1yy4pdd 1yykb7r 1yymlma 1yzjswi 1yzn7at 1z5lyl 1zxe6n 201lz0 209497 20lvbm 20q83o 2122hz 219bkd 219li2 22n08g 24ghtw 25dajx 26dsjw 27fbt8 2896wl 2956ie 2966sc 2a2x0e 2b20tw 2c4b3f 2c4pi8 2cuuvv 2e4hz6 2egevt 2ev941 2fawm0 2gu068 2h53mr 2hb76p 2i547w 2i5x99 2ikknb 2iswpt 2j61z6 2jaxpc 2k0cbf 2kjw7a 2lf4yw 2lohrp 2mm706 2mta7b 2oqjce 2pg43t 2qwdsw 2qymgb 2rayib 2rn53h 2s5ctd 2sb70y 2sjvgz 2teho6 2twl8r 2vg0h8 2vrr42 2w18ks 2wh1j0 2wmeu 2wrwye 2wso2s 2wy8d6 2x1g3o 2xsmle 2yric0 30qj2y 30uo58 30vy83 31fy8k 323x2a 33ufot 343jr 34uilj 35cc7i 35ej0u 36tpx6 37m0tv 387zma 38ctul 39d1m8 39owp7 39x4ja 3a59b6 3at4vq 3bvu2g 3cho5s 3cleg0 3d6wy8 3eoth3 3ex33u 3gh2rw 3hbq5o 3j2fjd 3jqnfq 3jtdce 3jtu9p 3k5r9o 3ke8nr 3n3iy4 3n5cza 3n8g4a 3o0grh 3ozjme 3p09e2 3pzj8a 3q6ahh 3qmzl5 3r8r3c 3ryy7z 3sab06 3seb1k 3t0b2b 3tg8fc 3tm6c2 3uvg0k 3v9ffe 3wdtru 3wqg8z 3xj7tt 3xujav 3y6trr 3yj1fk 3yjual 408m9g 42t5en 446738 44hnjk 460pyi 474red 47s6pf 47twvx 48oayq 48uu0n 49imff 49mw2r 49reai 4ai46s 4arl69 4bhr69 4bj0yh 4bkmpc 4c06aq 4c75kx 4cftx 4cyer6 4dgtv8 4ds0y3 4du0dl 4evazx 4ewme8 4gyw8f 4h3i6r 4hi3n5 4i5r26 4ikjex 4jdkv9 4jshcv 4k57jj 4k8l49 4kjekb 4kjwh5 4lhwsa 4nojn5 4qbubs 4qs49m 4se9jl 4sn22m 4uvwrp 4v82s3 4w2jyv 4wm7xr 4wnshp 4xc6yg 4y6zlt 4ydqwl 4yvwxe 5095wt 50dbux 50mqld 50wzay 51dx2g 51ldlc 51tvc6 52xoq 53owsb 53qi06 54ag3w 54aub8 56fn5c 57o2x5 58c0jj 58r9hr 58tqif 58wnpl 59omds 59to6i 5a9pgb 5agy2d 5avpmq 5b6ohy 5daa6s 5dgq45 5ef18j 5ejh3k 5erc8r 5f228t 5f5frf 5fobry 5fupj9 5g57y4 5gi2v2 5gtmf5 5gwil6 5gwvf9 5htho1 5i4rq0 5iagjl 5jgtzm 5jtfb0 5kfkkc 5lniwh 5lsaiu 5mnn7k 5njtxt 5o10ah 5olpum 5p311x 5plcia 5qt4uk 5r2jks 5ra3le 5rqcx3 5rw2kd 5sh4qc 5u0npq 5ukaur 5usayq 5v1ul0 5vfx2c 5vt3bg 5vybhy 5xyyrq 5yfrss 5z42xx 5z7g4q 5z8qat 5zhrgd 5zlymp 623in5 62lqlu 62u1f2 63el0o 65odgi 67dvbh 67kxmm 68mwmt 692crz 69lan0 6cafe 6cav99 6cpmhj 6f928f 6fonf5 6fslj1 6henw2 6hl3m6 6hn21g 6i1go0 6it5c7 6kwc5x 6n2lv0 6nmh64 6o1rb1 6oma 6oqeq0 6p0nyu 6p41ug 6ph9v0 6pnlwp 6px4yv 6q4b84 6qeo6c 6qnvvm 6qqjfl 6qymh5 6russt 6spwpv 6tg6az 6uf6wl 6uiljq 6vr980 6wabih 6wgaed 6wmifd 6xjlw1 6xpknv 6zyhyh 707ikr 71g3pv 733mrt 73i1yb 73nczw 747oda 75ga8u 75x12e 76tnvh 78q76x 78x8rq 78xyc6 78z949 7akp46 7b0vrx 7b6ukt 7b8ymk 7bixt6 7ca884 7cjgjt 7cjtm6 7d417d 7dmm3z 7eo7bh 7epi17 7exrr 7fgnyp 7fiovi 7fq51s 7gc7s3 7gu9xx 7iqoa7 7j2kwi 7jn0ln 7jyjq9 7lg8hf 7lyjq7 7nf05a 7ngmh0 7nka15 7np9at 7qbddc 7r5liv 7rjowp 7t6siu 7u4ikx 7uj1q7 7w3kwv 7wodsh 7wql32 7yy5h8 80ci49 80eouq 8118bg 839upm 83xgco 84l2ol 84yqxt 85p9hu 85ri03 85ruca 86mtmr 874g77 8892m 88gmn6 89wse1 8am2k4 8dr180 8f27jr 8f31tq 8fa7yo 8faufu 8gv50c 8jgoaq 8jiw4e 8jpsej 8k0bxp 8k6anp 8l4py3 8l572t 8nmxez 8nt6wz 8o4cw 8ofuro 8oibx2 8p1uf3 8p628o 8peulm 8prtjs 8qg96m 8r34cb 8rcbx6 8rerpe 8rivth 8rvol7 8s2hbn 8tgk1s 8tydy 8ub16e 8uqdaa 8v1o0a 8vcflc 8x6zdn 8zntwg 90h0ug 90q5b3 91rvtu 928zv 93i5fk 93pa2l 94d7f8 94f2es 94hv3l 95pqx3 96bbr1 96csc9 96hnju 96k3rl 96l274 97n2tv 99ixr7 9a7vuk 9bq6fl 9bqa1g 9bznza 9c826h 9cc6o3 9cgx92 9cmah9 9dpugb 9enf17 9erelz 9ffggv 9g82c7 9h25jw 9i5fif 9ifxlo 9ileb3 9iygd9 9jyy91 9kiki0 9knd37 9kwmqb 9lz313 9m1l8z 9mf5va 9mve02 9ndf5r 9nv4tp 9o4pdb 9pp3pl 9q8dsc 9qdhyp 9qw8jx 9rtjfl 9ruq8p 9rvthj 9v31hm 9vn6mj 9xpdii 9y3nt6 9yff5g 9yk8k7 9z202 9zhn7w a019jy a0rn82 a12ij3 a1qk2f a21ipq a403p6 a4d6sa a4sowr a4ys99 a6hund a6lg60 a6li7d a6zmvm a881o0 a8y7gs a8zghm a9t2zn aafjfe ab8668 abkkfk abm93p abpyep ac2nl6 ad1n70 ad3z2s adg8v9 adnp4m ae9r0p aeiyiy afcucr afxdeu aguwvo ah501a ahp8dm aiipcb ajpi0t akfn2g alipco alksto am3c37 aoikzj aokvrq aol0nn apl69j aplith apltmu aq9oqx aq9sre ar472s ar4mqp as2u27 as6yp7 asc23h asglah asodyj asubxr asudii at983y ax58bs ayoecy ayppr8 b0e17u b0edbq b0qkxc b20ghe b2c282 b2td02 b41r1k b42hh4 b4n508 b4xhz9 b57b7l b5b1vm b6bsaq b6qdz b7jjbe b7ngcc b8waja ba1im8 bbmc5m bbu413 bbv1eh bey34v bfgsge bfv5j3 bg2tdl bh0mqh bh36ik biaciy bifwjb bit9no bizjtu bj66gb bj78ru bk28w3 bka42f bl9tv6 blkpct bmqv1s bmy56d bnbgmp bncoyn bnwaul bo0juw bo5cyv boxbyx bp5g7f bqom4q bqotdi broczm brwmpc bs20pw bthdcg btofae bw43yo bxezp1 byc2b2 byveka byxsyp bzba08 bztttb c0ikqq c0sryq c12v67 c1abqw c1myx3 c30ylq c35q65 c3n2dz c3w8j5 c440kg c4ox9f c4qpe3 c5484u c5d3qx c5ro6i c67jgj c6mkff c6xwu6 c706rt c7tax5 c8voqh c9a89x cacrc4 cbzl9d ccfq88 cciz3x cd893p cd8je2 cdczac cdi53o cevyco cfv3lw cfy8h6 ch5xas ci6ayy ci8xcz cj0p2w ckg7wz clxb77 cn0ls1 cnqz3v cnwjak cp662t cq2a11 cqukn2 cqwc80 cresl8 cs8ff0 ct2o9u ctvadb cty9wu cvb7e3 cvrcho cvt5tc cw04c4 cwduty cx3yya cxzw2e cyi4f1 czj5z7 czwkhl d0b6ex d14kio d2vfrh d3b5vp d3ybp2 d41d2z d4ati1 d4uga0 d5treb d60o4t d6b99r d72wg2 d7nwap d93qku d94rkl d9u4cf dbcqk3 dbunkj de21q5 dgifsl dgzv7m dh9r2h di0po7 dijo1e dj6a9c djkiie dlmm9j dmqm2f dn09br dnvlex dovveb dox7wn dpiop9 dpnrfd dq2tfa dqaz9f dqtnt6 dqvloj dr8av6 dr9e4v dranrh ds7j4 dsx2mt dt1y87 dtpwxk du0cn3 duunzs dv0eex dvs4br dw19jo dw9xmp dwnmx2 dxjkjl dxw3ug dy0k4c dy8w1 dybyj8 dycqwz dz07wd dz905n dzcybn dzj06h e025vo e11e72 e17va6 e1u8bm e28v6p e2dfp3 e3h8ea e3m14o e47ogv e4etn3 e53ckq e56h5i e7tu46 e7znat e93yex e95ws6 e9ee10 e9mla1 e9qyzx eac0lh eb0ogl ebhvmt ebmn9 ec3u15 edqgw9 eflnd efq5b9 egxyej eho6w9 ehosph ei1pco eitmnh ejw9zg ek3eb3 ekdaoy eki1gb el7ark eldjc3 elrmtb em4161 em89wq emxeid en84pl encf6d eob6wv ephxbm epx6o7 er2dbu er3t6g erq5tx esfn8u eshsmb esin67 eui1f0 evjfyj ew995c ewgub3 eypl5e ezran0 f10ggn f1bush f1o0wx f1p80x f1t92f f22ab1 f25jnw f2nvro f32umm f3fe6q f40j00 f4hwqb f4oyd6 f5255b f6fs70 f80a5x f8dx5k f8to5k f9bhh3 f9cl05 f9ezy1 fckjrt fd8kbq fdw5ic fdxtvj fe734p ff313a ff6ipo fgb1ym fh64bj fh7iz8 fhoyq2 fi4i1l fijks3 fisrgi fje3ib fjx3mo fjz30s fjzbur fkrum2 flnaz7 flzyv3 fmrkhn fn8o1 fnb24u fnl6zn fnmbp2 fnt86g fo1uya fo5d68 fodonc fol62m folja7 fomurr foqg2z foqzti fp0np5 fpqxgo fprc9z fq1hdm fr4yfc frekix fsdlnr fswo8t fszaho ftb1be ftybf5 fusxcg fv4634 fw2hd6 fw3lok fwqf0r fxzpdg fy0gvs fy34bk fyqtr9 fza7bj fzyjyw g07zc g0y4wb g1ksrh g1vtvl g204p2 g2dbmu g2en30 g2jetv g3903i g3bl7p g3y8rj g41h2g g431yu g44rzn g5yt1g g61c24 g8egbi g8ofw9 g95gpt g9chcy g9qv0d ga0dxa gahfss gb1jf5 gbp602 gbpnmc gbwwj3 getmhb gfzeft gg9a9c ggp4a9 gig54s gj5x1q gjc85a gjcltb gjv67w gkrngm glqni4 gmyrty gn3270 gn66ry gn9jel gnbbli goezd3 gofcbp gos8mm gql3o2 gqt1kw gqus6s gs7viz gtdjr0 gu9664 gubks1 gut5a4 gvjuuh gw3qlg gw8jla gxbps7 gxl9lo gy9qyb gyak9y h052zo h0rmo6 h1d3sk h1p87b h287n4 h32gn3 h49xu9 h4udoq h58gpo h6274v h85hxv h89ho4 h8jnn0 h8w067 h90o5b h9b0c7 h9qtxu hb0fxh hbtzpo hd50rv he2rrg hed12v hedk0x hei3vy hev5bf heywxo hf6dpk hfwe0x hg4ijn hh27k6 hhe7vq hibdey hikh4d hivn6q hiwc0i hj8fpk hlrx9x hmcxh7 hmf2dd hnh0cw hnmerw hoicbc homrat hota6t hqglk2 hqlkog hr6qxz hrmuf9 hrnsha hrwx31 ht1gbz htwuhe huym9s hw3wh0 hw8nm7 hwxwdz hxhbx7 hyo0kd hyts9o hyxyyk hz74dd hz7596 hznlcc i0uxci i1yu6e i2er1t i2yf2r i38xrw i4vkcn i58hb4 i6ho9j i7wv1n i829hq i8i36l i8ot2u i8whi i9nx5w i9nxjb i9yxyh iaov8x ibmeoe ibzs8t idkthc idnl89 iewpfk ig51n1 igib51 igthu3 ih20gz ihuafb ihyxbg iiggky ikbo8c ikpngr il7qj5 ilbc6h ildo88 illizl ilmoom io9g2p iokq8t iq6fjm iq9hbm iqfc1w iqouqv iqthrm irdv5r issvo4 it71na itaw7w ivudi6 iw6m3r ix65jp izbz32 izqp5g j068at j0enum j0xyld j17mmv j2jj5 j36hlz j39hho j3as3d j3dr3j j444uv j46m2i j50ea6 j54ye j5706q j5aext j5vfbb j697uc j6av93 j6juyc j6rog9 j6xhfq j7xt61 j81knv j89v9r j96mr8 ja2kar jbtyr5 jdidy3 jed1jb jeznyg jfa3m8 jfdjym jfwvau jgup4l jh5q6c jhzqjn ji450c jig1jl jkgsod jkh7yt jkmgao jkv5kv jll3px jlsacc jm1gzw jofcvh jomnqg joshql jovfhn jp4xu3 jpkcx0 jr3pyb jrjsch jskety jt3glr jua0g2 jwlkwt jwqw17 jxfes6 jz17u7 jz2q2j jzcyqd jzin5n k3k0xh k3z0gf k43u3m k4dxpn k4sw37 k4v5mz k5m76c k5uc0r k64o4x k6b1uz k6jajw k7tpng k9jjj2 k9uhlg ka2nwi kaynp1 kbk9jr kbunxz kc6gm1 kcsla2 kdbdx9 ke9j5n kes2du kesodv kf6tx kh0h8o khqt2t ki1bt7 ki6hif kis6fj kj6d7 kjw29a kkh0ew klw7k7 km1gxs ko01r8 ko6ovv kofsqo korlw3 kp28e8 kpch6m kpsgdg kq3nso kqjl9y kr9z27 ks1rq0 kszsdt kt7hx7 ktcedb ktu7pn kw6qei kw9ufs kwj6dc kww65m kxg42w kxw1ov ky2gu1 kzvlla l0als1 l0auwz l0bk4j l0unqg l1945e l1jrrp l1tel5 l1zpmn l2dgzv l2ex9z l42y82 l4pt24 l4tofu l54u92 l7nnfn l83r09 l8gf7w l8uuf4 l8xp0u la3um4 la7mq5 lbakul lbdk11 ld0xf6 lddc6b le1s63 lelj0 leoofo lexutj lf0vyq lg85le lgpsbm lh03rh lh3536 lhex2d li4bqn lid13x lih4wm lilo3r lmbzjo lmf36t lmhy3q lnmiwb lnmuhq lnnpjs lntwn2 lo0wpc lobol loi95n lqfnem lqpx23 lqswut lr8ubj lravlg lrw4o4 lrzr07 ls0eqq ls7ccu lsadyx lsnkre lsugij lt1f10 lt5aq4 ltf5sy ltlu6p ltzr2d lu5sen luu17q lveblf lvnyd4 lvsmrk lw2uz6 lx37f5 lxzdlo lxzo32 ly9eew lzz9bl m0iahl m0suho m180p8 m1cvd5 m1embj m27jxm m2cn6y m31z38 m3ym1i m4h3pq m5bph4 m6c985 m75ity m9kfn9 macskz man3zp maoz6j maxpmp maytbr mb9y60 mcasoq mcovij mdrup9 me56qf me8ez4 measmc meisef mek33j melxu0 mgyqgr mhedzg mi5wkd mimmeo miueog mj5bq9 mkp01u mkyu6j mm8iel mmijxb mo1zcp moz9vp mqivu9 mrgf2l mrlv15 mthr4s mugas9 mvqyfg mwdvl0 mwm6jk mxd6vb mxgymy mxly7o mye93p myiyz1 mylmvw n1zjq6 n20zya n2gwh4 n36yqo n3pplg n40v7c n4qmju n4r4cx n5p6yf n5p8zz n5v02q n7dk06 n7p36h n7qews n8jdj9 n973qu n9sx7r naxal0 nb0xm6 nco75t nd21tb ndd1mg nei25d nfsvb3 ngrybw ni1an1 ni4mcw nim28a nixjec nj77ig njlup9 njq51v nki8h8 nkl94b nkutnw nl74ns nldokw nm066p nn79p3 nnbi0h no0wwt np25s6 npo1un nq7cnr nqessk nriubp nsr0l4 ntvi79 ntw3ot nun94j nvak9p nvempi nvyk0o nw41p6 nwsqmx nwxyvq nwy922 nzxlma o0byfz o0wekr o0xvt6 o0zqt9 o1mgyh o1taz3 o2xtqu o32veh o33kxa o3pv8r o4tuqe o85504 o8rf11 o8s6t4 o8vtc6 obczlq objb4e obsarl ofadgx ofawf0 ofnd1u ofs7b5 ogb1kn ohkknq ohl361 oht3ab ohtsj2 oi2rz0 oin087 oknxho oktao7 ol1ih ol97tz ollksf omqvvy opeb54 oq8k5i orbmna orbxyr ornmfz orxdlo osfsxo ot7527 ou3ltz ouh25l ouu8xo ouw33l ov1zzz owo5m6 owo864 ox779d p0bbce p0pu0s p0xdlj p1be05 p1fhxc p1k7o6 p1rvmp p2cqvp p41g6t p438de p578mr p5eko4 p5ltrn p5rhng p5t83d p5wxjp p6kopp p6vlv1 p7mvdd p7nfjb p8vjj6 p9ers8 p9u554 pa7mkf palm6p paz2lh pc483x pd4sgi pdh0p2 pdx1ss ped02i peqy7t pexrt5 pfa2oa pg95j4 ph6sji phafoy pjp0bs pjtwdz pjxhdf pk2n6u pls1we pmn73l pmqg4m pmzyak pnv7un ppn9ns pqrfkr pqvz9m pqxnn1 pshe04 psoycx pu4bvx putc9t pwqkyz pxdo6f pxytv1 pyzmwb pzuzea q21st8 q2n3jk q2qyg7 q3d4rd q3i027 q3kph1 q3qwgp q47gum q50r8u q59weu q64gy6 q720uf q8zbre q9in8j q9rzwc qajhg8 qaoh4c qbbagc qbiznm qcfjwd qcynrd qczxbj qd6hp9 qee4tj qfcxyo qfo1jc qgoqko qgouo7 qgr13t qh8u9j qhnnrn qi799h qic9du qilnf8 qiuvoo qiy45f qlylu6 qlym2d qmcprj qmwn7k qny5p1 qog199 qriqbs qrvh5 qryci3 qtnf6r qujd2k qvfdwd qvu7lf qvvd2f qw3f2f qw7ct7 qwksyc qwtxom qxnfgo qzd1un qzim77 r03ayo r0ggpb r1gyjf r1s6jz r1tzah r23qkq r2ynq r4bbru r5nvtn r6pzu7 r7ci9 r7i4nc r7vds0 r9avaz r9damz r9rd0g rayn1z rbmxfx rcidp0 reff91 restqg rfu2sq rg9j89 rga3lw rgckfs rir3ej rivjsl rji63u rjibb0 rjkrvs rjzxv rkwdh1 rl0iz0 rl6qij rldgxs rmgvr9 rmtz9m rmuamr rmz08p rn4f9l rnpmlq rnrjaw rori8e rov2e9 rp8k4w rps3z8 rqkh0b rrh4ee rse0kf rt4ujg rt8a07 ru99rg rujaji rw66h7 rwyo93 ry6fy6 s0byfo s0thin s1eprs s1xmia s3nw00 s5nnhq s62jwg s7k5zb s7ntqc s80kn5 s8kr4m s9rzif s9ywne sa1sop sa8xua sawrty sb8qk3 sbcxc sbpmg0 sbt134 sccff4 scm8v sdj7ve sdmxy sdq0dd sdqm06 sdvchk se6ktj sem78a sf9q0y sfv5f2 sg1hf7 sgajxt sgkc84 sh4k7m shkhay sird4q sk4og smip3q smpriz sngyc sq8ljk sqi0ne sqp2g1 ssydep sthl2c sttpmy svnrrx sxi319 szko4q t0iqns t0o6tm t18n5d t1wdxi t4g4xu t4irt3 t4kmob t4nhtn t5f1qz t5vji9 t60h1f t60j5s t6cdvv t6hll9 t6x8k1 t710ok t7g3wr t87mug t98bw6 t9c6hu t9du0c ta5bgf taegtx tcfdwy tcyknd te8t6z tefdj2 tevejw tg9x2m tgf84r thjuc8 thmino ti1mah ti5je tiu6qi tja6f9 tjqz3m tjzp11 tk181b tk22bv tkxn6g tl0y96 tm1q2m tm38j1 tmg079 tmg09 tmqkb9 tni2a9 to0vkm tolcli tptdj4 tptk0m tq17gj tr4p78 trekzo trs7qq ts5owx tsfckz tt17d1 ttj3dx ttjc0a tumuuj tv0h1w txfnjc txxksn ty4agv ty8ofo tyc1fe tywc7t tzep2q tzsjtv tzyuio u07v80 u0asba u0durq u0y325 u217jw u26nwk u2tgh8 u2vwor u2w19e u3pfb8 u46b8o u4alrw u4b5m1 u4gc4g u4tq5v u5dvjc u6gjko u72u99 u7agdc u7etcw u9exzd u9wejx uaf5xd uant6p ub5m5y ubdppc ubqdn8 ubur9z ud7pui udexpc udkod0 udt2il udvcz8 uep4jo ufqb06 ughmlh ugt3m uh0yl8 uh65ni uherin uhw6b0 uiwj4j uixk9w uj4f0t ujfm3y uk6m8q ukiv5o ukk28n umjl7e umqaca unke24 uo17g0 uo7pol up1qd2 up3x3o upn41n uq9573 uqtnpn uqtnrr ur7hj5 usza75 ut5bt8 uu6ht5 uuz1u uvmx8g uvz183 uwlkfm uwzatk ux4y08 ux77ab ux7wjz uxdp6z uxvhld uy1pdd uzcyiv uzsxsk v06con v13rbh v1jn9u v1negw v3miec v3y5fp v52hh v58xn8 v639ml v68d2d v6nilb v7pmvo v7ri9i v8qwfx v8vr0v v9bt8h v9vt1s vafrgv val6ok vb6l9k vbwpti vcqzow vd9krj vdxwkc ve72tq vea8ri vf4zpu vg52so vg6f1e vhl5oy vhnlfr vhp44b vitu64 vj3oul vkmygw vkpk29 vkwzt9 vlf4h7 vmp2no vn1lnc vnees1 voyx1a vpxbm8 vqshbg vqxd2j vremi0 vrfqro vrn3eg vrpto0 vrt1w3 vsdcus vss2pb vszp3r vuiteh vvsnze vwtqid vxy23p vyb9ut vyc954 vzn3rz w0rwfp w0zzu1 w19fxy w23eb2 w2cv8d w4bv59 w4hivk w4s7wv w4uqx4 w6lpx2 w77lpc w7cl7 w7i256 w7iqju w86bzj w8dtdk w99sv8 w9qidv wau97v wb2yvs wbi9o0 wbt9iw wc406r wd3xc6 wdyeyw wdzapn wf0l8i wfmzbe wgvnmb wihtrp wjbhi3 wjftr wjjnoq wkdfl3 wl3wpa wlfuec wlue7u wlyi7l wp0sfp wpcwcn wpvlm3 wpy86w wrqrme ws9857 wsed76 wsl7h3 wt31s6 wuk4yi wvf7b3 wvgnbv wxah9d wxhyfr wydtn3 wz46yi wz912g wzen8y wzwohw wzyu8m x0cp1a x0nt5w x18mqj x1xj8p x3e4ah x3rgxg x4ugcq x4zpqg x5j9qh x6w2yv x6xepf x7kbdu x8mpf9 x8ujmy x98a3w x9mdqm x9oyd0 x9p0r9 x9pzm5 xa2z75 xb1b9d xc7k49 xcwjbf xd8n7u xedbdu xenpeh xer3u3 xex67b xeyci1 xf2mrs xgt3b3 xhdqow xhklvj xhzkz1 xj48fy xj4t5c xjpab3 xm9fow xmg1mk xmrfti xnojd5 xnvshq xqn6i1 xqq980 xrbyns xsehg1 xtg6o2 xtgeuv xtwerf xtwf1g xu8gqx xunep7 xuvhtg xv4k4t xvsq5b xxmy2t xyhkkb xz1eyd y0k2b4 y1mau6 y2iaq1 y2orhe y37s12 y3fhqq y4jx00 y58blq y5j693 y5l0lh y5pz26 y6rf8c y75452 y88tfd y8rf5c y9ih6h y9vxv5 y9xxyv yaqz6i ybasmn ybnen0 ybwd7q ycba0s yd405 yevc7 yfdfbv yfmejf ygxds7 yhpyby yi027u yi3jym yk8grw yk9eei ykqg0b yn1d4u yncquq yoelih yofhmz ypdolo yqlc9j yrc7yf yrjyp7 yrkojl yrrso1 yrx7x9 yrxuc6 ytgrk3 ytqic3 yufoit yvrkm ywkb2e ywot7e yxjh84 yz07t0 yz7qal yzfgra z0dx5y z0q08z z0xztv z1rqow z1szva z1v8fc z2v2aq z34p37 z3ozs1 z3rckn z4015w z44psf z49kd7 z516tk z5caum z5nrtu z60hze z6bvyn z6gr3e z71w9s z7eho7 z85z13 z8ovh7 z9xsw9 zah0i zalp9m zavqcz zck4jj zck6af zdhgri zdq7o3 zf0jc5 zf3p6r zfpxq1 zgahk7 zgrg9j zgul5k zhvqxq zhwvjo zi1c9x zit01j zjg3ps zl1fjq zljmtl zlsy80 zm5j23 zooym8 zpd7cg zpimjd zpir7t zrg227 zrrmcn zsomny zt7r2d zt8dua ztuveb zuge88 zum1ge zv0cxs zvdms3 zvkwmt zvuwg zwxr34 zxe5ya zxh7lw zyh99j zza7h9 zzfwdf zzr9g1\n";
	function positionHash(fen) {
		const key = fen.split(" ", 4).join(" ");
		let hash = 0x811c9dc5;
		for (let i = 0; i < key.length; i += 1) hash = Math.imul(hash ^ key.charCodeAt(i), 16777619);
		return (hash >>> 0).toString(36);
	}
	var positions = null;
	function book() {
		if (positions) return positions;
		positions = new Map();
		for (const row of eco_default.trimEnd().split("\n")) {
			const [eco, nameRu, hashes] = row.split("	");
			const title = eco && nameRu ? {
				eco,
				nameRu
			} : null;
			for (const hash of hashes.split(" ")) positions.set(hash, title);
		}
		return positions;
	}
	function findOpening(game) {
		const opening = {
			bookPlies: 0,
			eco: null,
			nameRu: null
		};
		if (game.initialFen !== "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1") return opening;
		for (const move of game.moves) {
			const title = book().get(positionHash(move.fenAfter));
			if (title === void 0) break;
			opening.bookPlies = move.ply;
			if (title) Object.assign(opening, title);
		}
		return opening;
	}
	var DEFAULT_ELO = 1500;
	var EXPLORER_PLIES = 24;
	var MIN_CHECKED_PROBABILITY = .04;
	var MAX_CHECKED_MOVES = 3;
	var CHECK_DEPTH_REDUCTION = 4;
	var KEY_BADGES = new Set([
		"trilliant",
		"brilliant",
		"great",
		"tricky",
		"mistake",
		"blunder"
	]);
	var lossOf = (view, uci) => view.losses.get(uci) ?? view.unknownLoss;
	function blunderProbability(view) {
		return view.predictions.filter((move) => lossOf(view, move.uci) > 10).reduce((sum, move) => sum + move.probability, 0);
	}
	function expectedHumanAccuracy(view) {
		return view.predictions.reduce((sum, move) => sum + move.probability * moveAccuracy(lossOf(view, move.uci)), 0);
	}
	function playerElo(game, color) {
		const [own, opponent] = color === "w" ? [game.white, game.black] : [game.black, game.white];
		return own.rating ?? opponent.rating ?? DEFAULT_ELO;
	}
	async function analyzePro(game, base, engines, options) {
		const { signal, human, explorer, onProgress } = options;
		const profile = PROFILES[options.profile];
		const fens = [game.initialFen, ...game.moves.map((move) => move.fenAfter)];
		const movesUci = game.moves.map((move) => move.uci);
		const elo = {
			w: playerElo(game, "w"),
			b: playerElo(game, "b")
		};
		const query = (history) => {
			const chess = new Chess(history.at(-1));
			const turn = chess.turn();
			return {
				fens: history,
				legalMoves: chess.moves({ verbose: true }).map(({ lan, san }) => ({
					uci: lan,
					san
				})),
				selfElo: elo[turn],
				oppoElo: elo[turn === "w" ? "b" : "w"]
			};
		};
		const assess = async (engine, path, lines, predictions) => {
			const best = winPctFromScore(lines[0]);
			const losses = new Map();
			for (const line of lines) if (line.pv[0]) losses.set(line.pv[0], winLoss(best, winPctFromScore(line)));
			const unknownLoss = Math.max(0, ...losses.values());
			const view = {
				predictions,
				losses,
				unknownLoss
			};
			if (unknownLoss > 10) return view;
			const searchMoves = predictions.filter((move) => move.probability >= MIN_CHECKED_PROBABILITY && !losses.has(move.uci)).slice(0, MAX_CHECKED_MOVES).map((move) => move.uci);
			if (searchMoves.length === 0) return view;
			const checked = await engine.analyse({
				initialFen: game.initialFen,
				movesUci: path,
				depth: profile.depth - CHECK_DEPTH_REDUCTION,
				movetimeMs: profile.movetimeMs,
				signal,
				searchMoves
			});
			for (const line of checked) losses.set(line.pv[0], Math.max(unknownLoss, winLoss(best, winPctFromScore(line))));
			return view;
		};
		const views = fens.map(() => null);
		const trickGains = new Map();
		if (human) {
			const queries = fens.map((_, i) => query(fens.slice(0, i + 1)));
			let predictions = await human.predict(queries, signal);
			onProgress?.(.4);
			if (explorer) predictions = await addExplorer(explorer, queries, predictions, signal);
			let assessed = 0;
			await runPool(engines, [...fens.keys()], async (engine, i) => {
				if (predictions[i].length > 0) {
					const view = await assess(engine, movesUci.slice(0, i), base.positions[i], predictions[i]);
					const played = base.moves[i];
					if (played) view.losses.set(played.playedUci, played.winLossPct);
					views[i] = view;
				}
				assessed += 1;
				onProgress?.(.4 + .4 * assessed / fens.length);
			});
			const alternatives = base.moves.filter((move) => move.winLossPct >= 3 && move.winLossPct <= 10 && views[move.ply]).map((move) => {
				const chess = new Chess(move.fenBefore);
				chess.move(move.bestSan);
				return {
					move,
					query: query([...fens.slice(0, move.ply), chess.fen()])
				};
			});
			const replies = await human.predict(alternatives.map((item) => item.query), signal);
			await runPool(engines, [...alternatives.keys()], async (engine, i) => {
				const { move } = alternatives[i];
				const actual = blunderProbability(views[move.ply]);
				if (actual < .15 || replies[i].length === 0) return;
				const path = [...movesUci.slice(0, move.ply - 1), move.bestUci];
				const lines = await engine.analyse({
					initialFen: game.initialFen,
					movesUci: path,
					depth: profile.depth,
					movetimeMs: profile.movetimeMs,
					signal
				});
				const view = await assess(engine, path, lines, replies[i]);
				trickGains.set(move.ply, actual - blunderProbability(view));
			});
		}
		const moves = base.moves.map((move, i) => finishMove(move, {
			view: views[i] ?? null,
			previous: base.moves[i - 1] ?? null,
			inBook: move.ply <= options.opening.bookPlies,
			trickGain: trickGains.get(move.ply) ?? null
		}));
		const rating = (color, accuracy) => accuracy === null || !human ? null : gameElo(elo[color], accuracy, moves.filter((move) => move.color === color).length);
		onProgress?.(1);
		return {
			moves,
			ratings: {
				white: rating("w", base.accuracy.white),
				black: rating("b", base.accuracy.black)
			}
		};
	}
	async function addExplorer(explorer, queries, predictions, signal) {
		const result = [...predictions];
		for (let i = 0; i < Math.min(EXPLORER_PLIES, queries.length); i += 1) {
			signal.throwIfAborted();
			const { fens, legalMoves, selfElo } = queries[i];
			const stats = await explorer.stats(fens.at(-1), selfElo, legalMoves.map((move) => move.uci));
			if (!stats || stats.total < 100) break;
			result[i] = mergePredictions(predictions[i], stats);
		}
		return result;
	}
	function finishMove(move, { view, previous, inBook, trickGain }) {
		const [first, second] = move.linesBefore;
		const lines = {
			winBefore: first.winPct,
			winSecond: second?.winPct ?? null
		};
		const humanProbability = (view?.predictions.find((prediction) => prediction.uci === move.playedUci))?.probability ?? null;
		const badge = classifyFull({
			...lines,
			deltaW: move.winLossPct,
			isEngineBest: move.playedUci === move.bestUci,
			winAfter: move.evalAfter.winPct,
			isSacrifice: move.winLossPct <= 3 && isTrueSacrifice(move),
			inBook,
			isRecapture: previous !== null && previous.playedSan.includes("x") && previous.playedUci.slice(2, 4) === move.playedUci.slice(2, 4),
			punishesError: previous?.badge === "mistake" || previous?.badge === "blunder",
			humanProbability,
			trickGain
		});
		let pro = null;
		if (view && humanProbability !== null) {
			const position = sharpness(lineGap(lines), blunderProbability(view));
			pro = {
				humanFindPct: humanProbability * 100,
				amateurTopMoves: view.predictions.slice(0, 3),
				sharpness: position,
				moveRatingDelta: moveRatingDelta(move.accuracy, expectedHumanAccuracy(view), position)
			};
		}
		return {
			...move,
			badge,
			isKeyMoment: KEY_BADGES.has(badge),
			pro
		};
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
	var mirrors = (name) => [
		...hasSharedStorage() ? [] : [new URL(`engine/${name}`, document.baseURI).href],
		`https://github.com/nmrugg/stockfish.js/releases/download/v19.0.2/${name}`,
		`https://raw.githubusercontent.com/AlibekS/chess-analysis/main/assets/engine/${name}`
	];
	var ENGINE_JS = {
		name: "stockfish-19-lite-single.js",
		size: 28360,
		sha256: "2ecba87750dc4dbd47085c1975610980f0cedba87ebab2e47a91f43ba5c3404c",
		get urls() {
			return mirrors(this.name);
		}
	};
	var ENGINE_WASM = {
		name: "stockfish-19-lite-single.wasm",
		size: 1845971,
		sha256: "ee4f115bdb2d32cadf96cada104a05b5ec257d7ad6f57582190b49bc71f096de",
		get urls() {
			return mirrors(this.name);
		}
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
				await engine.initialize([`Hash value ${HASH_MB}`]);
				return engine;
			} catch (error) {
				engine.dispose();
				throw error;
			} finally {
				URL.revokeObjectURL(url);
			}
		}
		static async createThreaded(threads) {
			assertAnalysisAllowed();
			const engine = new StockfishEngine(new Worker(new URL("engine/stockfish-19-lite.js", document.baseURI)));
			try {
				await engine.initialize([`Threads value ${threads}`, "Hash value 256"]);
				return engine;
			} catch (error) {
				engine.dispose();
				throw error;
			}
		}
		async initialize(options) {
			this.send("uci");
			for (const option of [...options, `MultiPV value 3`]) this.send(`setoption name ${option}`);
			this.send("ucinewgame");
			this.send("isready");
			await this.waitFor((line) => line === "readyok", INIT_TIMEOUT_MS);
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
				const only = request.searchMoves?.length ? ` searchmoves ${request.searchMoves.join(" ")}` : "";
				this.send(`go depth ${request.depth} movetime ${request.movetimeMs}${only}`);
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
		opening: null,
		profile: "standard",
		moves: [],
		accuracy: null,
		ratings: null,
		progress: 0,
		error: null,
		notice: null,
		isSaved: false,
		findsSaved: 0
	};
	function engineCount(cores, positions) {
		return Math.max(1, Math.min(6, cores, Math.ceil(positions / 4)));
	}
	var shown = new WeakMap();
	function withoutPro(move) {
		let result = shown.get(move);
		if (!result) {
			result = {
				...move,
				pro: null
			};
			shown.set(move, result);
		}
		return result;
	}
	function abortable(promise, signal) {
		return new Promise((resolve, reject) => {
			const abort = () => reject(signal.reason);
			if (signal.aborted) abort();
			signal.addEventListener("abort", abort, { once: true });
			promise.then(resolve, reject);
		});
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
		async start(game, { profile, lichessToken, ownSide = null, recompute = false }) {
			this.stop();
			const controller = new AbortController();
			this.controller = controller;
			const { signal } = controller;
			const patch = (change) => {
				if (this.controller === controller) this.patch(change);
			};
			const opening = findOpening(game);
			this.patch({
				...IDLE,
				status: "loading",
				game,
				opening,
				profile,
				moves: game.moves.map(() => null)
			});
			const engines = [];
			const id = gameIdOf(game);
			try {
				assertAnalysisAllowed();
				const saved = recompute ? void 0 : await getReview(id).catch(() => void 0);
				signal.throwIfAborted();
				if (saved) {
					const { moves, accuracy, ratings } = saved;
					patch({
						status: "done",
						progress: 1,
						moves,
						accuracy,
						ratings,
						profile: saved.profile,
						isSaved: true
					});
					patch({ findsSaved: await saveFinds(saved, ownSide).catch(() => 0) });
					return;
				}
				let maiaProgress = 0;
				const maiaLoading = MaiaEngine.create(signal, (progress) => {
					maiaProgress = progress;
					if (this.state.status === "loading-maia") patch({ progress });
				});
				maiaLoading.catch(() => void 0);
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
				const base = await analyzeGame(game, engines, {
					profile,
					signal,
					onProgress: (done, total, partial) => patch({
						progress: done / total,
						moves: partial.map((move) => move && withoutPro(move))
					})
				});
				patch({
					status: "loading-maia",
					progress: maiaProgress,
					accuracy: base.accuracy,
					moves: base.moves.map(withoutPro)
				});
				let notice = null;
				const maia = await abortable(maiaLoading, signal).catch((error) => {
					if (signal.aborted || error instanceof FairPlayError) throw error;
					notice = `Модель «как человек» недоступна: ${error.message.replace(/\.?$/, ".")} Pro-метрик в этом разборе нет.`;
					return null;
				});
				const explorer = lichessToken ? new LichessExplorer(lichessToken) : null;
				patch({
					status: "pro",
					progress: 0
				});
				const pro = await analyzePro(game, base, engines, {
					profile,
					signal,
					opening,
					human: maia,
					explorer,
					onProgress: (progress) => patch({ progress })
				});
				patch({
					status: "done",
					progress: 1,
					...pro,
					notice: notice ?? explorer?.problem ?? null
				});
				if (maia) patch({ findsSaved: await saveReview({
					id,
					savedAt: Date.now(),
					profile,
					game,
					opening,
					accuracy: base.accuracy,
					...pro
				}, ownSide).catch(() => 0) });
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
	var SITE_URL = "https://alibeks.github.io/chess-analysis/";
	var isSiteHost = () => location.href.startsWith(SITE_URL);
	function gameHash({ pgn, side, ply = null, isOwn = false, fromScript = false }) {
		const params = new URLSearchParams({
			pgn,
			side
		});
		if (ply !== null) params.set("ply", String(ply));
		if (isOwn) params.set("own", "1");
		if (fromScript) params.set("from", "script");
		return params.toString();
	}
	var handoffUrl = (game, side) => `${SITE_URL}#${gameHash({
		pgn: game.pgn,
		side,
		isOwn: true,
		fromScript: true
	})}`;
	var LIBRARY_EVENT = "cpc:library";
	var PENDING_KEY = "pendingReview";
	function shareReview(state) {
		const { game, opening, accuracy, ratings, profile } = state;
		const moves = state.moves.filter((move) => move !== null);
		if (!hasSharedStorage() || state.status !== "done" || !game || !opening || !accuracy || !ratings) return;
		if (!moves.some((move) => move.pro)) return;
		writeSetting(PENDING_KEY, trimReview({
			id: gameIdOf(game),
			savedAt: Date.now(),
			profile,
			game,
			opening,
			accuracy,
			ratings,
			moves
		}));
	}
	async function connectSite() {
		try {
			const pending = readSetting(PENDING_KEY, null);
			if (pending) {
				await putReviews([pending]);
				writeSetting(PENDING_KEY, null);
			}
			await syncSharedFinds();
			if (localStorage.getItem("cpc:nicks") === null) {
				const nicks = {
					...NO_NICKS,
					...loadNicks()
				};
				if (nicks.chesscom || nicks.lichess) localStorage.setItem("cpc:nicks", JSON.stringify(nicks));
			}
		} finally {
			document.dispatchEvent(new Event(LIBRARY_EVENT));
		}
	}
	var bB_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" style=\"color-scheme:light only\" width=\"45\" height=\"45\" viewBox=\"0 0 45 45\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><g fill=\"#000\" stroke-linecap=\"butt\"><path d=\"M9 36c3.4-1 10.1.4 13.5-2 3.4 2.4 10.1 1 13.5 2 0 0 1.6.5 3 2-.7 1-1.6 1-3 .5-3.4-1-10.1.5-13.5-1-3.4 1.5-10.1 0-13.5 1-1.4.5-2.3.5-3-.5 1.4-2 3-2 3-2z\"/><path d=\"M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z\"/><path d=\"M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z\"/></g><path stroke=\"#ececec\" stroke-linejoin=\"miter\" d=\"M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5\"/></g></svg>";
	var bK_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" style=\"color-scheme:light only\" viewBox=\"0 0 45 45\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path stroke-linejoin=\"miter\" d=\"M22.5 11.6V6\"/><path fill=\"#000\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\" d=\"M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5\"/><path fill=\"#000\" d=\"M11.5 37a22.3 22.3 0 0 0 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10z\"/><path stroke-linejoin=\"miter\" d=\"M20 8h5\"/><path stroke=\"#ececec\" d=\"M32 29.5s8.5-4 6-9.7C34.1 14 25 18 22.5 24.6v2.1-2.1C20 18 9.9 14 7 19.9c-2.5 5.6 4.8 9 4.8 9\"/><path stroke=\"#ececec\" d=\"M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0\"/></g></svg>";
	var bN_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" style=\"color-scheme:light only\" width=\"45\" height=\"45\" viewBox=\"0 0 45 45\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path fill=\"#000\" d=\"M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21\"/><path fill=\"#000\" d=\"M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.04-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-1-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-2 2.5-3c1 0 1 3 1 3\"/><path fill=\"#ececec\" stroke=\"#ececec\" d=\"M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0m5.43-9.75a.5 1.5 30 1 1-.86-.5.5 1.5 30 1 1 .86.5\"/><path fill=\"#ececec\" stroke=\"none\" d=\"m24.55 10.4-.45 1.45.5.15c3.15 1 5.65 2.49 7.9 6.75S35.75 29.06 35.25 39l-.05.5h2.25l.05-.5c.5-10.06-.88-16.85-3.25-21.34s-5.79-6.64-9.19-7.16z\"/></g></svg>";
	var bP_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" style=\"color-scheme:light only\" width=\"45\" height=\"45\" viewBox=\"0 0 45 45\"><path stroke=\"#000\" stroke-linecap=\"round\" stroke-width=\"1.5\" d=\"M22.5 9a4 4 0 0 0-3.22 6.38 6.48 6.48 0 0 0-.87 10.65c-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47a6.46 6.46 0 0 0-.87-10.65A4.01 4.01 0 0 0 22.5 9z\"/></svg>";
	var bQ_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" style=\"color-scheme:light only\" width=\"45\" height=\"45\" viewBox=\"0 0 45 45\"><g fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><g stroke=\"none\"><circle cx=\"6\" cy=\"12\" r=\"2.75\"/><circle cx=\"14\" cy=\"9\" r=\"2.75\"/><circle cx=\"22.5\" cy=\"8\" r=\"2.75\"/><circle cx=\"31\" cy=\"9\" r=\"2.75\"/><circle cx=\"39\" cy=\"12\" r=\"2.75\"/></g><path stroke-linecap=\"butt\" d=\"M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5z\"/><path stroke-linecap=\"butt\" d=\"M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z\"/><path fill=\"none\" stroke-linecap=\"butt\" d=\"M11 38.5a35 35 1 0 0 23 0\"/><path fill=\"none\" stroke=\"#ececec\" d=\"M11 29a35 35 1 0 1 23 0m-21.5 2.5h20m-21 3a35 35 1 0 0 22 0m-23 3a35 35 1 0 0 24 0\"/></g></svg>";
	var bR_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" style=\"color-scheme:light only\" width=\"45\" height=\"45\" viewBox=\"0 0 45 45\"><g fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path stroke-linecap=\"butt\" d=\"M9 39h27v-3H9zm3.5-7 1.5-2.5h17l1.5 2.5zm-.5 4v-4h21v4z\"/><path stroke-linecap=\"butt\" stroke-linejoin=\"miter\" d=\"M14 29.5v-13h17v13z\"/><path stroke-linecap=\"butt\" d=\"M14 16.5 11 14h23l-3 2.5zM11 14V9h4v2h5V9h5v2h5V9h4v5z\"/><path fill=\"none\" stroke=\"#ececec\" stroke-linejoin=\"miter\" stroke-width=\"1\" d=\"M12 35.5h21m-20-4h19m-18-2h17m-17-13h17M11 14h23\"/></g></svg>";
	var wB_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" style=\"color-scheme:light only\" width=\"45\" height=\"45\" viewBox=\"0 0 45 45\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><g fill=\"#fff\" stroke-linecap=\"butt\"><path d=\"M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.94 3-2 3-2z\"/><path d=\"M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z\"/><path d=\"M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z\"/></g><path stroke-linejoin=\"miter\" d=\"M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5\"/></g></svg>";
	var wK_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" style=\"color-scheme:light only\" viewBox=\"0 0 45 45\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path stroke-linejoin=\"miter\" d=\"M22.5 11.63V6M20 8h5\"/><path fill=\"#fff\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\" d=\"M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5\"/><path fill=\"#fff\" d=\"M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10z\"/><path d=\"M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0\"/></g></svg>";
	var wN_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" style=\"color-scheme:light only\" width=\"45\" height=\"45\" viewBox=\"0 0 45 45\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path fill=\"#fff\" d=\"M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21\"/><path fill=\"#fff\" d=\"M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3\"/><path fill=\"#000\" d=\"M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0m5.433-9.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5\"/></g></svg>";
	var wP_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" style=\"color-scheme:light only\" width=\"45\" height=\"45\" viewBox=\"0 0 45 45\"><path fill=\"#fff\" stroke=\"#000\" stroke-linecap=\"round\" stroke-width=\"1.5\" d=\"M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z\"/></svg>";
	var wQ_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" style=\"color-scheme:light only\" width=\"45\" height=\"45\" viewBox=\"0 0 45 45\"><g fill=\"#fff\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M8 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0m16.5-4.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M41 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M16 8.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M33 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0\"/><path stroke-linecap=\"butt\" d=\"M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14z\"/><path stroke-linecap=\"butt\" d=\"M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z\"/><path fill=\"none\" d=\"M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0\"/></g></svg>";
	var wR_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" style=\"color-scheme:light only\" width=\"45\" height=\"45\" viewBox=\"0 0 45 45\"><g fill=\"#fff\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path stroke-linecap=\"butt\" d=\"M9 39h27v-3H9zm3-3v-4h21v4zm-1-22V9h4v2h5V9h5v2h5V9h4v5\"/><path d=\"m34 14-3 3H14l-3-3\"/><path stroke-linecap=\"butt\" stroke-linejoin=\"miter\" d=\"M31 17v12.5H14V17\"/><path d=\"m31 29.5 1.5 2.5h-20l1.5-2.5\"/><path fill=\"none\" stroke-linejoin=\"miter\" d=\"M11 14h23\"/></g></svg>";
	var f$1 = Symbol.for("pv"), o$1 = 0;
	function a$1(t, e, n$1, u, a, i) {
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
			constructor: f$1,
			__v: --o$1,
			__i: -1,
			__u: 0
		};
		return (a || i) && (s.__source = a, s.__self = i), n.vnode && n.vnode(s), s;
	}
	var BADGES = {
		trilliant: {
			labelRu: "Триллиантовый",
			color: "#a855f7"
		},
		brilliant: {
			labelRu: "Блестящий",
			color: "#26c2a3"
		},
		great: {
			labelRu: "Замечательный",
			color: "#749bbf"
		},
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
		book: {
			labelRu: "Теоретический",
			color: "#d5a47d"
		},
		tricky: {
			labelRu: "Авантюрный",
			color: "#d946a6"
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
	var PATHS = {
		best: "M10 3.6l1.9 4 4.4.5-3.3 3 .9 4.3-3.9-2.2-3.9 2.2.9-4.3-3.3-3 4.4-.5z",
		excellent: "M5 9h2v6H5zM8 9l2.4-4.8c1 0 1.6.7 1.5 1.7L11.6 8H15c.8 0 1.3.7 1.1 1.4l-1.2 4.6c-.2.6-.7 1-1.3 1H8z",
		good: "M5.2 10.4l1.5-1.5 2.3 2.3 4.5-4.9 1.5 1.4-6 6.5z",
		book: "M4.5 5.5c2-.7 3.7-.5 5 .5v8.7c-1.3-1-3-1.2-5-.5zM15.5 5.5c-2-.7-3.7-.5-5 .5v8.7c1.3-1 3-1.2 5-.5z",
		tricky: "M4.5 5.5c3.6 1 7.4 1 11 0v4.2c0 3.2-2.3 5.3-5.5 6-3.2-.7-5.5-2.8-5.5-6zM6.3 8.3c.7 1 1.9 1 2.7.2-.8-.8-1.9-.9-2.7-.2zM13.7 8.3c-.7 1-1.9 1-2.7.2.8-.8 1.9-.9 2.7-.2zM7.3 11.3c1.7 2.2 3.7 2.2 5.4 0-1.7.8-3.7.8-5.4 0z"
	};
	var GLYPHS = {
		trilliant: "!!!",
		brilliant: "!!",
		great: "!",
		inaccuracy: "?!",
		mistake: "?",
		blunder: "??"
	};
	function BadgeIcon({ badge }) {
		const { labelRu, color } = BADGES[badge];
		return a$1("svg", {
			class: "badge",
			viewBox: "0 0 20 20",
			role: "img",
			"aria-label": labelRu,
			children: [
				a$1("title", { children: labelRu }),
				a$1("circle", {
					cx: "10",
					cy: "10",
					r: "10",
					fill: color
				}),
				PATHS[badge] ? a$1("path", {
					d: PATHS[badge],
					fill: "#fff",
					"fill-rule": "evenodd"
				}) : a$1("text", {
					x: "10",
					y: "14.5",
					"text-anchor": "middle",
					"font-size": badge === "trilliant" ? "11" : "12.5",
					"font-weight": "800",
					"font-family": "Arial, sans-serif",
					fill: "#fff",
					children: GLYPHS[badge]
				})
			]
		});
	}
	var PIECES = Object.fromEntries(Object.entries(Object.assign({
		"../../assets/pieces/bB.svg": bB_default,
		"../../assets/pieces/bK.svg": bK_default,
		"../../assets/pieces/bN.svg": bN_default,
		"../../assets/pieces/bP.svg": bP_default,
		"../../assets/pieces/bQ.svg": bQ_default,
		"../../assets/pieces/bR.svg": bR_default,
		"../../assets/pieces/wB.svg": wB_default,
		"../../assets/pieces/wK.svg": wK_default,
		"../../assets/pieces/wN.svg": wN_default,
		"../../assets/pieces/wP.svg": wP_default,
		"../../assets/pieces/wQ.svg": wQ_default,
		"../../assets/pieces/wR.svg": wR_default
	})).map(([path, svg]) => [path.match(/(\w+)\.svg$/)[1], svg.replace(/^<svg[^>]*>|<\/svg>\s*$/g, "")]));
	function placementOf(fen) {
		const result = new Map();
		fen.split(" ")[0].split("/").forEach((row, index) => {
			let file = 0;
			for (const symbol of row) if (/\d/.test(symbol)) file += Number(symbol);
			else {
				const isBlack = symbol === symbol.toLowerCase();
				result.set("abcdefgh"[file] + (8 - index), (isBlack ? "b" : "w") + symbol.toUpperCase());
				file += 1;
			}
		});
		return result;
	}
	function readPlacement(board) {
		const result = new Map();
		for (const piece of (board.shadowRoot ?? board).querySelectorAll(".piece")) {
			const names = [...piece.classList];
			const type = names.find((name) => /^[wb][pnbrqk]$/.test(name));
			const square = names.map((name) => name.match(/^square-([1-8])([1-8])$/)).find(Boolean);
			if (type && square) result.set("abcdefgh"[Number(square[1]) - 1] + square[2], type[0] + type[1].toUpperCase());
		}
		return result;
	}
	function showsPosition(board, fen) {
		const expected = placementOf(fen);
		const actual = readPlacement(board);
		return actual.size === expected.size && [...expected].every(([square, piece]) => actual.get(square) === piece);
	}
	function cellOf(square, flipped) {
		const file = square.charCodeAt(0) - 97;
		const rank = Number(square[1]) - 1;
		return flipped ? {
			x: 7 - file,
			y: rank
		} : {
			x: file,
			y: 7 - rank
		};
	}
	function Arrow({ from, to, flipped }) {
		const a = cellOf(from, flipped);
		const b = cellOf(to, flipped);
		const dx = b.x - a.x;
		const dy = b.y - a.y;
		const length = Math.hypot(dx, dy);
		const angle = Math.atan2(dy, dx) * 180 / Math.PI;
		const tip = length - .05;
		return a$1("path", {
			class: "arrow",
			transform: `translate(${a.x + .5} ${a.y + .5}) rotate(${angle})`,
			d: `M0.3 -0.11H${tip - .38}V-0.27L${tip} 0L${tip - .38} 0.27V0.11H0.3Z`,
			fill: "#5fa624",
			"fill-opacity": "0.85"
		});
	}
	function SceneView({ scene, flipped, virtual }) {
		const files = "abcdefgh";
		return a$1("svg", {
			viewBox: "0 0 8 8",
			width: "100%",
			height: "100%",
			"aria-hidden": "true",
			children: [
				virtual && a$1("g", {
					class: "virtual",
					children: [Array.from({ length: 64 }, (_, i) => {
						const x = i % 8;
						const y = Math.floor(i / 8);
						return a$1("rect", {
							x,
							y,
							width: "1.01",
							height: "1.01",
							fill: (x + y) % 2 ? "#739552" : "#ebecd0"
						}, i);
					}), Array.from({ length: 8 }, (_, i) => {
						const rank = flipped ? i + 1 : 8 - i;
						const file = files[flipped ? 7 - i : i];
						return a$1("g", {
							"font-size": "0.2",
							"font-weight": "700",
							"font-family": "Arial, sans-serif",
							children: [a$1("text", {
								x: "0.05",
								y: i + .22,
								fill: i % 2 ? "#ebecd0" : "#739552",
								children: rank
							}), a$1("text", {
								x: i + .95,
								y: "7.94",
								"text-anchor": "end",
								fill: i % 2 ? "#739552" : "#ebecd0",
								children: file
							})]
						}, `c${i}`);
					})]
				}),
				scene.highlights?.map((square) => {
					const { x, y } = cellOf(square, flipped);
					return a$1("rect", {
						x,
						y,
						width: "1",
						height: "1",
						fill: "#f5d84a",
						"fill-opacity": "0.5"
					}, `h${square}`);
				}),
				virtual && [...placementOf(scene.fen)].map(([square, piece]) => {
					const { x, y } = cellOf(square, flipped);
					return a$1("svg", {
						x,
						y,
						width: "1",
						height: "1",
						viewBox: "0 0 45 45",
						dangerouslySetInnerHTML: { __html: PIECES[piece] }
					}, `${square}${piece}`);
				}),
				scene.arrow && a$1(Arrow, {
					...scene.arrow,
					flipped
				}),
				scene.badge && a$1(BoardBadge, {
					...scene.badge,
					flipped
				})
			]
		});
	}
	function BoardBadge({ square, badge, flipped }) {
		const { x, y } = cellOf(square, flipped);
		return a$1("svg", {
			x: Math.min(x + .72, 7.56),
			y: Math.max(y - .16, .02),
			width: "0.42",
			height: "0.42",
			viewBox: "0 0 20 20",
			children: a$1(BadgeIcon, { badge })
		});
	}
	var SETTLE_MS = 450;
	var BoardLayer = class {
		host;
		root;
		scene = null;
		shownAt = 0;
		hasMatched = false;
		board = null;
		timer;
		resize = new ResizeObserver(() => this.draw());
		mutations = new MutationObserver(() => this.draw());
		constructor(host, root) {
			this.host = host;
			this.root = root;
			host.style.cssText = "position:fixed;display:none;pointer-events:none;z-index:100;";
			window.addEventListener("scroll", () => this.draw(), {
				capture: true,
				passive: true
			});
			window.addEventListener("resize", () => this.draw());
		}
		show(scene) {
			this.scene = scene;
			this.shownAt = Date.now();
			this.hasMatched = false;
			this.refresh();
		}
		refresh() {
			const board = this.scene ? document.querySelector(SELECTORS.board) : null;
			if (board !== this.board) {
				this.resize.disconnect();
				this.mutations.disconnect();
				this.board = board;
				if (board) {
					this.resize.observe(board);
					this.mutations.observe(board, {
						attributes: true,
						attributeFilter: ["class"],
						childList: true,
						subtree: true
					});
				}
			}
			this.draw();
		}
		draw() {
			clearTimeout(this.timer);
			const { scene, board, host } = this;
			if (!scene || !board?.isConnected) {
				host.style.display = "none";
				return;
			}
			const box = board.getBoundingClientRect();
			const matches = !scene.isVariation && showsPosition(board, scene.fen);
			if (matches) this.hasMatched = true;
			else if (this.hasMatched) {
				host.style.display = "none";
				return;
			}
			const waited = Date.now() - this.shownAt;
			if (!matches && !scene.isVariation && waited < SETTLE_MS) {
				host.style.display = "none";
				this.timer = setTimeout(() => this.draw(), SETTLE_MS - waited);
				return;
			}
			if (!host.isConnected) document.body.append(host);
			Object.assign(host.style, {
				display: "block",
				left: `${box.left}px`,
				top: `${box.top}px`,
				width: `${box.width}px`,
				height: `${box.height}px`
			});
			J(a$1(SceneView, {
				scene,
				flipped: board.classList.contains("flipped"),
				virtual: !matches
			}), this.root);
		}
	};
	var t, r, u, o = Object.is, i = 0, f = [], c = [], e = n, a = e.__r, v = e.diffed, l = e.__c, h = e.unmount;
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
			o(t, r) || (f.__N = [r, f.__[1]], f.__c.setState({}));
		}], f.__c = r, r.__f || (r.__f = !0, r.shouldComponentUpdate = (i = r.shouldComponentUpdate, function(n, t, r) {
			var u = this.__H;
			if (!u) return !0;
			var f = !1, c = this.props != n;
			if (u.__.some(function(n) {
				n.__N && (f = !0, o(n.__[0], n.__N[0]) || (c = !0));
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
			for (x(1); n = f.shift();) {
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
		a && a(n);
		var u = n.__c, o = u.__H;
		o && (r == u ? u.__h = [] : (o.__h.some(z), o.__h.some(B)), o.__h = [], o.__.some(function(n) {
			n.__N && (n.__ = n.__N), n.u = n.__N = void 0;
		})), r = u, t = 0;
	}, e.diffed = function(n) {
		v && v(n);
		var t = n.__c;
		t && t.__H && (t.__H.__h.length && k(f.push(t)), t.__H.__.some(function(n) {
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
			return !o(t, n[r]);
		});
	}
	function D(n, t) {
		return "function" == typeof t ? t(n) : t;
	}
	var LLM_DEFAULTS = {
		gemini: {
			labelRu: "Gemini",
			model: "gemini-flash-latest"
		},
		claude: {
			labelRu: "Claude",
			model: "claude-opus-5-6"
		},
		ollama: {
			labelRu: "Ollama на этом компьютере",
			model: "llama3.1"
		}
	};
	var NO_LLM = {
		provider: "none",
		apiKey: "",
		model: ""
	};
	var isLlmReady = ({ provider, apiKey }) => provider === "ollama" || provider !== "none" && apiKey !== "";
	var TIMEOUT_MS = 9e4;
	var TONE_PROMPT = {
		friendly: "Говори дружелюбно и понятно, поддерживай ученика.",
		strict: "Говори сухо, коротко и по существу, как строгий гроссмейстер.",
		tactical: "Делай акцент на атаке, инициативе и жертвах."
	};
	var systemPrompt = (tone) => [
		"Ты шахматный тренер. Объясни один ход партии на грамотном русском языке, 4–7 предложений.",
		TONE_PROMPT[tone],
		"Используй только факты из JSON. Не считай варианты сам и не называй ходов, которых нет в JSON.",
		"Если какого-то факта нет, не упоминай его. Ходы пиши в той же записи, что в JSON.",
		"Оценки даны со стороны белых. Ответь обычным текстом без заголовков, списков и разметки."
	].join(" ");
	function buildFacts(move, explanation, elo) {
		return {
			позиция_до_хода: move.fenBefore,
			ходят: move.color === "w" ? "белые" : "чёрные",
			сыграно: move.playedSan,
			категория: move.badge,
			оценка_после_хода: evalText(move.evalAfter, move.color),
			лучший_ход: move.bestSan,
			варианты_движка: move.linesBefore.map((line) => ({
				оценка: evalText(line, move.color),
				вариант: formatLine(move.fenBefore, line.pvSan)
			})),
			продолжение_после_хода: formatLine(move.fenAfter, move.evalAfter.pvSan),
			мотивы: explanation.motifs,
			разбор: explanation.sections,
			...move.pro && { люди: {
				рейтинг: elo,
				нашли_бы_процентов: Math.round(move.pro.humanFindPct),
				популярные_ходы: move.pro.amateurTopMoves.map(({ san, probability }) => ({
					ход: san,
					процентов: Math.round(probability * 100)
				})),
				острота: move.pro.sharpness
			} }
		};
	}
	var SAN_TOKEN = /(?<![\p{L}\d])(?:O-O-O|O-O|[KQRBN][a-h]?[1-8]?x?[a-h][1-8]|[a-h]x[a-h][1-8](?:=[QRBN])?|[a-h][18]=[QRBN])(?![\p{L}\d])/gu;
	var bare = (san) => san.replace(/[+#]/g, "");
	function inventedMoves(text, move) {
		const known = new Set([
			move.playedSan,
			move.bestSan,
			...move.linesBefore.flatMap((line) => line.pvSan),
			...move.evalAfter.pvSan,
			...move.pro?.amateurTopMoves.map((item) => item.san) ?? []
		].map(bare));
		const pieces = piecesOnBoard(move.fenBefore).concat(piecesOnBoard(move.fenAfter));
		return [...new Set(text.match(SAN_TOKEN) ?? [])].filter((san) => !known.has(san) && !pieces.includes(san));
	}
	function piecesOnBoard(fen) {
		const result = [];
		fen.split(" ")[0].split("/").forEach((row, index) => {
			let file = 0;
			for (const symbol of row) if (/\d/.test(symbol)) file += Number(symbol);
			else {
				if (!/p/i.test(symbol)) result.push(`${symbol.toUpperCase()}${"abcdefgh"[file]}${8 - index}`);
				file += 1;
			}
		});
		return result;
	}
	var list = (value) => Array.isArray(value) ? value : [];
	var joinText = (parts) => parts.map((part) => part.text).filter((t) => typeof t === "string").join("");
	function providerCall({ provider, apiKey, model }, system, user) {
		switch (provider) {
			case "claude": return {
				url: "https://api.anthropic.com/v1/messages",
				headers: {
					"x-api-key": apiKey,
					"anthropic-version": "2026-10-21",
					"anthropic-dangerous-direct-browser-access": "true",
					...model === LLM_DEFAULTS.claude.model && { "anthropic-beta": "server-side-fallback-2026-07-01" }
				},
				body: {
					model,
					max_tokens: 16e3,
					system,
					messages: [{
						role: "user",
						content: user
					}],
					...model === LLM_DEFAULTS.claude.model && {
						output_config: { effort: "low" },
						fallbacks: "default"
					}
				},
				read: (data) => {
					const { content, stop_reason } = data;
					if (stop_reason === "refusal") throw new Error("Модель отказалась отвечать на этот запрос.");
					return joinText(list(content).filter((block) => block.type === "text"));
				}
			};
			case "gemini": return {
				url: `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
				headers: { "x-goog-api-key": apiKey },
				body: {
					systemInstruction: { parts: [{ text: system }] },
					contents: [{
						role: "user",
						parts: [{ text: user }]
					}]
				},
				read: (data) => {
					const [candidate] = list(data.candidates);
					return joinText(list((candidate?.content)?.parts));
				}
			};
			default: return {
				url: "http://localhost:11434/api/chat",
				headers: {},
				body: {
					model,
					stream: false,
					messages: [{
						role: "system",
						content: system
					}, {
						role: "user",
						content: user
					}]
				},
				read: (data) => String(data.message?.content ?? "")
			};
		}
	}
	function httpError(status, provider) {
		if (status === 401 || status === 403) return provider === "ollama" ? "Ollama отклонила запрос с сайта: разрешите его переменной OLLAMA_ORIGINS." : "Ключ не принят: проверьте его в настройках.";
		if (status === 404) return "Модель не найдена: проверьте её название в настройках.";
		if (status === 429) return "Превышен лимит запросов: попробуйте чуть позже.";
		if (status >= 500) return "Сервис ИИ временно недоступен.";
		return `Сервис ИИ ответил ошибкой ${status}.`;
	}
	async function askCoach(settings, move, explanation, tone, elo) {
		assertAnalysisAllowed();
		const facts = JSON.stringify(buildFacts(move, explanation, elo));
		const call = providerCall(settings, systemPrompt(tone), facts);
		let response;
		try {
			response = await requestJson(call.url, {
				headers: call.headers,
				body: call.body,
				timeoutMs: TIMEOUT_MS
			});
		} catch (error) {
			throw new Error(settings.provider === "ollama" ? "Ollama не отвечает: проверьте, что она запущена на этом компьютере." : `Не удалось связаться с ИИ: ${error.message}.`);
		}
		if (response.status !== 200) throw new Error(httpError(response.status, settings.provider));
		const text = call.read(response.data).trim();
		if (!text) throw new Error("ИИ прислал пустой ответ.");
		const invented = inventedMoves(text, move);
		if (invented.length > 0) throw new Error(`Ответ ИИ скрыт: в нём есть ходы не из анализа (${invented.join(", ")}). Попробуйте ещё раз.`);
		return text;
	}
	var david_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGwAAABsCAYAAACPZlfNAAAQAElEQVR4Aex9B3hcxbX/7967Tbur1WolrXovtlxxARewcaE8emxhEyAxuEBiG79AHiFfCC/hhZrwT3nAP7wAj2DggwAO1YCNsYVtbOOKi9wlW5Ylq5ftfe87c1e7XkkrWbYl7fLF99tzZ+bMzJnymzNzZu69Eo9L1/eqBy4B9r2CC7gE2CXAvmc98D2r7iUNuwTY96wHvmfVvaRhlwAb2h64d0aeqmxKyfDbryqaEU7zppVcccfUosK7rspJHNoaDW5p3xsNe37FDcpfzp88f8Wt496/7/oxhxbMLjXddXWJ1+6VOQTBf5gaUh5OnOjfLvKo9ELRNv/KIv8PpxXb77y6pPHO6SX77phW/If5VxbOnDdihGJwu3fgpVMbB17oQEl8cvGs3MfunPKXFbeMO/bdkVP2k2da3m1ss9xustlLnS6PzuvzC4GyznHnwPlFMc7n8xt9fv8YURR/AY7bwCd5zHddPWzDvGlFS384OS/vHFJiIjomAXv23umjfz7n8g9On2k5VlXb8jOL3VVsd3oGvK4EnNLr883kRPzVL5NtvOPKogdjApU+KjHgndBHWeeMenLh9OzHF0x7uabVvK++tWOOxycqkgwJ8PlFUOeeM/9FJsgROdxzkTIGPXvMAPbMwhkPmG3OPSfrWu5zOr1ccqIe8Zo42B0uuDyeQe+IzgIu63Rj1ok6YE8smjns6cUzvqxvs7xwptmcHKdSIV6rBs9zUqe5hw4sqbxYv0UVsCcXzMokq+Ht5nbrtW1mO5L0OigV8i59Jpd3DXeJHOCAKKJpgEUOuLioAfbs/dck8DJxc0uHdXxDqxkJ8ZqIjdPRtKjTaiAIQ1BVHnHzpxVdH7EiMcIcgl7o2dL35s0T/D5vbUObOb+2qR0MEFkfgGjilJL2MVDVKiVZ5IHpsqfki+OQtRgPEWvYBvziJA1e7qgAVhnfaqNpUNvQYoKeNEvVbRqM1FyB58HAYqClJScSgPGUVyutdxq1CiqlAgqaPgWex8XCKeO5pyPVIRZ4/FBX4umFM6vazFZlXVMHaZYacaQxF1IHBk6cSgFtnAo6jRqJOq0EojFJj2TaCjA3gXhqAlLgeXS/OIK1IDcLN183m9Indon2+8UptCf7ry7MoQj0o4yeLelHpgtN8syimavNdkdBTUMbmexqaKizL1QWy+f3+8GsSBuZ/iaLDS0dZjS0tKG5zYSm1g6YzFbYXW7ax/lZconUNEBGl5Zg0d3zMO/WmzByWBEW3z2fBo9Wig/dODxWdlXxpFA4RjxDBhhp1u9tTvdNpwgsmUyAX/TD5e57f+WnDbPX64OLOt3udMJqc4AB09ZhkQBpJFBayW+22mB3uuDxeGmD3bNneY5DRloyrpk2GcsWLcCN18zsoVVzbroOcpkslFkEeK1S/kaIESOeIQHsmYWzlri93kdOE1g+nx8MBJvdiTaTBfXNbWhsaZcAaGk3oZW0hGlIA/EaW9vRTDyaQgkoOyx2hwQM20j7SLv66kOB52ia1GDM8EL8eP5t+PG8Mky4bGyv1maaMQXXzpzWRSQNqJJH7pg0uQszyoFBB+yJe2fM8Pl9r5ymNcvRi0b5aQPEAPCQNrlJS7w+H2kKjfHz7By2h0tJjMf4EUWYc+M1WHDH7bjh2muQZkztl6TRw0vAKJiY1cvh8vwiGI4Fd1ABe/LeGZNppJfzAo+8tETkpSdBp1YNSLtVSjkMOg0ykhNQkJmCqyeOxpwbZuOHc2/DtbNnozC/ACo6NTnfwq6cfDnUcXGhbG6379rfL7oyPsSIsmdQAYNfe5r05D3a27hlgoDEeDUKslIwuigTpXlpyM9IRlKClk43AmsHT9OYnNIp5TKoVXKyAJVSnlSDDtmpBhRS3hH5GbisJBuXjyzGtEkTcN2sGbjlxhsxecpU5ObkQq3W4GKuhHgthhUVhETQWWa8T1T+KMSIsocfzPIfe2N13a9fK7+DLOj9ZHCg1WyDk6ZFnowANn0laOMIiEQCL10CYUxRFkYWZqA0Px0lOWkoyjYil7QyOy0JRWSCjxhWggnjx+Pqq2dh6pXTMHx4KVJT0y5Ik/pqd2lxQSjaRVO02+eZFWJE2TOogAXbxgF5VjIymDl/pLoB+ytrcbi6HvkFxSgdPgKFhUURadxlEzBt2gzMnn0drpg0BSNGjEJGRuaAAxSsZ9DNzsxAoj4hGITHK04IBaLsGXTAnl4wO4mmxWSmWcG2ko0BrUaLkuJi5OTmoaioJCIZU1NpilMHsw2pa0xKCpXn9XrzH793hj7EiKJn0AHj5J4c1j5mATI3SPk5WUHvudyoxKemJIfKZZarAFyGGLgGHTCvj5fmFoHvWlS8VjskzW9r77igcowpZzWMPe0WwBkuSNAAZ+raiwMsPFycQKZ9eFhFR0Th4f763R63dBzV3/SfrivHk3/5K958/2O0tLXj7Q8+xRcbNmLbzu9QceQ4aurORBSlIEs1GMHTYOO4fznAhGD7JVdJh7KSpx+3hqZmbP9uH975cDV+/8IrePaFl1HX0HjOnOs2bsGp2jPSJry0pAAr3/sAJ06dxu79B7FhyzZ8vOYrCcjX3lmFHSS/N4FssIkQ/7U0TC7rqswqhbK3/qEzQzsOHq3E5+s34qWV7+DlN9/Fmg2bcexEtXSQ66djqVfeeg/Vp2tJBke7BnLoR8ZN6N7c2oYtO/eApfXRcdhnX31Nch2h/OxkhcUxYuCv/fobfEHlkQDpp1AoJJfd2DYEnNi1ASwiCjTolfABe0EXe8xBTuhnttlC/nDPqk/X4L9fXYlVq9dg594DaGppAY1uSUvYWiL5GYdMzfWbtjAfUUACJzmB+1YCSxunBDteYvmCLvMHifEYBcO79lVg47YdkhRlOGA0JdJ5f4cUEeXboAP2+Otfs4ZWa6jzwtvaToe64WHmf+6vr6Li6HHp1N0v+qmzifwi/Iy6hRNp052WqEULaRLL251umj0d/zauADeML8RVI7JxWV4qCtP1SNVroJQLpGlMLpPPiPlF+KiMrbv20lMEN8KnbJnAg+PA2oFoX/zQVICTtCwcNDudvIeXzaYsG/GCo50UiLQKRKJEeq0ahWkGTBmejTumjcT1BERhihZ64ofLCfod5g7IFQoYEuKRS49WRtKR1qTSfMweX4Kyq8ZizpWjMG1MIUbSEVmaIV4qg5XtdDmxddd3BKoCwUvgOfbl478OYCL8+0CXOszQsDsdxAn83B4P9h06AmldoVEuaRetU/FxSgzLTsF1E4px0+XDMHlEHgrpoFdB658gU4AXBNgtJnDoeTkcVghyRYBk8rOu5JeDnRkWZBoxkUC8/opRuOXKsRhbmE3a7IcxyUCyechkMrBLEHhwPn8d80eb+KGoAC/ym1g5anqkz1xGTJuYy6iqugZ2h7NzlAMFdCg867IS/GDaaEwakY/0ZANk1PkhIsBkpD1yuRIelz20hjFZQfK53ZAH87D05JeTy0hG+RjJyWXEZKVSGVeMLMLMCSMxvDDwmr1SEdCyBNozZmYktwRlX5g7MLmGBDCD3LSZVTccMLvjrIY5CCwWn0sn8jdOHoUZ44YjP8sIuUwJmaxTS6jDZZ3EtEsiuRxet4tl7UE+rwcdfjVavBrUuTSodsSjwqLD182JRHqJypsSIFEjuY06bCCqVZSgrsUmyVMqFDQ1ylGSl4MUg7Hii+d+OkOKiOJtSAD7ycu7PZyIb5UKGXg+UGT4Gja8MAcGnRbXTBqD7DQjIChhhxomUY1WnwaNHup0txannFpU2eNxlOiwTYd9Zh3qbTz8PrJFu3ViG4G1rz0OzW4FnKIcPG0rVIIPXHsV2qv3wddyHHk6L6YVaTA7w4l/y/XiqkwfMrV+tNkDry4olArI5cH9I2eQCbLXuhUz5MFA7w1BsX4OAS1TyqXS2LpFh6qSX8bzGD1+KmlAAra2JmBzsw5HLGrUOpQEWByanDLUm71od/oIcBEpcUCmxo90jYg6uxw+rxtWpxfH6i040WRDq9UNhUoNjVzEhFQ/rpw0HrNumQdDTik27jqC747WYv2Oo6ioc6DsZ89i+qLHEJ+SiQSVAEMcjw6HL1AvGU+nKl5pba1vbEGHxZK/5tWHDFJklG5DAtjufzz3wNXTZ/z4qqlX0UPG7FBTg+uYhzY5jaRFDICJqV5ptE8vNWJUaQkqDlbgq/XrsHXLJmzZ9DW8cg2Kx01CukEjdbCTRkJFvRMf7KzDsQYrKk6bsHZ/A052AH7a6yZlFWPKDxbDmDsc8360ECrSGsIBgsDh8KEKsMvvJY0iY0eQKxBHA8pLMhnf6/GB4ziwerIB5vF4oHTz01lctIgf7IJ3v//Hm90u+wu2tqY0e0cLEtXKUJEOR2Ad83IKxMmAPD0vgZA9YTauv+83uPWeFVj4wC/hIkTpmRQ8PhFbNpZj+m33Yto9v0ZaejocXo60jsO8SVm4eVw6bp2Qgbum5iAjUQ0vOLjsFlTv/BIamYhl99xB06eb0tOsywFzbrkRxzb+E/s/fQVepw0CWYU2vwJKRWAaZDOAwPOw07M80MXeyuIhy0QUL36wy/Z7vROdVgtEMtNZWSICB0jM39phYg6cNJI1KjlkNMIZcT433HYzaYGAj1b9AwLtgwSqqUDu+MsnS3laTx2C6DBBJHFjcvSI6+xkwkiKz0lRg5QITJNqvivHng9ewLL51+K/VizAL++5BX96aD4mp/vQdHwPBDJeGKnUWrDpUMFUkKRIgAk8vD4vhQI/P2hBDHijcqduGPxyrVYrmumknJWUn5HKHInq6gMHuEkaBVqsXshUGvCCDM2V+7Dtjadw8Ms3Mefaabjnrh+ibM5t+Pel9+Hmqy7D1pW/w4ltnyNOq5PkkLJILthgIABZQMXQIo9SpYY2wQCVJh6cxwat3I9Mo56mRiV4GQ0ShQIyhRpmvxKVrV6qhxvKTsDYMzwZL8BHZ5EkKiZ+QwKYjQBj04rVboeCHlvwfKDYM50n7jLqIL1GjgaHALVOTx2oBBvxHaePQWmuxuhUHhNztDAKNrjaz4CndUWtjYdcqerWiQHoGGZK0jgVWXhr9zdi7YEmrD/cjvJjFmw64cDGKjuRDZ8fNOEfO1vw7s567KFFz0zW4bi8RFyWq5fkerw0iGSB6ZExBIEnjRVczB8tCvTcIJbOgzvMGs6KsFrtzEEcLfzM09jcQtONj3mRpFWgmll4dj/MPgVMHgXa3QKaXTzqrTxOmUQcb/VhX4MH31RZsHp/C97ZdlrK2/3GcZwE6vTSFGQkqpCTrEYBTZHFaVqUZsZjVJZOAuW60alYMC0XP74qFzdelo5JRQaUUBp0XmxKTKCjL/aOPmMpFQoo5aoTzB8t4ge7YB6+7XKZXCrG5fZIJrJep5XC7FbfqWWlmTqQTYG9p0wS7a+14ECdDYfP2HG8yY56kxtk1UOrEJBv1GAKde5t49OlDmdyQCAJVI4gU4C5nCBAr5ZjdHYCzmlCSQAAEABJREFUSjPiUZwejwLKl5OkRqYhDqkJKmhVMilrpJvD6YKf1t14jRp6XTztx+RQKpUQVJrdkdIPFY8f7ILG3fmrarVGE5pG3C430pISQ8XWdq5jrHOvH5OK3mjmiBRcXpCIkQRAfooGKTol1EpZSA7HCeAEOZFMIp78ocgL8HSYAgaRXCZIuT1k0sdp1L6Jdz0c1SMqXqrNIN9UavWxYBFeGrXFOWnBIOobA4ZHiHGBHl4QJM1i2sW0TKZg6xt3gdKA9k4Llu9cb9m6yfOC5YIFDlBGfoDk9Ckm0WD8m5Lmf5bIR8dIapUKghAYudWnzzD2RRNH8jhZULtkkrXJCRfevLZOwGSdMrS0lvGCMDCj6yJae+EtOo9CZRz/pZIMDRWtAXpaD1jWFL2OOWBTTXVNreQ/35vIzPjOTCJZdEyz2GkFT2uZSCcXIg2Ozmi01Z3fTNZuMktZZUJgYOm0GigUqu8kZhRvQwLYuLsfOa7T6ztknaOVtTfFkMAciapO1Uju+d7EsP2Rj84TXZZ2MJACfjqbIoF2kw11h2vOG7CW1lbKDZoJeDADRE6ba7VGu1piRvE2JICx9iUaktexFzKZn1FimKVYe6aBsc6bOhraUbnjiEQNlXX0qMUJe0cTbM2NsLVbAvyqOpiddrQrPNi8fTeOVJ5EQ1MLnGT89FYge/TT1NImRcvI6FDRfk+dYHBB9G+RmFG8DRlgSrVmFfuDKcG2so/Rg372Gltre0AjgrxIros6mb1L+OHnX2Hlex9h1YYN+PzAbqJd0utsQfBO7q3Eob1HaHtwAu9t2YiPv9mM9Zu/xZYde/DRF1/h9Xc/xF9eXok15d9EKgbVp+tCfL3BiJSsXJtam/Ags3hDEVHyDBlgMhc+S0xKsgc30eEaxtp+tLLv/Wj5lh3468p3sHrd1zhadZKsy2a0kWFgp9MTu92B8gN7sWr75hB9dWAPKhvOdjwrozvtrTiMZ194pTsbwb0hi2hpb6vnOdmV4+94+H9YONo0ZICNXfALG8dhp5wsOdZogeeRlBDPvBJVHD4KNz3WlwJht7YOM/7x0efYvmef9K1zWNSAeQ8cCu06JJm1DU2Sy26na07Vjv/hf0jvpLBwLzRk7CEDjLVo1vI/zeB5IXSexN5oYnxGzCrbf7hrxzH+keNVXaYoxguSjKxBjVpDwBuQmmxEmkSpKCocjqnTr8MP7r4Pi3/+Wzz4+J/xn3/+O377/BsSTZ48PShCcj9bvxHsLw6wwPGT1WhoPAsY1dfH+LFC/FBX5Lqfv5jjp0dRdqfzVS7MLGf1qDh8hDld6PiJ6i7hyydOxdMvv4/XPtuBt8sr8Pe1e/DS6m144cPNeF6iTXj69Y/x4FMv4K6fPozr59yFqbNvxOiJUzGSHnyqwOPyokyUdL5oExS+nzSc+Q8frWJOiHgOVN1QMOqeIQeMtfjGh1/66HB1zWM+n4cFQ9TY3IrN23aGwswQqSeLLsiYOGYkpo4qgL2+HmRiB9n9dnd88j6OfvE2NIlaTBw7skc+Zq0ePl7ZhS9w3CXAWI/8+tX1jQqFvIdpuHXXHlRV17AktKn2Sm7wlpudgbj4ODTtK8fOj9+Fgx6MBuP6churq7D6ud+ietNapJF29ZZ2266e+2Je4P+1p8TwzlLKZUcVtM8J5zH/11u+RSs98FTR6QgLB8nuCJwhGzKT0Xp0Jz5/6pfY8Pf/j5pDB+BxOYPJaD/mRn3VMez4ZBU+euZRbHzxGYj2dhRdMTyUpruHfXZ0otsGnuoHTnoq2j119MJRmRJDzRVRpVLKQ8Ggh33H9dEX6xB8XzHIb2oJnD6wcFphJpJzkmE5dRjfvvbf+PDXD+C9h5dI9MGjy7D5pT+QRq0B5zTDmJeGzNIcli1EbPoNBchTG+E7sXhNHK2yooWiY+YXVcA4njvZ219yY6Cx77fCe+pMmPXG+PFJOmSPyEP2yDwkZiQhwaiX1icNrVEpeanIGpkrxemIj27XvkNHu3F6BhM0SpDR8XzPmOhxogoY2V/VOhrFvTXfZGGDmz3wD6Sob2zG6TP1gUDYXalRISkrBSmkSenFWWCUYEyEqhfZTE5La3tIAkd6FAp0etQqBXQa9eu/eu3rrzpZMeFEFzDOX61VKxGvVvXaGVy3mOMnAwZJN7YUPH7iFD5ZW45X3nofb676BJu+3RVxM75tt/QxjZSH3c4OCRYKUKJO3eH3cn8OhGLnPriAnaOdbPQSIH+lzukjpcgW/lD83gOHUHnyVCgc9HxDB7v//OxLHDpWCbYdYG9kbd35Hd7+8LNgEinuvY8/xzE62goxycNxIt3P/ph2pejiF//6jfX7z3JjwxdVwFgX/Oq18uWGeE2VjqY1Fo5E4c+92In/P1evwf++/T7Wlm9CxZFjOHnqNL6hg91IednJ/JurPsbKdz/Ap2vX42TNaRoAYogkI1DsmlOniXv70dfLP+jKjY1Q1AFj3fDo38uL8tJTjtFZIwv2ILbGkCZK/KDb0toGdnj72bpyvPfJ51Jcb7e6+gZ6pNLcLZqhJErAhUcUZ6eanv94993hvFjyxwRgrEMee718WE5q0lvMH5nYgUOQIqUQIzGJJxIo5PTjV5CViuH5uRf2cK4f8gciScwAxhrz3KrtPy7KNj4WF2FvxuKD2sX83Smghf4QOIEwA0vsnjRiOC/diNzUFPZqmyFighhhxhRgrE+efmfrU+OG5SEp7Ik04/efGGh+Ss6AYkTec/wKMlORn2GUUomiXyN5YvQWc4CxflLKlRhTnIdRhTnQxw9e/ynkMozIz0ZuWgorFhzHIS0lSS4+/nhM9gurZExWLFEXb2OVS9HrMK4kH6V5mbRXi2OsAaPEeC3GFuUh1ZAQkpmXlcb88jVjSzfYTaYrWCDWKKYAM1EnHTxw4C1dQoImPcUAZedaxt4UnlhaiOG5mQOicVnGJIwlDdaqAxt2ns6f8rPTQ9hUHj109Ymamu1ms/lQiBkjnpgBjDrnj2RUbFcoVXf76ahIpVIiPYXOB8OmxPTkREnjxhblIpm073z7kL1mNyw3A8UEDs1+UnY5TYu5mZJmSWF2S0tNRVZ2DkRRLKVB9ADjxQrFDGCi3z+XfZyXYjQibfgkqX84joOBgEkjbWMASky6sVcLRtP6NnlUCbIIVGL1+PGUN06pkDQyNUmP7NRkjKEpMCPZEErLZGZ1rl8hJnnGTwm8QsDqQ6g9QqyY+cUEYBaLZTo4Pi9o0xVMuRlx+pRQJ8VJ2maQwBOEs1VmgBTnpGPmhFE96OrxI8EAZWvgiLwsFNH6lKBVh2Rq1HFIp4EQYnR6MsZcjaS07M4QOwfhsknLVoQYUfacbX0UK+Lz+e4KL54XBORNuSWcJfkTaHpMp/WHPaeSGBd4Y38Fx5ik75FbnZiKnCtu6MGnGfp3PZnR4cQEYAD3I1ovEH4lZJYgY8z0cJbkl8tkSDbokUpTm1Ihl3jnc0vUx5OmxkfMknPFjRH5pPn62rq6v0eMHGJm1AHbvXf/W9RmDVGPH+tATXJWDz5jqOOUSDcmg7YA9JDx3M1QELgMaD2Z8yx/dzIOnwx99rDu7FDY4XTfe/fyhyrmLn7gkXmLV1wRihhiz7lbOggVmrPkp7Pm3Hv//9z50wc70ozGPg9aI02NwSpxZFbqE7QEnEHSuBTSvOTEBCSRoZKYEE+amABmsGTTsVMmGR29TaUKTQLyJkfWLnReKUkGWCzWkW3tbb83WU3bb/rRktq5i5Y+T3RNZ5IhcYYMsLL7Hxg+d/HSX9284P5DNqtzfZvJ8pO6hoaEDrO5z4bGp+Yia8J1faZh2sM0TquJk/4BnI7WOr1Oi3iNGnFksMgivOgTLjCHpkJepghn9fDXNTSiw2wB+4yWfUhhsVoz2ztMK+wOx7pbF9x3fO6SpU/NW7R8So+MA8wYVMBuXfRI/O2Lli2Yu3DZJw6b47DZbH2a9lulTqeTrGVaGagx7HkWOX3+ssbNgi69sM80FxqZXDQOyYVjz5m9+0NPloH9uUC7w8mALDKbrI/aXI6tP1j4k523L1r+aNmSpWNYmoGmQQHs9sXLZ5ctWvoifB1VVrtjZbu54xarzQb253+6N6Di6LHurIjh3AhWY8SE58EUFCrkknb1J8uxEyf7TMbaZrXZ0WGyTLTYbU+53d59ZUuWrStbvOxnty1cdnaf0KeUc0deBGBdhQenvLJFy3Y4Xa6vzFbb8g6TOYX9Icu+/jBJfzSMlaQxpCF3ck9Tn8VdKGVccTPk6sgWY3eZR090fWU8EB+YJQL+wJ1NmQ6aQUw0fbZ3mK9xOl1/kfHi3tuXLP1z2eIV4wKpLvx+0YDNW7J0Qtmi5X/ze72H7Xbn020m0+VmqxWuCF+i0H6mR03Z+xenas/04EdiOFQpcIp9rzWR8kXi+cFh15EatHV+aRkpTZDHtKfyZCTAyOoJJorgsr/zYaGZhQauweFwPwj49sxdsuyt2xct63tRjiAryLpgwIJA+fzYZXfZ76fRBFqAQZvgoOyebi/tO3Dk3O8I7tj+Ldat+xLWAQLMISrRUH8Gq97/Bw4erOhZ1zDOuaZDllQ6xmKeCOTx+hAAzgSXw3W3yGEtTZfvli1cPilC8j5Z5w3YnPuWl0gaJXK7HC7n/R1k5dlsDsl66rOkPiIP9rGOORx2rPliNb7bs0uSYKWOljwXebN1/o0vtmH/ZtPX2LB+HdhUFknssapI2tU1JdtidOX0DAWBY9Olx+2ZD17cUrZk6R/uXPKz1J6pI3POCzAyJH7Oi+Jmj9d9P6k5rKTuXho9kUX3n3vgSGTDY+/Bw3jxb6/gVHV1SJjVrwz5L8Zj6ybny01bsOKx32HnvgM9xB47caIH72IYbIrtoDXOYrUJPq//F27Rs5X6dnl/ZPYLsLKFP72erJ0NpMp/tNnsRlaYx9v1y5L+FNZbGrPFisrOL1aCaT5eux6/ee4v2Lz3EGqbz76l6wMP+wBomR1n18I6kn/oVD3Yu/tP/PlFvLnqw2A1JJd9oit5BvhGxhk6aIYitwAc92LZkuUvnquIcwI2d8my34Hn15ARMdNkMtM65TyXzAuKr+hcx9gU9fxrb+B/33kvJGffiVqcaTWFwrtOW9FhdYXC5+M5WteGf+6ogVcMNL2pw4K9JD9cxvur1+BXz/w/6cvPxuYW6cXU8PiB9Pv9IkjTaLay06MBcTkpxkc/uPdefW9lBGrdSyxl/hMn4j9pBIBpgacf019/5vJIxbH92MmaWvzH757FVzQ9dU/zXWUNGtoDpyKGZCMeWfk1Xv1yP8oP1ICB4PT4umcJhU80duDTHZV4+v1v8cePdkKIC5jyHVYH9hyP/Or3waPH8eBvnsCeioMhOYPpYeunSfqWALcJvPpLtk2KVF6vgM1dvPQVyvCQw+mSRgD5+/Xry1rqSwD7RzgPP/EsKiOaz4Gcu4+dQrPJAp9cA6Neix3H6/HOpsMSCP/+8iop3w4AAALESURBVFd48NUN+M+3NuP3/9yOJ97dJoG69KUv8eyq7fh0ZxWqmwJaajQapf8Hvft4NdhpBXq5/NSYl1a+3UvswLPdbo+kGOBwOXzik5FKiAhY2ZJl73Lgltjp2MVqs0XKF4HHReD1n8WMGI/Hc84Mu46eQqvZivyC/B5p7S4PGk12VDV04HSLWZo2fTTl9EgYl4DdpFlOtxfoERldBi09YMDR/Fh2++JlP+lemx6AlS1Z+iPa4M53udyw2Wle7Z6j13DPXX+vSS8igo36XaRpmsR+W8JdSktISsKB6nqYO//wcpfIGAmYaWr0+/0EA/fY3EVLC8Kr1QWwG1asIJuZe4gt/GwTHJ6wV//Q4NSleC/t1mtaTEjJKYQmMQk8PdTskiBCQKnWwpCZg8SsQklDIySJGRbrUov011vFLHC4P7xiXQBTO3wPEazj2VToDftLaOEZgv7QBBjyBGOGxvVSSxhYDLScEeOQml8CfWpmiAwZuUjJLUJq4XDkjJqI9OIR0CWnDU3l+lkKA6a3pB6vh55o+KmVXF54mi6AkWbN8ZEq9ke7+iosvIAh8ZNpGqfTQ59GgHWSLiUVGr0BcVod+LAXd4akPv0shCM4ektKWKDTKu8dMA58mncAN8S4dJ2jB9iwZxQ5GTPCOCAyYIH1S8zx9mOvhUvXgPVA73ABXo+XViikzlu2TBsskA96lBZPOvN7LmkY64YhI66PadFNdoQo+uF1CoXBCoUA43ghnfaJEqrByO5uX6Ohe9pL4QHoAQKEfSIs8L4IgAlI8/iYCvYOCzcAdbgk4vx6wEszngiuJ2Dwi+lszuwUd8mJkR6QDA9R7AkYaU8Gs/1jpJ6XqtHZAx4yAv1+X0lnEKE1jJ515bH/jxWMiOwSrJEjLnEHsQdcHu/woPgQYB63d5RIi1wwIrIrRmZf4g5qD/h8vtDB6f8BAAD//6Lnq5gAAAAGSURBVAMA6dwLucjPe2sAAAAASUVORK5CYII=";
	var TONES = {
		friendly: {
			labelRu: "Дружелюбный",
			hintRu: "Понятно и с поддержкой"
		},
		strict: {
			labelRu: "Строгий гроссмейстер",
			hintRu: "Сухо и по сути"
		},
		tactical: {
			labelRu: "Тактик-агрессор",
			hintRu: "Атака и жертвы на первом месте"
		}
	};
	var DAVID = {
		id: "david",
		nameRu: "Дэвид",
		avatarDataUrl: david_default,
		url: ""
	};
	function loadChoice() {
		const saved = readSetting("coach", {});
		return {
			id: typeof saved.id === "string" ? saved.id : DAVID.id,
			tone: saved.tone && saved.tone in TONES ? saved.tone : "friendly"
		};
	}
	var saveChoice = (choice) => writeSetting("coach", choice);
	function coachList(harvested, tone) {
		const david = harvested.find((coach) => coach.id === DAVID.id);
		const others = harvested.filter((coach) => coach.id !== DAVID.id);
		others.sort((a, b) => a.nameRu.localeCompare(b.nameRu, "ru"));
		return [{
			...david ?? DAVID,
			source: david ? "chesscom_harvested" : "bundled"
		}, ...others.map((coach) => ({
			...coach,
			source: "chesscom_harvested"
		}))].map(({ id, nameRu, avatarDataUrl, source }) => ({
			id,
			nameRu,
			avatarDataUrl,
			source,
			tone
		}));
	}
	function voiceScore(voice) {
		let score = 0;
		if (/natural|neural|online/i.test(voice.name)) score += 4;
		if (/google|yandex/i.test(voice.name)) score += 3;
		if (/enhanced|premium|milena|yuri/i.test(voice.name)) score += 2;
		if (voice.default) score += 1;
		return score;
	}
	function pickRussianVoice(voices) {
		return voices.filter((voice) => /^ru\b/i.test(voice.lang.replace("_", "-"))).sort((a, b) => voiceScore(b) - voiceScore(a))[0] ?? null;
	}
	var isSpeechSupported = () => typeof speechSynthesis !== "undefined";
	function speak(text) {
		if (!isSpeechSupported()) return;
		speechSynthesis.cancel();
		const utterance = new SpeechSynthesisUtterance(toSpeech(text));
		utterance.lang = "ru-RU";
		const voice = pickRussianVoice(speechSynthesis.getVoices());
		if (voice) utterance.voice = voice;
		speechSynthesis.speak(utterance);
	}
	function stopSpeaking() {
		if (isSpeechSupported()) speechSynthesis.cancel();
	}
	function formatClock(seconds) {
		const whole = Math.floor(seconds);
		const minutes = Math.floor(whole / 60);
		const hours = Math.floor(minutes / 60);
		const pad = (value) => String(value).padStart(2, "0");
		const tenths = seconds < 20 ? `,${Math.floor(seconds * 10 + 1e-6) % 10}` : "";
		return hours > 0 ? `${hours}:${pad(minutes % 60)}:${pad(whole % 60)}` : `${minutes}:${pad(whole % 60)}${tenths}`;
	}
	function moveNumber(move) {
		return `${move.fenBefore.split(" ")[5]}${move.color === "w" ? ". " : "… "}`;
	}
	function CoachCard({ coach, move, clockSec, text }) {
		return a$1("section", {
			class: "coach",
			"aria-label": `Тренер ${coach.nameRu}`,
			children: [a$1("img", {
				src: coach.avatarDataUrl,
				alt: `Тренер ${coach.nameRu}`
			}), a$1("div", {
				class: "bubble",
				"aria-live": "polite",
				children: [move && a$1("div", {
					class: "bubble-head",
					children: [
						a$1(BadgeIcon, { badge: move.badge }),
						a$1("span", { children: [moveNumber(move), move.playedSan] }),
						clockSec !== null && a$1("span", {
							class: "clock",
							title: "Осталось на часах",
							children: formatClock(clockSec)
						}),
						a$1("span", {
							class: "eval",
							children: evalText(move.evalAfter, move.color)
						})
					]
				}), a$1("p", { children: text })]
			})]
		});
	}
	function CoachMenu({ coaches, choice, onChange }) {
		return a$1("section", {
			class: "card coach-menu",
			"aria-label": "Выбор тренера",
			children: [
				a$1("div", {
					class: "portraits",
					role: "group",
					"aria-label": "Тренер",
					children: coaches.map((coach) => a$1("button", {
						type: "button",
						"aria-pressed": coach.id === choice.id,
						onClick: () => onChange({
							...choice,
							id: coach.id
						}),
						children: [a$1("img", {
							src: coach.avatarDataUrl,
							alt: ""
						}), coach.nameRu]
					}, coach.id))
				}),
				coaches.length === 1 && a$1("p", {
					class: "muted small",
					children: "Остальные портреты появятся сами, когда вы откроете на Chess.com выбор тренера."
				}),
				a$1("fieldset", { children: [a$1("legend", { children: "Стиль речи" }), Object.entries(TONES).map(([tone, { labelRu, hintRu }]) => a$1("label", { children: [a$1("input", {
					type: "radio",
					name: "cpc-tone",
					checked: tone === choice.tone,
					onChange: () => onChange({
						...choice,
						tone
					})
				}), a$1("span", { children: [
					labelRu,
					" ",
					a$1("small", {
						class: "muted",
						children: hintRu
					})
				] })] }, tone))] })
			]
		});
	}
	var WIDTH = 396;
	var HEIGHT = 92;
	function whiteWinPct(move) {
		return move.color === "w" ? move.evalAfter.winPct : 100 - move.evalAfter.winPct;
	}
	function EvalGraph({ moves, selectedPly, onSelect }) {
		const [hovered, setHovered] = s(null);
		const first = moves[0];
		if (!first) return null;
		const x = (ply) => ply / moves.length * WIDTH;
		const y = (win) => HEIGHT - win / 100 * HEIGHT;
		const start = first.linesBefore[0].winPct;
		const points = [{
			ply: 0,
			win: first.color === "w" ? start : 100 - start
		}];
		for (const move of moves) if (move) points.push({
			ply: move.ply,
			win: whiteWinPct(move)
		});
		const line = points.map(({ ply, win }) => `${x(ply).toFixed(1)},${y(win).toFixed(1)}`).join(" L");
		const end = x(points.at(-1).ply).toFixed(1);
		const plyAt = (event) => {
			const box = event.currentTarget.getBoundingClientRect();
			const ply = Math.round((event.clientX - box.left) / box.width * moves.length);
			return Math.min(moves.length, Math.max(1, ply));
		};
		const active = hovered === null ? null : moves[hovered - 1];
		const guide = hovered ?? selectedPly;
		return a$1("div", {
			class: "graph",
			children: [
				a$1("svg", {
					viewBox: `0 0 ${WIDTH} ${HEIGHT}`,
					preserveAspectRatio: "none",
					role: "img",
					"aria-label": "График шансов белых по ходам партии. Те же оценки есть в списке ходов.",
					onPointerMove: (event) => setHovered(plyAt(event)),
					onPointerLeave: () => setHovered(null),
					onClick: (event) => onSelect(plyAt(event)),
					children: [
						a$1("path", {
							d: `M0,${HEIGHT} L${line} L${end},${HEIGHT} Z`,
							fill: "#f1efec"
						}),
						a$1("line", {
							x1: "0",
							x2: WIDTH,
							y1: HEIGHT / 2,
							y2: HEIGHT / 2,
							class: "middle"
						}),
						guide !== null && a$1("line", {
							x1: x(guide),
							x2: x(guide),
							y1: "0",
							y2: HEIGHT,
							class: "guide"
						})
					]
				}),
				moves.map((move) => move?.isKeyMoment && a$1("span", {
					class: "marker",
					style: {
						left: `${move.ply / moves.length * 100}%`,
						top: `${100 - whiteWinPct(move)}%`,
						background: BADGES[move.badge].color
					}
				}, move.ply)),
				active && a$1("div", {
					class: "tooltip",
					style: hovered > moves.length / 2 ? { right: `${100 - hovered / moves.length * 100}%` } : { left: `${hovered / moves.length * 100}%` },
					children: [
						a$1("b", { children: evalText(active.evalAfter, active.color) }),
						" ",
						moveNumber(active),
						active.playedSan,
						", ",
						BADGES[active.badge].labelRu.toLowerCase()
					]
				})
			]
		});
	}
	function ExplainCard({ explanation, askAi }) {
		const [ai, setAi] = s({
			status: "idle",
			text: ""
		});
		const ask = () => {
			setAi({
				status: "loading",
				text: ""
			});
			askAi().then((text) => setAi({
				status: "done",
				text
			}), (error) => setAi({
				status: "error",
				text: error.message
			}));
		};
		return a$1("section", {
			class: "card explain",
			"aria-label": "Пояснение хода",
			children: [explanation.sections.map(({ title, text }) => a$1("div", { children: [a$1("h3", { children: title }), a$1("p", { children: text })] }, title)), askAi && a$1("div", {
				"aria-live": "polite",
				children: [
					ai.status === "done" && a$1($, { children: [a$1("h3", { children: "Подробнее от тренера (ИИ)" }), a$1("p", { children: ai.text })] }),
					ai.status === "error" && a$1("p", {
						role: "alert",
						children: ai.text
					}),
					ai.status !== "done" && a$1("button", {
						type: "button",
						class: "button",
						disabled: ai.status === "loading",
						onClick: ask,
						children: ai.status === "loading" ? "Тренер думает…" : "✨ Подробнее от тренера (ИИ)"
					})
				]
			})]
		});
	}
	var AUTOPLAY_MS = 1e3;
	var ICONS = {
		first: "M6 5h2.4v14H6zM18.5 6.7L16.8 5l-7 7 7 7 1.7-1.7L13.2 12z",
		previous: "M15.7 6.7L14 5l-7 7 7 7 1.7-1.7L10.4 12z",
		play: "M7 4.5l12.5 7.5L7 19.5z",
		pause: "M6.5 5h4v14h-4zM13.5 5h4v14h-4z",
		next: "M8.3 6.7L10 5l7 7-7 7-1.7-1.7 5.3-5.3z",
		last: "M15.6 5H18v14h-2.4zM5.5 6.7L7.2 5l7 7-7 7-1.7-1.7 5.3-5.3z"
	};
	function MoveControls({ ply, lastPly, onSelect }) {
		const [playing, setPlaying] = s(false);
		const current = ply ?? 0;
		const atEnd = current >= lastPly;
		y(() => {
			if (!playing) return void 0;
			if (atEnd) {
				setPlaying(false);
				return;
			}
			const timer = setTimeout(() => onSelect(current + 1), AUTOPLAY_MS);
			return () => clearTimeout(timer);
		}, [
			playing,
			current,
			atEnd
		]);
		const button = (icon, label, disabled, action) => a$1("button", {
			type: "button",
			"aria-label": label,
			title: label,
			disabled,
			onClick: action,
			children: a$1("svg", {
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: a$1("path", {
					d: ICONS[icon],
					fill: "currentColor"
				})
			})
		});
		const go = (target) => () => {
			setPlaying(false);
			onSelect(target);
		};
		return a$1("nav", {
			class: "controls",
			"aria-label": "Листание партии",
			children: [
				button("first", "К начальной позиции", current === 0, go(0)),
				button("previous", "Предыдущий ход", current === 0, go(current - 1)),
				playing ? button("pause", "Пауза", false, () => setPlaying(false)) : button("play", "Просмотр партии", false, () => {
					if (atEnd || current === 0) onSelect(1);
					setPlaying(true);
				}),
				button("next", "Следующий ход", atEnd, go(current + 1)),
				button("last", "К последнему ходу", atEnd, go(lastPly))
			]
		});
	}
	function MoveList({ moves, analysis, selectedPly, onSelect }) {
		const selected = _(null);
		const list = _(null);
		y(() => {
			const row = selected.current;
			const box = list.current;
			if (!row || !box) return;
			const offset = row.getBoundingClientRect().top - box.getBoundingClientRect().top;
			box.scrollTop += offset - (box.clientHeight - row.clientHeight) / 2;
		}, [selectedPly]);
		return a$1("div", {
			class: "moves card",
			role: "group",
			"aria-label": "Ходы партии",
			ref: list,
			children: moves.flatMap((move, i) => {
				const result = analysis[i];
				const isSelected = move.ply === selectedPly;
				const button = a$1("button", {
					type: "button",
					class: "move",
					"aria-pressed": isSelected,
					ref: isSelected ? selected : void 0,
					onClick: () => onSelect(move.ply),
					children: [
						result && a$1(BadgeIcon, { badge: result.badge }),
						a$1("span", { children: move.san }),
						result && a$1("span", {
							class: "score",
							children: evalText(result.evalAfter, move.color)
						})
					]
				}, move.ply);
				const number = a$1("span", {
					class: "number",
					children: [move.fenBefore.split(" ")[5], "."]
				}, `n${move.ply}`);
				if (move.color === "w") return [number, button];
				return i === 0 ? [
					number,
					a$1("span", { children: "…" }, "gap"),
					button
				] : [button];
			})
		});
	}
	function formatPercent(value) {
		if (value > 0 && value < 1) return "<1%";
		return `${Math.round(value)}%`;
	}
	function sharpnessLevel(value) {
		if (value <= 25) return {
			labelRu: "спокойная",
			color: "#81b64c"
		};
		if (value <= 55) return {
			labelRu: "напряжённая",
			color: "#f7c631"
		};
		return {
			labelRu: "критически острая",
			color: "#fa6a3d"
		};
	}
	function formatDelta(value) {
		if (value === 0) return "0";
		return value > 0 ? `+${value}` : `−${Math.abs(value)}`;
	}
	var SOURCE_RU = {
		maia: "Прогноз Maia",
		lichess: "Партии Lichess",
		hybrid: "Maia и партии Lichess"
	};
	function ProMetricsCard({ move, elo, message }) {
		const pro = move?.pro;
		if (!move || !pro) return a$1("section", {
			class: "card pro",
			"aria-label": "Pro-метрики",
			children: [a$1("h3", { children: "Pro-метрики" }), a$1("p", {
				class: "muted",
				children: message
			})]
		});
		const level = sharpnessLevel(pro.sharpness);
		const top = pro.amateurTopMoves;
		const source = top[0]?.source ?? "maia";
		const rows = top.some((item) => item.uci === move.playedUci) ? top : [...top.slice(0, 2), {
			uci: move.playedUci,
			san: move.playedSan,
			probability: pro.humanFindPct / 100,
			source
		}];
		return a$1("section", {
			class: "card pro",
			"aria-label": "Pro-метрики",
			children: [
				a$1("dl", {
					class: "tiles",
					children: [
						a$1("div", { children: [a$1("dt", { children: "Нашли бы" }), a$1("dd", { children: formatPercent(pro.humanFindPct) })] }),
						a$1("div", { children: [a$1("dt", { children: "Острота" }), a$1("dd", { children: [
							a$1("span", {
								class: "dot",
								style: { background: level.color }
							}),
							pro.sharpness,
							a$1("small", { children: level.labelRu })
						] })] }),
						a$1("div", { children: [a$1("dt", { children: "Рейтинг*" }), a$1("dd", { children: formatDelta(pro.moveRatingDelta) })] })
					]
				}),
				a$1("h3", { children: "Что сыграли бы любители" }),
				a$1("ul", {
					class: "bars",
					children: rows.map((item) => a$1("li", {
						class: item.uci === move.playedUci ? "played" : void 0,
						children: [
							a$1("span", {
								class: "san",
								children: item.san
							}),
							a$1("span", {
								class: "bar",
								children: a$1("span", { style: {
									width: `${item.probability * 100}%`,
									background: barColor(item.uci, move)
								} })
							}),
							a$1("span", {
								class: "value",
								children: formatPercent(item.probability * 100)
							})
						]
					}, item.uci))
				}),
				a$1("p", {
					class: "muted small",
					children: [
						SOURCE_RU[source],
						" для рейтинга ",
						elo,
						". Зелёным отмечен лучший ход."
					]
				})
			]
		});
	}
	function barColor(uci, move) {
		if (uci === move.bestUci) return "#81b64c";
		return uci === move.playedUci && move.winLossPct > 6.5 ? "#fa6a3d" : "#c9a24b";
	}
	function DataTransfer() {
		const [message, setMessage] = s(null);
		const input = _(null);
		const download = async () => {
			try {
				const backup = await exportBackup();
				const url = URL.createObjectURL(new Blob([JSON.stringify(backup)], { type: "application/json" }));
				const link = document.createElement("a");
				link.href = url;
				link.download = `chess-pro-coach-${backup.exportedAt.slice(0, 10)}.json`;
				link.click();
				setTimeout(() => URL.revokeObjectURL(url), 1e4);
				setMessage({
					text: `В файле: находок ${backup.finds.length}, разборов ${backup.reviews.length}. Ключи и токены не сохранены.`,
					isError: false
				});
			} catch (error) {
				setMessage({
					text: `Не удалось сохранить файл: ${error.message}`,
					isError: true
				});
			}
		};
		const upload = async (file) => {
			try {
				const { finds, reviews } = await importBackup(await file.text());
				setMessage({
					text: `Добавлено: находок ${finds}, разборов ${reviews}.`,
					isError: false
				});
				document.dispatchEvent(new Event(LIBRARY_EVENT));
			} catch (error) {
				setMessage({
					text: error.message,
					isError: true
				});
			}
		};
		return a$1("div", {
			class: "transfer",
			children: [
				a$1("h3", { children: "Коллекция, история и настройки" }),
				a$1("div", {
					class: "row",
					children: [a$1("button", {
						type: "button",
						class: "button",
						onClick: () => void download(),
						children: "Экспорт в JSON"
					}), a$1("button", {
						type: "button",
						class: "button",
						onClick: () => input.current?.click(),
						children: "Импорт из JSON"
					})]
				}),
				a$1("input", {
					ref: input,
					type: "file",
					accept: ".json,application/json",
					hidden: true,
					"aria-label": "Файл для импорта",
					onChange: (event) => {
						const file = event.currentTarget.files?.[0];
						event.currentTarget.value = "";
						if (file) upload(file);
					}
				}),
				message && a$1("p", {
					role: message.isError ? "alert" : "status",
					children: message.text
				})
			]
		});
	}
	function loadKeys() {
		return {
			nicks: loadNicks(),
			lichessToken: readSetting("lichessToken", ""),
			llm: {
				...NO_LLM,
				...readSetting("llm", {})
			}
		};
	}
	function saveKeys(keys) {
		writeSetting("lichessToken", keys.lichessToken);
		writeSetting("llm", keys.llm);
		saveNicks(keys.nicks);
	}
	function useLibraryChange(onChange) {
		y(() => {
			document.addEventListener(LIBRARY_EVENT, onChange);
			return () => document.removeEventListener(LIBRARY_EVENT, onChange);
		}, []);
	}
	function Settings({ keys, onSave, isOpen = false }) {
		const [draft, setDraft] = s(keys);
		const [saved, setSaved] = s(false);
		const stored = _(JSON.stringify(keys));
		useLibraryChange(() => {
			const next = loadKeys();
			if (JSON.stringify(next) === stored.current) return;
			stored.current = JSON.stringify(next);
			setDraft(next);
			setSaved(false);
			onSave(next);
		});
		const edit = (change) => {
			setDraft({
				...draft,
				...change
			});
			setSaved(false);
		};
		const { llm } = draft;
		const nicks = {
			...NO_NICKS,
			...draft.nicks
		};
		const defaults = llm.provider === "none" ? null : LLM_DEFAULTS[llm.provider];
		return a$1("details", {
			class: "card settings",
			open: isOpen,
			children: [
				a$1("summary", { children: "Настройки" }),
				a$1("form", {
					class: "manual",
					onSubmit: (event) => {
						event.preventDefault();
						const next = {
							nicks: {
								chesscom: nicks.chesscom.trim(),
								lichess: nicks.lichess.trim()
							},
							lichessToken: draft.lichessToken.trim(),
							llm: {
								...llm,
								apiKey: llm.apiKey.trim(),
								model: llm.model.trim() || (defaults?.model ?? "")
							}
						};
						saveKeys(next);
						stored.current = JSON.stringify(next);
						onSave(next);
						setSaved(true);
					},
					children: [
						a$1("label", {
							for: "cpc-nick-cc",
							children: "Мой ник на Chess.com"
						}),
						a$1("input", {
							id: "cpc-nick-cc",
							autocomplete: "off",
							spellcheck: false,
							value: nicks.chesscom,
							onInput: (event) => edit({ nicks: {
								...nicks,
								chesscom: event.currentTarget.value
							} })
						}),
						a$1("label", {
							for: "cpc-nick-li",
							children: "Мой ник на Lichess"
						}),
						a$1("input", {
							id: "cpc-nick-li",
							autocomplete: "off",
							spellcheck: false,
							value: nicks.lichess,
							onInput: (event) => edit({ nicks: {
								...nicks,
								lichess: event.currentTarget.value
							} })
						}),
						a$1("p", {
							class: "muted small",
							children: "По нику в коллекцию попадают только ваши блестящие ходы."
						}),
						a$1("label", {
							for: "cpc-token",
							children: "Токен Lichess (необязательно)"
						}),
						a$1("p", {
							class: "muted small",
							children: "С ним виден список партий Lichess, а проценты в дебюте уточняются по реальным партиям. Создайте на сайте Lichess личный токен без единой галочки прав."
						}),
						a$1("input", {
							id: "cpc-token",
							type: "password",
							autocomplete: "off",
							value: draft.lichessToken,
							onInput: (event) => edit({ lichessToken: event.currentTarget.value })
						}),
						a$1("label", {
							for: "cpc-llm",
							children: "Рассказ от ИИ (необязательно)"
						}),
						a$1("p", {
							class: "muted small",
							children: "Модель получает только посчитанные факты об одном ходе. Запросы оплачиваются по вашему ключу."
						}),
						a$1("select", {
							id: "cpc-llm",
							value: llm.provider,
							onChange: (event) => {
								const provider = event.currentTarget.value;
								edit({ llm: {
									provider,
									apiKey: "",
									model: provider === "none" ? "" : LLM_DEFAULTS[provider].model
								} });
							},
							children: [a$1("option", {
								value: "none",
								children: "Выключен"
							}), Object.entries(LLM_DEFAULTS).map(([id, { labelRu }]) => a$1("option", {
								value: id,
								children: labelRu
							}, id))]
						}),
						defaults && a$1($, { children: [
							llm.provider !== "ollama" && a$1($, { children: [a$1("label", {
								for: "cpc-llm-key",
								children: "Ключ API"
							}), a$1("input", {
								id: "cpc-llm-key",
								type: "password",
								autocomplete: "off",
								value: llm.apiKey,
								onInput: (event) => edit({ llm: {
									...llm,
									apiKey: event.currentTarget.value
								} })
							})] }),
							a$1("label", {
								for: "cpc-llm-model",
								children: "Модель"
							}),
							a$1("input", {
								id: "cpc-llm-model",
								value: llm.model,
								spellcheck: false,
								onInput: (event) => edit({ llm: {
									...llm,
									model: event.currentTarget.value
								} })
							})
						] }),
						a$1("p", {
							class: "muted small",
							children: "Ключи хранятся только в вашем браузере."
						}),
						a$1("button", {
							type: "submit",
							class: "button",
							children: saved ? "Сохранено" : "Сохранить"
						})
					]
				}),
				a$1(DataTransfer, {})
			]
		});
	}
	var player = ({ name, rating }) => rating ? `${name} (${rating})` : name;
	var percent = (value) => value === null || value === void 0 ? "—" : `${Math.round(value)}%`;
	function Summary({ game, moves, accuracy, ratings }) {
		const count = (color, badge) => moves.filter((move) => move?.color === color && move.badge === badge).length;
		return a$1("section", {
			class: "card",
			"aria-label": "Сводка партии",
			children: [a$1("table", {
				class: "summary",
				children: [a$1("thead", { children: a$1("tr", { children: [
					a$1("td", { children: game.result === "*" ? "" : game.result.replaceAll("1/2", "½") }),
					a$1("th", {
						scope: "col",
						children: player(game.white)
					}),
					a$1("th", {
						scope: "col",
						children: player(game.black)
					})
				] }) }), a$1("tbody", { children: [
					a$1("tr", {
						class: "accuracy",
						children: [
							a$1("th", {
								scope: "row",
								children: "Точность"
							}),
							a$1("td", { children: percent(accuracy?.white) }),
							a$1("td", { children: percent(accuracy?.black) })
						]
					}),
					a$1("tr", {
						class: "rating",
						children: [
							a$1("th", {
								scope: "row",
								children: "Рейтинг*"
							}),
							a$1("td", { children: ratings?.white ?? "—" }),
							a$1("td", { children: ratings?.black ?? "—" })
						]
					}),
					BADGE_ORDER.map((badge) => a$1("tr", { children: [
						a$1("th", {
							scope: "row",
							children: a$1("span", {
								class: "label",
								children: [a$1(BadgeIcon, { badge }), BADGES[badge].labelRu]
							})
						}),
						a$1("td", { children: count("w", badge) }),
						a$1("td", { children: count("b", badge) })
					] }, badge))
				] })]
			}), a$1("p", {
				class: "muted small",
				children: "* Оценка уровня игры в этой партии, а не официальный рейтинг."
			})]
		});
	}
	var VARIATION_PLIES = 6;
	var VARIATION_STEP_MS = 1100;
	function variationFens(move) {
		const chess = new Chess(move.fenBefore);
		const fens = [chess.fen()];
		for (const san of move.linesBefore[0].pvSan.slice(0, VARIATION_PLIES)) {
			chess.move(san);
			fens.push(chess.fen());
		}
		return fens;
	}
	function loadProfile() {
		const saved = readSetting("depthProfile", "standard");
		return saved in PROFILES ? saved : "standard";
	}
	var positionKey = (fen) => fen.split(" ").slice(0, 4).join(" ");
	function isRepetition(game, ply) {
		const key = positionKey(game.moves[ply - 1].fenAfter);
		return [game.initialFen, ...game.moves.slice(0, ply).map((move) => move.fenAfter)].filter((fen) => positionKey(fen) === key).length >= 3;
	}
	function LauncherButton({ onOpen }) {
		return a$1("button", {
			type: "button",
			class: "launcher",
			onClick: onOpen,
			children: [a$1("img", {
				src: coachList([], "friendly")[0].avatarDataUrl,
				alt: ""
			}), "Pro-разбор (Дэвид)"]
		});
	}
	function ManualPgn({ onSubmit }) {
		const [pgn, setPgn] = s("");
		const [error, setError] = s(null);
		return a$1("form", {
			class: `manual card${error ? " error" : ""}`,
			onSubmit: (event) => {
				event.preventDefault();
				setError(onSubmit(pgn));
			},
			children: [
				a$1("label", {
					for: "cpc-pgn",
					children: "Вставьте PGN партии"
				}),
				a$1("textarea", {
					id: "cpc-pgn",
					value: pgn,
					spellcheck: false,
					placeholder: "1. e4 e5 2. Nf3 Nc6 …",
					onInput: (event) => setPgn(event.currentTarget.value)
				}),
				error && a$1("p", {
					role: "alert",
					children: error
				}),
				a$1("button", {
					type: "submit",
					class: "button primary",
					children: "Разобрать PGN"
				})
			]
		});
	}
	function coachMessage(state, verdict, isAtStart) {
		if (!verdict.allowed) return verdict.messageRu;
		if (isAtStart) return "Начальная позиция. Листайте ходы кнопками внизу.";
		switch (state.status) {
			case "loading": return "Готовлю движок. При первом запуске он скачивается, дальше берётся из памяти браузера.";
			case "analyzing": return "Проверяю партию ход за ходом. Готовые ходы уже можно открывать.";
			case "loading-maia": return "Ходы проверены. Загружаю модель, которая играет как человек: это нужно один раз.";
			case "pro": return "Смотрю, что сыграли бы любители и где легко ошибиться.";
			case "done":
				if (state.isSaved) return `Открыт сохранённый разбор: ${PROFILES[state.profile].labelRu.toLowerCase()}. Выберите ход в списке или листайте кнопками внизу.`;
				return "Разбор готов. Выберите ход в списке или листайте кнопками внизу.";
			case "stopped": return "Разбор остановлен. Посчитанные ходы остались в списке.";
			case "error": return "Разбор не удался. Причина указана ниже.";
			default: return "Вставьте PGN, и я разберу партию.";
		}
	}
	var STAGE_RU = {
		loading: "Загрузка Stockfish 19",
		analyzing: "Анализ партии",
		"loading-maia": "Загрузка Maia",
		pro: "Pro-метрики"
	};
	function proMessage(state, isMoveSelected) {
		if (STAGE_RU[state.status]) return "Появятся, когда закончится анализ.";
		if (state.notice) return state.notice;
		if (state.status !== "done") return "Посчитаются вместе с разбором партии.";
		return isMoveSelected ? "Для этого хода метрик нет." : "Выберите ход, чтобы увидеть метрики.";
	}
	function ShadowPanel({ session, verdict, capture, harvested, onShowPly, onScene, bottomSide, initialPly = null, onOpenSite, onClose }) {
		const isDocked = onClose === void 0;
		const [state, setState] = s(session.state);
		const [profile, setProfile] = s(loadProfile);
		const [keys, setKeys] = s(loadKeys);
		const [choice, setChoice] = s(loadChoice);
		const [isMenuOpen, setMenuOpen] = s(false);
		const [voice, setVoice] = s(() => isSpeechSupported() && readSetting("voice", false));
		const [isExplaining, setExplaining] = s(false);
		const [variationStep, setVariationStep] = s(null);
		const [isVariationPlaying, setVariationPlaying] = s(false);
		const [selectedPly, setSelectedPly] = s(null);
		const [manual, setManual] = s(false);
		const [captureError, setCaptureError] = s(null);
		const panel = _(null);
		y(() => session.subscribe(() => setState(session.state)), [session]);
		useLibraryChange(() => {
			setProfile(loadProfile());
			setChoice(loadChoice());
			setVoice(isSpeechSupported() && readSetting("voice", false));
		});
		const analyse = (game, recompute = false) => {
			setSelectedPly(initialPly === null ? null : Math.min(initialPly, game.moves.length));
			setManual(false);
			setCaptureError(null);
			session.start(game, {
				profile,
				lichessToken: keys.lichessToken,
				ownSide: ownSide(game, keys.nicks, bottomSide()),
				recompute
			});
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
		const stage = STAGE_RU[state.status];
		const busy = stage !== void 0;
		const index = selectedPly === null ? -1 : selectedPly - 1;
		const selected = state.moves[index] ?? null;
		const keyPlies = state.moves.flatMap((move) => move?.isKeyMoment ? [move.ply] : []);
		const previousKey = keyPlies.findLast((ply) => ply < (selectedPly ?? 0));
		const nextKey = keyPlies.find((ply) => ply > (selectedPly ?? 0));
		const coaches = coachList(harvested, choice.tone);
		const coach = coaches.find((item) => item.id === choice.id) ?? coaches[0];
		const elo = game ? playerElo(game, selected?.color ?? "w") : 0;
		const explanation = A(() => game && selected ? explainMove({
			move: selected,
			previous: state.moves[index - 1] ?? null,
			openingRu: state.opening?.nameRu ?? null,
			tone: choice.tone,
			elo,
			isRepetition: isRepetition(game, selected.ply)
		}) : null, [
			game,
			selected,
			choice.tone
		]);
		const variation = A(() => selected ? variationFens(selected) : [], [selected]);
		const lastStep = variation.length - 1;
		const closeVariation = () => {
			setVariationStep(null);
			setVariationPlaying(false);
		};
		const toggleBest = () => {
			if (!selected) return;
			if (variationStep === null) setVariationStep(0);
			else closeVariation();
		};
		y(closeVariation, [selectedPly, game]);
		y(() => {
			if (!isVariationPlaying || variationStep === null) return void 0;
			if (variationStep >= lastStep) {
				setVariationPlaying(false);
				return;
			}
			const timer = setTimeout(() => setVariationStep(variationStep + 1), VARIATION_STEP_MS);
			return () => clearTimeout(timer);
		}, [
			isVariationPlaying,
			variationStep,
			lastStep
		]);
		const shownPly = _(null);
		const showPly = (current, ply) => {
			if (shownPly.current === ply) return;
			shownPly.current = ply;
			onShowPly(current, ply);
		};
		y(() => {
			shownPly.current = null;
		}, [game]);
		const bestLine = selected?.linesBefore[0].pvUci.join(" ");
		y(() => {
			if (!game || selectedPly === null) onScene(null);
			else if (selectedPly === 0) {
				showPly(game, 0);
				onScene({
					fen: game.initialFen,
					isVariation: true
				});
			} else if (variationStep === null || !selected) {
				showPly(game, selectedPly);
				const played = game.moves[selectedPly - 1];
				onScene({
					fen: played.fenAfter,
					...selected && { badge: {
						square: played.uci.slice(2, 4),
						badge: selected.badge
					} }
				});
			} else if (variationStep === 0) {
				const squares = {
					from: selected.bestUci.slice(0, 2),
					to: selected.bestUci.slice(2, 4)
				};
				showPly(game, selectedPly - 1);
				onScene({
					fen: selected.fenBefore,
					arrow: squares,
					highlights: [squares.from, squares.to],
					isVariation: selectedPly === 1
				});
			} else {
				const uci = selected.linesBefore[0].pvUci[variationStep - 1];
				onScene({
					fen: variation[variationStep],
					highlights: [uci.slice(0, 2), uci.slice(2, 4)],
					isVariation: true
				});
			}
		}, [
			game,
			selectedPly,
			selected?.badge,
			bestLine,
			variationStep
		]);
		y(() => () => {
			onScene(null);
			stopSpeaking();
		}, []);
		const coachText = variationStep !== null && selected ? variationStep === 0 ? compareWithBest(selected, state.moves[index - 1] ?? null, choice.tone) : `Вариант: ${formatLine(selected.fenBefore, selected.linesBefore[0].pvSan, variationStep)}` : explanation?.short ?? coachMessage(state, verdict, selectedPly === 0);
		y(() => {
			if (!voice) return;
			if (variationStep) return;
			if (isExplaining && explanation && variationStep === null) speak(explanation.sections.map(({ text }) => text).join(" "));
			else if (explanation) speak(coachText);
			else stopSpeaking();
		}, [
			voice,
			game,
			selectedPly,
			explanation !== null,
			isExplaining,
			variationStep === 0,
			choice.tone
		]);
		y(() => {
			const onKeyDown = (event) => {
				const target = event.composedPath()[0];
				const typing = target instanceof HTMLElement && (target.isContentEditable || target.matches("textarea, select, input"));
				if (!verdict.allowed || !game || typing || event.ctrlKey || event.altKey || event.metaKey) return;
				const action = {
					Space: target instanceof Element && target.closest("button, summary, a, label") && !target.closest(".moves, .controls") ? void 0 : toggleBest,
					KeyE: () => setExplaining(!isExplaining),
					Escape: variationStep === null ? void 0 : closeVariation
				}[event.code];
				if (action && selected) {
					event.preventDefault();
					event.stopImmediatePropagation();
					panel.current?.focus();
					action();
					return;
				}
				const last = game.moves.length;
				const current = selectedPly ?? 0;
				const next = {
					ArrowLeft: Math.max(0, current - 1),
					ArrowRight: Math.min(last, current + 1),
					ArrowUp: 0,
					ArrowDown: last,
					KeyK: nextKey
				}[event.code];
				if (next === void 0) return;
				event.preventDefault();
				event.stopImmediatePropagation();
				setSelectedPly(next);
			};
			window.addEventListener("keydown", onKeyDown, true);
			return () => window.removeEventListener("keydown", onKeyDown, true);
		}, [
			verdict.allowed,
			game,
			selectedPly,
			selected,
			nextKey,
			variationStep,
			isExplaining
		]);
		return a$1("div", {
			class: isDocked ? "panel docked" : "panel",
			role: isDocked ? "region" : "dialog",
			"aria-label": "Pro-разбор партии",
			tabIndex: -1,
			ref: panel,
			children: [
				a$1("header", {
					class: "header",
					children: [
						a$1("button", {
							type: "button",
							class: "coach-button",
							"aria-expanded": isMenuOpen,
							title: "Тренер и стиль речи",
							onClick: () => setMenuOpen(!isMenuOpen),
							children: [
								a$1("img", {
									src: coach.avatarDataUrl,
									alt: ""
								}),
								coach.nameRu,
								" ",
								a$1("span", {
									"aria-hidden": "true",
									children: "▾"
								})
							]
						}),
						a$1("select", {
							"aria-label": "Глубина анализа",
							value: profile,
							onChange: (event) => {
								const value = event.currentTarget.value;
								setProfile(value);
								writeSetting("depthProfile", value);
							},
							children: Object.entries(PROFILES).map(([id, { labelRu, depth }]) => a$1("option", {
								value: id,
								children: [
									labelRu,
									" (",
									depth,
									")"
								]
							}, id))
						}),
						isSpeechSupported() && a$1("button", {
							type: "button",
							class: "icon-button",
							"aria-label": "Озвучка",
							title: "Озвучка комментариев",
							"aria-pressed": voice,
							onClick: () => {
								if (voice) stopSpeaking();
								setVoice(!voice);
								writeSetting("voice", !voice);
							},
							children: voice ? "🔊" : "🔇"
						}),
						onOpenSite && game && a$1("button", {
							type: "button",
							class: "icon-button",
							"aria-label": "Открыть полный разбор",
							title: "Открыть полный разбор на весь экран",
							onClick: () => onOpenSite(game),
							children: "⛶"
						}),
						onClose && a$1("button", {
							type: "button",
							class: "icon-button",
							"aria-label": "Закрыть",
							onClick: onClose,
							children: "×"
						})
					]
				}),
				isMenuOpen && a$1(CoachMenu, {
					coaches,
					choice: {
						...choice,
						id: coach.id
					},
					onChange: (next) => {
						setChoice(next);
						saveChoice(next);
					}
				}),
				a$1(CoachCard, {
					coach,
					move: selected,
					clockSec: game?.moves[index]?.clockSec ?? null,
					text: coachText
				}),
				a$1("div", {
					class: "row",
					children: [a$1("button", {
						type: "button",
						class: "button",
						"aria-pressed": variationStep !== null,
						disabled: !selected,
						title: "Пробел",
						onClick: toggleBest,
						children: "⭐ Лучший ход"
					}), a$1("button", {
						type: "button",
						class: "button",
						"aria-pressed": isExplaining,
						disabled: !selected,
						title: "Клавиша E",
						onClick: () => setExplaining(!isExplaining),
						children: "💡 Пояснить ход"
					})]
				}),
				variationStep !== null && a$1("div", {
					class: "row variation",
					children: [
						a$1("button", {
							type: "button",
							class: "icon-button",
							"aria-label": "Шаг варианта назад",
							disabled: variationStep === 0,
							onClick: () => {
								setVariationPlaying(false);
								setVariationStep(variationStep - 1);
							},
							children: "‹"
						}),
						a$1("button", {
							type: "button",
							class: "button",
							onClick: () => {
								if (variationStep >= lastStep) setVariationStep(0);
								setVariationPlaying(!isVariationPlaying);
							},
							children: isVariationPlaying ? "❚❚ Пауза" : "▶ Показать вариант"
						}),
						a$1("button", {
							type: "button",
							class: "icon-button",
							"aria-label": "Шаг варианта вперёд",
							disabled: variationStep >= lastStep,
							onClick: () => {
								setVariationPlaying(false);
								setVariationStep(variationStep + 1);
							},
							children: "›"
						}),
						a$1("button", {
							type: "button",
							class: "button",
							title: "Escape",
							onClick: closeVariation,
							children: "↩ В партию"
						})
					]
				}),
				a$1("div", {
					class: "scroll",
					children: [
						busy && a$1("section", {
							class: "card",
							children: [
								a$1("span", { children: [
									stage,
									": ",
									Math.round(state.progress * 100),
									"%"
								] }),
								a$1("div", {
									class: "progress",
									role: "progressbar",
									"aria-label": "Ход анализа",
									"aria-valuemin": 0,
									"aria-valuemax": 100,
									"aria-valuenow": Math.round(state.progress * 100),
									children: a$1("div", { style: { width: `${state.progress * 100}%` } })
								}),
								a$1("button", {
									type: "button",
									class: "button",
									onClick: () => session.stop(),
									children: "Остановить"
								})
							]
						}),
						(state.error ?? captureError) && a$1("section", {
							class: "card error",
							role: "alert",
							children: a$1("p", { children: state.error ?? captureError })
						}),
						isExplaining && explanation && selected && a$1(ExplainCard, {
							explanation,
							askAi: isLlmReady(keys.llm) ? () => askCoach(keys.llm, selected, explanation, choice.tone, elo) : null
						}, selected.ply),
						state.findsSaved > 0 && selected === null && a$1("section", {
							class: "card found",
							children: a$1("p", { children: [
								plural(state.findsSaved, "Находка сохранена", "Находки сохранены", "Находки сохранены"),
								" в коллекцию: ",
								state.findsSaved
							] })
						}),
						a$1(ProMetricsCard, {
							move: selected,
							elo,
							message: proMessage(state, selected !== null)
						}),
						game && a$1($, { children: [
							a$1(MoveList, {
								moves: game.moves,
								analysis: state.moves,
								selectedPly,
								onSelect: setSelectedPly
							}),
							state.accuracy && a$1("section", {
								class: "card",
								"aria-label": "График партии",
								children: [
									state.opening?.nameRu && a$1("p", {
										class: "opening",
										children: [
											state.opening.nameRu,
											" ",
											a$1("span", {
												class: "muted",
												children: state.opening.eco
											})
										]
									}),
									a$1(EvalGraph, {
										moves: state.moves,
										selectedPly,
										onSelect: setSelectedPly
									}),
									a$1("div", {
										class: "row key-moments",
										children: [
											a$1("button", {
												type: "button",
												class: "icon-button",
												"aria-label": "Предыдущий ключевой момент",
												disabled: previousKey === void 0,
												onClick: () => setSelectedPly(previousKey),
												children: "◀"
											}),
											a$1("span", { children: ["Ключевые моменты: ", keyPlies.length] }),
											a$1("button", {
												type: "button",
												class: "icon-button",
												"aria-label": "Следующий ключевой момент",
												disabled: nextKey === void 0,
												onClick: () => setSelectedPly(nextKey),
												children: "▶"
											})
										]
									})
								]
							}),
							a$1(Summary, {
								game,
								moves: state.moves,
								accuracy: state.accuracy,
								ratings: state.ratings
							})
						] }),
						verdict.allowed && !busy && a$1("div", {
							class: "row",
							children: [
								game && a$1("button", {
									type: "button",
									class: "button",
									onClick: () => analyse(game, true),
									children: "Пересчитать"
								}),
								!isDocked && a$1("button", {
									type: "button",
									class: "button",
									onClick: analysePage,
									children: "Партия со страницы"
								}),
								!isDocked && !manual && a$1("button", {
									type: "button",
									class: "button",
									onClick: () => setManual(true),
									children: "Вставить PGN"
								})
							]
						}),
						verdict.allowed && !busy && manual && a$1(ManualPgn, { onSubmit: (pgn) => {
							try {
								analyse(gameFromPgn(pgn));
								return null;
							} catch (error) {
								return error.message;
							}
						} }),
						a$1(Settings, {
							keys,
							onSave: setKeys
						})
					]
				}),
				game && a$1(MoveControls, {
					ply: selectedPly,
					lastPly: game.moves.length,
					onSelect: setSelectedPly
				})
			]
		});
	}
	var styles_default = ":host{all:initial}*{box-sizing:border-box}.panel,.launcher{--bg:#262421;--card:#312e2b;--line:#3f3c38;--text:#f1efec;--muted:#b3aea7;--accent:#81b64c;--pro:#a855f7;color:var(--text);font:14px/1.45 Segoe UI,system-ui,-apple-system,sans-serif}button,select,textarea{font:inherit;color:inherit}button{cursor:pointer}button:disabled{cursor:default}:focus-visible{outline:2px solid var(--accent);outline-offset:2px}.launcher{color:#fff;text-align:left;background:#45753c;border:0;border-radius:8px;align-items:center;gap:10px;width:100%;padding:8px 14px;font-size:16px;font-weight:700;display:flex}.launcher:hover{background:#518746}.launcher img{width:36px;height:36px}.panel{z-index:2147483000;background:var(--bg);border-left:1px solid var(--line);flex-direction:column;gap:12px;width:min(420px,100vw);padding:12px;display:flex;position:fixed;top:0;bottom:0;right:0}.scroll{scrollbar-width:thin;scrollbar-color:#5a5650 transparent;flex-direction:column;flex:1;gap:12px;min-height:0;margin-right:-12px;display:flex;overflow:hidden scroll}.scroll>*{flex:none;width:calc(min(420px,100vw) - 25px)}.panel:focus{outline:none}.header{align-items:center;gap:8px;display:flex}.coach-button{background:0 0;border:1px solid #0000;border-radius:6px;align-items:center;gap:6px;min-height:34px;margin-right:auto;padding:2px 8px 2px 4px;font-size:16px;font-weight:700;display:flex}.coach-button:hover,.coach-button[aria-expanded=true]{border-color:var(--line);background:var(--card)}.coach-button img{object-fit:contain;width:28px;height:28px}.coach-menu .portraits{flex-wrap:wrap;gap:8px;display:flex}.portraits button{background:var(--bg);border:2px solid #0000;border-radius:8px;justify-items:center;gap:2px;width:78px;padding:6px;display:grid}.portraits button[aria-pressed=true]{border-color:var(--accent)}.portraits img{object-fit:contain;width:52px;height:52px}.coach-menu fieldset{border:0;gap:4px;margin:8px 0 0;padding:0;display:grid}.coach-menu legend{margin-bottom:4px;padding:0;font-weight:600}.coach-menu label{align-items:center;gap:8px;display:flex}.coach-menu input{accent-color:var(--accent)}.header select,.icon-button,.button{border:1px solid var(--line);background:var(--card);border-radius:6px;min-height:34px}.header select{padding:0 6px}.icon-button{width:34px;font-size:18px;line-height:1}.button{padding:6px 12px;font-weight:600}.button:not(:disabled):hover,.icon-button:hover{border-color:var(--muted)}.button:disabled{color:var(--muted);border-style:dashed}.button[aria-pressed=true],.icon-button[aria-pressed=true]{border-color:var(--accent);background:#3b4a2e}.variation .icon-button{flex:none}.variation .button{white-space:nowrap}.explain{gap:10px;display:grid}.explain h3{color:#b5d98a;margin:0 0 2px}.explain p{margin:0}.button.primary{color:#fff;background:#45753c;border-color:#45753c}.row{gap:8px;display:flex}.row>.button{flex:1}.coach{align-items:flex-end;gap:12px;display:flex}.coach img{flex:none;width:84px;height:84px}.bubble{color:#2b2926;background:#fff;border-radius:10px;flex:1;min-height:107px;padding:10px 12px;position:relative}.bubble:before{content:\"\";border:8px solid #0000;border-left:0;border-right-color:#fff;position:absolute;bottom:22px;left:-8px}.bubble p{margin:0}.bubble-head{align-items:center;gap:8px;margin-bottom:4px;font-weight:700;display:flex}.clock{color:#6b675f;font-variant-numeric:tabular-nums;margin-left:auto;font-size:12px;font-weight:400}.clock+.eval{margin-left:0}.eval{color:#fff;font-variant-numeric:tabular-nums;background:#2b2926;border-radius:4px;margin-left:auto;padding:1px 8px}.card{border:1px solid var(--line);background:var(--card);border-radius:8px;padding:10px 12px}h3{margin:0 0 6px;font-size:14px}.pro{border-color:#6d4a94}.pro h3{color:#c99bff}.muted{color:var(--muted);margin:0}.progress{background:var(--bg);border-radius:4px;height:8px;margin:8px 0;overflow:hidden}.progress>div{background:var(--accent);height:100%;transition:width .2s}.error{border-color:#fa412d}.error p{margin:0}.manual{gap:8px;display:grid}.manual textarea{border:1px solid var(--line);background:var(--bg);resize:vertical;border-radius:6px;width:100%;min-height:110px;padding:8px}.small{font-size:12px}.tiles{grid-template-columns:repeat(3,1fr);gap:8px;margin:0 0 10px;display:grid}.tiles>div{background:var(--bg);border-radius:6px;padding:6px 8px}.tiles dt{color:var(--muted);font-size:12px}.tiles dd{margin:0;font-size:18px;font-weight:700}.tiles small{color:var(--muted);font-size:11px;font-weight:400;display:block}.dot{border-radius:50%;width:9px;height:9px;margin-right:6px;display:inline-block}.bars{gap:5px;margin:0 0 8px;padding:0;list-style:none;display:grid}.bars li{grid-template-columns:58px 1fr 40px;align-items:center;gap:8px;display:grid}.bars .played .san{text-underline-offset:3px;font-weight:700;text-decoration:underline}.bars .bar{background:var(--bg);border-radius:4px;height:8px;overflow:hidden}.bars .bar>span{border-radius:0 4px 4px 0;min-width:3px;height:100%;display:block}.bars .value{color:var(--muted);text-align:right;font-variant-numeric:tabular-nums}.opening{margin:0 0 8px;font-weight:600}.graph{cursor:crosshair;height:92px;position:relative}.graph svg{background:#4b4843;border-radius:4px;width:100%;height:100%;display:block}.graph .middle{stroke:#8b8780;stroke-width:1px;vector-effect:non-scaling-stroke}.graph .guide{stroke:#81b64c;stroke-width:2px;vector-effect:non-scaling-stroke}.graph .marker{border:1.5px solid var(--card);pointer-events:none;border-radius:50%;width:10px;height:10px;margin:-5px 0 0 -5px;position:absolute}.graph .tooltip{border:1px solid var(--line);background:var(--bg);white-space:nowrap;pointer-events:none;border-radius:6px;padding:3px 8px;font-size:12px;position:absolute;bottom:calc(100% + 4px)}.key-moments{align-items:center;margin-top:8px}.key-moments span{text-align:center;flex:1}.icon-button:disabled{color:#6b675f}.settings summary{cursor:pointer;font-weight:600}.settings form{margin-top:8px}.settings input,.settings select{border:1px solid var(--line);background:var(--bg);width:100%;min-height:34px;color:inherit;font:inherit;border-radius:6px;padding:0 8px}table.summary{border-collapse:collapse;font-variant-numeric:tabular-nums;width:100%}.summary th,.summary td{text-align:center;padding:3px 4px;font-weight:600}.summary thead th{overflow-wrap:anywhere;width:36%}.summary tbody th{text-align:left;width:28%;font-weight:400}.summary .label{align-items:center;gap:8px;display:flex}.summary .accuracy td{font-size:20px;font-weight:700}.moves{scrollbar-width:thin;scrollbar-color:#5a5650 transparent;grid-template-columns:36px 1fr 1fr;gap:2px 4px;max-height:216px;margin:0;display:grid;overflow-y:auto}.moves .number{color:var(--muted);align-self:center}.move{text-align:left;background:0 0;border:0;border-radius:4px;align-items:center;gap:6px;min-height:30px;padding:2px 6px;font-weight:600;display:flex}.move:hover{background:#3d3a36}.move[aria-pressed=true]{background:#4b4843}.move .score{color:var(--muted);font-variant-numeric:tabular-nums;margin-left:auto;font-size:12px;font-weight:400}.controls{grid-template-columns:repeat(5,1fr);gap:8px;display:grid}.controls button{background:#3d3a36;border:0;border-radius:6px;place-items:center;height:48px;display:grid}.controls button:not(:disabled):hover{background:#4b4843}.controls button:disabled{color:#6b675f;background:#2d2a27}.controls svg{width:26px;height:26px}.badge{flex:none;width:20px;height:20px}.found{border-color:#6d4a94}.found p{margin:0}.transfer h3{margin-top:0}.settings .transfer{border-top:1px solid var(--line);margin-top:14px;padding-top:12px}";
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
	var layerHost = createShadowHost();
	layerHost.host.id = "chess-pro-coach-board";
	var boardLayer = new BoardLayer(layerHost.host, layerHost.root);
	var HARVEST_EVERY = 4;
	var harvested = [];
	var tick = 0;
	async function loadCoaches() {
		harvested = await getCoaches().catch(() => []);
		if (isOpen) renderPanel();
	}
	var isOpen = false;
	var verdict = getVerdict();
	var pageKey = "";
	function currentPageKey() {
		const page = parsePage(location.pathname);
		return page.game ? page.game.id : page.kind;
	}
	function renderPanel() {
		J(isOpen ? a$1(ShadowPanel, {
			session,
			verdict,
			capture: captureGame,
			onShowPly: (game, ply) => {
				if (game.source !== "pgn" && getVerdict().allowed) showPlyOnBoard(ply, game.moves.length);
			},
			harvested,
			onScene: (scene) => boardLayer.show(getVerdict().allowed ? scene : null),
			bottomSide,
			onOpenSite: (game) => {
				shareReview(session.state);
				window.open(handoffUrl(game, bottomSide() ?? "w"), "_blank", "noopener");
			},
			onClose: close
		}, pageKey) : null, panel.root);
	}
	function bottomSide() {
		const board = document.querySelector(SELECTORS.board);
		return board && (board.classList.contains("flipped") ? "b" : "w");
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
		if (!verdict.allowed) {
			if (!(verdict.code === "active-game" || parsePage(location.pathname).kind === "play")) session.stop(verdict.messageRu);
			else if (session.state.status !== "idle") session.reset();
			boardLayer.show(null);
		}
		const key = currentPageKey();
		if (key !== pageKey) {
			pageKey = key;
			session.reset();
		}
		mountLauncher(launcher.host, verdict.allowed && !isOpen);
		tick += 1;
		if (tick % HARVEST_EVERY === 0) harvestCoaches().then((changed) => changed ? loadCoaches() : void 0);
		if (isOpen) {
			boardLayer.refresh();
			if (!panel.host.isConnected) document.body.append(panel.host);
			renderPanel();
		}
	}
	function startOnChessCom() {
		J(a$1(LauncherButton, { onOpen: open }), launcher.root);
		update();
		loadCoaches();
		syncSharedFinds().catch(() => void 0);
		session.subscribe(() => {
			if (session.state.status === "stopped") update();
		});
		setInterval(update, POLL_MS);
		window.addEventListener("pagehide", releaseActiveMark);
	}
	if (isSiteHost()) connectSite();
	else startOnChessCom();
})();
