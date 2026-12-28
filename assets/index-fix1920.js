(function () {
  const a = document.createElement("link").relList;
  if (a && a.supports && a.supports("modulepreload")) return;
  for (const p of document.querySelectorAll('link[rel="modulepreload"]')) m(p);
  new MutationObserver((p) => {
    for (const g of p)
      if (g.type === "childList")
        for (const h of g.addedNodes)
          h.tagName === "LINK" && h.rel === "modulepreload" && m(h);
  }).observe(document, { childList: !0, subtree: !0 });
  function d(p) {
    const g = {};
    return (
      p.integrity && (g.integrity = p.integrity),
      p.referrerPolicy && (g.referrerPolicy = p.referrerPolicy),
      p.crossOrigin === "use-credentials"
        ? (g.credentials = "include")
        : p.crossOrigin === "anonymous"
          ? (g.credentials = "omit")
          : (g.credentials = "same-origin"),
      g
    );
  }
  function m(p) {
    if (p.ep) return;
    p.ep = !0;
    const g = d(p);
    fetch(p.href, g);
  }
})();
var Ml = { exports: {} },
  h1 = {},
  Fl = { exports: {} },
  Re = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Qs;
function D9() {
  if (Qs) return Re;
  Qs = 1;
  var l = Symbol.for("react.element"),
    a = Symbol.for("react.portal"),
    d = Symbol.for("react.fragment"),
    m = Symbol.for("react.strict_mode"),
    p = Symbol.for("react.profiler"),
    g = Symbol.for("react.provider"),
    h = Symbol.for("react.context"),
    c = Symbol.for("react.forward_ref"),
    S = Symbol.for("react.suspense"),
    b = Symbol.for("react.memo"),
    E = Symbol.for("react.lazy"),
    N = Symbol.iterator;
  function P(w) {
    return w === null || typeof w != "object"
      ? null
      : ((w = (N && w[N]) || w["@@iterator"]),
        typeof w == "function" ? w : null);
  }
  var R = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    U = Object.assign,
    j = {};
  function F(w, L, ie) {
    ((this.props = w),
      (this.context = L),
      (this.refs = j),
      (this.updater = ie || R));
  }
  ((F.prototype.isReactComponent = {}),
    (F.prototype.setState = function (w, L) {
      if (typeof w != "object" && typeof w != "function" && w != null)
        throw Error(
          "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, w, L, "setState");
    }),
    (F.prototype.forceUpdate = function (w) {
      this.updater.enqueueForceUpdate(this, w, "forceUpdate");
    }));
  function le() {}
  le.prototype = F.prototype;
  function z(w, L, ie) {
    ((this.props = w),
      (this.context = L),
      (this.refs = j),
      (this.updater = ie || R));
  }
  var ae = (z.prototype = new le());
  ((ae.constructor = z), U(ae, F.prototype), (ae.isPureReactComponent = !0));
  var M = Array.isArray,
    pe = Object.prototype.hasOwnProperty,
    he = { current: null },
    Pe = { key: !0, ref: !0, __self: !0, __source: !0 };
  function me(w, L, ie) {
    var Z,
      we = {},
      Te = null,
      X = null;
    if (L != null)
      for (Z in (L.ref !== void 0 && (X = L.ref),
      L.key !== void 0 && (Te = "" + L.key),
      L))
        pe.call(L, Z) && !Pe.hasOwnProperty(Z) && (we[Z] = L[Z]);
    var re = arguments.length - 2;
    if (re === 1) we.children = ie;
    else if (1 < re) {
      for (var ke = Array(re), Be = 0; Be < re; Be++)
        ke[Be] = arguments[Be + 2];
      we.children = ke;
    }
    if (w && w.defaultProps)
      for (Z in ((re = w.defaultProps), re))
        we[Z] === void 0 && (we[Z] = re[Z]);
    return {
      $$typeof: l,
      type: w,
      key: Te,
      ref: X,
      props: we,
      _owner: he.current,
    };
  }
  function Ne(w, L) {
    return {
      $$typeof: l,
      type: w.type,
      key: L,
      ref: w.ref,
      props: w.props,
      _owner: w._owner,
    };
  }
  function Me(w) {
    return typeof w == "object" && w !== null && w.$$typeof === l;
  }
  function Ie(w) {
    var L = { "=": "=0", ":": "=2" };
    return (
      "$" +
      w.replace(/[=:]/g, function (ie) {
        return L[ie];
      })
    );
  }
  var K = /\/+/g;
  function q(w, L) {
    return typeof w == "object" && w !== null && w.key != null
      ? Ie("" + w.key)
      : L.toString(36);
  }
  function ne(w, L, ie, Z, we) {
    var Te = typeof w;
    (Te === "undefined" || Te === "boolean") && (w = null);
    var X = !1;
    if (w === null) X = !0;
    else
      switch (Te) {
        case "string":
        case "number":
          X = !0;
          break;
        case "object":
          switch (w.$$typeof) {
            case l:
            case a:
              X = !0;
          }
      }
    if (X)
      return (
        (X = w),
        (we = we(X)),
        (w = Z === "" ? "." + q(X, 0) : Z),
        M(we)
          ? ((ie = ""),
            w != null && (ie = w.replace(K, "$&/") + "/"),
            ne(we, L, ie, "", function (Be) {
              return Be;
            }))
          : we != null &&
            (Me(we) &&
              (we = Ne(
                we,
                ie +
                  (!we.key || (X && X.key === we.key)
                    ? ""
                    : ("" + we.key).replace(K, "$&/") + "/") +
                  w,
              )),
            L.push(we)),
        1
      );
    if (((X = 0), (Z = Z === "" ? "." : Z + ":"), M(w)))
      for (var re = 0; re < w.length; re++) {
        Te = w[re];
        var ke = Z + q(Te, re);
        X += ne(Te, L, ie, ke, we);
      }
    else if (((ke = P(w)), typeof ke == "function"))
      for (w = ke.call(w), re = 0; !(Te = w.next()).done;)
        ((Te = Te.value), (ke = Z + q(Te, re++)), (X += ne(Te, L, ie, ke, we)));
    else if (Te === "object")
      throw (
        (L = String(w)),
        Error(
          "Objects are not valid as a React child (found: " +
            (L === "[object Object]"
              ? "object with keys {" + Object.keys(w).join(", ") + "}"
              : L) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    return X;
  }
  function ve(w, L, ie) {
    if (w == null) return w;
    var Z = [],
      we = 0;
    return (
      ne(w, Z, "", "", function (Te) {
        return L.call(ie, Te, we++);
      }),
      Z
    );
  }
  function ye(w) {
    if (w._status === -1) {
      var L = w._result;
      ((L = L()),
        L.then(
          function (ie) {
            (w._status === 0 || w._status === -1) &&
              ((w._status = 1), (w._result = ie));
          },
          function (ie) {
            (w._status === 0 || w._status === -1) &&
              ((w._status = 2), (w._result = ie));
          },
        ),
        w._status === -1 && ((w._status = 0), (w._result = L)));
    }
    if (w._status === 1) return w._result.default;
    throw w._result;
  }
  var de = { current: null },
    W = { transition: null },
    Y = {
      ReactCurrentDispatcher: de,
      ReactCurrentBatchConfig: W,
      ReactCurrentOwner: he,
    };
  function G() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return (
    (Re.Children = {
      map: ve,
      forEach: function (w, L, ie) {
        ve(
          w,
          function () {
            L.apply(this, arguments);
          },
          ie,
        );
      },
      count: function (w) {
        var L = 0;
        return (
          ve(w, function () {
            L++;
          }),
          L
        );
      },
      toArray: function (w) {
        return (
          ve(w, function (L) {
            return L;
          }) || []
        );
      },
      only: function (w) {
        if (!Me(w))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return w;
      },
    }),
    (Re.Component = F),
    (Re.Fragment = d),
    (Re.Profiler = p),
    (Re.PureComponent = z),
    (Re.StrictMode = m),
    (Re.Suspense = S),
    (Re.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Y),
    (Re.act = G),
    (Re.cloneElement = function (w, L, ie) {
      if (w == null)
        throw Error(
          "React.cloneElement(...): The argument must be a React element, but you passed " +
            w +
            ".",
        );
      var Z = U({}, w.props),
        we = w.key,
        Te = w.ref,
        X = w._owner;
      if (L != null) {
        if (
          (L.ref !== void 0 && ((Te = L.ref), (X = he.current)),
          L.key !== void 0 && (we = "" + L.key),
          w.type && w.type.defaultProps)
        )
          var re = w.type.defaultProps;
        for (ke in L)
          pe.call(L, ke) &&
            !Pe.hasOwnProperty(ke) &&
            (Z[ke] = L[ke] === void 0 && re !== void 0 ? re[ke] : L[ke]);
      }
      var ke = arguments.length - 2;
      if (ke === 1) Z.children = ie;
      else if (1 < ke) {
        re = Array(ke);
        for (var Be = 0; Be < ke; Be++) re[Be] = arguments[Be + 2];
        Z.children = re;
      }
      return {
        $$typeof: l,
        type: w.type,
        key: we,
        ref: Te,
        props: Z,
        _owner: X,
      };
    }),
    (Re.createContext = function (w) {
      return (
        (w = {
          $$typeof: h,
          _currentValue: w,
          _currentValue2: w,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
          _defaultValue: null,
          _globalName: null,
        }),
        (w.Provider = { $$typeof: g, _context: w }),
        (w.Consumer = w)
      );
    }),
    (Re.createElement = me),
    (Re.createFactory = function (w) {
      var L = me.bind(null, w);
      return ((L.type = w), L);
    }),
    (Re.createRef = function () {
      return { current: null };
    }),
    (Re.forwardRef = function (w) {
      return { $$typeof: c, render: w };
    }),
    (Re.isValidElement = Me),
    (Re.lazy = function (w) {
      return { $$typeof: E, _payload: { _status: -1, _result: w }, _init: ye };
    }),
    (Re.memo = function (w, L) {
      return { $$typeof: b, type: w, compare: L === void 0 ? null : L };
    }),
    (Re.startTransition = function (w) {
      var L = W.transition;
      W.transition = {};
      try {
        w();
      } finally {
        W.transition = L;
      }
    }),
    (Re.unstable_act = G),
    (Re.useCallback = function (w, L) {
      return de.current.useCallback(w, L);
    }),
    (Re.useContext = function (w) {
      return de.current.useContext(w);
    }),
    (Re.useDebugValue = function () {}),
    (Re.useDeferredValue = function (w) {
      return de.current.useDeferredValue(w);
    }),
    (Re.useEffect = function (w, L) {
      return de.current.useEffect(w, L);
    }),
    (Re.useId = function () {
      return de.current.useId();
    }),
    (Re.useImperativeHandle = function (w, L, ie) {
      return de.current.useImperativeHandle(w, L, ie);
    }),
    (Re.useInsertionEffect = function (w, L) {
      return de.current.useInsertionEffect(w, L);
    }),
    (Re.useLayoutEffect = function (w, L) {
      return de.current.useLayoutEffect(w, L);
    }),
    (Re.useMemo = function (w, L) {
      return de.current.useMemo(w, L);
    }),
    (Re.useReducer = function (w, L, ie) {
      return de.current.useReducer(w, L, ie);
    }),
    (Re.useRef = function (w) {
      return de.current.useRef(w);
    }),
    (Re.useState = function (w) {
      return de.current.useState(w);
    }),
    (Re.useSyncExternalStore = function (w, L, ie) {
      return de.current.useSyncExternalStore(w, L, ie);
    }),
    (Re.useTransition = function () {
      return de.current.useTransition();
    }),
    (Re.version = "18.3.1"),
    Re
  );
}
var Xs;
function eo() {
  return (Xs || ((Xs = 1), (Fl.exports = D9())), Fl.exports);
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Js;
function L9() {
  if (Js) return h1;
  Js = 1;
  var l = eo(),
    a = Symbol.for("react.element"),
    d = Symbol.for("react.fragment"),
    m = Object.prototype.hasOwnProperty,
    p = l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    g = { key: !0, ref: !0, __self: !0, __source: !0 };
  function h(c, S, b) {
    var E,
      N = {},
      P = null,
      R = null;
    (b !== void 0 && (P = "" + b),
      S.key !== void 0 && (P = "" + S.key),
      S.ref !== void 0 && (R = S.ref));
    for (E in S) m.call(S, E) && !g.hasOwnProperty(E) && (N[E] = S[E]);
    if (c && c.defaultProps)
      for (E in ((S = c.defaultProps), S)) N[E] === void 0 && (N[E] = S[E]);
    return {
      $$typeof: a,
      type: c,
      key: P,
      ref: R,
      props: N,
      _owner: p.current,
    };
  }
  return ((h1.Fragment = d), (h1.jsx = h), (h1.jsxs = h), h1);
}
var Zs;
function O9() {
  return (Zs || ((Zs = 1), (Ml.exports = L9())), Ml.exports);
}
var i = O9(),
  se = eo(),
  M7 = {},
  Bl = { exports: {} },
  N0 = {},
  Il = { exports: {} },
  _l = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var ea;
function A9() {
  return (
    ea ||
      ((ea = 1),
      (function (l) {
        function a(W, Y) {
          var G = W.length;
          W.push(Y);
          e: for (; 0 < G;) {
            var w = (G - 1) >>> 1,
              L = W[w];
            if (0 < p(L, Y)) ((W[w] = Y), (W[G] = L), (G = w));
            else break e;
          }
        }
        function d(W) {
          return W.length === 0 ? null : W[0];
        }
        function m(W) {
          if (W.length === 0) return null;
          var Y = W[0],
            G = W.pop();
          if (G !== Y) {
            W[0] = G;
            e: for (var w = 0, L = W.length, ie = L >>> 1; w < ie;) {
              var Z = 2 * (w + 1) - 1,
                we = W[Z],
                Te = Z + 1,
                X = W[Te];
              if (0 > p(we, G))
                Te < L && 0 > p(X, we)
                  ? ((W[w] = X), (W[Te] = G), (w = Te))
                  : ((W[w] = we), (W[Z] = G), (w = Z));
              else if (Te < L && 0 > p(X, G))
                ((W[w] = X), (W[Te] = G), (w = Te));
              else break e;
            }
          }
          return Y;
        }
        function p(W, Y) {
          var G = W.sortIndex - Y.sortIndex;
          return G !== 0 ? G : W.id - Y.id;
        }
        if (
          typeof performance == "object" &&
          typeof performance.now == "function"
        ) {
          var g = performance;
          l.unstable_now = function () {
            return g.now();
          };
        } else {
          var h = Date,
            c = h.now();
          l.unstable_now = function () {
            return h.now() - c;
          };
        }
        var S = [],
          b = [],
          E = 1,
          N = null,
          P = 3,
          R = !1,
          U = !1,
          j = !1,
          F = typeof setTimeout == "function" ? setTimeout : null,
          le = typeof clearTimeout == "function" ? clearTimeout : null,
          z = typeof setImmediate < "u" ? setImmediate : null;
        typeof navigator < "u" &&
          navigator.scheduling !== void 0 &&
          navigator.scheduling.isInputPending !== void 0 &&
          navigator.scheduling.isInputPending.bind(navigator.scheduling);
        function ae(W) {
          for (var Y = d(b); Y !== null;) {
            if (Y.callback === null) m(b);
            else if (Y.startTime <= W)
              (m(b), (Y.sortIndex = Y.expirationTime), a(S, Y));
            else break;
            Y = d(b);
          }
        }
        function M(W) {
          if (((j = !1), ae(W), !U))
            if (d(S) !== null) ((U = !0), ye(pe));
            else {
              var Y = d(b);
              Y !== null && de(M, Y.startTime - W);
            }
        }
        function pe(W, Y) {
          ((U = !1), j && ((j = !1), le(me), (me = -1)), (R = !0));
          var G = P;
          try {
            for (
              ae(Y), N = d(S);
              N !== null && (!(N.expirationTime > Y) || (W && !Ie()));
            ) {
              var w = N.callback;
              if (typeof w == "function") {
                ((N.callback = null), (P = N.priorityLevel));
                var L = w(N.expirationTime <= Y);
                ((Y = l.unstable_now()),
                  typeof L == "function"
                    ? (N.callback = L)
                    : N === d(S) && m(S),
                  ae(Y));
              } else m(S);
              N = d(S);
            }
            if (N !== null) var ie = !0;
            else {
              var Z = d(b);
              (Z !== null && de(M, Z.startTime - Y), (ie = !1));
            }
            return ie;
          } finally {
            ((N = null), (P = G), (R = !1));
          }
        }
        var he = !1,
          Pe = null,
          me = -1,
          Ne = 5,
          Me = -1;
        function Ie() {
          return !(l.unstable_now() - Me < Ne);
        }
        function K() {
          if (Pe !== null) {
            var W = l.unstable_now();
            Me = W;
            var Y = !0;
            try {
              Y = Pe(!0, W);
            } finally {
              Y ? q() : ((he = !1), (Pe = null));
            }
          } else he = !1;
        }
        var q;
        if (typeof z == "function")
          q = function () {
            z(K);
          };
        else if (typeof MessageChannel < "u") {
          var ne = new MessageChannel(),
            ve = ne.port2;
          ((ne.port1.onmessage = K),
            (q = function () {
              ve.postMessage(null);
            }));
        } else
          q = function () {
            F(K, 0);
          };
        function ye(W) {
          ((Pe = W), he || ((he = !0), q()));
        }
        function de(W, Y) {
          me = F(function () {
            W(l.unstable_now());
          }, Y);
        }
        ((l.unstable_IdlePriority = 5),
          (l.unstable_ImmediatePriority = 1),
          (l.unstable_LowPriority = 4),
          (l.unstable_NormalPriority = 3),
          (l.unstable_Profiling = null),
          (l.unstable_UserBlockingPriority = 2),
          (l.unstable_cancelCallback = function (W) {
            W.callback = null;
          }),
          (l.unstable_continueExecution = function () {
            U || R || ((U = !0), ye(pe));
          }),
          (l.unstable_forceFrameRate = function (W) {
            0 > W || 125 < W
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (Ne = 0 < W ? Math.floor(1e3 / W) : 5);
          }),
          (l.unstable_getCurrentPriorityLevel = function () {
            return P;
          }),
          (l.unstable_getFirstCallbackNode = function () {
            return d(S);
          }),
          (l.unstable_next = function (W) {
            switch (P) {
              case 1:
              case 2:
              case 3:
                var Y = 3;
                break;
              default:
                Y = P;
            }
            var G = P;
            P = Y;
            try {
              return W();
            } finally {
              P = G;
            }
          }),
          (l.unstable_pauseExecution = function () {}),
          (l.unstable_requestPaint = function () {}),
          (l.unstable_runWithPriority = function (W, Y) {
            switch (W) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                W = 3;
            }
            var G = P;
            P = W;
            try {
              return Y();
            } finally {
              P = G;
            }
          }),
          (l.unstable_scheduleCallback = function (W, Y, G) {
            var w = l.unstable_now();
            switch (
              (typeof G == "object" && G !== null
                ? ((G = G.delay),
                  (G = typeof G == "number" && 0 < G ? w + G : w))
                : (G = w),
              W)
            ) {
              case 1:
                var L = -1;
                break;
              case 2:
                L = 250;
                break;
              case 5:
                L = 1073741823;
                break;
              case 4:
                L = 1e4;
                break;
              default:
                L = 5e3;
            }
            return (
              (L = G + L),
              (W = {
                id: E++,
                callback: Y,
                priorityLevel: W,
                startTime: G,
                expirationTime: L,
                sortIndex: -1,
              }),
              G > w
                ? ((W.sortIndex = G),
                  a(b, W),
                  d(S) === null &&
                    W === d(b) &&
                    (j ? (le(me), (me = -1)) : (j = !0), de(M, G - w)))
                : ((W.sortIndex = L), a(S, W), U || R || ((U = !0), ye(pe))),
              W
            );
          }),
          (l.unstable_shouldYield = Ie),
          (l.unstable_wrapCallback = function (W) {
            var Y = P;
            return function () {
              var G = P;
              P = Y;
              try {
                return W.apply(this, arguments);
              } finally {
                P = G;
              }
            };
          }));
      })(_l)),
    _l
  );
}
var ta;
function M9() {
  return (ta || ((ta = 1), (Il.exports = A9())), Il.exports);
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var na;
function F9() {
  if (na) return N0;
  na = 1;
  var l = eo(),
    a = M9();
  function d(e) {
    for (
      var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e,
        n = 1;
      n < arguments.length;
      n++
    )
      t += "&args[]=" + encodeURIComponent(arguments[n]);
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  var m = new Set(),
    p = {};
  function g(e, t) {
    (h(e, t), h(e + "Capture", t));
  }
  function h(e, t) {
    for (p[e] = t, e = 0; e < t.length; e++) m.add(t[e]);
  }
  var c = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    S = Object.prototype.hasOwnProperty,
    b =
      /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    E = {},
    N = {};
  function P(e) {
    return S.call(N, e)
      ? !0
      : S.call(E, e)
        ? !1
        : b.test(e)
          ? (N[e] = !0)
          : ((E[e] = !0), !1);
  }
  function R(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return r
          ? !1
          : n !== null
            ? !n.acceptsBooleans
            : ((e = e.toLowerCase().slice(0, 5)),
              e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function U(e, t, n, r) {
    if (t === null || typeof t > "u" || R(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null)
      switch (n.type) {
        case 3:
          return !t;
        case 4:
          return t === !1;
        case 5:
          return isNaN(t);
        case 6:
          return isNaN(t) || 1 > t;
      }
    return !1;
  }
  function j(e, t, n, r, o, s, u) {
    ((this.acceptsBooleans = t === 2 || t === 3 || t === 4),
      (this.attributeName = r),
      (this.attributeNamespace = o),
      (this.mustUseProperty = n),
      (this.propertyName = e),
      (this.type = t),
      (this.sanitizeURL = s),
      (this.removeEmptyString = u));
  }
  var F = {};
  ("children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
    .split(" ")
    .forEach(function (e) {
      F[e] = new j(e, 0, !1, e, null, !1, !1);
    }),
    [
      ["acceptCharset", "accept-charset"],
      ["className", "class"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
    ].forEach(function (e) {
      var t = e[0];
      F[t] = new j(t, 1, !1, e[1], null, !1, !1);
    }),
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(
      function (e) {
        F[e] = new j(e, 2, !1, e.toLowerCase(), null, !1, !1);
      },
    ),
    [
      "autoReverse",
      "externalResourcesRequired",
      "focusable",
      "preserveAlpha",
    ].forEach(function (e) {
      F[e] = new j(e, 2, !1, e, null, !1, !1);
    }),
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
      .split(" ")
      .forEach(function (e) {
        F[e] = new j(e, 3, !1, e.toLowerCase(), null, !1, !1);
      }),
    ["checked", "multiple", "muted", "selected"].forEach(function (e) {
      F[e] = new j(e, 3, !0, e, null, !1, !1);
    }),
    ["capture", "download"].forEach(function (e) {
      F[e] = new j(e, 4, !1, e, null, !1, !1);
    }),
    ["cols", "rows", "size", "span"].forEach(function (e) {
      F[e] = new j(e, 6, !1, e, null, !1, !1);
    }),
    ["rowSpan", "start"].forEach(function (e) {
      F[e] = new j(e, 5, !1, e.toLowerCase(), null, !1, !1);
    }));
  var le = /[\-:]([a-z])/g;
  function z(e) {
    return e[1].toUpperCase();
  }
  ("accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
    .split(" ")
    .forEach(function (e) {
      var t = e.replace(le, z);
      F[t] = new j(t, 1, !1, e, null, !1, !1);
    }),
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
      .split(" ")
      .forEach(function (e) {
        var t = e.replace(le, z);
        F[t] = new j(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
      }),
    ["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
      var t = e.replace(le, z);
      F[t] = new j(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
    }),
    ["tabIndex", "crossOrigin"].forEach(function (e) {
      F[e] = new j(e, 1, !1, e.toLowerCase(), null, !1, !1);
    }),
    (F.xlinkHref = new j(
      "xlinkHref",
      1,
      !1,
      "xlink:href",
      "http://www.w3.org/1999/xlink",
      !0,
      !1,
    )),
    ["src", "href", "action", "formAction"].forEach(function (e) {
      F[e] = new j(e, 1, !1, e.toLowerCase(), null, !0, !0);
    }));
  function ae(e, t, n, r) {
    var o = F.hasOwnProperty(t) ? F[t] : null;
    (o !== null
      ? o.type !== 0
      : r ||
        !(2 < t.length) ||
        (t[0] !== "o" && t[0] !== "O") ||
        (t[1] !== "n" && t[1] !== "N")) &&
      (U(t, n, o, r) && (n = null),
      r || o === null
        ? P(t) &&
          (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
        : o.mustUseProperty
          ? (e[o.propertyName] = n === null ? (o.type === 3 ? !1 : "") : n)
          : ((t = o.attributeName),
            (r = o.attributeNamespace),
            n === null
              ? e.removeAttribute(t)
              : ((o = o.type),
                (n = o === 3 || (o === 4 && n === !0) ? "" : "" + n),
                r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var M = l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    pe = Symbol.for("react.element"),
    he = Symbol.for("react.portal"),
    Pe = Symbol.for("react.fragment"),
    me = Symbol.for("react.strict_mode"),
    Ne = Symbol.for("react.profiler"),
    Me = Symbol.for("react.provider"),
    Ie = Symbol.for("react.context"),
    K = Symbol.for("react.forward_ref"),
    q = Symbol.for("react.suspense"),
    ne = Symbol.for("react.suspense_list"),
    ve = Symbol.for("react.memo"),
    ye = Symbol.for("react.lazy"),
    de = Symbol.for("react.offscreen"),
    W = Symbol.iterator;
  function Y(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (W && e[W]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var G = Object.assign,
    w;
  function L(e) {
    if (w === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        w = (t && t[1]) || "";
      }
    return (
      `
` +
      w +
      e
    );
  }
  var ie = !1;
  function Z(e, t) {
    if (!e || ie) return "";
    ie = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t)
        if (
          ((t = function () {
            throw Error();
          }),
          Object.defineProperty(t.prototype, "props", {
            set: function () {
              throw Error();
            },
          }),
          typeof Reflect == "object" && Reflect.construct)
        ) {
          try {
            Reflect.construct(t, []);
          } catch (C) {
            var r = C;
          }
          Reflect.construct(e, [], t);
        } else {
          try {
            t.call();
          } catch (C) {
            r = C;
          }
          e.call(t.prototype);
        }
      else {
        try {
          throw Error();
        } catch (C) {
          r = C;
        }
        e();
      }
    } catch (C) {
      if (C && r && typeof C.stack == "string") {
        for (
          var o = C.stack.split(`
`),
            s = r.stack.split(`
`),
            u = o.length - 1,
            y = s.length - 1;
          1 <= u && 0 <= y && o[u] !== s[y];
        )
          y--;
        for (; 1 <= u && 0 <= y; u--, y--)
          if (o[u] !== s[y]) {
            if (u !== 1 || y !== 1)
              do
                if ((u--, y--, 0 > y || o[u] !== s[y])) {
                  var x =
                    `
` + o[u].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      x.includes("<anonymous>") &&
                      (x = x.replace("<anonymous>", e.displayName)),
                    x
                  );
                }
              while (1 <= u && 0 <= y);
            break;
          }
      }
    } finally {
      ((ie = !1), (Error.prepareStackTrace = n));
    }
    return (e = e ? e.displayName || e.name : "") ? L(e) : "";
  }
  function we(e) {
    switch (e.tag) {
      case 5:
        return L(e.type);
      case 16:
        return L("Lazy");
      case 13:
        return L("Suspense");
      case 19:
        return L("SuspenseList");
      case 0:
      case 2:
      case 15:
        return ((e = Z(e.type, !1)), e);
      case 11:
        return ((e = Z(e.type.render, !1)), e);
      case 1:
        return ((e = Z(e.type, !0)), e);
      default:
        return "";
    }
  }
  function Te(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Pe:
        return "Fragment";
      case he:
        return "Portal";
      case Ne:
        return "Profiler";
      case me:
        return "StrictMode";
      case q:
        return "Suspense";
      case ne:
        return "SuspenseList";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Ie:
          return (e.displayName || "Context") + ".Consumer";
        case Me:
          return (e._context.displayName || "Context") + ".Provider";
        case K:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case ve:
          return (
            (t = e.displayName || null),
            t !== null ? t : Te(e.type) || "Memo"
          );
        case ye:
          ((t = e._payload), (e = e._init));
          try {
            return Te(e(t));
          } catch {}
      }
    return null;
  }
  function X(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return (
          (e = t.render),
          (e = e.displayName || e.name || ""),
          t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
        );
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return Te(t);
      case 8:
        return t === me ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function re(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function ke(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function Be(e) {
    var t = ke(e) ? "checked" : "value",
      n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
      r = "" + e[t];
    if (
      !e.hasOwnProperty(t) &&
      typeof n < "u" &&
      typeof n.get == "function" &&
      typeof n.set == "function"
    ) {
      var o = n.get,
        s = n.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return o.call(this);
          },
          set: function (u) {
            ((r = "" + u), s.call(this, u));
          },
        }),
        Object.defineProperty(e, t, { enumerable: n.enumerable }),
        {
          getValue: function () {
            return r;
          },
          setValue: function (u) {
            r = "" + u;
          },
          stopTracking: function () {
            ((e._valueTracker = null), delete e[t]);
          },
        }
      );
    }
  }
  function s0(e) {
    e._valueTracker || (e._valueTracker = Be(e));
  }
  function a0(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(),
      r = "";
    return (
      e && (r = ke(e) ? (e.checked ? "true" : "false") : e.value),
      (e = r),
      e !== n ? (t.setValue(e), !0) : !1
    );
  }
  function F0(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function O(e, t) {
    var n = t.checked;
    return G({}, t, {
      defaultChecked: void 0,
      defaultValue: void 0,
      value: void 0,
      checked: n ?? e._wrapperState.initialChecked,
    });
  }
  function ge(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue,
      r = t.checked != null ? t.checked : t.defaultChecked;
    ((n = re(t.value != null ? t.value : n)),
      (e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled:
          t.type === "checkbox" || t.type === "radio"
            ? t.checked != null
            : t.value != null,
      }));
  }
  function Le(e, t) {
    ((t = t.checked), t != null && ae(e, "checked", t, !1));
  }
  function w0(e, t) {
    Le(e, t);
    var n = re(t.value),
      r = t.type;
    if (n != null)
      r === "number"
        ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
        : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    (t.hasOwnProperty("value")
      ? Pn(e, t.type, n)
      : t.hasOwnProperty("defaultValue") && Pn(e, t.type, re(t.defaultValue)),
      t.checked == null &&
        t.defaultChecked != null &&
        (e.defaultChecked = !!t.defaultChecked));
  }
  function qe(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(
        (r !== "submit" && r !== "reset") ||
        (t.value !== void 0 && t.value !== null)
      ))
        return;
      ((t = "" + e._wrapperState.initialValue),
        n || t === e.value || (e.value = t),
        (e.defaultValue = t));
    }
    ((n = e.name),
      n !== "" && (e.name = ""),
      (e.defaultChecked = !!e._wrapperState.initialChecked),
      n !== "" && (e.name = n));
  }
  function Pn(e, t, n) {
    (t !== "number" || F0(e.ownerDocument) !== e) &&
      (n == null
        ? (e.defaultValue = "" + e._wrapperState.initialValue)
        : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var gt = Array.isArray;
  function Jt(e, t, n, r) {
    if (((e = e.options), t)) {
      t = {};
      for (var o = 0; o < n.length; o++) t["$" + n[o]] = !0;
      for (n = 0; n < e.length; n++)
        ((o = t.hasOwnProperty("$" + e[n].value)),
          e[n].selected !== o && (e[n].selected = o),
          o && r && (e[n].defaultSelected = !0));
    } else {
      for (n = "" + re(n), t = null, o = 0; o < e.length; o++) {
        if (e[o].value === n) {
          ((e[o].selected = !0), r && (e[o].defaultSelected = !0));
          return;
        }
        t !== null || e[o].disabled || (t = e[o]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function V7(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(d(91));
    return G({}, t, {
      value: void 0,
      defaultValue: void 0,
      children: "" + e._wrapperState.initialValue,
    });
  }
  function oo(e, t) {
    var n = t.value;
    if (n == null) {
      if (((n = t.children), (t = t.defaultValue), n != null)) {
        if (t != null) throw Error(d(92));
        if (gt(n)) {
          if (1 < n.length) throw Error(d(93));
          n = n[0];
        }
        t = n;
      }
      (t == null && (t = ""), (n = t));
    }
    e._wrapperState = { initialValue: re(n) };
  }
  function io(e, t) {
    var n = re(t.value),
      r = re(t.defaultValue);
    (n != null &&
      ((n = "" + n),
      n !== e.value && (e.value = n),
      t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
      r != null && (e.defaultValue = "" + r));
  }
  function so(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue &&
      t !== "" &&
      t !== null &&
      (e.value = t);
  }
  function ao(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function K7(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml"
      ? ao(t)
      : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
        ? "http://www.w3.org/1999/xhtml"
        : e;
  }
  var N1,
    uo = (function (e) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
        ? function (t, n, r, o) {
            MSApp.execUnsafeLocalFunction(function () {
              return e(t, n, r, o);
            });
          }
        : e;
    })(function (e, t) {
      if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
        e.innerHTML = t;
      else {
        for (
          N1 = N1 || document.createElement("div"),
            N1.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
            t = N1.firstChild;
          e.firstChild;
        )
          e.removeChild(e.firstChild);
        for (; t.firstChild;) e.appendChild(t.firstChild);
      }
    });
  function jn(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Dn = {
      animationIterationCount: !0,
      aspectRatio: !0,
      borderImageOutset: !0,
      borderImageSlice: !0,
      borderImageWidth: !0,
      boxFlex: !0,
      boxFlexGroup: !0,
      boxOrdinalGroup: !0,
      columnCount: !0,
      columns: !0,
      flex: !0,
      flexGrow: !0,
      flexPositive: !0,
      flexShrink: !0,
      flexNegative: !0,
      flexOrder: !0,
      gridArea: !0,
      gridRow: !0,
      gridRowEnd: !0,
      gridRowSpan: !0,
      gridRowStart: !0,
      gridColumn: !0,
      gridColumnEnd: !0,
      gridColumnSpan: !0,
      gridColumnStart: !0,
      fontWeight: !0,
      lineClamp: !0,
      lineHeight: !0,
      opacity: !0,
      order: !0,
      orphans: !0,
      tabSize: !0,
      widows: !0,
      zIndex: !0,
      zoom: !0,
      fillOpacity: !0,
      floodOpacity: !0,
      stopOpacity: !0,
      strokeDasharray: !0,
      strokeDashoffset: !0,
      strokeMiterlimit: !0,
      strokeOpacity: !0,
      strokeWidth: !0,
    },
    Ma = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Dn).forEach(function (e) {
    Ma.forEach(function (t) {
      ((t = t + e.charAt(0).toUpperCase() + e.substring(1)), (Dn[t] = Dn[e]));
    });
  });
  function co(e, t, n) {
    return t == null || typeof t == "boolean" || t === ""
      ? ""
      : n || typeof t != "number" || t === 0 || (Dn.hasOwnProperty(e) && Dn[e])
        ? ("" + t).trim()
        : t + "px";
  }
  function fo(e, t) {
    e = e.style;
    for (var n in t)
      if (t.hasOwnProperty(n)) {
        var r = n.indexOf("--") === 0,
          o = co(n, t[n], r);
        (n === "float" && (n = "cssFloat"),
          r ? e.setProperty(n, o) : (e[n] = o));
      }
  }
  var Fa = G(
    { menuitem: !0 },
    {
      area: !0,
      base: !0,
      br: !0,
      col: !0,
      embed: !0,
      hr: !0,
      img: !0,
      input: !0,
      keygen: !0,
      link: !0,
      meta: !0,
      param: !0,
      source: !0,
      track: !0,
      wbr: !0,
    },
  );
  function G7(e, t) {
    if (t) {
      if (Fa[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
        throw Error(d(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(d(60));
        if (
          typeof t.dangerouslySetInnerHTML != "object" ||
          !("__html" in t.dangerouslySetInnerHTML)
        )
          throw Error(d(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(d(62));
    }
  }
  function q7(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Y7 = null;
  function Q7(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var X7 = null,
    Zt = null,
    en = null;
  function po(e) {
    if ((e = Zn(e))) {
      if (typeof X7 != "function") throw Error(d(280));
      var t = e.stateNode;
      t && ((t = Q1(t)), X7(e.stateNode, e.type, t));
    }
  }
  function ho(e) {
    Zt ? (en ? en.push(e) : (en = [e])) : (Zt = e);
  }
  function mo() {
    if (Zt) {
      var e = Zt,
        t = en;
      if (((en = Zt = null), po(e), t)) for (e = 0; e < t.length; e++) po(t[e]);
    }
  }
  function go(e, t) {
    return e(t);
  }
  function yo() {}
  var J7 = !1;
  function So(e, t, n) {
    if (J7) return e(t, n);
    J7 = !0;
    try {
      return go(e, t, n);
    } finally {
      ((J7 = !1), (Zt !== null || en !== null) && (yo(), mo()));
    }
  }
  function Ln(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Q1(n);
    if (r === null) return null;
    n = r[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        ((r = !r.disabled) ||
          ((e = e.type),
          (r = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !r));
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(d(231, t, typeof n));
    return n;
  }
  var Z7 = !1;
  if (c)
    try {
      var On = {};
      (Object.defineProperty(On, "passive", {
        get: function () {
          Z7 = !0;
        },
      }),
        window.addEventListener("test", On, On),
        window.removeEventListener("test", On, On));
    } catch {
      Z7 = !1;
    }
  function Ba(e, t, n, r, o, s, u, y, x) {
    var C = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, C);
    } catch (I) {
      this.onError(I);
    }
  }
  var An = !1,
    R1 = null,
    P1 = !1,
    er = null,
    Ia = {
      onError: function (e) {
        ((An = !0), (R1 = e));
      },
    };
  function _a(e, t, n, r, o, s, u, y, x) {
    ((An = !1), (R1 = null), Ba.apply(Ia, arguments));
  }
  function Ua(e, t, n, r, o, s, u, y, x) {
    if ((_a.apply(this, arguments), An)) {
      if (An) {
        var C = R1;
        ((An = !1), (R1 = null));
      } else throw Error(d(198));
      P1 || ((P1 = !0), (er = C));
    }
  }
  function Ft(e) {
    var t = e,
      n = e;
    if (e.alternate) for (; t.return;) t = t.return;
    else {
      e = t;
      do ((t = e), (t.flags & 4098) !== 0 && (n = t.return), (e = t.return));
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function xo(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function vo(e) {
    if (Ft(e) !== e) throw Error(d(188));
  }
  function za(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = Ft(e)), t === null)) throw Error(d(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ;) {
      var o = n.return;
      if (o === null) break;
      var s = o.alternate;
      if (s === null) {
        if (((r = o.return), r !== null)) {
          n = r;
          continue;
        }
        break;
      }
      if (o.child === s.child) {
        for (s = o.child; s;) {
          if (s === n) return (vo(o), e);
          if (s === r) return (vo(o), t);
          s = s.sibling;
        }
        throw Error(d(188));
      }
      if (n.return !== r.return) ((n = o), (r = s));
      else {
        for (var u = !1, y = o.child; y;) {
          if (y === n) {
            ((u = !0), (n = o), (r = s));
            break;
          }
          if (y === r) {
            ((u = !0), (r = o), (n = s));
            break;
          }
          y = y.sibling;
        }
        if (!u) {
          for (y = s.child; y;) {
            if (y === n) {
              ((u = !0), (n = s), (r = o));
              break;
            }
            if (y === r) {
              ((u = !0), (r = s), (n = o));
              break;
            }
            y = y.sibling;
          }
          if (!u) throw Error(d(189));
        }
      }
      if (n.alternate !== r) throw Error(d(190));
    }
    if (n.tag !== 3) throw Error(d(188));
    return n.stateNode.current === n ? e : t;
  }
  function wo(e) {
    return ((e = za(e)), e !== null ? ko(e) : null);
  }
  function ko(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null;) {
      var t = ko(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var To = a.unstable_scheduleCallback,
    Co = a.unstable_cancelCallback,
    Wa = a.unstable_shouldYield,
    Ha = a.unstable_requestPaint,
    Xe = a.unstable_now,
    $a = a.unstable_getCurrentPriorityLevel,
    tr = a.unstable_ImmediatePriority,
    bo = a.unstable_UserBlockingPriority,
    j1 = a.unstable_NormalPriority,
    Va = a.unstable_LowPriority,
    Eo = a.unstable_IdlePriority,
    D1 = null,
    Z0 = null;
  function Ka(e) {
    if (Z0 && typeof Z0.onCommitFiberRoot == "function")
      try {
        Z0.onCommitFiberRoot(D1, e, void 0, (e.current.flags & 128) === 128);
      } catch {}
  }
  var V0 = Math.clz32 ? Math.clz32 : Ya,
    Ga = Math.log,
    qa = Math.LN2;
  function Ya(e) {
    return ((e >>>= 0), e === 0 ? 32 : (31 - ((Ga(e) / qa) | 0)) | 0);
  }
  var L1 = 64,
    O1 = 4194304;
  function Mn(e) {
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function A1(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0,
      o = e.suspendedLanes,
      s = e.pingedLanes,
      u = n & 268435455;
    if (u !== 0) {
      var y = u & ~o;
      y !== 0 ? (r = Mn(y)) : ((s &= u), s !== 0 && (r = Mn(s)));
    } else ((u = n & ~o), u !== 0 ? (r = Mn(u)) : s !== 0 && (r = Mn(s)));
    if (r === 0) return 0;
    if (
      t !== 0 &&
      t !== r &&
      (t & o) === 0 &&
      ((o = r & -r), (s = t & -t), o >= s || (o === 16 && (s & 4194240) !== 0))
    )
      return t;
    if (((r & 4) !== 0 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
      for (e = e.entanglements, t &= r; 0 < t;)
        ((n = 31 - V0(t)), (o = 1 << n), (r |= e[n]), (t &= ~o));
    return r;
  }
  function Qa(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Xa(e, t) {
    for (
      var n = e.suspendedLanes,
        r = e.pingedLanes,
        o = e.expirationTimes,
        s = e.pendingLanes;
      0 < s;
    ) {
      var u = 31 - V0(s),
        y = 1 << u,
        x = o[u];
      (x === -1
        ? ((y & n) === 0 || (y & r) !== 0) && (o[u] = Qa(y, t))
        : x <= t && (e.expiredLanes |= y),
        (s &= ~y));
    }
  }
  function nr(e) {
    return (
      (e = e.pendingLanes & -1073741825),
      e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
    );
  }
  function No() {
    var e = L1;
    return ((L1 <<= 1), (L1 & 4194240) === 0 && (L1 = 64), e);
  }
  function rr(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Fn(e, t, n) {
    ((e.pendingLanes |= t),
      t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
      (e = e.eventTimes),
      (t = 31 - V0(t)),
      (e[t] = n));
  }
  function Ja(e, t) {
    var n = e.pendingLanes & ~t;
    ((e.pendingLanes = t),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.expiredLanes &= t),
      (e.mutableReadLanes &= t),
      (e.entangledLanes &= t),
      (t = e.entanglements));
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n;) {
      var o = 31 - V0(n),
        s = 1 << o;
      ((t[o] = 0), (r[o] = -1), (e[o] = -1), (n &= ~s));
    }
  }
  function lr(e, t) {
    var n = (e.entangledLanes |= t);
    for (e = e.entanglements; n;) {
      var r = 31 - V0(n),
        o = 1 << r;
      ((o & t) | (e[r] & t) && (e[r] |= t), (n &= ~o));
    }
  }
  var Fe = 0;
  function Ro(e) {
    return (
      (e &= -e),
      1 < e ? (4 < e ? ((e & 268435455) !== 0 ? 16 : 536870912) : 4) : 1
    );
  }
  var Po,
    or,
    jo,
    Do,
    Lo,
    ir = !1,
    M1 = [],
    yt = null,
    St = null,
    xt = null,
    Bn = new Map(),
    In = new Map(),
    vt = [],
    Za =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
        " ",
      );
  function Oo(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        yt = null;
        break;
      case "dragenter":
      case "dragleave":
        St = null;
        break;
      case "mouseover":
      case "mouseout":
        xt = null;
        break;
      case "pointerover":
      case "pointerout":
        Bn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        In.delete(t.pointerId);
    }
  }
  function _n(e, t, n, r, o, s) {
    return e === null || e.nativeEvent !== s
      ? ((e = {
          blockedOn: t,
          domEventName: n,
          eventSystemFlags: r,
          nativeEvent: s,
          targetContainers: [o],
        }),
        t !== null && ((t = Zn(t)), t !== null && or(t)),
        e)
      : ((e.eventSystemFlags |= r),
        (t = e.targetContainers),
        o !== null && t.indexOf(o) === -1 && t.push(o),
        e);
  }
  function e6(e, t, n, r, o) {
    switch (t) {
      case "focusin":
        return ((yt = _n(yt, e, t, n, r, o)), !0);
      case "dragenter":
        return ((St = _n(St, e, t, n, r, o)), !0);
      case "mouseover":
        return ((xt = _n(xt, e, t, n, r, o)), !0);
      case "pointerover":
        var s = o.pointerId;
        return (Bn.set(s, _n(Bn.get(s) || null, e, t, n, r, o)), !0);
      case "gotpointercapture":
        return (
          (s = o.pointerId),
          In.set(s, _n(In.get(s) || null, e, t, n, r, o)),
          !0
        );
    }
    return !1;
  }
  function Ao(e) {
    var t = Bt(e.target);
    if (t !== null) {
      var n = Ft(t);
      if (n !== null) {
        if (((t = n.tag), t === 13)) {
          if (((t = xo(n)), t !== null)) {
            ((e.blockedOn = t),
              Lo(e.priority, function () {
                jo(n);
              }));
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function F1(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length;) {
      var n = ar(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        ((Y7 = r), n.target.dispatchEvent(r), (Y7 = null));
      } else return ((t = Zn(n)), t !== null && or(t), (e.blockedOn = n), !1);
      t.shift();
    }
    return !0;
  }
  function Mo(e, t, n) {
    F1(e) && n.delete(t);
  }
  function t6() {
    ((ir = !1),
      yt !== null && F1(yt) && (yt = null),
      St !== null && F1(St) && (St = null),
      xt !== null && F1(xt) && (xt = null),
      Bn.forEach(Mo),
      In.forEach(Mo));
  }
  function Un(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      ir ||
        ((ir = !0),
        a.unstable_scheduleCallback(a.unstable_NormalPriority, t6)));
  }
  function zn(e) {
    function t(o) {
      return Un(o, e);
    }
    if (0 < M1.length) {
      Un(M1[0], e);
      for (var n = 1; n < M1.length; n++) {
        var r = M1[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (
      yt !== null && Un(yt, e),
        St !== null && Un(St, e),
        xt !== null && Un(xt, e),
        Bn.forEach(t),
        In.forEach(t),
        n = 0;
      n < vt.length;
      n++
    )
      ((r = vt[n]), r.blockedOn === e && (r.blockedOn = null));
    for (; 0 < vt.length && ((n = vt[0]), n.blockedOn === null);)
      (Ao(n), n.blockedOn === null && vt.shift());
  }
  var tn = M.ReactCurrentBatchConfig,
    B1 = !0;
  function n6(e, t, n, r) {
    var o = Fe,
      s = tn.transition;
    tn.transition = null;
    try {
      ((Fe = 1), sr(e, t, n, r));
    } finally {
      ((Fe = o), (tn.transition = s));
    }
  }
  function r6(e, t, n, r) {
    var o = Fe,
      s = tn.transition;
    tn.transition = null;
    try {
      ((Fe = 4), sr(e, t, n, r));
    } finally {
      ((Fe = o), (tn.transition = s));
    }
  }
  function sr(e, t, n, r) {
    if (B1) {
      var o = ar(e, t, n, r);
      if (o === null) (br(e, t, r, I1, n), Oo(e, r));
      else if (e6(o, e, t, n, r)) r.stopPropagation();
      else if ((Oo(e, r), t & 4 && -1 < Za.indexOf(e))) {
        for (; o !== null;) {
          var s = Zn(o);
          if (
            (s !== null && Po(s),
            (s = ar(e, t, n, r)),
            s === null && br(e, t, r, I1, n),
            s === o)
          )
            break;
          o = s;
        }
        o !== null && r.stopPropagation();
      } else br(e, t, r, null, n);
    }
  }
  var I1 = null;
  function ar(e, t, n, r) {
    if (((I1 = null), (e = Q7(r)), (e = Bt(e)), e !== null))
      if (((t = Ft(e)), t === null)) e = null;
      else if (((n = t.tag), n === 13)) {
        if (((e = xo(t)), e !== null)) return e;
        e = null;
      } else if (n === 3) {
        if (t.stateNode.current.memoizedState.isDehydrated)
          return t.tag === 3 ? t.stateNode.containerInfo : null;
        e = null;
      } else t !== e && (e = null);
    return ((I1 = e), null);
  }
  function Fo(e) {
    switch (e) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch ($a()) {
          case tr:
            return 1;
          case bo:
            return 4;
          case j1:
          case Va:
            return 16;
          case Eo:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var wt = null,
    ur = null,
    _1 = null;
  function Bo() {
    if (_1) return _1;
    var e,
      t = ur,
      n = t.length,
      r,
      o = "value" in wt ? wt.value : wt.textContent,
      s = o.length;
    for (e = 0; e < n && t[e] === o[e]; e++);
    var u = n - e;
    for (r = 1; r <= u && t[n - r] === o[s - r]; r++);
    return (_1 = o.slice(e, 1 < r ? 1 - r : void 0));
  }
  function U1(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function z1() {
    return !0;
  }
  function Io() {
    return !1;
  }
  function j0(e) {
    function t(n, r, o, s, u) {
      ((this._reactName = n),
        (this._targetInst = o),
        (this.type = r),
        (this.nativeEvent = s),
        (this.target = u),
        (this.currentTarget = null));
      for (var y in e)
        e.hasOwnProperty(y) && ((n = e[y]), (this[y] = n ? n(s) : s[y]));
      return (
        (this.isDefaultPrevented = (
          s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1
        )
          ? z1
          : Io),
        (this.isPropagationStopped = Io),
        this
      );
    }
    return (
      G(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var n = this.nativeEvent;
          n &&
            (n.preventDefault
              ? n.preventDefault()
              : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            (this.isDefaultPrevented = z1));
        },
        stopPropagation: function () {
          var n = this.nativeEvent;
          n &&
            (n.stopPropagation
              ? n.stopPropagation()
              : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            (this.isPropagationStopped = z1));
        },
        persist: function () {},
        isPersistent: z1,
      }),
      t
    );
  }
  var nn = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    dr = j0(nn),
    Wn = G({}, nn, { view: 0, detail: 0 }),
    l6 = j0(Wn),
    cr,
    fr,
    Hn,
    W1 = G({}, Wn, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: hr,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== Hn &&
              (Hn && e.type === "mousemove"
                ? ((cr = e.screenX - Hn.screenX), (fr = e.screenY - Hn.screenY))
                : (fr = cr = 0),
              (Hn = e)),
            cr);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : fr;
      },
    }),
    _o = j0(W1),
    o6 = G({}, W1, { dataTransfer: 0 }),
    i6 = j0(o6),
    s6 = G({}, Wn, { relatedTarget: 0 }),
    pr = j0(s6),
    a6 = G({}, nn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    u6 = j0(a6),
    d6 = G({}, nn, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    c6 = j0(d6),
    f6 = G({}, nn, { data: 0 }),
    Uo = j0(f6),
    p6 = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    h6 = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    m6 = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function g6(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = m6[e])
        ? !!t[e]
        : !1;
  }
  function hr() {
    return g6;
  }
  var y6 = G({}, Wn, {
      key: function (e) {
        if (e.key) {
          var t = p6[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = U1(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
            ? h6[e.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: hr,
      charCode: function (e) {
        return e.type === "keypress" ? U1(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? U1(e)
          : e.type === "keydown" || e.type === "keyup"
            ? e.keyCode
            : 0;
      },
    }),
    S6 = j0(y6),
    x6 = G({}, W1, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    zo = j0(x6),
    v6 = G({}, Wn, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: hr,
    }),
    w6 = j0(v6),
    k6 = G({}, nn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    T6 = j0(k6),
    C6 = G({}, W1, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
            ? -e.wheelDeltaX
            : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
            ? -e.wheelDeltaY
            : "wheelDelta" in e
              ? -e.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    b6 = j0(C6),
    E6 = [9, 13, 27, 32],
    mr = c && "CompositionEvent" in window,
    $n = null;
  c && "documentMode" in document && ($n = document.documentMode);
  var N6 = c && "TextEvent" in window && !$n,
    Wo = c && (!mr || ($n && 8 < $n && 11 >= $n)),
    Ho = " ",
    $o = !1;
  function Vo(e, t) {
    switch (e) {
      case "keyup":
        return E6.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Ko(e) {
    return (
      (e = e.detail),
      typeof e == "object" && "data" in e ? e.data : null
    );
  }
  var rn = !1;
  function R6(e, t) {
    switch (e) {
      case "compositionend":
        return Ko(t);
      case "keypress":
        return t.which !== 32 ? null : (($o = !0), Ho);
      case "textInput":
        return ((e = t.data), e === Ho && $o ? null : e);
      default:
        return null;
    }
  }
  function P6(e, t) {
    if (rn)
      return e === "compositionend" || (!mr && Vo(e, t))
        ? ((e = Bo()), (_1 = ur = wt = null), (rn = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Wo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var j6 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function Go(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!j6[e.type] : t === "textarea";
  }
  function qo(e, t, n, r) {
    (ho(r),
      (t = G1(t, "onChange")),
      0 < t.length &&
        ((n = new dr("onChange", "change", null, n, r)),
        e.push({ event: n, listeners: t })));
  }
  var Vn = null,
    Kn = null;
  function D6(e) {
    fi(e, 0);
  }
  function H1(e) {
    var t = un(e);
    if (a0(t)) return e;
  }
  function L6(e, t) {
    if (e === "change") return t;
  }
  var Yo = !1;
  if (c) {
    var gr;
    if (c) {
      var yr = "oninput" in document;
      if (!yr) {
        var Qo = document.createElement("div");
        (Qo.setAttribute("oninput", "return;"),
          (yr = typeof Qo.oninput == "function"));
      }
      gr = yr;
    } else gr = !1;
    Yo = gr && (!document.documentMode || 9 < document.documentMode);
  }
  function Xo() {
    Vn && (Vn.detachEvent("onpropertychange", Jo), (Kn = Vn = null));
  }
  function Jo(e) {
    if (e.propertyName === "value" && H1(Kn)) {
      var t = [];
      (qo(t, Kn, e, Q7(e)), So(D6, t));
    }
  }
  function O6(e, t, n) {
    e === "focusin"
      ? (Xo(), (Vn = t), (Kn = n), Vn.attachEvent("onpropertychange", Jo))
      : e === "focusout" && Xo();
  }
  function A6(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return H1(Kn);
  }
  function M6(e, t) {
    if (e === "click") return H1(t);
  }
  function F6(e, t) {
    if (e === "input" || e === "change") return H1(t);
  }
  function B6(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var K0 = typeof Object.is == "function" ? Object.is : B6;
  function Gn(e, t) {
    if (K0(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var n = Object.keys(e),
      r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var o = n[r];
      if (!S.call(t, o) || !K0(e[o], t[o])) return !1;
    }
    return !0;
  }
  function Zo(e) {
    for (; e && e.firstChild;) e = e.firstChild;
    return e;
  }
  function ei(e, t) {
    var n = Zo(e);
    e = 0;
    for (var r; n;) {
      if (n.nodeType === 3) {
        if (((r = e + n.textContent.length), e <= t && r >= t))
          return { node: n, offset: t - e };
        e = r;
      }
      e: {
        for (; n;) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = Zo(n);
    }
  }
  function ti(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? ti(e, t.parentNode)
            : "contains" in e
              ? e.contains(t)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function ni() {
    for (var e = window, t = F0(); t instanceof e.HTMLIFrameElement;) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = F0(e.document);
    }
    return t;
  }
  function Sr(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  function I6(e) {
    var t = ni(),
      n = e.focusedElem,
      r = e.selectionRange;
    if (
      t !== n &&
      n &&
      n.ownerDocument &&
      ti(n.ownerDocument.documentElement, n)
    ) {
      if (r !== null && Sr(n)) {
        if (
          ((t = r.start),
          (e = r.end),
          e === void 0 && (e = t),
          "selectionStart" in n)
        )
          ((n.selectionStart = t),
            (n.selectionEnd = Math.min(e, n.value.length)));
        else if (
          ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
          e.getSelection)
        ) {
          e = e.getSelection();
          var o = n.textContent.length,
            s = Math.min(r.start, o);
          ((r = r.end === void 0 ? s : Math.min(r.end, o)),
            !e.extend && s > r && ((o = r), (r = s), (s = o)),
            (o = ei(n, s)));
          var u = ei(n, r);
          o &&
            u &&
            (e.rangeCount !== 1 ||
              e.anchorNode !== o.node ||
              e.anchorOffset !== o.offset ||
              e.focusNode !== u.node ||
              e.focusOffset !== u.offset) &&
            ((t = t.createRange()),
            t.setStart(o.node, o.offset),
            e.removeAllRanges(),
            s > r
              ? (e.addRange(t), e.extend(u.node, u.offset))
              : (t.setEnd(u.node, u.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; (e = e.parentNode);)
        e.nodeType === 1 &&
          t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
        ((e = t[n]),
          (e.element.scrollLeft = e.left),
          (e.element.scrollTop = e.top));
    }
  }
  var _6 = c && "documentMode" in document && 11 >= document.documentMode,
    ln = null,
    xr = null,
    qn = null,
    vr = !1;
  function ri(e, t, n) {
    var r =
      n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    vr ||
      ln == null ||
      ln !== F0(r) ||
      ((r = ln),
      "selectionStart" in r && Sr(r)
        ? (r = { start: r.selectionStart, end: r.selectionEnd })
        : ((r = (
            (r.ownerDocument && r.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (r = {
            anchorNode: r.anchorNode,
            anchorOffset: r.anchorOffset,
            focusNode: r.focusNode,
            focusOffset: r.focusOffset,
          })),
      (qn && Gn(qn, r)) ||
        ((qn = r),
        (r = G1(xr, "onSelect")),
        0 < r.length &&
          ((t = new dr("onSelect", "select", null, t, n)),
          e.push({ event: t, listeners: r }),
          (t.target = ln))));
  }
  function $1(e, t) {
    var n = {};
    return (
      (n[e.toLowerCase()] = t.toLowerCase()),
      (n["Webkit" + e] = "webkit" + t),
      (n["Moz" + e] = "moz" + t),
      n
    );
  }
  var on = {
      animationend: $1("Animation", "AnimationEnd"),
      animationiteration: $1("Animation", "AnimationIteration"),
      animationstart: $1("Animation", "AnimationStart"),
      transitionend: $1("Transition", "TransitionEnd"),
    },
    wr = {},
    li = {};
  c &&
    ((li = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete on.animationend.animation,
      delete on.animationiteration.animation,
      delete on.animationstart.animation),
    "TransitionEvent" in window || delete on.transitionend.transition);
  function V1(e) {
    if (wr[e]) return wr[e];
    if (!on[e]) return e;
    var t = on[e],
      n;
    for (n in t) if (t.hasOwnProperty(n) && n in li) return (wr[e] = t[n]);
    return e;
  }
  var oi = V1("animationend"),
    ii = V1("animationiteration"),
    si = V1("animationstart"),
    ai = V1("transitionend"),
    ui = new Map(),
    di =
      "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  function kt(e, t) {
    (ui.set(e, t), g(t, [e]));
  }
  for (var kr = 0; kr < di.length; kr++) {
    var Tr = di[kr],
      U6 = Tr.toLowerCase(),
      z6 = Tr[0].toUpperCase() + Tr.slice(1);
    kt(U6, "on" + z6);
  }
  (kt(oi, "onAnimationEnd"),
    kt(ii, "onAnimationIteration"),
    kt(si, "onAnimationStart"),
    kt("dblclick", "onDoubleClick"),
    kt("focusin", "onFocus"),
    kt("focusout", "onBlur"),
    kt(ai, "onTransitionEnd"),
    h("onMouseEnter", ["mouseout", "mouseover"]),
    h("onMouseLeave", ["mouseout", "mouseover"]),
    h("onPointerEnter", ["pointerout", "pointerover"]),
    h("onPointerLeave", ["pointerout", "pointerover"]),
    g(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    g(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    g("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    g(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    g(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    g(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var Yn =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    W6 = new Set(
      "cancel close invalid load scroll toggle".split(" ").concat(Yn),
    );
  function ci(e, t, n) {
    var r = e.type || "unknown-event";
    ((e.currentTarget = n), Ua(r, t, void 0, e), (e.currentTarget = null));
  }
  function fi(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n],
        o = r.event;
      r = r.listeners;
      e: {
        var s = void 0;
        if (t)
          for (var u = r.length - 1; 0 <= u; u--) {
            var y = r[u],
              x = y.instance,
              C = y.currentTarget;
            if (((y = y.listener), x !== s && o.isPropagationStopped()))
              break e;
            (ci(o, y, C), (s = x));
          }
        else
          for (u = 0; u < r.length; u++) {
            if (
              ((y = r[u]),
              (x = y.instance),
              (C = y.currentTarget),
              (y = y.listener),
              x !== s && o.isPropagationStopped())
            )
              break e;
            (ci(o, y, C), (s = x));
          }
      }
    }
    if (P1) throw ((e = er), (P1 = !1), (er = null), e);
  }
  function We(e, t) {
    var n = t[Dr];
    n === void 0 && (n = t[Dr] = new Set());
    var r = e + "__bubble";
    n.has(r) || (pi(t, e, 2, !1), n.add(r));
  }
  function Cr(e, t, n) {
    var r = 0;
    (t && (r |= 4), pi(n, e, r, t));
  }
  var K1 = "_reactListening" + Math.random().toString(36).slice(2);
  function Qn(e) {
    if (!e[K1]) {
      ((e[K1] = !0),
        m.forEach(function (n) {
          n !== "selectionchange" && (W6.has(n) || Cr(n, !1, e), Cr(n, !0, e));
        }));
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[K1] || ((t[K1] = !0), Cr("selectionchange", !1, t));
    }
  }
  function pi(e, t, n, r) {
    switch (Fo(t)) {
      case 1:
        var o = n6;
        break;
      case 4:
        o = r6;
        break;
      default:
        o = sr;
    }
    ((n = o.bind(null, t, n, e)),
      (o = void 0),
      !Z7 ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (o = !0),
      r
        ? o !== void 0
          ? e.addEventListener(t, n, { capture: !0, passive: o })
          : e.addEventListener(t, n, !0)
        : o !== void 0
          ? e.addEventListener(t, n, { passive: o })
          : e.addEventListener(t, n, !1));
  }
  function br(e, t, n, r, o) {
    var s = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null)
      e: for (;;) {
        if (r === null) return;
        var u = r.tag;
        if (u === 3 || u === 4) {
          var y = r.stateNode.containerInfo;
          if (y === o || (y.nodeType === 8 && y.parentNode === o)) break;
          if (u === 4)
            for (u = r.return; u !== null;) {
              var x = u.tag;
              if (
                (x === 3 || x === 4) &&
                ((x = u.stateNode.containerInfo),
                x === o || (x.nodeType === 8 && x.parentNode === o))
              )
                return;
              u = u.return;
            }
          for (; y !== null;) {
            if (((u = Bt(y)), u === null)) return;
            if (((x = u.tag), x === 5 || x === 6)) {
              r = s = u;
              continue e;
            }
            y = y.parentNode;
          }
        }
        r = r.return;
      }
    So(function () {
      var C = s,
        I = Q7(n),
        _ = [];
      e: {
        var B = ui.get(e);
        if (B !== void 0) {
          var Q = dr,
            ee = e;
          switch (e) {
            case "keypress":
              if (U1(n) === 0) break e;
            case "keydown":
            case "keyup":
              Q = S6;
              break;
            case "focusin":
              ((ee = "focus"), (Q = pr));
              break;
            case "focusout":
              ((ee = "blur"), (Q = pr));
              break;
            case "beforeblur":
            case "afterblur":
              Q = pr;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              Q = _o;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Q = i6;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Q = w6;
              break;
            case oi:
            case ii:
            case si:
              Q = u6;
              break;
            case ai:
              Q = T6;
              break;
            case "scroll":
              Q = l6;
              break;
            case "wheel":
              Q = b6;
              break;
            case "copy":
            case "cut":
            case "paste":
              Q = c6;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Q = zo;
          }
          var te = (t & 4) !== 0,
            Je = !te && e === "scroll",
            k = te ? (B !== null ? B + "Capture" : null) : B;
          te = [];
          for (var v = C, T; v !== null;) {
            T = v;
            var H = T.stateNode;
            if (
              (T.tag === 5 &&
                H !== null &&
                ((T = H),
                k !== null &&
                  ((H = Ln(v, k)), H != null && te.push(Xn(v, H, T)))),
              Je)
            )
              break;
            v = v.return;
          }
          0 < te.length &&
            ((B = new Q(B, ee, null, n, I)),
            _.push({ event: B, listeners: te }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((B = e === "mouseover" || e === "pointerover"),
            (Q = e === "mouseout" || e === "pointerout"),
            B &&
              n !== Y7 &&
              (ee = n.relatedTarget || n.fromElement) &&
              (Bt(ee) || ee[it]))
          )
            break e;
          if (
            (Q || B) &&
            ((B =
              I.window === I
                ? I
                : (B = I.ownerDocument)
                  ? B.defaultView || B.parentWindow
                  : window),
            Q
              ? ((ee = n.relatedTarget || n.toElement),
                (Q = C),
                (ee = ee ? Bt(ee) : null),
                ee !== null &&
                  ((Je = Ft(ee)),
                  ee !== Je || (ee.tag !== 5 && ee.tag !== 6)) &&
                  (ee = null))
              : ((Q = null), (ee = C)),
            Q !== ee)
          ) {
            if (
              ((te = _o),
              (H = "onMouseLeave"),
              (k = "onMouseEnter"),
              (v = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((te = zo),
                (H = "onPointerLeave"),
                (k = "onPointerEnter"),
                (v = "pointer")),
              (Je = Q == null ? B : un(Q)),
              (T = ee == null ? B : un(ee)),
              (B = new te(H, v + "leave", Q, n, I)),
              (B.target = Je),
              (B.relatedTarget = T),
              (H = null),
              Bt(I) === C &&
                ((te = new te(k, v + "enter", ee, n, I)),
                (te.target = T),
                (te.relatedTarget = Je),
                (H = te)),
              (Je = H),
              Q && ee)
            )
              t: {
                for (te = Q, k = ee, v = 0, T = te; T; T = sn(T)) v++;
                for (T = 0, H = k; H; H = sn(H)) T++;
                for (; 0 < v - T;) ((te = sn(te)), v--);
                for (; 0 < T - v;) ((k = sn(k)), T--);
                for (; v--;) {
                  if (te === k || (k !== null && te === k.alternate)) break t;
                  ((te = sn(te)), (k = sn(k)));
                }
                te = null;
              }
            else te = null;
            (Q !== null && hi(_, B, Q, te, !1),
              ee !== null && Je !== null && hi(_, Je, ee, te, !0));
          }
        }
        e: {
          if (
            ((B = C ? un(C) : window),
            (Q = B.nodeName && B.nodeName.toLowerCase()),
            Q === "select" || (Q === "input" && B.type === "file"))
          )
            var oe = L6;
          else if (Go(B))
            if (Yo) oe = F6;
            else {
              oe = A6;
              var ce = O6;
            }
          else
            (Q = B.nodeName) &&
              Q.toLowerCase() === "input" &&
              (B.type === "checkbox" || B.type === "radio") &&
              (oe = M6);
          if (oe && (oe = oe(e, C))) {
            qo(_, oe, n, I);
            break e;
          }
          (ce && ce(e, B, C),
            e === "focusout" &&
              (ce = B._wrapperState) &&
              ce.controlled &&
              B.type === "number" &&
              Pn(B, "number", B.value));
        }
        switch (((ce = C ? un(C) : window), e)) {
          case "focusin":
            (Go(ce) || ce.contentEditable === "true") &&
              ((ln = ce), (xr = C), (qn = null));
            break;
          case "focusout":
            qn = xr = ln = null;
            break;
          case "mousedown":
            vr = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((vr = !1), ri(_, n, I));
            break;
          case "selectionchange":
            if (_6) break;
          case "keydown":
          case "keyup":
            ri(_, n, I);
        }
        var fe;
        if (mr)
          e: {
            switch (e) {
              case "compositionstart":
                var Se = "onCompositionStart";
                break e;
              case "compositionend":
                Se = "onCompositionEnd";
                break e;
              case "compositionupdate":
                Se = "onCompositionUpdate";
                break e;
            }
            Se = void 0;
          }
        else
          rn
            ? Vo(e, n) && (Se = "onCompositionEnd")
            : e === "keydown" &&
              n.keyCode === 229 &&
              (Se = "onCompositionStart");
        (Se &&
          (Wo &&
            n.locale !== "ko" &&
            (rn || Se !== "onCompositionStart"
              ? Se === "onCompositionEnd" && rn && (fe = Bo())
              : ((wt = I),
                (ur = "value" in wt ? wt.value : wt.textContent),
                (rn = !0))),
          (ce = G1(C, Se)),
          0 < ce.length &&
            ((Se = new Uo(Se, e, null, n, I)),
            _.push({ event: Se, listeners: ce }),
            fe
              ? (Se.data = fe)
              : ((fe = Ko(n)), fe !== null && (Se.data = fe)))),
          (fe = N6 ? R6(e, n) : P6(e, n)) &&
            ((C = G1(C, "onBeforeInput")),
            0 < C.length &&
              ((I = new Uo("onBeforeInput", "beforeinput", null, n, I)),
              _.push({ event: I, listeners: C }),
              (I.data = fe))));
      }
      fi(_, t);
    });
  }
  function Xn(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function G1(e, t) {
    for (var n = t + "Capture", r = []; e !== null;) {
      var o = e,
        s = o.stateNode;
      (o.tag === 5 &&
        s !== null &&
        ((o = s),
        (s = Ln(e, n)),
        s != null && r.unshift(Xn(e, s, o)),
        (s = Ln(e, t)),
        s != null && r.push(Xn(e, s, o))),
        (e = e.return));
    }
    return r;
  }
  function sn(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function hi(e, t, n, r, o) {
    for (var s = t._reactName, u = []; n !== null && n !== r;) {
      var y = n,
        x = y.alternate,
        C = y.stateNode;
      if (x !== null && x === r) break;
      (y.tag === 5 &&
        C !== null &&
        ((y = C),
        o
          ? ((x = Ln(n, s)), x != null && u.unshift(Xn(n, x, y)))
          : o || ((x = Ln(n, s)), x != null && u.push(Xn(n, x, y)))),
        (n = n.return));
    }
    u.length !== 0 && e.push({ event: t, listeners: u });
  }
  var H6 = /\r\n?/g,
    $6 = /\u0000|\uFFFD/g;
  function mi(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        H6,
        `
`,
      )
      .replace($6, "");
  }
  function q1(e, t, n) {
    if (((t = mi(t)), mi(e) !== t && n)) throw Error(d(425));
  }
  function Y1() {}
  var Er = null,
    Nr = null;
  function Rr(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Pr = typeof setTimeout == "function" ? setTimeout : void 0,
    V6 = typeof clearTimeout == "function" ? clearTimeout : void 0,
    gi = typeof Promise == "function" ? Promise : void 0,
    K6 =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof gi < "u"
          ? function (e) {
              return gi.resolve(null).then(e).catch(G6);
            }
          : Pr;
  function G6(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function jr(e, t) {
    var n = t,
      r = 0;
    do {
      var o = n.nextSibling;
      if ((e.removeChild(n), o && o.nodeType === 8))
        if (((n = o.data), n === "/$")) {
          if (r === 0) {
            (e.removeChild(o), zn(t));
            return;
          }
          r--;
        } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
      n = o;
    } while (n);
    zn(t);
  }
  function Tt(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function yi(e) {
    e = e.previousSibling;
    for (var t = 0; e;) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var an = Math.random().toString(36).slice(2),
    et = "__reactFiber$" + an,
    Jn = "__reactProps$" + an,
    it = "__reactContainer$" + an,
    Dr = "__reactEvents$" + an,
    q6 = "__reactListeners$" + an,
    Y6 = "__reactHandles$" + an;
  function Bt(e) {
    var t = e[et];
    if (t) return t;
    for (var n = e.parentNode; n;) {
      if ((t = n[it] || n[et])) {
        if (
          ((n = t.alternate),
          t.child !== null || (n !== null && n.child !== null))
        )
          for (e = yi(e); e !== null;) {
            if ((n = e[et])) return n;
            e = yi(e);
          }
        return t;
      }
      ((e = n), (n = e.parentNode));
    }
    return null;
  }
  function Zn(e) {
    return (
      (e = e[et] || e[it]),
      !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3)
        ? null
        : e
    );
  }
  function un(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(d(33));
  }
  function Q1(e) {
    return e[Jn] || null;
  }
  var Lr = [],
    dn = -1;
  function Ct(e) {
    return { current: e };
  }
  function He(e) {
    0 > dn || ((e.current = Lr[dn]), (Lr[dn] = null), dn--);
  }
  function Ue(e, t) {
    (dn++, (Lr[dn] = e.current), (e.current = t));
  }
  var bt = {},
    f0 = Ct(bt),
    k0 = Ct(!1),
    It = bt;
  function cn(e, t) {
    var n = e.type.contextTypes;
    if (!n) return bt;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
      return r.__reactInternalMemoizedMaskedChildContext;
    var o = {},
      s;
    for (s in n) o[s] = t[s];
    return (
      r &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = t),
        (e.__reactInternalMemoizedMaskedChildContext = o)),
      o
    );
  }
  function T0(e) {
    return ((e = e.childContextTypes), e != null);
  }
  function X1() {
    (He(k0), He(f0));
  }
  function Si(e, t, n) {
    if (f0.current !== bt) throw Error(d(168));
    (Ue(f0, t), Ue(k0, n));
  }
  function xi(e, t, n) {
    var r = e.stateNode;
    if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
      return n;
    r = r.getChildContext();
    for (var o in r) if (!(o in t)) throw Error(d(108, X(e) || "Unknown", o));
    return G({}, n, r);
  }
  function J1(e) {
    return (
      (e =
        ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) ||
        bt),
      (It = f0.current),
      Ue(f0, e),
      Ue(k0, k0.current),
      !0
    );
  }
  function vi(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(d(169));
    (n
      ? ((e = xi(e, t, It)),
        (r.__reactInternalMemoizedMergedChildContext = e),
        He(k0),
        He(f0),
        Ue(f0, e))
      : He(k0),
      Ue(k0, n));
  }
  var st = null,
    Z1 = !1,
    Or = !1;
  function wi(e) {
    st === null ? (st = [e]) : st.push(e);
  }
  function Q6(e) {
    ((Z1 = !0), wi(e));
  }
  function Et() {
    if (!Or && st !== null) {
      Or = !0;
      var e = 0,
        t = Fe;
      try {
        var n = st;
        for (Fe = 1; e < n.length; e++) {
          var r = n[e];
          do r = r(!0);
          while (r !== null);
        }
        ((st = null), (Z1 = !1));
      } catch (o) {
        throw (st !== null && (st = st.slice(e + 1)), To(tr, Et), o);
      } finally {
        ((Fe = t), (Or = !1));
      }
    }
    return null;
  }
  var fn = [],
    pn = 0,
    e7 = null,
    t7 = 0,
    B0 = [],
    I0 = 0,
    _t = null,
    at = 1,
    ut = "";
  function Ut(e, t) {
    ((fn[pn++] = t7), (fn[pn++] = e7), (e7 = e), (t7 = t));
  }
  function ki(e, t, n) {
    ((B0[I0++] = at), (B0[I0++] = ut), (B0[I0++] = _t), (_t = e));
    var r = at;
    e = ut;
    var o = 32 - V0(r) - 1;
    ((r &= ~(1 << o)), (n += 1));
    var s = 32 - V0(t) + o;
    if (30 < s) {
      var u = o - (o % 5);
      ((s = (r & ((1 << u) - 1)).toString(32)),
        (r >>= u),
        (o -= u),
        (at = (1 << (32 - V0(t) + o)) | (n << o) | r),
        (ut = s + e));
    } else ((at = (1 << s) | (n << o) | r), (ut = e));
  }
  function Ar(e) {
    e.return !== null && (Ut(e, 1), ki(e, 1, 0));
  }
  function Mr(e) {
    for (; e === e7;)
      ((e7 = fn[--pn]), (fn[pn] = null), (t7 = fn[--pn]), (fn[pn] = null));
    for (; e === _t;)
      ((_t = B0[--I0]),
        (B0[I0] = null),
        (ut = B0[--I0]),
        (B0[I0] = null),
        (at = B0[--I0]),
        (B0[I0] = null));
  }
  var D0 = null,
    L0 = null,
    Ve = !1,
    G0 = null;
  function Ti(e, t) {
    var n = W0(5, null, null, 0);
    ((n.elementType = "DELETED"),
      (n.stateNode = t),
      (n.return = e),
      (t = e.deletions),
      t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n));
  }
  function Ci(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return (
          (t =
            t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
              ? null
              : t),
          t !== null
            ? ((e.stateNode = t), (D0 = e), (L0 = Tt(t.firstChild)), !0)
            : !1
        );
      case 6:
        return (
          (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
          t !== null ? ((e.stateNode = t), (D0 = e), (L0 = null), !0) : !1
        );
      case 13:
        return (
          (t = t.nodeType !== 8 ? null : t),
          t !== null
            ? ((n = _t !== null ? { id: at, overflow: ut } : null),
              (e.memoizedState = {
                dehydrated: t,
                treeContext: n,
                retryLane: 1073741824,
              }),
              (n = W0(18, null, null, 0)),
              (n.stateNode = t),
              (n.return = e),
              (e.child = n),
              (D0 = e),
              (L0 = null),
              !0)
            : !1
        );
      default:
        return !1;
    }
  }
  function Fr(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Br(e) {
    if (Ve) {
      var t = L0;
      if (t) {
        var n = t;
        if (!Ci(e, t)) {
          if (Fr(e)) throw Error(d(418));
          t = Tt(n.nextSibling);
          var r = D0;
          t && Ci(e, t)
            ? Ti(r, n)
            : ((e.flags = (e.flags & -4097) | 2), (Ve = !1), (D0 = e));
        }
      } else {
        if (Fr(e)) throw Error(d(418));
        ((e.flags = (e.flags & -4097) | 2), (Ve = !1), (D0 = e));
      }
    }
  }
  function bi(e) {
    for (
      e = e.return;
      e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;
    )
      e = e.return;
    D0 = e;
  }
  function n7(e) {
    if (e !== D0) return !1;
    if (!Ve) return (bi(e), (Ve = !0), !1);
    var t;
    if (
      ((t = e.tag !== 3) &&
        !(t = e.tag !== 5) &&
        ((t = e.type),
        (t = t !== "head" && t !== "body" && !Rr(e.type, e.memoizedProps))),
      t && (t = L0))
    ) {
      if (Fr(e)) throw (Ei(), Error(d(418)));
      for (; t;) (Ti(e, t), (t = Tt(t.nextSibling)));
    }
    if ((bi(e), e.tag === 13)) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(d(317));
      e: {
        for (e = e.nextSibling, t = 0; e;) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                L0 = Tt(e.nextSibling);
                break e;
              }
              t--;
            } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
          }
          e = e.nextSibling;
        }
        L0 = null;
      }
    } else L0 = D0 ? Tt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ei() {
    for (var e = L0; e;) e = Tt(e.nextSibling);
  }
  function hn() {
    ((L0 = D0 = null), (Ve = !1));
  }
  function Ir(e) {
    G0 === null ? (G0 = [e]) : G0.push(e);
  }
  var X6 = M.ReactCurrentBatchConfig;
  function e1(e, t, n) {
    if (
      ((e = n.ref),
      e !== null && typeof e != "function" && typeof e != "object")
    ) {
      if (n._owner) {
        if (((n = n._owner), n)) {
          if (n.tag !== 1) throw Error(d(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(d(147, e));
        var o = r,
          s = "" + e;
        return t !== null &&
          t.ref !== null &&
          typeof t.ref == "function" &&
          t.ref._stringRef === s
          ? t.ref
          : ((t = function (u) {
              var y = o.refs;
              u === null ? delete y[s] : (y[s] = u);
            }),
            (t._stringRef = s),
            t);
      }
      if (typeof e != "string") throw Error(d(284));
      if (!n._owner) throw Error(d(290, e));
    }
    return e;
  }
  function r7(e, t) {
    throw (
      (e = Object.prototype.toString.call(t)),
      Error(
        d(
          31,
          e === "[object Object]"
            ? "object with keys {" + Object.keys(t).join(", ") + "}"
            : e,
        ),
      )
    );
  }
  function Ni(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Ri(e) {
    function t(k, v) {
      if (e) {
        var T = k.deletions;
        T === null ? ((k.deletions = [v]), (k.flags |= 16)) : T.push(v);
      }
    }
    function n(k, v) {
      if (!e) return null;
      for (; v !== null;) (t(k, v), (v = v.sibling));
      return null;
    }
    function r(k, v) {
      for (k = new Map(); v !== null;)
        (v.key !== null ? k.set(v.key, v) : k.set(v.index, v), (v = v.sibling));
      return k;
    }
    function o(k, v) {
      return ((k = At(k, v)), (k.index = 0), (k.sibling = null), k);
    }
    function s(k, v, T) {
      return (
        (k.index = T),
        e
          ? ((T = k.alternate),
            T !== null
              ? ((T = T.index), T < v ? ((k.flags |= 2), v) : T)
              : ((k.flags |= 2), v))
          : ((k.flags |= 1048576), v)
      );
    }
    function u(k) {
      return (e && k.alternate === null && (k.flags |= 2), k);
    }
    function y(k, v, T, H) {
      return v === null || v.tag !== 6
        ? ((v = Pl(T, k.mode, H)), (v.return = k), v)
        : ((v = o(v, T)), (v.return = k), v);
    }
    function x(k, v, T, H) {
      var oe = T.type;
      return oe === Pe
        ? I(k, v, T.props.children, H, T.key)
        : v !== null &&
            (v.elementType === oe ||
              (typeof oe == "object" &&
                oe !== null &&
                oe.$$typeof === ye &&
                Ni(oe) === v.type))
          ? ((H = o(v, T.props)), (H.ref = e1(k, v, T)), (H.return = k), H)
          : ((H = N7(T.type, T.key, T.props, null, k.mode, H)),
            (H.ref = e1(k, v, T)),
            (H.return = k),
            H);
    }
    function C(k, v, T, H) {
      return v === null ||
        v.tag !== 4 ||
        v.stateNode.containerInfo !== T.containerInfo ||
        v.stateNode.implementation !== T.implementation
        ? ((v = jl(T, k.mode, H)), (v.return = k), v)
        : ((v = o(v, T.children || [])), (v.return = k), v);
    }
    function I(k, v, T, H, oe) {
      return v === null || v.tag !== 7
        ? ((v = qt(T, k.mode, H, oe)), (v.return = k), v)
        : ((v = o(v, T)), (v.return = k), v);
    }
    function _(k, v, T) {
      if ((typeof v == "string" && v !== "") || typeof v == "number")
        return ((v = Pl("" + v, k.mode, T)), (v.return = k), v);
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case pe:
            return (
              (T = N7(v.type, v.key, v.props, null, k.mode, T)),
              (T.ref = e1(k, null, v)),
              (T.return = k),
              T
            );
          case he:
            return ((v = jl(v, k.mode, T)), (v.return = k), v);
          case ye:
            var H = v._init;
            return _(k, H(v._payload), T);
        }
        if (gt(v) || Y(v))
          return ((v = qt(v, k.mode, T, null)), (v.return = k), v);
        r7(k, v);
      }
      return null;
    }
    function B(k, v, T, H) {
      var oe = v !== null ? v.key : null;
      if ((typeof T == "string" && T !== "") || typeof T == "number")
        return oe !== null ? null : y(k, v, "" + T, H);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case pe:
            return T.key === oe ? x(k, v, T, H) : null;
          case he:
            return T.key === oe ? C(k, v, T, H) : null;
          case ye:
            return ((oe = T._init), B(k, v, oe(T._payload), H));
        }
        if (gt(T) || Y(T)) return oe !== null ? null : I(k, v, T, H, null);
        r7(k, T);
      }
      return null;
    }
    function Q(k, v, T, H, oe) {
      if ((typeof H == "string" && H !== "") || typeof H == "number")
        return ((k = k.get(T) || null), y(v, k, "" + H, oe));
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case pe:
            return (
              (k = k.get(H.key === null ? T : H.key) || null),
              x(v, k, H, oe)
            );
          case he:
            return (
              (k = k.get(H.key === null ? T : H.key) || null),
              C(v, k, H, oe)
            );
          case ye:
            var ce = H._init;
            return Q(k, v, T, ce(H._payload), oe);
        }
        if (gt(H) || Y(H))
          return ((k = k.get(T) || null), I(v, k, H, oe, null));
        r7(v, H);
      }
      return null;
    }
    function ee(k, v, T, H) {
      for (
        var oe = null, ce = null, fe = v, Se = (v = 0), o0 = null;
        fe !== null && Se < T.length;
        Se++
      ) {
        fe.index > Se ? ((o0 = fe), (fe = null)) : (o0 = fe.sibling);
        var Oe = B(k, fe, T[Se], H);
        if (Oe === null) {
          fe === null && (fe = o0);
          break;
        }
        (e && fe && Oe.alternate === null && t(k, fe),
          (v = s(Oe, v, Se)),
          ce === null ? (oe = Oe) : (ce.sibling = Oe),
          (ce = Oe),
          (fe = o0));
      }
      if (Se === T.length) return (n(k, fe), Ve && Ut(k, Se), oe);
      if (fe === null) {
        for (; Se < T.length; Se++)
          ((fe = _(k, T[Se], H)),
            fe !== null &&
              ((v = s(fe, v, Se)),
              ce === null ? (oe = fe) : (ce.sibling = fe),
              (ce = fe)));
        return (Ve && Ut(k, Se), oe);
      }
      for (fe = r(k, fe); Se < T.length; Se++)
        ((o0 = Q(fe, k, Se, T[Se], H)),
          o0 !== null &&
            (e &&
              o0.alternate !== null &&
              fe.delete(o0.key === null ? Se : o0.key),
            (v = s(o0, v, Se)),
            ce === null ? (oe = o0) : (ce.sibling = o0),
            (ce = o0)));
      return (
        e &&
          fe.forEach(function (Mt) {
            return t(k, Mt);
          }),
        Ve && Ut(k, Se),
        oe
      );
    }
    function te(k, v, T, H) {
      var oe = Y(T);
      if (typeof oe != "function") throw Error(d(150));
      if (((T = oe.call(T)), T == null)) throw Error(d(151));
      for (
        var ce = (oe = null), fe = v, Se = (v = 0), o0 = null, Oe = T.next();
        fe !== null && !Oe.done;
        Se++, Oe = T.next()
      ) {
        fe.index > Se ? ((o0 = fe), (fe = null)) : (o0 = fe.sibling);
        var Mt = B(k, fe, Oe.value, H);
        if (Mt === null) {
          fe === null && (fe = o0);
          break;
        }
        (e && fe && Mt.alternate === null && t(k, fe),
          (v = s(Mt, v, Se)),
          ce === null ? (oe = Mt) : (ce.sibling = Mt),
          (ce = Mt),
          (fe = o0));
      }
      if (Oe.done) return (n(k, fe), Ve && Ut(k, Se), oe);
      if (fe === null) {
        for (; !Oe.done; Se++, Oe = T.next())
          ((Oe = _(k, Oe.value, H)),
            Oe !== null &&
              ((v = s(Oe, v, Se)),
              ce === null ? (oe = Oe) : (ce.sibling = Oe),
              (ce = Oe)));
        return (Ve && Ut(k, Se), oe);
      }
      for (fe = r(k, fe); !Oe.done; Se++, Oe = T.next())
        ((Oe = Q(fe, k, Se, Oe.value, H)),
          Oe !== null &&
            (e &&
              Oe.alternate !== null &&
              fe.delete(Oe.key === null ? Se : Oe.key),
            (v = s(Oe, v, Se)),
            ce === null ? (oe = Oe) : (ce.sibling = Oe),
            (ce = Oe)));
      return (
        e &&
          fe.forEach(function (j9) {
            return t(k, j9);
          }),
        Ve && Ut(k, Se),
        oe
      );
    }
    function Je(k, v, T, H) {
      if (
        (typeof T == "object" &&
          T !== null &&
          T.type === Pe &&
          T.key === null &&
          (T = T.props.children),
        typeof T == "object" && T !== null)
      ) {
        switch (T.$$typeof) {
          case pe:
            e: {
              for (var oe = T.key, ce = v; ce !== null;) {
                if (ce.key === oe) {
                  if (((oe = T.type), oe === Pe)) {
                    if (ce.tag === 7) {
                      (n(k, ce.sibling),
                        (v = o(ce, T.props.children)),
                        (v.return = k),
                        (k = v));
                      break e;
                    }
                  } else if (
                    ce.elementType === oe ||
                    (typeof oe == "object" &&
                      oe !== null &&
                      oe.$$typeof === ye &&
                      Ni(oe) === ce.type)
                  ) {
                    (n(k, ce.sibling),
                      (v = o(ce, T.props)),
                      (v.ref = e1(k, ce, T)),
                      (v.return = k),
                      (k = v));
                    break e;
                  }
                  n(k, ce);
                  break;
                } else t(k, ce);
                ce = ce.sibling;
              }
              T.type === Pe
                ? ((v = qt(T.props.children, k.mode, H, T.key)),
                  (v.return = k),
                  (k = v))
                : ((H = N7(T.type, T.key, T.props, null, k.mode, H)),
                  (H.ref = e1(k, v, T)),
                  (H.return = k),
                  (k = H));
            }
            return u(k);
          case he:
            e: {
              for (ce = T.key; v !== null;) {
                if (v.key === ce)
                  if (
                    v.tag === 4 &&
                    v.stateNode.containerInfo === T.containerInfo &&
                    v.stateNode.implementation === T.implementation
                  ) {
                    (n(k, v.sibling),
                      (v = o(v, T.children || [])),
                      (v.return = k),
                      (k = v));
                    break e;
                  } else {
                    n(k, v);
                    break;
                  }
                else t(k, v);
                v = v.sibling;
              }
              ((v = jl(T, k.mode, H)), (v.return = k), (k = v));
            }
            return u(k);
          case ye:
            return ((ce = T._init), Je(k, v, ce(T._payload), H));
        }
        if (gt(T)) return ee(k, v, T, H);
        if (Y(T)) return te(k, v, T, H);
        r7(k, T);
      }
      return (typeof T == "string" && T !== "") || typeof T == "number"
        ? ((T = "" + T),
          v !== null && v.tag === 6
            ? (n(k, v.sibling), (v = o(v, T)), (v.return = k), (k = v))
            : (n(k, v), (v = Pl(T, k.mode, H)), (v.return = k), (k = v)),
          u(k))
        : n(k, v);
    }
    return Je;
  }
  var mn = Ri(!0),
    Pi = Ri(!1),
    l7 = Ct(null),
    o7 = null,
    gn = null,
    _r = null;
  function Ur() {
    _r = gn = o7 = null;
  }
  function zr(e) {
    var t = l7.current;
    (He(l7), (e._currentValue = t));
  }
  function Wr(e, t, n) {
    for (; e !== null;) {
      var r = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
          : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
        e === n)
      )
        break;
      e = e.return;
    }
  }
  function yn(e, t) {
    ((o7 = e),
      (_r = gn = null),
      (e = e.dependencies),
      e !== null &&
        e.firstContext !== null &&
        ((e.lanes & t) !== 0 && (C0 = !0), (e.firstContext = null)));
  }
  function _0(e) {
    var t = e._currentValue;
    if (_r !== e)
      if (((e = { context: e, memoizedValue: t, next: null }), gn === null)) {
        if (o7 === null) throw Error(d(308));
        ((gn = e), (o7.dependencies = { lanes: 0, firstContext: e }));
      } else gn = gn.next = e;
    return t;
  }
  var zt = null;
  function Hr(e) {
    zt === null ? (zt = [e]) : zt.push(e);
  }
  function ji(e, t, n, r) {
    var o = t.interleaved;
    return (
      o === null ? ((n.next = n), Hr(t)) : ((n.next = o.next), (o.next = n)),
      (t.interleaved = n),
      dt(e, r)
    );
  }
  function dt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null;)
      ((e.childLanes |= t),
        (n = e.alternate),
        n !== null && (n.childLanes |= t),
        (n = e),
        (e = e.return));
    return n.tag === 3 ? n.stateNode : null;
  }
  var Nt = !1;
  function $r(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, interleaved: null, lanes: 0 },
      effects: null,
    };
  }
  function Di(e, t) {
    ((e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          effects: e.effects,
        }));
  }
  function ct(e, t) {
    return {
      eventTime: e,
      lane: t,
      tag: 0,
      payload: null,
      callback: null,
      next: null,
    };
  }
  function Rt(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (((r = r.shared), (De & 2) !== 0)) {
      var o = r.pending;
      return (
        o === null ? (t.next = t) : ((t.next = o.next), (o.next = t)),
        (r.pending = t),
        dt(e, n)
      );
    }
    return (
      (o = r.interleaved),
      o === null ? ((t.next = t), Hr(r)) : ((t.next = o.next), (o.next = t)),
      (r.interleaved = t),
      dt(e, n)
    );
  }
  function i7(e, t, n) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
    ) {
      var r = t.lanes;
      ((r &= e.pendingLanes), (n |= r), (t.lanes = n), lr(e, n));
    }
  }
  function Li(e, t) {
    var n = e.updateQueue,
      r = e.alternate;
    if (r !== null && ((r = r.updateQueue), n === r)) {
      var o = null,
        s = null;
      if (((n = n.firstBaseUpdate), n !== null)) {
        do {
          var u = {
            eventTime: n.eventTime,
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: n.callback,
            next: null,
          };
          (s === null ? (o = s = u) : (s = s.next = u), (n = n.next));
        } while (n !== null);
        s === null ? (o = s = t) : (s = s.next = t);
      } else o = s = t;
      ((n = {
        baseState: r.baseState,
        firstBaseUpdate: o,
        lastBaseUpdate: s,
        shared: r.shared,
        effects: r.effects,
      }),
        (e.updateQueue = n));
      return;
    }
    ((e = n.lastBaseUpdate),
      e === null ? (n.firstBaseUpdate = t) : (e.next = t),
      (n.lastBaseUpdate = t));
  }
  function s7(e, t, n, r) {
    var o = e.updateQueue;
    Nt = !1;
    var s = o.firstBaseUpdate,
      u = o.lastBaseUpdate,
      y = o.shared.pending;
    if (y !== null) {
      o.shared.pending = null;
      var x = y,
        C = x.next;
      ((x.next = null), u === null ? (s = C) : (u.next = C), (u = x));
      var I = e.alternate;
      I !== null &&
        ((I = I.updateQueue),
        (y = I.lastBaseUpdate),
        y !== u &&
          (y === null ? (I.firstBaseUpdate = C) : (y.next = C),
          (I.lastBaseUpdate = x)));
    }
    if (s !== null) {
      var _ = o.baseState;
      ((u = 0), (I = C = x = null), (y = s));
      do {
        var B = y.lane,
          Q = y.eventTime;
        if ((r & B) === B) {
          I !== null &&
            (I = I.next =
              {
                eventTime: Q,
                lane: 0,
                tag: y.tag,
                payload: y.payload,
                callback: y.callback,
                next: null,
              });
          e: {
            var ee = e,
              te = y;
            switch (((B = t), (Q = n), te.tag)) {
              case 1:
                if (((ee = te.payload), typeof ee == "function")) {
                  _ = ee.call(Q, _, B);
                  break e;
                }
                _ = ee;
                break e;
              case 3:
                ee.flags = (ee.flags & -65537) | 128;
              case 0:
                if (
                  ((ee = te.payload),
                  (B = typeof ee == "function" ? ee.call(Q, _, B) : ee),
                  B == null)
                )
                  break e;
                _ = G({}, _, B);
                break e;
              case 2:
                Nt = !0;
            }
          }
          y.callback !== null &&
            y.lane !== 0 &&
            ((e.flags |= 64),
            (B = o.effects),
            B === null ? (o.effects = [y]) : B.push(y));
        } else
          ((Q = {
            eventTime: Q,
            lane: B,
            tag: y.tag,
            payload: y.payload,
            callback: y.callback,
            next: null,
          }),
            I === null ? ((C = I = Q), (x = _)) : (I = I.next = Q),
            (u |= B));
        if (((y = y.next), y === null)) {
          if (((y = o.shared.pending), y === null)) break;
          ((B = y),
            (y = B.next),
            (B.next = null),
            (o.lastBaseUpdate = B),
            (o.shared.pending = null));
        }
      } while (!0);
      if (
        (I === null && (x = _),
        (o.baseState = x),
        (o.firstBaseUpdate = C),
        (o.lastBaseUpdate = I),
        (t = o.shared.interleaved),
        t !== null)
      ) {
        o = t;
        do ((u |= o.lane), (o = o.next));
        while (o !== t);
      } else s === null && (o.shared.lanes = 0);
      (($t |= u), (e.lanes = u), (e.memoizedState = _));
    }
  }
  function Oi(e, t, n) {
    if (((e = t.effects), (t.effects = null), e !== null))
      for (t = 0; t < e.length; t++) {
        var r = e[t],
          o = r.callback;
        if (o !== null) {
          if (((r.callback = null), (r = n), typeof o != "function"))
            throw Error(d(191, o));
          o.call(r);
        }
      }
  }
  var t1 = {},
    tt = Ct(t1),
    n1 = Ct(t1),
    r1 = Ct(t1);
  function Wt(e) {
    if (e === t1) throw Error(d(174));
    return e;
  }
  function Vr(e, t) {
    switch ((Ue(r1, t), Ue(n1, e), Ue(tt, t1), (e = t.nodeType), e)) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : K7(null, "");
        break;
      default:
        ((e = e === 8 ? t.parentNode : t),
          (t = e.namespaceURI || null),
          (e = e.tagName),
          (t = K7(t, e)));
    }
    (He(tt), Ue(tt, t));
  }
  function Sn() {
    (He(tt), He(n1), He(r1));
  }
  function Ai(e) {
    Wt(r1.current);
    var t = Wt(tt.current),
      n = K7(t, e.type);
    t !== n && (Ue(n1, e), Ue(tt, n));
  }
  function Kr(e) {
    n1.current === e && (He(tt), He(n1));
  }
  var Ke = Ct(0);
  function a7(e) {
    for (var t = e; t !== null;) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (
          n !== null &&
          ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
        )
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        ((t.child.return = t), (t = t.child));
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null;) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
    return null;
  }
  var Gr = [];
  function qr() {
    for (var e = 0; e < Gr.length; e++)
      Gr[e]._workInProgressVersionPrimary = null;
    Gr.length = 0;
  }
  var u7 = M.ReactCurrentDispatcher,
    Yr = M.ReactCurrentBatchConfig,
    Ht = 0,
    Ge = null,
    t0 = null,
    r0 = null,
    d7 = !1,
    l1 = !1,
    o1 = 0,
    J6 = 0;
  function p0() {
    throw Error(d(321));
  }
  function Qr(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!K0(e[n], t[n])) return !1;
    return !0;
  }
  function Xr(e, t, n, r, o, s) {
    if (
      ((Ht = s),
      (Ge = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (u7.current = e === null || e.memoizedState === null ? n9 : r9),
      (e = n(r, o)),
      l1)
    ) {
      s = 0;
      do {
        if (((l1 = !1), (o1 = 0), 25 <= s)) throw Error(d(301));
        ((s += 1),
          (r0 = t0 = null),
          (t.updateQueue = null),
          (u7.current = l9),
          (e = n(r, o)));
      } while (l1);
    }
    if (
      ((u7.current = p7),
      (t = t0 !== null && t0.next !== null),
      (Ht = 0),
      (r0 = t0 = Ge = null),
      (d7 = !1),
      t)
    )
      throw Error(d(300));
    return e;
  }
  function Jr() {
    var e = o1 !== 0;
    return ((o1 = 0), e);
  }
  function nt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (r0 === null ? (Ge.memoizedState = r0 = e) : (r0 = r0.next = e), r0);
  }
  function U0() {
    if (t0 === null) {
      var e = Ge.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = t0.next;
    var t = r0 === null ? Ge.memoizedState : r0.next;
    if (t !== null) ((r0 = t), (t0 = e));
    else {
      if (e === null) throw Error(d(310));
      ((t0 = e),
        (e = {
          memoizedState: t0.memoizedState,
          baseState: t0.baseState,
          baseQueue: t0.baseQueue,
          queue: t0.queue,
          next: null,
        }),
        r0 === null ? (Ge.memoizedState = r0 = e) : (r0 = r0.next = e));
    }
    return r0;
  }
  function i1(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Zr(e) {
    var t = U0(),
      n = t.queue;
    if (n === null) throw Error(d(311));
    n.lastRenderedReducer = e;
    var r = t0,
      o = r.baseQueue,
      s = n.pending;
    if (s !== null) {
      if (o !== null) {
        var u = o.next;
        ((o.next = s.next), (s.next = u));
      }
      ((r.baseQueue = o = s), (n.pending = null));
    }
    if (o !== null) {
      ((s = o.next), (r = r.baseState));
      var y = (u = null),
        x = null,
        C = s;
      do {
        var I = C.lane;
        if ((Ht & I) === I)
          (x !== null &&
            (x = x.next =
              {
                lane: 0,
                action: C.action,
                hasEagerState: C.hasEagerState,
                eagerState: C.eagerState,
                next: null,
              }),
            (r = C.hasEagerState ? C.eagerState : e(r, C.action)));
        else {
          var _ = {
            lane: I,
            action: C.action,
            hasEagerState: C.hasEagerState,
            eagerState: C.eagerState,
            next: null,
          };
          (x === null ? ((y = x = _), (u = r)) : (x = x.next = _),
            (Ge.lanes |= I),
            ($t |= I));
        }
        C = C.next;
      } while (C !== null && C !== s);
      (x === null ? (u = r) : (x.next = y),
        K0(r, t.memoizedState) || (C0 = !0),
        (t.memoizedState = r),
        (t.baseState = u),
        (t.baseQueue = x),
        (n.lastRenderedState = r));
    }
    if (((e = n.interleaved), e !== null)) {
      o = e;
      do ((s = o.lane), (Ge.lanes |= s), ($t |= s), (o = o.next));
      while (o !== e);
    } else o === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function el(e) {
    var t = U0(),
      n = t.queue;
    if (n === null) throw Error(d(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch,
      o = n.pending,
      s = t.memoizedState;
    if (o !== null) {
      n.pending = null;
      var u = (o = o.next);
      do ((s = e(s, u.action)), (u = u.next));
      while (u !== o);
      (K0(s, t.memoizedState) || (C0 = !0),
        (t.memoizedState = s),
        t.baseQueue === null && (t.baseState = s),
        (n.lastRenderedState = s));
    }
    return [s, r];
  }
  function Mi() {}
  function Fi(e, t) {
    var n = Ge,
      r = U0(),
      o = t(),
      s = !K0(r.memoizedState, o);
    if (
      (s && ((r.memoizedState = o), (C0 = !0)),
      (r = r.queue),
      tl(_i.bind(null, n, r, e), [e]),
      r.getSnapshot !== t || s || (r0 !== null && r0.memoizedState.tag & 1))
    ) {
      if (
        ((n.flags |= 2048),
        s1(9, Ii.bind(null, n, r, o, t), void 0, null),
        l0 === null)
      )
        throw Error(d(349));
      (Ht & 30) !== 0 || Bi(n, t, o);
    }
    return o;
  }
  function Bi(e, t, n) {
    ((e.flags |= 16384),
      (e = { getSnapshot: t, value: n }),
      (t = Ge.updateQueue),
      t === null
        ? ((t = { lastEffect: null, stores: null }),
          (Ge.updateQueue = t),
          (t.stores = [e]))
        : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
  }
  function Ii(e, t, n, r) {
    ((t.value = n), (t.getSnapshot = r), Ui(t) && zi(e));
  }
  function _i(e, t, n) {
    return n(function () {
      Ui(t) && zi(e);
    });
  }
  function Ui(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !K0(e, n);
    } catch {
      return !0;
    }
  }
  function zi(e) {
    var t = dt(e, 1);
    t !== null && X0(t, e, 1, -1);
  }
  function Wi(e) {
    var t = nt();
    return (
      typeof e == "function" && (e = e()),
      (t.memoizedState = t.baseState = e),
      (e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: i1,
        lastRenderedState: e,
      }),
      (t.queue = e),
      (e = e.dispatch = t9.bind(null, Ge, e)),
      [t.memoizedState, e]
    );
  }
  function s1(e, t, n, r) {
    return (
      (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
      (t = Ge.updateQueue),
      t === null
        ? ((t = { lastEffect: null, stores: null }),
          (Ge.updateQueue = t),
          (t.lastEffect = e.next = e))
        : ((n = t.lastEffect),
          n === null
            ? (t.lastEffect = e.next = e)
            : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
      e
    );
  }
  function Hi() {
    return U0().memoizedState;
  }
  function c7(e, t, n, r) {
    var o = nt();
    ((Ge.flags |= e),
      (o.memoizedState = s1(1 | t, n, void 0, r === void 0 ? null : r)));
  }
  function f7(e, t, n, r) {
    var o = U0();
    r = r === void 0 ? null : r;
    var s = void 0;
    if (t0 !== null) {
      var u = t0.memoizedState;
      if (((s = u.destroy), r !== null && Qr(r, u.deps))) {
        o.memoizedState = s1(t, n, s, r);
        return;
      }
    }
    ((Ge.flags |= e), (o.memoizedState = s1(1 | t, n, s, r)));
  }
  function $i(e, t) {
    return c7(8390656, 8, e, t);
  }
  function tl(e, t) {
    return f7(2048, 8, e, t);
  }
  function Vi(e, t) {
    return f7(4, 2, e, t);
  }
  function Ki(e, t) {
    return f7(4, 4, e, t);
  }
  function Gi(e, t) {
    if (typeof t == "function")
      return (
        (e = e()),
        t(e),
        function () {
          t(null);
        }
      );
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function qi(e, t, n) {
    return (
      (n = n != null ? n.concat([e]) : null),
      f7(4, 4, Gi.bind(null, t, e), n)
    );
  }
  function nl() {}
  function Yi(e, t) {
    var n = U0();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Qr(t, r[1])
      ? r[0]
      : ((n.memoizedState = [e, t]), e);
  }
  function Qi(e, t) {
    var n = U0();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Qr(t, r[1])
      ? r[0]
      : ((e = e()), (n.memoizedState = [e, t]), e);
  }
  function Xi(e, t, n) {
    return (Ht & 21) === 0
      ? (e.baseState && ((e.baseState = !1), (C0 = !0)), (e.memoizedState = n))
      : (K0(n, t) ||
          ((n = No()), (Ge.lanes |= n), ($t |= n), (e.baseState = !0)),
        t);
  }
  function Z6(e, t) {
    var n = Fe;
    ((Fe = n !== 0 && 4 > n ? n : 4), e(!0));
    var r = Yr.transition;
    Yr.transition = {};
    try {
      (e(!1), t());
    } finally {
      ((Fe = n), (Yr.transition = r));
    }
  }
  function Ji() {
    return U0().memoizedState;
  }
  function e9(e, t, n) {
    var r = Lt(e);
    if (
      ((n = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Zi(e))
    )
      es(t, n);
    else if (((n = ji(e, t, n, r)), n !== null)) {
      var o = v0();
      (X0(n, e, r, o), ts(n, t, r));
    }
  }
  function t9(e, t, n) {
    var r = Lt(e),
      o = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
    if (Zi(e)) es(t, o);
    else {
      var s = e.alternate;
      if (
        e.lanes === 0 &&
        (s === null || s.lanes === 0) &&
        ((s = t.lastRenderedReducer), s !== null)
      )
        try {
          var u = t.lastRenderedState,
            y = s(u, n);
          if (((o.hasEagerState = !0), (o.eagerState = y), K0(y, u))) {
            var x = t.interleaved;
            (x === null
              ? ((o.next = o), Hr(t))
              : ((o.next = x.next), (x.next = o)),
              (t.interleaved = o));
            return;
          }
        } catch {
        } finally {
        }
      ((n = ji(e, t, o, r)),
        n !== null && ((o = v0()), X0(n, e, r, o), ts(n, t, r)));
    }
  }
  function Zi(e) {
    var t = e.alternate;
    return e === Ge || (t !== null && t === Ge);
  }
  function es(e, t) {
    l1 = d7 = !0;
    var n = e.pending;
    (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
      (e.pending = t));
  }
  function ts(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      ((r &= e.pendingLanes), (n |= r), (t.lanes = n), lr(e, n));
    }
  }
  var p7 = {
      readContext: _0,
      useCallback: p0,
      useContext: p0,
      useEffect: p0,
      useImperativeHandle: p0,
      useInsertionEffect: p0,
      useLayoutEffect: p0,
      useMemo: p0,
      useReducer: p0,
      useRef: p0,
      useState: p0,
      useDebugValue: p0,
      useDeferredValue: p0,
      useTransition: p0,
      useMutableSource: p0,
      useSyncExternalStore: p0,
      useId: p0,
      unstable_isNewReconciler: !1,
    },
    n9 = {
      readContext: _0,
      useCallback: function (e, t) {
        return ((nt().memoizedState = [e, t === void 0 ? null : t]), e);
      },
      useContext: _0,
      useEffect: $i,
      useImperativeHandle: function (e, t, n) {
        return (
          (n = n != null ? n.concat([e]) : null),
          c7(4194308, 4, Gi.bind(null, t, e), n)
        );
      },
      useLayoutEffect: function (e, t) {
        return c7(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        return c7(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var n = nt();
        return (
          (t = t === void 0 ? null : t),
          (e = e()),
          (n.memoizedState = [e, t]),
          e
        );
      },
      useReducer: function (e, t, n) {
        var r = nt();
        return (
          (t = n !== void 0 ? n(t) : t),
          (r.memoizedState = r.baseState = t),
          (e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t,
          }),
          (r.queue = e),
          (e = e.dispatch = e9.bind(null, Ge, e)),
          [r.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = nt();
        return ((e = { current: e }), (t.memoizedState = e));
      },
      useState: Wi,
      useDebugValue: nl,
      useDeferredValue: function (e) {
        return (nt().memoizedState = e);
      },
      useTransition: function () {
        var e = Wi(!1),
          t = e[0];
        return ((e = Z6.bind(null, e[1])), (nt().memoizedState = e), [t, e]);
      },
      useMutableSource: function () {},
      useSyncExternalStore: function (e, t, n) {
        var r = Ge,
          o = nt();
        if (Ve) {
          if (n === void 0) throw Error(d(407));
          n = n();
        } else {
          if (((n = t()), l0 === null)) throw Error(d(349));
          (Ht & 30) !== 0 || Bi(r, t, n);
        }
        o.memoizedState = n;
        var s = { value: n, getSnapshot: t };
        return (
          (o.queue = s),
          $i(_i.bind(null, r, s, e), [e]),
          (r.flags |= 2048),
          s1(9, Ii.bind(null, r, s, n, t), void 0, null),
          n
        );
      },
      useId: function () {
        var e = nt(),
          t = l0.identifierPrefix;
        if (Ve) {
          var n = ut,
            r = at;
          ((n = (r & ~(1 << (32 - V0(r) - 1))).toString(32) + n),
            (t = ":" + t + "R" + n),
            (n = o1++),
            0 < n && (t += "H" + n.toString(32)),
            (t += ":"));
        } else ((n = J6++), (t = ":" + t + "r" + n.toString(32) + ":"));
        return (e.memoizedState = t);
      },
      unstable_isNewReconciler: !1,
    },
    r9 = {
      readContext: _0,
      useCallback: Yi,
      useContext: _0,
      useEffect: tl,
      useImperativeHandle: qi,
      useInsertionEffect: Vi,
      useLayoutEffect: Ki,
      useMemo: Qi,
      useReducer: Zr,
      useRef: Hi,
      useState: function () {
        return Zr(i1);
      },
      useDebugValue: nl,
      useDeferredValue: function (e) {
        var t = U0();
        return Xi(t, t0.memoizedState, e);
      },
      useTransition: function () {
        var e = Zr(i1)[0],
          t = U0().memoizedState;
        return [e, t];
      },
      useMutableSource: Mi,
      useSyncExternalStore: Fi,
      useId: Ji,
      unstable_isNewReconciler: !1,
    },
    l9 = {
      readContext: _0,
      useCallback: Yi,
      useContext: _0,
      useEffect: tl,
      useImperativeHandle: qi,
      useInsertionEffect: Vi,
      useLayoutEffect: Ki,
      useMemo: Qi,
      useReducer: el,
      useRef: Hi,
      useState: function () {
        return el(i1);
      },
      useDebugValue: nl,
      useDeferredValue: function (e) {
        var t = U0();
        return t0 === null ? (t.memoizedState = e) : Xi(t, t0.memoizedState, e);
      },
      useTransition: function () {
        var e = el(i1)[0],
          t = U0().memoizedState;
        return [e, t];
      },
      useMutableSource: Mi,
      useSyncExternalStore: Fi,
      useId: Ji,
      unstable_isNewReconciler: !1,
    };
  function q0(e, t) {
    if (e && e.defaultProps) {
      ((t = G({}, t)), (e = e.defaultProps));
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function rl(e, t, n, r) {
    ((t = e.memoizedState),
      (n = n(r, t)),
      (n = n == null ? t : G({}, t, n)),
      (e.memoizedState = n),
      e.lanes === 0 && (e.updateQueue.baseState = n));
  }
  var h7 = {
    isMounted: function (e) {
      return (e = e._reactInternals) ? Ft(e) === e : !1;
    },
    enqueueSetState: function (e, t, n) {
      e = e._reactInternals;
      var r = v0(),
        o = Lt(e),
        s = ct(r, o);
      ((s.payload = t),
        n != null && (s.callback = n),
        (t = Rt(e, s, o)),
        t !== null && (X0(t, e, o, r), i7(t, e, o)));
    },
    enqueueReplaceState: function (e, t, n) {
      e = e._reactInternals;
      var r = v0(),
        o = Lt(e),
        s = ct(r, o);
      ((s.tag = 1),
        (s.payload = t),
        n != null && (s.callback = n),
        (t = Rt(e, s, o)),
        t !== null && (X0(t, e, o, r), i7(t, e, o)));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var n = v0(),
        r = Lt(e),
        o = ct(n, r);
      ((o.tag = 2),
        t != null && (o.callback = t),
        (t = Rt(e, o, r)),
        t !== null && (X0(t, e, r, n), i7(t, e, r)));
    },
  };
  function ns(e, t, n, r, o, s, u) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(r, s, u)
        : t.prototype && t.prototype.isPureReactComponent
          ? !Gn(n, r) || !Gn(o, s)
          : !0
    );
  }
  function rs(e, t, n) {
    var r = !1,
      o = bt,
      s = t.contextType;
    return (
      typeof s == "object" && s !== null
        ? (s = _0(s))
        : ((o = T0(t) ? It : f0.current),
          (r = t.contextTypes),
          (s = (r = r != null) ? cn(e, o) : bt)),
      (t = new t(n, s)),
      (e.memoizedState =
        t.state !== null && t.state !== void 0 ? t.state : null),
      (t.updater = h7),
      (e.stateNode = t),
      (t._reactInternals = e),
      r &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = o),
        (e.__reactInternalMemoizedMaskedChildContext = s)),
      t
    );
  }
  function ls(e, t, n, r) {
    ((e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(n, r),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(n, r),
      t.state !== e && h7.enqueueReplaceState(t, t.state, null));
  }
  function ll(e, t, n, r) {
    var o = e.stateNode;
    ((o.props = n), (o.state = e.memoizedState), (o.refs = {}), $r(e));
    var s = t.contextType;
    (typeof s == "object" && s !== null
      ? (o.context = _0(s))
      : ((s = T0(t) ? It : f0.current), (o.context = cn(e, s))),
      (o.state = e.memoizedState),
      (s = t.getDerivedStateFromProps),
      typeof s == "function" && (rl(e, t, s, n), (o.state = e.memoizedState)),
      typeof t.getDerivedStateFromProps == "function" ||
        typeof o.getSnapshotBeforeUpdate == "function" ||
        (typeof o.UNSAFE_componentWillMount != "function" &&
          typeof o.componentWillMount != "function") ||
        ((t = o.state),
        typeof o.componentWillMount == "function" && o.componentWillMount(),
        typeof o.UNSAFE_componentWillMount == "function" &&
          o.UNSAFE_componentWillMount(),
        t !== o.state && h7.enqueueReplaceState(o, o.state, null),
        s7(e, n, o, r),
        (o.state = e.memoizedState)),
      typeof o.componentDidMount == "function" && (e.flags |= 4194308));
  }
  function xn(e, t) {
    try {
      var n = "",
        r = t;
      do ((n += we(r)), (r = r.return));
      while (r);
      var o = n;
    } catch (s) {
      o =
        `
Error generating stack: ` +
        s.message +
        `
` +
        s.stack;
    }
    return { value: e, source: t, stack: o, digest: null };
  }
  function ol(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function il(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  var o9 = typeof WeakMap == "function" ? WeakMap : Map;
  function os(e, t, n) {
    ((n = ct(-1, n)), (n.tag = 3), (n.payload = { element: null }));
    var r = t.value;
    return (
      (n.callback = function () {
        (w7 || ((w7 = !0), (wl = r)), il(e, t));
      }),
      n
    );
  }
  function is(e, t, n) {
    ((n = ct(-1, n)), (n.tag = 3));
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var o = t.value;
      ((n.payload = function () {
        return r(o);
      }),
        (n.callback = function () {
          il(e, t);
        }));
    }
    var s = e.stateNode;
    return (
      s !== null &&
        typeof s.componentDidCatch == "function" &&
        (n.callback = function () {
          (il(e, t),
            typeof r != "function" &&
              (jt === null ? (jt = new Set([this])) : jt.add(this)));
          var u = t.stack;
          this.componentDidCatch(t.value, {
            componentStack: u !== null ? u : "",
          });
        }),
      n
    );
  }
  function ss(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new o9();
      var o = new Set();
      r.set(t, o);
    } else ((o = r.get(t)), o === void 0 && ((o = new Set()), r.set(t, o)));
    o.has(n) || (o.add(n), (e = x9.bind(null, e, t, n)), t.then(e, e));
  }
  function as(e) {
    do {
      var t;
      if (
        ((t = e.tag === 13) &&
          ((t = e.memoizedState),
          (t = t !== null ? t.dehydrated !== null : !0)),
        t)
      )
        return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function us(e, t, n, r, o) {
    return (e.mode & 1) === 0
      ? (e === t
          ? (e.flags |= 65536)
          : ((e.flags |= 128),
            (n.flags |= 131072),
            (n.flags &= -52805),
            n.tag === 1 &&
              (n.alternate === null
                ? (n.tag = 17)
                : ((t = ct(-1, 1)), (t.tag = 2), Rt(n, t, 1))),
            (n.lanes |= 1)),
        e)
      : ((e.flags |= 65536), (e.lanes = o), e);
  }
  var i9 = M.ReactCurrentOwner,
    C0 = !1;
  function x0(e, t, n, r) {
    t.child = e === null ? Pi(t, null, n, r) : mn(t, e.child, n, r);
  }
  function ds(e, t, n, r, o) {
    n = n.render;
    var s = t.ref;
    return (
      yn(t, o),
      (r = Xr(e, t, n, r, s, o)),
      (n = Jr()),
      e !== null && !C0
        ? ((t.updateQueue = e.updateQueue),
          (t.flags &= -2053),
          (e.lanes &= ~o),
          ft(e, t, o))
        : (Ve && n && Ar(t), (t.flags |= 1), x0(e, t, r, o), t.child)
    );
  }
  function cs(e, t, n, r, o) {
    if (e === null) {
      var s = n.type;
      return typeof s == "function" &&
        !Rl(s) &&
        s.defaultProps === void 0 &&
        n.compare === null &&
        n.defaultProps === void 0
        ? ((t.tag = 15), (t.type = s), fs(e, t, s, r, o))
        : ((e = N7(n.type, null, r, t, t.mode, o)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((s = e.child), (e.lanes & o) === 0)) {
      var u = s.memoizedProps;
      if (
        ((n = n.compare), (n = n !== null ? n : Gn), n(u, r) && e.ref === t.ref)
      )
        return ft(e, t, o);
    }
    return (
      (t.flags |= 1),
      (e = At(s, r)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function fs(e, t, n, r, o) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (Gn(s, r) && e.ref === t.ref)
        if (((C0 = !1), (t.pendingProps = r = s), (e.lanes & o) !== 0))
          (e.flags & 131072) !== 0 && (C0 = !0);
        else return ((t.lanes = e.lanes), ft(e, t, o));
    }
    return sl(e, t, n, r, o);
  }
  function ps(e, t, n) {
    var r = t.pendingProps,
      o = r.children,
      s = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
      if ((t.mode & 1) === 0)
        ((t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          Ue(wn, O0),
          (O0 |= n));
      else {
        if ((n & 1073741824) === 0)
          return (
            (e = s !== null ? s.baseLanes | n : n),
            (t.lanes = t.childLanes = 1073741824),
            (t.memoizedState = {
              baseLanes: e,
              cachePool: null,
              transitions: null,
            }),
            (t.updateQueue = null),
            Ue(wn, O0),
            (O0 |= e),
            null
          );
        ((t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          (r = s !== null ? s.baseLanes : n),
          Ue(wn, O0),
          (O0 |= r));
      }
    else
      (s !== null ? ((r = s.baseLanes | n), (t.memoizedState = null)) : (r = n),
        Ue(wn, O0),
        (O0 |= r));
    return (x0(e, t, o, n), t.child);
  }
  function hs(e, t) {
    var n = t.ref;
    ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
      ((t.flags |= 512), (t.flags |= 2097152));
  }
  function sl(e, t, n, r, o) {
    var s = T0(n) ? It : f0.current;
    return (
      (s = cn(t, s)),
      yn(t, o),
      (n = Xr(e, t, n, r, s, o)),
      (r = Jr()),
      e !== null && !C0
        ? ((t.updateQueue = e.updateQueue),
          (t.flags &= -2053),
          (e.lanes &= ~o),
          ft(e, t, o))
        : (Ve && r && Ar(t), (t.flags |= 1), x0(e, t, n, o), t.child)
    );
  }
  function ms(e, t, n, r, o) {
    if (T0(n)) {
      var s = !0;
      J1(t);
    } else s = !1;
    if ((yn(t, o), t.stateNode === null))
      (g7(e, t), rs(t, n, r), ll(t, n, r, o), (r = !0));
    else if (e === null) {
      var u = t.stateNode,
        y = t.memoizedProps;
      u.props = y;
      var x = u.context,
        C = n.contextType;
      typeof C == "object" && C !== null
        ? (C = _0(C))
        : ((C = T0(n) ? It : f0.current), (C = cn(t, C)));
      var I = n.getDerivedStateFromProps,
        _ =
          typeof I == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function";
      (_ ||
        (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
          typeof u.componentWillReceiveProps != "function") ||
        ((y !== r || x !== C) && ls(t, u, r, C)),
        (Nt = !1));
      var B = t.memoizedState;
      ((u.state = B),
        s7(t, r, u, o),
        (x = t.memoizedState),
        y !== r || B !== x || k0.current || Nt
          ? (typeof I == "function" && (rl(t, n, I, r), (x = t.memoizedState)),
            (y = Nt || ns(t, n, y, r, B, x, C))
              ? (_ ||
                  (typeof u.UNSAFE_componentWillMount != "function" &&
                    typeof u.componentWillMount != "function") ||
                  (typeof u.componentWillMount == "function" &&
                    u.componentWillMount(),
                  typeof u.UNSAFE_componentWillMount == "function" &&
                    u.UNSAFE_componentWillMount()),
                typeof u.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof u.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = r),
                (t.memoizedState = x)),
            (u.props = r),
            (u.state = x),
            (u.context = C),
            (r = y))
          : (typeof u.componentDidMount == "function" && (t.flags |= 4194308),
            (r = !1)));
    } else {
      ((u = t.stateNode),
        Di(e, t),
        (y = t.memoizedProps),
        (C = t.type === t.elementType ? y : q0(t.type, y)),
        (u.props = C),
        (_ = t.pendingProps),
        (B = u.context),
        (x = n.contextType),
        typeof x == "object" && x !== null
          ? (x = _0(x))
          : ((x = T0(n) ? It : f0.current), (x = cn(t, x))));
      var Q = n.getDerivedStateFromProps;
      ((I =
        typeof Q == "function" ||
        typeof u.getSnapshotBeforeUpdate == "function") ||
        (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
          typeof u.componentWillReceiveProps != "function") ||
        ((y !== _ || B !== x) && ls(t, u, r, x)),
        (Nt = !1),
        (B = t.memoizedState),
        (u.state = B),
        s7(t, r, u, o));
      var ee = t.memoizedState;
      y !== _ || B !== ee || k0.current || Nt
        ? (typeof Q == "function" && (rl(t, n, Q, r), (ee = t.memoizedState)),
          (C = Nt || ns(t, n, C, r, B, ee, x) || !1)
            ? (I ||
                (typeof u.UNSAFE_componentWillUpdate != "function" &&
                  typeof u.componentWillUpdate != "function") ||
                (typeof u.componentWillUpdate == "function" &&
                  u.componentWillUpdate(r, ee, x),
                typeof u.UNSAFE_componentWillUpdate == "function" &&
                  u.UNSAFE_componentWillUpdate(r, ee, x)),
              typeof u.componentDidUpdate == "function" && (t.flags |= 4),
              typeof u.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof u.componentDidUpdate != "function" ||
                (y === e.memoizedProps && B === e.memoizedState) ||
                (t.flags |= 4),
              typeof u.getSnapshotBeforeUpdate != "function" ||
                (y === e.memoizedProps && B === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = r),
              (t.memoizedState = ee)),
          (u.props = r),
          (u.state = ee),
          (u.context = x),
          (r = C))
        : (typeof u.componentDidUpdate != "function" ||
            (y === e.memoizedProps && B === e.memoizedState) ||
            (t.flags |= 4),
          typeof u.getSnapshotBeforeUpdate != "function" ||
            (y === e.memoizedProps && B === e.memoizedState) ||
            (t.flags |= 1024),
          (r = !1));
    }
    return al(e, t, n, r, s, o);
  }
  function al(e, t, n, r, o, s) {
    hs(e, t);
    var u = (t.flags & 128) !== 0;
    if (!r && !u) return (o && vi(t, n, !1), ft(e, t, s));
    ((r = t.stateNode), (i9.current = t));
    var y =
      u && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return (
      (t.flags |= 1),
      e !== null && u
        ? ((t.child = mn(t, e.child, null, s)), (t.child = mn(t, null, y, s)))
        : x0(e, t, y, s),
      (t.memoizedState = r.state),
      o && vi(t, n, !0),
      t.child
    );
  }
  function gs(e) {
    var t = e.stateNode;
    (t.pendingContext
      ? Si(e, t.pendingContext, t.pendingContext !== t.context)
      : t.context && Si(e, t.context, !1),
      Vr(e, t.containerInfo));
  }
  function ys(e, t, n, r, o) {
    return (hn(), Ir(o), (t.flags |= 256), x0(e, t, n, r), t.child);
  }
  var ul = { dehydrated: null, treeContext: null, retryLane: 0 };
  function dl(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Ss(e, t, n) {
    var r = t.pendingProps,
      o = Ke.current,
      s = !1,
      u = (t.flags & 128) !== 0,
      y;
    if (
      ((y = u) ||
        (y = e !== null && e.memoizedState === null ? !1 : (o & 2) !== 0),
      y
        ? ((s = !0), (t.flags &= -129))
        : (e === null || e.memoizedState !== null) && (o |= 1),
      Ue(Ke, o & 1),
      e === null)
    )
      return (
        Br(t),
        (e = t.memoizedState),
        e !== null && ((e = e.dehydrated), e !== null)
          ? ((t.mode & 1) === 0
              ? (t.lanes = 1)
              : e.data === "$!"
                ? (t.lanes = 8)
                : (t.lanes = 1073741824),
            null)
          : ((u = r.children),
            (e = r.fallback),
            s
              ? ((r = t.mode),
                (s = t.child),
                (u = { mode: "hidden", children: u }),
                (r & 1) === 0 && s !== null
                  ? ((s.childLanes = 0), (s.pendingProps = u))
                  : (s = R7(u, r, 0, null)),
                (e = qt(e, r, n, null)),
                (s.return = t),
                (e.return = t),
                (s.sibling = e),
                (t.child = s),
                (t.child.memoizedState = dl(n)),
                (t.memoizedState = ul),
                e)
              : cl(t, u))
      );
    if (((o = e.memoizedState), o !== null && ((y = o.dehydrated), y !== null)))
      return s9(e, t, u, r, y, o, n);
    if (s) {
      ((s = r.fallback), (u = t.mode), (o = e.child), (y = o.sibling));
      var x = { mode: "hidden", children: r.children };
      return (
        (u & 1) === 0 && t.child !== o
          ? ((r = t.child),
            (r.childLanes = 0),
            (r.pendingProps = x),
            (t.deletions = null))
          : ((r = At(o, x)), (r.subtreeFlags = o.subtreeFlags & 14680064)),
        y !== null ? (s = At(y, s)) : ((s = qt(s, u, n, null)), (s.flags |= 2)),
        (s.return = t),
        (r.return = t),
        (r.sibling = s),
        (t.child = r),
        (r = s),
        (s = t.child),
        (u = e.child.memoizedState),
        (u =
          u === null
            ? dl(n)
            : {
                baseLanes: u.baseLanes | n,
                cachePool: null,
                transitions: u.transitions,
              }),
        (s.memoizedState = u),
        (s.childLanes = e.childLanes & ~n),
        (t.memoizedState = ul),
        r
      );
    }
    return (
      (s = e.child),
      (e = s.sibling),
      (r = At(s, { mode: "visible", children: r.children })),
      (t.mode & 1) === 0 && (r.lanes = n),
      (r.return = t),
      (r.sibling = null),
      e !== null &&
        ((n = t.deletions),
        n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
      (t.child = r),
      (t.memoizedState = null),
      r
    );
  }
  function cl(e, t) {
    return (
      (t = R7({ mode: "visible", children: t }, e.mode, 0, null)),
      (t.return = e),
      (e.child = t)
    );
  }
  function m7(e, t, n, r) {
    return (
      r !== null && Ir(r),
      mn(t, e.child, null, n),
      (e = cl(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function s9(e, t, n, r, o, s, u) {
    if (n)
      return t.flags & 256
        ? ((t.flags &= -257), (r = ol(Error(d(422)))), m7(e, t, u, r))
        : t.memoizedState !== null
          ? ((t.child = e.child), (t.flags |= 128), null)
          : ((s = r.fallback),
            (o = t.mode),
            (r = R7({ mode: "visible", children: r.children }, o, 0, null)),
            (s = qt(s, o, u, null)),
            (s.flags |= 2),
            (r.return = t),
            (s.return = t),
            (r.sibling = s),
            (t.child = r),
            (t.mode & 1) !== 0 && mn(t, e.child, null, u),
            (t.child.memoizedState = dl(u)),
            (t.memoizedState = ul),
            s);
    if ((t.mode & 1) === 0) return m7(e, t, u, null);
    if (o.data === "$!") {
      if (((r = o.nextSibling && o.nextSibling.dataset), r)) var y = r.dgst;
      return (
        (r = y),
        (s = Error(d(419))),
        (r = ol(s, r, void 0)),
        m7(e, t, u, r)
      );
    }
    if (((y = (u & e.childLanes) !== 0), C0 || y)) {
      if (((r = l0), r !== null)) {
        switch (u & -u) {
          case 4:
            o = 2;
            break;
          case 16:
            o = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            o = 32;
            break;
          case 536870912:
            o = 268435456;
            break;
          default:
            o = 0;
        }
        ((o = (o & (r.suspendedLanes | u)) !== 0 ? 0 : o),
          o !== 0 &&
            o !== s.retryLane &&
            ((s.retryLane = o), dt(e, o), X0(r, e, o, -1)));
      }
      return (Nl(), (r = ol(Error(d(421)))), m7(e, t, u, r));
    }
    return o.data === "$?"
      ? ((t.flags |= 128),
        (t.child = e.child),
        (t = v9.bind(null, e)),
        (o._reactRetry = t),
        null)
      : ((e = s.treeContext),
        (L0 = Tt(o.nextSibling)),
        (D0 = t),
        (Ve = !0),
        (G0 = null),
        e !== null &&
          ((B0[I0++] = at),
          (B0[I0++] = ut),
          (B0[I0++] = _t),
          (at = e.id),
          (ut = e.overflow),
          (_t = t)),
        (t = cl(t, r.children)),
        (t.flags |= 4096),
        t);
  }
  function xs(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    (r !== null && (r.lanes |= t), Wr(e.return, t, n));
  }
  function fl(e, t, n, r, o) {
    var s = e.memoizedState;
    s === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: r,
          tail: n,
          tailMode: o,
        })
      : ((s.isBackwards = t),
        (s.rendering = null),
        (s.renderingStartTime = 0),
        (s.last = r),
        (s.tail = n),
        (s.tailMode = o));
  }
  function vs(e, t, n) {
    var r = t.pendingProps,
      o = r.revealOrder,
      s = r.tail;
    if ((x0(e, t, r.children, n), (r = Ke.current), (r & 2) !== 0))
      ((r = (r & 1) | 2), (t.flags |= 128));
    else {
      if (e !== null && (e.flags & 128) !== 0)
        e: for (e = t.child; e !== null;) {
          if (e.tag === 13) e.memoizedState !== null && xs(e, n, t);
          else if (e.tag === 19) xs(e, n, t);
          else if (e.child !== null) {
            ((e.child.return = e), (e = e.child));
            continue;
          }
          if (e === t) break e;
          for (; e.sibling === null;) {
            if (e.return === null || e.return === t) break e;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      r &= 1;
    }
    if ((Ue(Ke, r), (t.mode & 1) === 0)) t.memoizedState = null;
    else
      switch (o) {
        case "forwards":
          for (n = t.child, o = null; n !== null;)
            ((e = n.alternate),
              e !== null && a7(e) === null && (o = n),
              (n = n.sibling));
          ((n = o),
            n === null
              ? ((o = t.child), (t.child = null))
              : ((o = n.sibling), (n.sibling = null)),
            fl(t, !1, o, n, s));
          break;
        case "backwards":
          for (n = null, o = t.child, t.child = null; o !== null;) {
            if (((e = o.alternate), e !== null && a7(e) === null)) {
              t.child = o;
              break;
            }
            ((e = o.sibling), (o.sibling = n), (n = o), (o = e));
          }
          fl(t, !0, n, null, s);
          break;
        case "together":
          fl(t, !1, null, null, void 0);
          break;
        default:
          t.memoizedState = null;
      }
    return t.child;
  }
  function g7(e, t) {
    (t.mode & 1) === 0 &&
      e !== null &&
      ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
  }
  function ft(e, t, n) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      ($t |= t.lanes),
      (n & t.childLanes) === 0)
    )
      return null;
    if (e !== null && t.child !== e.child) throw Error(d(153));
    if (t.child !== null) {
      for (
        e = t.child, n = At(e, e.pendingProps), t.child = n, n.return = t;
        e.sibling !== null;
      )
        ((e = e.sibling),
          (n = n.sibling = At(e, e.pendingProps)),
          (n.return = t));
      n.sibling = null;
    }
    return t.child;
  }
  function a9(e, t, n) {
    switch (t.tag) {
      case 3:
        (gs(t), hn());
        break;
      case 5:
        Ai(t);
        break;
      case 1:
        T0(t.type) && J1(t);
        break;
      case 4:
        Vr(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context,
          o = t.memoizedProps.value;
        (Ue(l7, r._currentValue), (r._currentValue = o));
        break;
      case 13:
        if (((r = t.memoizedState), r !== null))
          return r.dehydrated !== null
            ? (Ue(Ke, Ke.current & 1), (t.flags |= 128), null)
            : (n & t.child.childLanes) !== 0
              ? Ss(e, t, n)
              : (Ue(Ke, Ke.current & 1),
                (e = ft(e, t, n)),
                e !== null ? e.sibling : null);
        Ue(Ke, Ke.current & 1);
        break;
      case 19:
        if (((r = (n & t.childLanes) !== 0), (e.flags & 128) !== 0)) {
          if (r) return vs(e, t, n);
          t.flags |= 128;
        }
        if (
          ((o = t.memoizedState),
          o !== null &&
            ((o.rendering = null), (o.tail = null), (o.lastEffect = null)),
          Ue(Ke, Ke.current),
          r)
        )
          break;
        return null;
      case 22:
      case 23:
        return ((t.lanes = 0), ps(e, t, n));
    }
    return ft(e, t, n);
  }
  var ws, pl, ks, Ts;
  ((ws = function (e, t) {
    for (var n = t.child; n !== null;) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        ((n.child.return = n), (n = n.child));
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null;) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      ((n.sibling.return = n.return), (n = n.sibling));
    }
  }),
    (pl = function () {}),
    (ks = function (e, t, n, r) {
      var o = e.memoizedProps;
      if (o !== r) {
        ((e = t.stateNode), Wt(tt.current));
        var s = null;
        switch (n) {
          case "input":
            ((o = O(e, o)), (r = O(e, r)), (s = []));
            break;
          case "select":
            ((o = G({}, o, { value: void 0 })),
              (r = G({}, r, { value: void 0 })),
              (s = []));
            break;
          case "textarea":
            ((o = V7(e, o)), (r = V7(e, r)), (s = []));
            break;
          default:
            typeof o.onClick != "function" &&
              typeof r.onClick == "function" &&
              (e.onclick = Y1);
        }
        G7(n, r);
        var u;
        n = null;
        for (C in o)
          if (!r.hasOwnProperty(C) && o.hasOwnProperty(C) && o[C] != null)
            if (C === "style") {
              var y = o[C];
              for (u in y) y.hasOwnProperty(u) && (n || (n = {}), (n[u] = ""));
            } else
              C !== "dangerouslySetInnerHTML" &&
                C !== "children" &&
                C !== "suppressContentEditableWarning" &&
                C !== "suppressHydrationWarning" &&
                C !== "autoFocus" &&
                (p.hasOwnProperty(C)
                  ? s || (s = [])
                  : (s = s || []).push(C, null));
        for (C in r) {
          var x = r[C];
          if (
            ((y = o != null ? o[C] : void 0),
            r.hasOwnProperty(C) && x !== y && (x != null || y != null))
          )
            if (C === "style")
              if (y) {
                for (u in y)
                  !y.hasOwnProperty(u) ||
                    (x && x.hasOwnProperty(u)) ||
                    (n || (n = {}), (n[u] = ""));
                for (u in x)
                  x.hasOwnProperty(u) &&
                    y[u] !== x[u] &&
                    (n || (n = {}), (n[u] = x[u]));
              } else (n || (s || (s = []), s.push(C, n)), (n = x));
            else
              C === "dangerouslySetInnerHTML"
                ? ((x = x ? x.__html : void 0),
                  (y = y ? y.__html : void 0),
                  x != null && y !== x && (s = s || []).push(C, x))
                : C === "children"
                  ? (typeof x != "string" && typeof x != "number") ||
                    (s = s || []).push(C, "" + x)
                  : C !== "suppressContentEditableWarning" &&
                    C !== "suppressHydrationWarning" &&
                    (p.hasOwnProperty(C)
                      ? (x != null && C === "onScroll" && We("scroll", e),
                        s || y === x || (s = []))
                      : (s = s || []).push(C, x));
        }
        n && (s = s || []).push("style", n);
        var C = s;
        (t.updateQueue = C) && (t.flags |= 4);
      }
    }),
    (Ts = function (e, t, n, r) {
      n !== r && (t.flags |= 4);
    }));
  function a1(e, t) {
    if (!Ve)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var n = null; t !== null;)
            (t.alternate !== null && (n = t), (t = t.sibling));
          n === null ? (e.tail = null) : (n.sibling = null);
          break;
        case "collapsed":
          n = e.tail;
          for (var r = null; n !== null;)
            (n.alternate !== null && (r = n), (n = n.sibling));
          r === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (r.sibling = null);
      }
  }
  function h0(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      n = 0,
      r = 0;
    if (t)
      for (var o = e.child; o !== null;)
        ((n |= o.lanes | o.childLanes),
          (r |= o.subtreeFlags & 14680064),
          (r |= o.flags & 14680064),
          (o.return = e),
          (o = o.sibling));
    else
      for (o = e.child; o !== null;)
        ((n |= o.lanes | o.childLanes),
          (r |= o.subtreeFlags),
          (r |= o.flags),
          (o.return = e),
          (o = o.sibling));
    return ((e.subtreeFlags |= r), (e.childLanes = n), t);
  }
  function u9(e, t, n) {
    var r = t.pendingProps;
    switch ((Mr(t), t.tag)) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (h0(t), null);
      case 1:
        return (T0(t.type) && X1(), h0(t), null);
      case 3:
        return (
          (r = t.stateNode),
          Sn(),
          He(k0),
          He(f0),
          qr(),
          r.pendingContext &&
            ((r.context = r.pendingContext), (r.pendingContext = null)),
          (e === null || e.child === null) &&
            (n7(t)
              ? (t.flags |= 4)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), G0 !== null && (Cl(G0), (G0 = null)))),
          pl(e, t),
          h0(t),
          null
        );
      case 5:
        Kr(t);
        var o = Wt(r1.current);
        if (((n = t.type), e !== null && t.stateNode != null))
          (ks(e, t, n, r, o),
            e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152)));
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(d(166));
            return (h0(t), null);
          }
          if (((e = Wt(tt.current)), n7(t))) {
            ((r = t.stateNode), (n = t.type));
            var s = t.memoizedProps;
            switch (((r[et] = t), (r[Jn] = s), (e = (t.mode & 1) !== 0), n)) {
              case "dialog":
                (We("cancel", r), We("close", r));
                break;
              case "iframe":
              case "object":
              case "embed":
                We("load", r);
                break;
              case "video":
              case "audio":
                for (o = 0; o < Yn.length; o++) We(Yn[o], r);
                break;
              case "source":
                We("error", r);
                break;
              case "img":
              case "image":
              case "link":
                (We("error", r), We("load", r));
                break;
              case "details":
                We("toggle", r);
                break;
              case "input":
                (ge(r, s), We("invalid", r));
                break;
              case "select":
                ((r._wrapperState = { wasMultiple: !!s.multiple }),
                  We("invalid", r));
                break;
              case "textarea":
                (oo(r, s), We("invalid", r));
            }
            (G7(n, s), (o = null));
            for (var u in s)
              if (s.hasOwnProperty(u)) {
                var y = s[u];
                u === "children"
                  ? typeof y == "string"
                    ? r.textContent !== y &&
                      (s.suppressHydrationWarning !== !0 &&
                        q1(r.textContent, y, e),
                      (o = ["children", y]))
                    : typeof y == "number" &&
                      r.textContent !== "" + y &&
                      (s.suppressHydrationWarning !== !0 &&
                        q1(r.textContent, y, e),
                      (o = ["children", "" + y]))
                  : p.hasOwnProperty(u) &&
                    y != null &&
                    u === "onScroll" &&
                    We("scroll", r);
              }
            switch (n) {
              case "input":
                (s0(r), qe(r, s, !0));
                break;
              case "textarea":
                (s0(r), so(r));
                break;
              case "select":
              case "option":
                break;
              default:
                typeof s.onClick == "function" && (r.onclick = Y1);
            }
            ((r = o), (t.updateQueue = r), r !== null && (t.flags |= 4));
          } else {
            ((u = o.nodeType === 9 ? o : o.ownerDocument),
              e === "http://www.w3.org/1999/xhtml" && (e = ao(n)),
              e === "http://www.w3.org/1999/xhtml"
                ? n === "script"
                  ? ((e = u.createElement("div")),
                    (e.innerHTML = "<script><\/script>"),
                    (e = e.removeChild(e.firstChild)))
                  : typeof r.is == "string"
                    ? (e = u.createElement(n, { is: r.is }))
                    : ((e = u.createElement(n)),
                      n === "select" &&
                        ((u = e),
                        r.multiple
                          ? (u.multiple = !0)
                          : r.size && (u.size = r.size)))
                : (e = u.createElementNS(e, n)),
              (e[et] = t),
              (e[Jn] = r),
              ws(e, t, !1, !1),
              (t.stateNode = e));
            e: {
              switch (((u = q7(n, r)), n)) {
                case "dialog":
                  (We("cancel", e), We("close", e), (o = r));
                  break;
                case "iframe":
                case "object":
                case "embed":
                  (We("load", e), (o = r));
                  break;
                case "video":
                case "audio":
                  for (o = 0; o < Yn.length; o++) We(Yn[o], e);
                  o = r;
                  break;
                case "source":
                  (We("error", e), (o = r));
                  break;
                case "img":
                case "image":
                case "link":
                  (We("error", e), We("load", e), (o = r));
                  break;
                case "details":
                  (We("toggle", e), (o = r));
                  break;
                case "input":
                  (ge(e, r), (o = O(e, r)), We("invalid", e));
                  break;
                case "option":
                  o = r;
                  break;
                case "select":
                  ((e._wrapperState = { wasMultiple: !!r.multiple }),
                    (o = G({}, r, { value: void 0 })),
                    We("invalid", e));
                  break;
                case "textarea":
                  (oo(e, r), (o = V7(e, r)), We("invalid", e));
                  break;
                default:
                  o = r;
              }
              (G7(n, o), (y = o));
              for (s in y)
                if (y.hasOwnProperty(s)) {
                  var x = y[s];
                  s === "style"
                    ? fo(e, x)
                    : s === "dangerouslySetInnerHTML"
                      ? ((x = x ? x.__html : void 0), x != null && uo(e, x))
                      : s === "children"
                        ? typeof x == "string"
                          ? (n !== "textarea" || x !== "") && jn(e, x)
                          : typeof x == "number" && jn(e, "" + x)
                        : s !== "suppressContentEditableWarning" &&
                          s !== "suppressHydrationWarning" &&
                          s !== "autoFocus" &&
                          (p.hasOwnProperty(s)
                            ? x != null && s === "onScroll" && We("scroll", e)
                            : x != null && ae(e, s, x, u));
                }
              switch (n) {
                case "input":
                  (s0(e), qe(e, r, !1));
                  break;
                case "textarea":
                  (s0(e), so(e));
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + re(r.value));
                  break;
                case "select":
                  ((e.multiple = !!r.multiple),
                    (s = r.value),
                    s != null
                      ? Jt(e, !!r.multiple, s, !1)
                      : r.defaultValue != null &&
                        Jt(e, !!r.multiple, r.defaultValue, !0));
                  break;
                default:
                  typeof o.onClick == "function" && (e.onclick = Y1);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = !0;
                  break e;
                default:
                  r = !1;
              }
            }
            r && (t.flags |= 4);
          }
          t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
        }
        return (h0(t), null);
      case 6:
        if (e && t.stateNode != null) Ts(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(d(166));
          if (((n = Wt(r1.current)), Wt(tt.current), n7(t))) {
            if (
              ((r = t.stateNode),
              (n = t.memoizedProps),
              (r[et] = t),
              (s = r.nodeValue !== n) && ((e = D0), e !== null))
            )
              switch (e.tag) {
                case 3:
                  q1(r.nodeValue, n, (e.mode & 1) !== 0);
                  break;
                case 5:
                  e.memoizedProps.suppressHydrationWarning !== !0 &&
                    q1(r.nodeValue, n, (e.mode & 1) !== 0);
              }
            s && (t.flags |= 4);
          } else
            ((r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
              (r[et] = t),
              (t.stateNode = r));
        }
        return (h0(t), null);
      case 13:
        if (
          (He(Ke),
          (r = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (Ve && L0 !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0)
            (Ei(), hn(), (t.flags |= 98560), (s = !1));
          else if (((s = n7(t)), r !== null && r.dehydrated !== null)) {
            if (e === null) {
              if (!s) throw Error(d(318));
              if (
                ((s = t.memoizedState),
                (s = s !== null ? s.dehydrated : null),
                !s)
              )
                throw Error(d(317));
              s[et] = t;
            } else
              (hn(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (h0(t), (s = !1));
          } else (G0 !== null && (Cl(G0), (G0 = null)), (s = !0));
          if (!s) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0
          ? ((t.lanes = n), t)
          : ((r = r !== null),
            r !== (e !== null && e.memoizedState !== null) &&
              r &&
              ((t.child.flags |= 8192),
              (t.mode & 1) !== 0 &&
                (e === null || (Ke.current & 1) !== 0
                  ? n0 === 0 && (n0 = 3)
                  : Nl())),
            t.updateQueue !== null && (t.flags |= 4),
            h0(t),
            null);
      case 4:
        return (
          Sn(),
          pl(e, t),
          e === null && Qn(t.stateNode.containerInfo),
          h0(t),
          null
        );
      case 10:
        return (zr(t.type._context), h0(t), null);
      case 17:
        return (T0(t.type) && X1(), h0(t), null);
      case 19:
        if ((He(Ke), (s = t.memoizedState), s === null)) return (h0(t), null);
        if (((r = (t.flags & 128) !== 0), (u = s.rendering), u === null))
          if (r) a1(s, !1);
          else {
            if (n0 !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null;) {
                if (((u = a7(e)), u !== null)) {
                  for (
                    t.flags |= 128,
                      a1(s, !1),
                      r = u.updateQueue,
                      r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                      t.subtreeFlags = 0,
                      r = n,
                      n = t.child;
                    n !== null;
                  )
                    ((s = n),
                      (e = r),
                      (s.flags &= 14680066),
                      (u = s.alternate),
                      u === null
                        ? ((s.childLanes = 0),
                          (s.lanes = e),
                          (s.child = null),
                          (s.subtreeFlags = 0),
                          (s.memoizedProps = null),
                          (s.memoizedState = null),
                          (s.updateQueue = null),
                          (s.dependencies = null),
                          (s.stateNode = null))
                        : ((s.childLanes = u.childLanes),
                          (s.lanes = u.lanes),
                          (s.child = u.child),
                          (s.subtreeFlags = 0),
                          (s.deletions = null),
                          (s.memoizedProps = u.memoizedProps),
                          (s.memoizedState = u.memoizedState),
                          (s.updateQueue = u.updateQueue),
                          (s.type = u.type),
                          (e = u.dependencies),
                          (s.dependencies =
                            e === null
                              ? null
                              : {
                                  lanes: e.lanes,
                                  firstContext: e.firstContext,
                                })),
                      (n = n.sibling));
                  return (Ue(Ke, (Ke.current & 1) | 2), t.child);
                }
                e = e.sibling;
              }
            s.tail !== null &&
              Xe() > kn &&
              ((t.flags |= 128), (r = !0), a1(s, !1), (t.lanes = 4194304));
          }
        else {
          if (!r)
            if (((e = a7(u)), e !== null)) {
              if (
                ((t.flags |= 128),
                (r = !0),
                (n = e.updateQueue),
                n !== null && ((t.updateQueue = n), (t.flags |= 4)),
                a1(s, !0),
                s.tail === null &&
                  s.tailMode === "hidden" &&
                  !u.alternate &&
                  !Ve)
              )
                return (h0(t), null);
            } else
              2 * Xe() - s.renderingStartTime > kn &&
                n !== 1073741824 &&
                ((t.flags |= 128), (r = !0), a1(s, !1), (t.lanes = 4194304));
          s.isBackwards
            ? ((u.sibling = t.child), (t.child = u))
            : ((n = s.last),
              n !== null ? (n.sibling = u) : (t.child = u),
              (s.last = u));
        }
        return s.tail !== null
          ? ((t = s.tail),
            (s.rendering = t),
            (s.tail = t.sibling),
            (s.renderingStartTime = Xe()),
            (t.sibling = null),
            (n = Ke.current),
            Ue(Ke, r ? (n & 1) | 2 : n & 1),
            t)
          : (h0(t), null);
      case 22:
      case 23:
        return (
          El(),
          (r = t.memoizedState !== null),
          e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
          r && (t.mode & 1) !== 0
            ? (O0 & 1073741824) !== 0 &&
              (h0(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : h0(t),
          null
        );
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(d(156, t.tag));
  }
  function d9(e, t) {
    switch ((Mr(t), t.tag)) {
      case 1:
        return (
          T0(t.type) && X1(),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          Sn(),
          He(k0),
          He(f0),
          qr(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 5:
        return (Kr(t), null);
      case 13:
        if (
          (He(Ke), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(d(340));
          hn();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return (He(Ke), null);
      case 4:
        return (Sn(), null);
      case 10:
        return (zr(t.type._context), null);
      case 22:
      case 23:
        return (El(), null);
      case 24:
        return null;
      default:
        return null;
    }
  }
  var y7 = !1,
    m0 = !1,
    c9 = typeof WeakSet == "function" ? WeakSet : Set,
    J = null;
  function vn(e, t) {
    var n = e.ref;
    if (n !== null)
      if (typeof n == "function")
        try {
          n(null);
        } catch (r) {
          Ye(e, t, r);
        }
      else n.current = null;
  }
  function hl(e, t, n) {
    try {
      n();
    } catch (r) {
      Ye(e, t, r);
    }
  }
  var Cs = !1;
  function f9(e, t) {
    if (((Er = B1), (e = ni()), Sr(e))) {
      if ("selectionStart" in e)
        var n = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          n = ((n = e.ownerDocument) && n.defaultView) || window;
          var r = n.getSelection && n.getSelection();
          if (r && r.rangeCount !== 0) {
            n = r.anchorNode;
            var o = r.anchorOffset,
              s = r.focusNode;
            r = r.focusOffset;
            try {
              (n.nodeType, s.nodeType);
            } catch {
              n = null;
              break e;
            }
            var u = 0,
              y = -1,
              x = -1,
              C = 0,
              I = 0,
              _ = e,
              B = null;
            t: for (;;) {
              for (
                var Q;
                _ !== n || (o !== 0 && _.nodeType !== 3) || (y = u + o),
                  _ !== s || (r !== 0 && _.nodeType !== 3) || (x = u + r),
                  _.nodeType === 3 && (u += _.nodeValue.length),
                  (Q = _.firstChild) !== null;
              )
                ((B = _), (_ = Q));
              for (;;) {
                if (_ === e) break t;
                if (
                  (B === n && ++C === o && (y = u),
                  B === s && ++I === r && (x = u),
                  (Q = _.nextSibling) !== null)
                )
                  break;
                ((_ = B), (B = _.parentNode));
              }
              _ = Q;
            }
            n = y === -1 || x === -1 ? null : { start: y, end: x };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (
      Nr = { focusedElem: e, selectionRange: n }, B1 = !1, J = t;
      J !== null;
    )
      if (((t = J), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
        ((e.return = t), (J = e));
      else
        for (; J !== null;) {
          t = J;
          try {
            var ee = t.alternate;
            if ((t.flags & 1024) !== 0)
              switch (t.tag) {
                case 0:
                case 11:
                case 15:
                  break;
                case 1:
                  if (ee !== null) {
                    var te = ee.memoizedProps,
                      Je = ee.memoizedState,
                      k = t.stateNode,
                      v = k.getSnapshotBeforeUpdate(
                        t.elementType === t.type ? te : q0(t.type, te),
                        Je,
                      );
                    k.__reactInternalSnapshotBeforeUpdate = v;
                  }
                  break;
                case 3:
                  var T = t.stateNode.containerInfo;
                  T.nodeType === 1
                    ? (T.textContent = "")
                    : T.nodeType === 9 &&
                      T.documentElement &&
                      T.removeChild(T.documentElement);
                  break;
                case 5:
                case 6:
                case 4:
                case 17:
                  break;
                default:
                  throw Error(d(163));
              }
          } catch (H) {
            Ye(t, t.return, H);
          }
          if (((e = t.sibling), e !== null)) {
            ((e.return = t.return), (J = e));
            break;
          }
          J = t.return;
        }
    return ((ee = Cs), (Cs = !1), ee);
  }
  function u1(e, t, n) {
    var r = t.updateQueue;
    if (((r = r !== null ? r.lastEffect : null), r !== null)) {
      var o = (r = r.next);
      do {
        if ((o.tag & e) === e) {
          var s = o.destroy;
          ((o.destroy = void 0), s !== void 0 && hl(t, n, s));
        }
        o = o.next;
      } while (o !== r);
    }
  }
  function S7(e, t) {
    if (
      ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
    ) {
      var n = (t = t.next);
      do {
        if ((n.tag & e) === e) {
          var r = n.create;
          n.destroy = r();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function ml(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      switch (e.tag) {
        case 5:
          e = n;
          break;
        default:
          e = n;
      }
      typeof t == "function" ? t(e) : (t.current = e);
    }
  }
  function bs(e) {
    var t = e.alternate;
    (t !== null && ((e.alternate = null), bs(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 &&
        ((t = e.stateNode),
        t !== null &&
          (delete t[et],
          delete t[Jn],
          delete t[Dr],
          delete t[q6],
          delete t[Y6])),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null));
  }
  function Es(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Ns(e) {
    e: for (;;) {
      for (; e.sibling === null;) {
        if (e.return === null || Es(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
      ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        ((e.child.return = e), (e = e.child));
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function gl(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
      ((e = e.stateNode),
        t
          ? n.nodeType === 8
            ? n.parentNode.insertBefore(e, t)
            : n.insertBefore(e, t)
          : (n.nodeType === 8
              ? ((t = n.parentNode), t.insertBefore(e, n))
              : ((t = n), t.appendChild(e)),
            (n = n._reactRootContainer),
            n != null || t.onclick !== null || (t.onclick = Y1)));
    else if (r !== 4 && ((e = e.child), e !== null))
      for (gl(e, t, n), e = e.sibling; e !== null;)
        (gl(e, t, n), (e = e.sibling));
  }
  function yl(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
      ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
    else if (r !== 4 && ((e = e.child), e !== null))
      for (yl(e, t, n), e = e.sibling; e !== null;)
        (yl(e, t, n), (e = e.sibling));
  }
  var u0 = null,
    Y0 = !1;
  function Pt(e, t, n) {
    for (n = n.child; n !== null;) (Rs(e, t, n), (n = n.sibling));
  }
  function Rs(e, t, n) {
    if (Z0 && typeof Z0.onCommitFiberUnmount == "function")
      try {
        Z0.onCommitFiberUnmount(D1, n);
      } catch {}
    switch (n.tag) {
      case 5:
        m0 || vn(n, t);
      case 6:
        var r = u0,
          o = Y0;
        ((u0 = null),
          Pt(e, t, n),
          (u0 = r),
          (Y0 = o),
          u0 !== null &&
            (Y0
              ? ((e = u0),
                (n = n.stateNode),
                e.nodeType === 8
                  ? e.parentNode.removeChild(n)
                  : e.removeChild(n))
              : u0.removeChild(n.stateNode)));
        break;
      case 18:
        u0 !== null &&
          (Y0
            ? ((e = u0),
              (n = n.stateNode),
              e.nodeType === 8
                ? jr(e.parentNode, n)
                : e.nodeType === 1 && jr(e, n),
              zn(e))
            : jr(u0, n.stateNode));
        break;
      case 4:
        ((r = u0),
          (o = Y0),
          (u0 = n.stateNode.containerInfo),
          (Y0 = !0),
          Pt(e, t, n),
          (u0 = r),
          (Y0 = o));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          !m0 &&
          ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
        ) {
          o = r = r.next;
          do {
            var s = o,
              u = s.destroy;
            ((s = s.tag),
              u !== void 0 && ((s & 2) !== 0 || (s & 4) !== 0) && hl(n, t, u),
              (o = o.next));
          } while (o !== r);
        }
        Pt(e, t, n);
        break;
      case 1:
        if (
          !m0 &&
          (vn(n, t),
          (r = n.stateNode),
          typeof r.componentWillUnmount == "function")
        )
          try {
            ((r.props = n.memoizedProps),
              (r.state = n.memoizedState),
              r.componentWillUnmount());
          } catch (y) {
            Ye(n, t, y);
          }
        Pt(e, t, n);
        break;
      case 21:
        Pt(e, t, n);
        break;
      case 22:
        n.mode & 1
          ? ((m0 = (r = m0) || n.memoizedState !== null), Pt(e, t, n), (m0 = r))
          : Pt(e, t, n);
        break;
      default:
        Pt(e, t, n);
    }
  }
  function Ps(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      (n === null && (n = e.stateNode = new c9()),
        t.forEach(function (r) {
          var o = w9.bind(null, e, r);
          n.has(r) || (n.add(r), r.then(o, o));
        }));
    }
  }
  function Q0(e, t) {
    var n = t.deletions;
    if (n !== null)
      for (var r = 0; r < n.length; r++) {
        var o = n[r];
        try {
          var s = e,
            u = t,
            y = u;
          e: for (; y !== null;) {
            switch (y.tag) {
              case 5:
                ((u0 = y.stateNode), (Y0 = !1));
                break e;
              case 3:
                ((u0 = y.stateNode.containerInfo), (Y0 = !0));
                break e;
              case 4:
                ((u0 = y.stateNode.containerInfo), (Y0 = !0));
                break e;
            }
            y = y.return;
          }
          if (u0 === null) throw Error(d(160));
          (Rs(s, u, o), (u0 = null), (Y0 = !1));
          var x = o.alternate;
          (x !== null && (x.return = null), (o.return = null));
        } catch (C) {
          Ye(o, t, C);
        }
      }
    if (t.subtreeFlags & 12854)
      for (t = t.child; t !== null;) (js(t, e), (t = t.sibling));
  }
  function js(e, t) {
    var n = e.alternate,
      r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if ((Q0(t, e), rt(e), r & 4)) {
          try {
            (u1(3, e, e.return), S7(3, e));
          } catch (te) {
            Ye(e, e.return, te);
          }
          try {
            u1(5, e, e.return);
          } catch (te) {
            Ye(e, e.return, te);
          }
        }
        break;
      case 1:
        (Q0(t, e), rt(e), r & 512 && n !== null && vn(n, n.return));
        break;
      case 5:
        if (
          (Q0(t, e),
          rt(e),
          r & 512 && n !== null && vn(n, n.return),
          e.flags & 32)
        ) {
          var o = e.stateNode;
          try {
            jn(o, "");
          } catch (te) {
            Ye(e, e.return, te);
          }
        }
        if (r & 4 && ((o = e.stateNode), o != null)) {
          var s = e.memoizedProps,
            u = n !== null ? n.memoizedProps : s,
            y = e.type,
            x = e.updateQueue;
          if (((e.updateQueue = null), x !== null))
            try {
              (y === "input" &&
                s.type === "radio" &&
                s.name != null &&
                Le(o, s),
                q7(y, u));
              var C = q7(y, s);
              for (u = 0; u < x.length; u += 2) {
                var I = x[u],
                  _ = x[u + 1];
                I === "style"
                  ? fo(o, _)
                  : I === "dangerouslySetInnerHTML"
                    ? uo(o, _)
                    : I === "children"
                      ? jn(o, _)
                      : ae(o, I, _, C);
              }
              switch (y) {
                case "input":
                  w0(o, s);
                  break;
                case "textarea":
                  io(o, s);
                  break;
                case "select":
                  var B = o._wrapperState.wasMultiple;
                  o._wrapperState.wasMultiple = !!s.multiple;
                  var Q = s.value;
                  Q != null
                    ? Jt(o, !!s.multiple, Q, !1)
                    : B !== !!s.multiple &&
                      (s.defaultValue != null
                        ? Jt(o, !!s.multiple, s.defaultValue, !0)
                        : Jt(o, !!s.multiple, s.multiple ? [] : "", !1));
              }
              o[Jn] = s;
            } catch (te) {
              Ye(e, e.return, te);
            }
        }
        break;
      case 6:
        if ((Q0(t, e), rt(e), r & 4)) {
          if (e.stateNode === null) throw Error(d(162));
          ((o = e.stateNode), (s = e.memoizedProps));
          try {
            o.nodeValue = s;
          } catch (te) {
            Ye(e, e.return, te);
          }
        }
        break;
      case 3:
        if (
          (Q0(t, e), rt(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
        )
          try {
            zn(t.containerInfo);
          } catch (te) {
            Ye(e, e.return, te);
          }
        break;
      case 4:
        (Q0(t, e), rt(e));
        break;
      case 13:
        (Q0(t, e),
          rt(e),
          (o = e.child),
          o.flags & 8192 &&
            ((s = o.memoizedState !== null),
            (o.stateNode.isHidden = s),
            !s ||
              (o.alternate !== null && o.alternate.memoizedState !== null) ||
              (vl = Xe())),
          r & 4 && Ps(e));
        break;
      case 22:
        if (
          ((I = n !== null && n.memoizedState !== null),
          e.mode & 1 ? ((m0 = (C = m0) || I), Q0(t, e), (m0 = C)) : Q0(t, e),
          rt(e),
          r & 8192)
        ) {
          if (
            ((C = e.memoizedState !== null),
            (e.stateNode.isHidden = C) && !I && (e.mode & 1) !== 0)
          )
            for (J = e, I = e.child; I !== null;) {
              for (_ = J = I; J !== null;) {
                switch (((B = J), (Q = B.child), B.tag)) {
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    u1(4, B, B.return);
                    break;
                  case 1:
                    vn(B, B.return);
                    var ee = B.stateNode;
                    if (typeof ee.componentWillUnmount == "function") {
                      ((r = B), (n = B.return));
                      try {
                        ((t = r),
                          (ee.props = t.memoizedProps),
                          (ee.state = t.memoizedState),
                          ee.componentWillUnmount());
                      } catch (te) {
                        Ye(r, n, te);
                      }
                    }
                    break;
                  case 5:
                    vn(B, B.return);
                    break;
                  case 22:
                    if (B.memoizedState !== null) {
                      Os(_);
                      continue;
                    }
                }
                Q !== null ? ((Q.return = B), (J = Q)) : Os(_);
              }
              I = I.sibling;
            }
          e: for (I = null, _ = e; ;) {
            if (_.tag === 5) {
              if (I === null) {
                I = _;
                try {
                  ((o = _.stateNode),
                    C
                      ? ((s = o.style),
                        typeof s.setProperty == "function"
                          ? s.setProperty("display", "none", "important")
                          : (s.display = "none"))
                      : ((y = _.stateNode),
                        (x = _.memoizedProps.style),
                        (u =
                          x != null && x.hasOwnProperty("display")
                            ? x.display
                            : null),
                        (y.style.display = co("display", u))));
                } catch (te) {
                  Ye(e, e.return, te);
                }
              }
            } else if (_.tag === 6) {
              if (I === null)
                try {
                  _.stateNode.nodeValue = C ? "" : _.memoizedProps;
                } catch (te) {
                  Ye(e, e.return, te);
                }
            } else if (
              ((_.tag !== 22 && _.tag !== 23) ||
                _.memoizedState === null ||
                _ === e) &&
              _.child !== null
            ) {
              ((_.child.return = _), (_ = _.child));
              continue;
            }
            if (_ === e) break e;
            for (; _.sibling === null;) {
              if (_.return === null || _.return === e) break e;
              (I === _ && (I = null), (_ = _.return));
            }
            (I === _ && (I = null),
              (_.sibling.return = _.return),
              (_ = _.sibling));
          }
        }
        break;
      case 19:
        (Q0(t, e), rt(e), r & 4 && Ps(e));
        break;
      case 21:
        break;
      default:
        (Q0(t, e), rt(e));
    }
  }
  function rt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null;) {
            if (Es(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(d(160));
        }
        switch (r.tag) {
          case 5:
            var o = r.stateNode;
            r.flags & 32 && (jn(o, ""), (r.flags &= -33));
            var s = Ns(e);
            yl(e, s, o);
            break;
          case 3:
          case 4:
            var u = r.stateNode.containerInfo,
              y = Ns(e);
            gl(e, y, u);
            break;
          default:
            throw Error(d(161));
        }
      } catch (x) {
        Ye(e, e.return, x);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function p9(e, t, n) {
    ((J = e), Ds(e));
  }
  function Ds(e, t, n) {
    for (var r = (e.mode & 1) !== 0; J !== null;) {
      var o = J,
        s = o.child;
      if (o.tag === 22 && r) {
        var u = o.memoizedState !== null || y7;
        if (!u) {
          var y = o.alternate,
            x = (y !== null && y.memoizedState !== null) || m0;
          y = y7;
          var C = m0;
          if (((y7 = u), (m0 = x) && !C))
            for (J = o; J !== null;)
              ((u = J),
                (x = u.child),
                u.tag === 22 && u.memoizedState !== null
                  ? As(o)
                  : x !== null
                    ? ((x.return = u), (J = x))
                    : As(o));
          for (; s !== null;) ((J = s), Ds(s), (s = s.sibling));
          ((J = o), (y7 = y), (m0 = C));
        }
        Ls(e);
      } else
        (o.subtreeFlags & 8772) !== 0 && s !== null
          ? ((s.return = o), (J = s))
          : Ls(e);
    }
  }
  function Ls(e) {
    for (; J !== null;) {
      var t = J;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                m0 || S7(5, t);
                break;
              case 1:
                var r = t.stateNode;
                if (t.flags & 4 && !m0)
                  if (n === null) r.componentDidMount();
                  else {
                    var o =
                      t.elementType === t.type
                        ? n.memoizedProps
                        : q0(t.type, n.memoizedProps);
                    r.componentDidUpdate(
                      o,
                      n.memoizedState,
                      r.__reactInternalSnapshotBeforeUpdate,
                    );
                  }
                var s = t.updateQueue;
                s !== null && Oi(t, s, r);
                break;
              case 3:
                var u = t.updateQueue;
                if (u !== null) {
                  if (((n = null), t.child !== null))
                    switch (t.child.tag) {
                      case 5:
                        n = t.child.stateNode;
                        break;
                      case 1:
                        n = t.child.stateNode;
                    }
                  Oi(t, u, n);
                }
                break;
              case 5:
                var y = t.stateNode;
                if (n === null && t.flags & 4) {
                  n = y;
                  var x = t.memoizedProps;
                  switch (t.type) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      x.autoFocus && n.focus();
                      break;
                    case "img":
                      x.src && (n.src = x.src);
                  }
                }
                break;
              case 6:
                break;
              case 4:
                break;
              case 12:
                break;
              case 13:
                if (t.memoizedState === null) {
                  var C = t.alternate;
                  if (C !== null) {
                    var I = C.memoizedState;
                    if (I !== null) {
                      var _ = I.dehydrated;
                      _ !== null && zn(_);
                    }
                  }
                }
                break;
              case 19:
              case 17:
              case 21:
              case 22:
              case 23:
              case 25:
                break;
              default:
                throw Error(d(163));
            }
          m0 || (t.flags & 512 && ml(t));
        } catch (B) {
          Ye(t, t.return, B);
        }
      }
      if (t === e) {
        J = null;
        break;
      }
      if (((n = t.sibling), n !== null)) {
        ((n.return = t.return), (J = n));
        break;
      }
      J = t.return;
    }
  }
  function Os(e) {
    for (; J !== null;) {
      var t = J;
      if (t === e) {
        J = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        ((n.return = t.return), (J = n));
        break;
      }
      J = t.return;
    }
  }
  function As(e) {
    for (; J !== null;) {
      var t = J;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              S7(4, t);
            } catch (x) {
              Ye(t, n, x);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var o = t.return;
              try {
                r.componentDidMount();
              } catch (x) {
                Ye(t, o, x);
              }
            }
            var s = t.return;
            try {
              ml(t);
            } catch (x) {
              Ye(t, s, x);
            }
            break;
          case 5:
            var u = t.return;
            try {
              ml(t);
            } catch (x) {
              Ye(t, u, x);
            }
        }
      } catch (x) {
        Ye(t, t.return, x);
      }
      if (t === e) {
        J = null;
        break;
      }
      var y = t.sibling;
      if (y !== null) {
        ((y.return = t.return), (J = y));
        break;
      }
      J = t.return;
    }
  }
  var h9 = Math.ceil,
    x7 = M.ReactCurrentDispatcher,
    Sl = M.ReactCurrentOwner,
    z0 = M.ReactCurrentBatchConfig,
    De = 0,
    l0 = null,
    Ze = null,
    d0 = 0,
    O0 = 0,
    wn = Ct(0),
    n0 = 0,
    d1 = null,
    $t = 0,
    v7 = 0,
    xl = 0,
    c1 = null,
    b0 = null,
    vl = 0,
    kn = 1 / 0,
    pt = null,
    w7 = !1,
    wl = null,
    jt = null,
    k7 = !1,
    Dt = null,
    T7 = 0,
    f1 = 0,
    kl = null,
    C7 = -1,
    b7 = 0;
  function v0() {
    return (De & 6) !== 0 ? Xe() : C7 !== -1 ? C7 : (C7 = Xe());
  }
  function Lt(e) {
    return (e.mode & 1) === 0
      ? 1
      : (De & 2) !== 0 && d0 !== 0
        ? d0 & -d0
        : X6.transition !== null
          ? (b7 === 0 && (b7 = No()), b7)
          : ((e = Fe),
            e !== 0 ||
              ((e = window.event), (e = e === void 0 ? 16 : Fo(e.type))),
            e);
  }
  function X0(e, t, n, r) {
    if (50 < f1) throw ((f1 = 0), (kl = null), Error(d(185)));
    (Fn(e, n, r),
      ((De & 2) === 0 || e !== l0) &&
        (e === l0 && ((De & 2) === 0 && (v7 |= n), n0 === 4 && Ot(e, d0)),
        E0(e, r),
        n === 1 &&
          De === 0 &&
          (t.mode & 1) === 0 &&
          ((kn = Xe() + 500), Z1 && Et())));
  }
  function E0(e, t) {
    var n = e.callbackNode;
    Xa(e, t);
    var r = A1(e, e === l0 ? d0 : 0);
    if (r === 0)
      (n !== null && Co(n), (e.callbackNode = null), (e.callbackPriority = 0));
    else if (((t = r & -r), e.callbackPriority !== t)) {
      if ((n != null && Co(n), t === 1))
        (e.tag === 0 ? Q6(Fs.bind(null, e)) : wi(Fs.bind(null, e)),
          K6(function () {
            (De & 6) === 0 && Et();
          }),
          (n = null));
      else {
        switch (Ro(r)) {
          case 1:
            n = tr;
            break;
          case 4:
            n = bo;
            break;
          case 16:
            n = j1;
            break;
          case 536870912:
            n = Eo;
            break;
          default:
            n = j1;
        }
        n = $s(n, Ms.bind(null, e));
      }
      ((e.callbackPriority = t), (e.callbackNode = n));
    }
  }
  function Ms(e, t) {
    if (((C7 = -1), (b7 = 0), (De & 6) !== 0)) throw Error(d(327));
    var n = e.callbackNode;
    if (Tn() && e.callbackNode !== n) return null;
    var r = A1(e, e === l0 ? d0 : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = E7(e, r);
    else {
      t = r;
      var o = De;
      De |= 2;
      var s = Is();
      (l0 !== e || d0 !== t) && ((pt = null), (kn = Xe() + 500), Kt(e, t));
      do
        try {
          y9();
          break;
        } catch (y) {
          Bs(e, y);
        }
      while (!0);
      (Ur(),
        (x7.current = s),
        (De = o),
        Ze !== null ? (t = 0) : ((l0 = null), (d0 = 0), (t = n0)));
    }
    if (t !== 0) {
      if (
        (t === 2 && ((o = nr(e)), o !== 0 && ((r = o), (t = Tl(e, o)))),
        t === 1)
      )
        throw ((n = d1), Kt(e, 0), Ot(e, r), E0(e, Xe()), n);
      if (t === 6) Ot(e, r);
      else {
        if (
          ((o = e.current.alternate),
          (r & 30) === 0 &&
            !m9(o) &&
            ((t = E7(e, r)),
            t === 2 && ((s = nr(e)), s !== 0 && ((r = s), (t = Tl(e, s)))),
            t === 1))
        )
          throw ((n = d1), Kt(e, 0), Ot(e, r), E0(e, Xe()), n);
        switch (((e.finishedWork = o), (e.finishedLanes = r), t)) {
          case 0:
          case 1:
            throw Error(d(345));
          case 2:
            Gt(e, b0, pt);
            break;
          case 3:
            if (
              (Ot(e, r),
              (r & 130023424) === r && ((t = vl + 500 - Xe()), 10 < t))
            ) {
              if (A1(e, 0) !== 0) break;
              if (((o = e.suspendedLanes), (o & r) !== r)) {
                (v0(), (e.pingedLanes |= e.suspendedLanes & o));
                break;
              }
              e.timeoutHandle = Pr(Gt.bind(null, e, b0, pt), t);
              break;
            }
            Gt(e, b0, pt);
            break;
          case 4:
            if ((Ot(e, r), (r & 4194240) === r)) break;
            for (t = e.eventTimes, o = -1; 0 < r;) {
              var u = 31 - V0(r);
              ((s = 1 << u), (u = t[u]), u > o && (o = u), (r &= ~s));
            }
            if (
              ((r = o),
              (r = Xe() - r),
              (r =
                (120 > r
                  ? 120
                  : 480 > r
                    ? 480
                    : 1080 > r
                      ? 1080
                      : 1920 > r
                        ? 1920
                        : 3e3 > r
                          ? 3e3
                          : 4320 > r
                            ? 4320
                            : 1960 * h9(r / 1960)) - r),
              10 < r)
            ) {
              e.timeoutHandle = Pr(Gt.bind(null, e, b0, pt), r);
              break;
            }
            Gt(e, b0, pt);
            break;
          case 5:
            Gt(e, b0, pt);
            break;
          default:
            throw Error(d(329));
        }
      }
    }
    return (E0(e, Xe()), e.callbackNode === n ? Ms.bind(null, e) : null);
  }
  function Tl(e, t) {
    var n = c1;
    return (
      e.current.memoizedState.isDehydrated && (Kt(e, t).flags |= 256),
      (e = E7(e, t)),
      e !== 2 && ((t = b0), (b0 = n), t !== null && Cl(t)),
      e
    );
  }
  function Cl(e) {
    b0 === null ? (b0 = e) : b0.push.apply(b0, e);
  }
  function m9(e) {
    for (var t = e; ;) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && ((n = n.stores), n !== null))
          for (var r = 0; r < n.length; r++) {
            var o = n[r],
              s = o.getSnapshot;
            o = o.value;
            try {
              if (!K0(s(), o)) return !1;
            } catch {
              return !1;
            }
          }
      }
      if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
        ((n.return = t), (t = n));
      else {
        if (t === e) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    }
    return !0;
  }
  function Ot(e, t) {
    for (
      t &= ~xl,
        t &= ~v7,
        e.suspendedLanes |= t,
        e.pingedLanes &= ~t,
        e = e.expirationTimes;
      0 < t;
    ) {
      var n = 31 - V0(t),
        r = 1 << n;
      ((e[n] = -1), (t &= ~r));
    }
  }
  function Fs(e) {
    if ((De & 6) !== 0) throw Error(d(327));
    Tn();
    var t = A1(e, 0);
    if ((t & 1) === 0) return (E0(e, Xe()), null);
    var n = E7(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = nr(e);
      r !== 0 && ((t = r), (n = Tl(e, r)));
    }
    if (n === 1) throw ((n = d1), Kt(e, 0), Ot(e, t), E0(e, Xe()), n);
    if (n === 6) throw Error(d(345));
    return (
      (e.finishedWork = e.current.alternate),
      (e.finishedLanes = t),
      Gt(e, b0, pt),
      E0(e, Xe()),
      null
    );
  }
  function bl(e, t) {
    var n = De;
    De |= 1;
    try {
      return e(t);
    } finally {
      ((De = n), De === 0 && ((kn = Xe() + 500), Z1 && Et()));
    }
  }
  function Vt(e) {
    Dt !== null && Dt.tag === 0 && (De & 6) === 0 && Tn();
    var t = De;
    De |= 1;
    var n = z0.transition,
      r = Fe;
    try {
      if (((z0.transition = null), (Fe = 1), e)) return e();
    } finally {
      ((Fe = r), (z0.transition = n), (De = t), (De & 6) === 0 && Et());
    }
  }
  function El() {
    ((O0 = wn.current), He(wn));
  }
  function Kt(e, t) {
    ((e.finishedWork = null), (e.finishedLanes = 0));
    var n = e.timeoutHandle;
    if ((n !== -1 && ((e.timeoutHandle = -1), V6(n)), Ze !== null))
      for (n = Ze.return; n !== null;) {
        var r = n;
        switch ((Mr(r), r.tag)) {
          case 1:
            ((r = r.type.childContextTypes), r != null && X1());
            break;
          case 3:
            (Sn(), He(k0), He(f0), qr());
            break;
          case 5:
            Kr(r);
            break;
          case 4:
            Sn();
            break;
          case 13:
            He(Ke);
            break;
          case 19:
            He(Ke);
            break;
          case 10:
            zr(r.type._context);
            break;
          case 22:
          case 23:
            El();
        }
        n = n.return;
      }
    if (
      ((l0 = e),
      (Ze = e = At(e.current, null)),
      (d0 = O0 = t),
      (n0 = 0),
      (d1 = null),
      (xl = v7 = $t = 0),
      (b0 = c1 = null),
      zt !== null)
    ) {
      for (t = 0; t < zt.length; t++)
        if (((n = zt[t]), (r = n.interleaved), r !== null)) {
          n.interleaved = null;
          var o = r.next,
            s = n.pending;
          if (s !== null) {
            var u = s.next;
            ((s.next = o), (r.next = u));
          }
          n.pending = r;
        }
      zt = null;
    }
    return e;
  }
  function Bs(e, t) {
    do {
      var n = Ze;
      try {
        if ((Ur(), (u7.current = p7), d7)) {
          for (var r = Ge.memoizedState; r !== null;) {
            var o = r.queue;
            (o !== null && (o.pending = null), (r = r.next));
          }
          d7 = !1;
        }
        if (
          ((Ht = 0),
          (r0 = t0 = Ge = null),
          (l1 = !1),
          (o1 = 0),
          (Sl.current = null),
          n === null || n.return === null)
        ) {
          ((n0 = 1), (d1 = t), (Ze = null));
          break;
        }
        e: {
          var s = e,
            u = n.return,
            y = n,
            x = t;
          if (
            ((t = d0),
            (y.flags |= 32768),
            x !== null && typeof x == "object" && typeof x.then == "function")
          ) {
            var C = x,
              I = y,
              _ = I.tag;
            if ((I.mode & 1) === 0 && (_ === 0 || _ === 11 || _ === 15)) {
              var B = I.alternate;
              B
                ? ((I.updateQueue = B.updateQueue),
                  (I.memoizedState = B.memoizedState),
                  (I.lanes = B.lanes))
                : ((I.updateQueue = null), (I.memoizedState = null));
            }
            var Q = as(u);
            if (Q !== null) {
              ((Q.flags &= -257),
                us(Q, u, y, s, t),
                Q.mode & 1 && ss(s, C, t),
                (t = Q),
                (x = C));
              var ee = t.updateQueue;
              if (ee === null) {
                var te = new Set();
                (te.add(x), (t.updateQueue = te));
              } else ee.add(x);
              break e;
            } else {
              if ((t & 1) === 0) {
                (ss(s, C, t), Nl());
                break e;
              }
              x = Error(d(426));
            }
          } else if (Ve && y.mode & 1) {
            var Je = as(u);
            if (Je !== null) {
              ((Je.flags & 65536) === 0 && (Je.flags |= 256),
                us(Je, u, y, s, t),
                Ir(xn(x, y)));
              break e;
            }
          }
          ((s = x = xn(x, y)),
            n0 !== 4 && (n0 = 2),
            c1 === null ? (c1 = [s]) : c1.push(s),
            (s = u));
          do {
            switch (s.tag) {
              case 3:
                ((s.flags |= 65536), (t &= -t), (s.lanes |= t));
                var k = os(s, x, t);
                Li(s, k);
                break e;
              case 1:
                y = x;
                var v = s.type,
                  T = s.stateNode;
                if (
                  (s.flags & 128) === 0 &&
                  (typeof v.getDerivedStateFromError == "function" ||
                    (T !== null &&
                      typeof T.componentDidCatch == "function" &&
                      (jt === null || !jt.has(T))))
                ) {
                  ((s.flags |= 65536), (t &= -t), (s.lanes |= t));
                  var H = is(s, y, t);
                  Li(s, H);
                  break e;
                }
            }
            s = s.return;
          } while (s !== null);
        }
        Us(n);
      } catch (oe) {
        ((t = oe), Ze === n && n !== null && (Ze = n = n.return));
        continue;
      }
      break;
    } while (!0);
  }
  function Is() {
    var e = x7.current;
    return ((x7.current = p7), e === null ? p7 : e);
  }
  function Nl() {
    ((n0 === 0 || n0 === 3 || n0 === 2) && (n0 = 4),
      l0 === null ||
        (($t & 268435455) === 0 && (v7 & 268435455) === 0) ||
        Ot(l0, d0));
  }
  function E7(e, t) {
    var n = De;
    De |= 2;
    var r = Is();
    (l0 !== e || d0 !== t) && ((pt = null), Kt(e, t));
    do
      try {
        g9();
        break;
      } catch (o) {
        Bs(e, o);
      }
    while (!0);
    if ((Ur(), (De = n), (x7.current = r), Ze !== null)) throw Error(d(261));
    return ((l0 = null), (d0 = 0), n0);
  }
  function g9() {
    for (; Ze !== null;) _s(Ze);
  }
  function y9() {
    for (; Ze !== null && !Wa();) _s(Ze);
  }
  function _s(e) {
    var t = Hs(e.alternate, e, O0);
    ((e.memoizedProps = e.pendingProps),
      t === null ? Us(e) : (Ze = t),
      (Sl.current = null));
  }
  function Us(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (((e = t.return), (t.flags & 32768) === 0)) {
        if (((n = u9(n, t, O0)), n !== null)) {
          Ze = n;
          return;
        }
      } else {
        if (((n = d9(n, t)), n !== null)) {
          ((n.flags &= 32767), (Ze = n));
          return;
        }
        if (e !== null)
          ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
        else {
          ((n0 = 6), (Ze = null));
          return;
        }
      }
      if (((t = t.sibling), t !== null)) {
        Ze = t;
        return;
      }
      Ze = t = e;
    } while (t !== null);
    n0 === 0 && (n0 = 5);
  }
  function Gt(e, t, n) {
    var r = Fe,
      o = z0.transition;
    try {
      ((z0.transition = null), (Fe = 1), S9(e, t, n, r));
    } finally {
      ((z0.transition = o), (Fe = r));
    }
    return null;
  }
  function S9(e, t, n, r) {
    do Tn();
    while (Dt !== null);
    if ((De & 6) !== 0) throw Error(d(327));
    n = e.finishedWork;
    var o = e.finishedLanes;
    if (n === null) return null;
    if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
      throw Error(d(177));
    ((e.callbackNode = null), (e.callbackPriority = 0));
    var s = n.lanes | n.childLanes;
    if (
      (Ja(e, s),
      e === l0 && ((Ze = l0 = null), (d0 = 0)),
      ((n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0) ||
        k7 ||
        ((k7 = !0),
        $s(j1, function () {
          return (Tn(), null);
        })),
      (s = (n.flags & 15990) !== 0),
      (n.subtreeFlags & 15990) !== 0 || s)
    ) {
      ((s = z0.transition), (z0.transition = null));
      var u = Fe;
      Fe = 1;
      var y = De;
      ((De |= 4),
        (Sl.current = null),
        f9(e, n),
        js(n, e),
        I6(Nr),
        (B1 = !!Er),
        (Nr = Er = null),
        (e.current = n),
        p9(n),
        Ha(),
        (De = y),
        (Fe = u),
        (z0.transition = s));
    } else e.current = n;
    if (
      (k7 && ((k7 = !1), (Dt = e), (T7 = o)),
      (s = e.pendingLanes),
      s === 0 && (jt = null),
      Ka(n.stateNode),
      E0(e, Xe()),
      t !== null)
    )
      for (r = e.onRecoverableError, n = 0; n < t.length; n++)
        ((o = t[n]), r(o.value, { componentStack: o.stack, digest: o.digest }));
    if (w7) throw ((w7 = !1), (e = wl), (wl = null), e);
    return (
      (T7 & 1) !== 0 && e.tag !== 0 && Tn(),
      (s = e.pendingLanes),
      (s & 1) !== 0 ? (e === kl ? f1++ : ((f1 = 0), (kl = e))) : (f1 = 0),
      Et(),
      null
    );
  }
  function Tn() {
    if (Dt !== null) {
      var e = Ro(T7),
        t = z0.transition,
        n = Fe;
      try {
        if (((z0.transition = null), (Fe = 16 > e ? 16 : e), Dt === null))
          var r = !1;
        else {
          if (((e = Dt), (Dt = null), (T7 = 0), (De & 6) !== 0))
            throw Error(d(331));
          var o = De;
          for (De |= 4, J = e.current; J !== null;) {
            var s = J,
              u = s.child;
            if ((J.flags & 16) !== 0) {
              var y = s.deletions;
              if (y !== null) {
                for (var x = 0; x < y.length; x++) {
                  var C = y[x];
                  for (J = C; J !== null;) {
                    var I = J;
                    switch (I.tag) {
                      case 0:
                      case 11:
                      case 15:
                        u1(8, I, s);
                    }
                    var _ = I.child;
                    if (_ !== null) ((_.return = I), (J = _));
                    else
                      for (; J !== null;) {
                        I = J;
                        var B = I.sibling,
                          Q = I.return;
                        if ((bs(I), I === C)) {
                          J = null;
                          break;
                        }
                        if (B !== null) {
                          ((B.return = Q), (J = B));
                          break;
                        }
                        J = Q;
                      }
                  }
                }
                var ee = s.alternate;
                if (ee !== null) {
                  var te = ee.child;
                  if (te !== null) {
                    ee.child = null;
                    do {
                      var Je = te.sibling;
                      ((te.sibling = null), (te = Je));
                    } while (te !== null);
                  }
                }
                J = s;
              }
            }
            if ((s.subtreeFlags & 2064) !== 0 && u !== null)
              ((u.return = s), (J = u));
            else
              e: for (; J !== null;) {
                if (((s = J), (s.flags & 2048) !== 0))
                  switch (s.tag) {
                    case 0:
                    case 11:
                    case 15:
                      u1(9, s, s.return);
                  }
                var k = s.sibling;
                if (k !== null) {
                  ((k.return = s.return), (J = k));
                  break e;
                }
                J = s.return;
              }
          }
          var v = e.current;
          for (J = v; J !== null;) {
            u = J;
            var T = u.child;
            if ((u.subtreeFlags & 2064) !== 0 && T !== null)
              ((T.return = u), (J = T));
            else
              e: for (u = v; J !== null;) {
                if (((y = J), (y.flags & 2048) !== 0))
                  try {
                    switch (y.tag) {
                      case 0:
                      case 11:
                      case 15:
                        S7(9, y);
                    }
                  } catch (oe) {
                    Ye(y, y.return, oe);
                  }
                if (y === u) {
                  J = null;
                  break e;
                }
                var H = y.sibling;
                if (H !== null) {
                  ((H.return = y.return), (J = H));
                  break e;
                }
                J = y.return;
              }
          }
          if (
            ((De = o),
            Et(),
            Z0 && typeof Z0.onPostCommitFiberRoot == "function")
          )
            try {
              Z0.onPostCommitFiberRoot(D1, e);
            } catch {}
          r = !0;
        }
        return r;
      } finally {
        ((Fe = n), (z0.transition = t));
      }
    }
    return !1;
  }
  function zs(e, t, n) {
    ((t = xn(n, t)),
      (t = os(e, t, 1)),
      (e = Rt(e, t, 1)),
      (t = v0()),
      e !== null && (Fn(e, 1, t), E0(e, t)));
  }
  function Ye(e, t, n) {
    if (e.tag === 3) zs(e, e, n);
    else
      for (; t !== null;) {
        if (t.tag === 3) {
          zs(t, e, n);
          break;
        } else if (t.tag === 1) {
          var r = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof r.componentDidCatch == "function" &&
              (jt === null || !jt.has(r)))
          ) {
            ((e = xn(n, e)),
              (e = is(t, e, 1)),
              (t = Rt(t, e, 1)),
              (e = v0()),
              t !== null && (Fn(t, 1, e), E0(t, e)));
            break;
          }
        }
        t = t.return;
      }
  }
  function x9(e, t, n) {
    var r = e.pingCache;
    (r !== null && r.delete(t),
      (t = v0()),
      (e.pingedLanes |= e.suspendedLanes & n),
      l0 === e &&
        (d0 & n) === n &&
        (n0 === 4 || (n0 === 3 && (d0 & 130023424) === d0 && 500 > Xe() - vl)
          ? Kt(e, 0)
          : (xl |= n)),
      E0(e, t));
  }
  function Ws(e, t) {
    t === 0 &&
      ((e.mode & 1) === 0
        ? (t = 1)
        : ((t = O1), (O1 <<= 1), (O1 & 130023424) === 0 && (O1 = 4194304)));
    var n = v0();
    ((e = dt(e, t)), e !== null && (Fn(e, t, n), E0(e, n)));
  }
  function v9(e) {
    var t = e.memoizedState,
      n = 0;
    (t !== null && (n = t.retryLane), Ws(e, n));
  }
  function w9(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode,
          o = e.memoizedState;
        o !== null && (n = o.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(d(314));
    }
    (r !== null && r.delete(t), Ws(e, n));
  }
  var Hs;
  Hs = function (e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps || k0.current) C0 = !0;
      else {
        if ((e.lanes & n) === 0 && (t.flags & 128) === 0)
          return ((C0 = !1), a9(e, t, n));
        C0 = (e.flags & 131072) !== 0;
      }
    else ((C0 = !1), Ve && (t.flags & 1048576) !== 0 && ki(t, t7, t.index));
    switch (((t.lanes = 0), t.tag)) {
      case 2:
        var r = t.type;
        (g7(e, t), (e = t.pendingProps));
        var o = cn(t, f0.current);
        (yn(t, n), (o = Xr(null, t, r, e, o, n)));
        var s = Jr();
        return (
          (t.flags |= 1),
          typeof o == "object" &&
          o !== null &&
          typeof o.render == "function" &&
          o.$$typeof === void 0
            ? ((t.tag = 1),
              (t.memoizedState = null),
              (t.updateQueue = null),
              T0(r) ? ((s = !0), J1(t)) : (s = !1),
              (t.memoizedState =
                o.state !== null && o.state !== void 0 ? o.state : null),
              $r(t),
              (o.updater = h7),
              (t.stateNode = o),
              (o._reactInternals = t),
              ll(t, r, e, n),
              (t = al(null, t, r, !0, s, n)))
            : ((t.tag = 0), Ve && s && Ar(t), x0(null, t, o, n), (t = t.child)),
          t
        );
      case 16:
        r = t.elementType;
        e: {
          switch (
            (g7(e, t),
            (e = t.pendingProps),
            (o = r._init),
            (r = o(r._payload)),
            (t.type = r),
            (o = t.tag = T9(r)),
            (e = q0(r, e)),
            o)
          ) {
            case 0:
              t = sl(null, t, r, e, n);
              break e;
            case 1:
              t = ms(null, t, r, e, n);
              break e;
            case 11:
              t = ds(null, t, r, e, n);
              break e;
            case 14:
              t = cs(null, t, r, q0(r.type, e), n);
              break e;
          }
          throw Error(d(306, r, ""));
        }
        return t;
      case 0:
        return (
          (r = t.type),
          (o = t.pendingProps),
          (o = t.elementType === r ? o : q0(r, o)),
          sl(e, t, r, o, n)
        );
      case 1:
        return (
          (r = t.type),
          (o = t.pendingProps),
          (o = t.elementType === r ? o : q0(r, o)),
          ms(e, t, r, o, n)
        );
      case 3:
        e: {
          if ((gs(t), e === null)) throw Error(d(387));
          ((r = t.pendingProps),
            (s = t.memoizedState),
            (o = s.element),
            Di(e, t),
            s7(t, r, null, n));
          var u = t.memoizedState;
          if (((r = u.element), s.isDehydrated))
            if (
              ((s = {
                element: r,
                isDehydrated: !1,
                cache: u.cache,
                pendingSuspenseBoundaries: u.pendingSuspenseBoundaries,
                transitions: u.transitions,
              }),
              (t.updateQueue.baseState = s),
              (t.memoizedState = s),
              t.flags & 256)
            ) {
              ((o = xn(Error(d(423)), t)), (t = ys(e, t, r, n, o)));
              break e;
            } else if (r !== o) {
              ((o = xn(Error(d(424)), t)), (t = ys(e, t, r, n, o)));
              break e;
            } else
              for (
                L0 = Tt(t.stateNode.containerInfo.firstChild),
                  D0 = t,
                  Ve = !0,
                  G0 = null,
                  n = Pi(t, null, r, n),
                  t.child = n;
                n;
              )
                ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
          else {
            if ((hn(), r === o)) {
              t = ft(e, t, n);
              break e;
            }
            x0(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return (
          Ai(t),
          e === null && Br(t),
          (r = t.type),
          (o = t.pendingProps),
          (s = e !== null ? e.memoizedProps : null),
          (u = o.children),
          Rr(r, o) ? (u = null) : s !== null && Rr(r, s) && (t.flags |= 32),
          hs(e, t),
          x0(e, t, u, n),
          t.child
        );
      case 6:
        return (e === null && Br(t), null);
      case 13:
        return Ss(e, t, n);
      case 4:
        return (
          Vr(t, t.stateNode.containerInfo),
          (r = t.pendingProps),
          e === null ? (t.child = mn(t, null, r, n)) : x0(e, t, r, n),
          t.child
        );
      case 11:
        return (
          (r = t.type),
          (o = t.pendingProps),
          (o = t.elementType === r ? o : q0(r, o)),
          ds(e, t, r, o, n)
        );
      case 7:
        return (x0(e, t, t.pendingProps, n), t.child);
      case 8:
        return (x0(e, t, t.pendingProps.children, n), t.child);
      case 12:
        return (x0(e, t, t.pendingProps.children, n), t.child);
      case 10:
        e: {
          if (
            ((r = t.type._context),
            (o = t.pendingProps),
            (s = t.memoizedProps),
            (u = o.value),
            Ue(l7, r._currentValue),
            (r._currentValue = u),
            s !== null)
          )
            if (K0(s.value, u)) {
              if (s.children === o.children && !k0.current) {
                t = ft(e, t, n);
                break e;
              }
            } else
              for (s = t.child, s !== null && (s.return = t); s !== null;) {
                var y = s.dependencies;
                if (y !== null) {
                  u = s.child;
                  for (var x = y.firstContext; x !== null;) {
                    if (x.context === r) {
                      if (s.tag === 1) {
                        ((x = ct(-1, n & -n)), (x.tag = 2));
                        var C = s.updateQueue;
                        if (C !== null) {
                          C = C.shared;
                          var I = C.pending;
                          (I === null
                            ? (x.next = x)
                            : ((x.next = I.next), (I.next = x)),
                            (C.pending = x));
                        }
                      }
                      ((s.lanes |= n),
                        (x = s.alternate),
                        x !== null && (x.lanes |= n),
                        Wr(s.return, n, t),
                        (y.lanes |= n));
                      break;
                    }
                    x = x.next;
                  }
                } else if (s.tag === 10) u = s.type === t.type ? null : s.child;
                else if (s.tag === 18) {
                  if (((u = s.return), u === null)) throw Error(d(341));
                  ((u.lanes |= n),
                    (y = u.alternate),
                    y !== null && (y.lanes |= n),
                    Wr(u, n, t),
                    (u = s.sibling));
                } else u = s.child;
                if (u !== null) u.return = s;
                else
                  for (u = s; u !== null;) {
                    if (u === t) {
                      u = null;
                      break;
                    }
                    if (((s = u.sibling), s !== null)) {
                      ((s.return = u.return), (u = s));
                      break;
                    }
                    u = u.return;
                  }
                s = u;
              }
          (x0(e, t, o.children, n), (t = t.child));
        }
        return t;
      case 9:
        return (
          (o = t.type),
          (r = t.pendingProps.children),
          yn(t, n),
          (o = _0(o)),
          (r = r(o)),
          (t.flags |= 1),
          x0(e, t, r, n),
          t.child
        );
      case 14:
        return (
          (r = t.type),
          (o = q0(r, t.pendingProps)),
          (o = q0(r.type, o)),
          cs(e, t, r, o, n)
        );
      case 15:
        return fs(e, t, t.type, t.pendingProps, n);
      case 17:
        return (
          (r = t.type),
          (o = t.pendingProps),
          (o = t.elementType === r ? o : q0(r, o)),
          g7(e, t),
          (t.tag = 1),
          T0(r) ? ((e = !0), J1(t)) : (e = !1),
          yn(t, n),
          rs(t, r, o),
          ll(t, r, o, n),
          al(null, t, r, !0, e, n)
        );
      case 19:
        return vs(e, t, n);
      case 22:
        return ps(e, t, n);
    }
    throw Error(d(156, t.tag));
  };
  function $s(e, t) {
    return To(e, t);
  }
  function k9(e, t, n, r) {
    ((this.tag = e),
      (this.key = n),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = r),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function W0(e, t, n, r) {
    return new k9(e, t, n, r);
  }
  function Rl(e) {
    return ((e = e.prototype), !(!e || !e.isReactComponent));
  }
  function T9(e) {
    if (typeof e == "function") return Rl(e) ? 1 : 0;
    if (e != null) {
      if (((e = e.$$typeof), e === K)) return 11;
      if (e === ve) return 14;
    }
    return 2;
  }
  function At(e, t) {
    var n = e.alternate;
    return (
      n === null
        ? ((n = W0(e.tag, t, e.key, e.mode)),
          (n.elementType = e.elementType),
          (n.type = e.type),
          (n.stateNode = e.stateNode),
          (n.alternate = e),
          (e.alternate = n))
        : ((n.pendingProps = t),
          (n.type = e.type),
          (n.flags = 0),
          (n.subtreeFlags = 0),
          (n.deletions = null)),
      (n.flags = e.flags & 14680064),
      (n.childLanes = e.childLanes),
      (n.lanes = e.lanes),
      (n.child = e.child),
      (n.memoizedProps = e.memoizedProps),
      (n.memoizedState = e.memoizedState),
      (n.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (n.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (n.sibling = e.sibling),
      (n.index = e.index),
      (n.ref = e.ref),
      n
    );
  }
  function N7(e, t, n, r, o, s) {
    var u = 2;
    if (((r = e), typeof e == "function")) Rl(e) && (u = 1);
    else if (typeof e == "string") u = 5;
    else
      e: switch (e) {
        case Pe:
          return qt(n.children, o, s, t);
        case me:
          ((u = 8), (o |= 8));
          break;
        case Ne:
          return (
            (e = W0(12, n, t, o | 2)),
            (e.elementType = Ne),
            (e.lanes = s),
            e
          );
        case q:
          return ((e = W0(13, n, t, o)), (e.elementType = q), (e.lanes = s), e);
        case ne:
          return (
            (e = W0(19, n, t, o)),
            (e.elementType = ne),
            (e.lanes = s),
            e
          );
        case de:
          return R7(n, o, s, t);
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case Me:
                u = 10;
                break e;
              case Ie:
                u = 9;
                break e;
              case K:
                u = 11;
                break e;
              case ve:
                u = 14;
                break e;
              case ye:
                ((u = 16), (r = null));
                break e;
            }
          throw Error(d(130, e == null ? e : typeof e, ""));
      }
    return (
      (t = W0(u, n, t, o)),
      (t.elementType = e),
      (t.type = r),
      (t.lanes = s),
      t
    );
  }
  function qt(e, t, n, r) {
    return ((e = W0(7, e, r, t)), (e.lanes = n), e);
  }
  function R7(e, t, n, r) {
    return (
      (e = W0(22, e, r, t)),
      (e.elementType = de),
      (e.lanes = n),
      (e.stateNode = { isHidden: !1 }),
      e
    );
  }
  function Pl(e, t, n) {
    return ((e = W0(6, e, null, t)), (e.lanes = n), e);
  }
  function jl(e, t, n) {
    return (
      (t = W0(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = n),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  function C9(e, t, n, r, o) {
    ((this.tag = t),
      (this.containerInfo = e),
      (this.finishedWork =
        this.pingCache =
        this.current =
        this.pendingChildren =
          null),
      (this.timeoutHandle = -1),
      (this.callbackNode = this.pendingContext = this.context = null),
      (this.callbackPriority = 0),
      (this.eventTimes = rr(0)),
      (this.expirationTimes = rr(-1)),
      (this.entangledLanes =
        this.finishedLanes =
        this.mutableReadLanes =
        this.expiredLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = rr(0)),
      (this.identifierPrefix = r),
      (this.onRecoverableError = o),
      (this.mutableSourceEagerHydrationData = null));
  }
  function Dl(e, t, n, r, o, s, u, y, x) {
    return (
      (e = new C9(e, t, n, y, x)),
      t === 1 ? ((t = 1), s === !0 && (t |= 8)) : (t = 0),
      (s = W0(3, null, null, t)),
      (e.current = s),
      (s.stateNode = e),
      (s.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null,
      }),
      $r(s),
      e
    );
  }
  function b9(e, t, n) {
    var r =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: he,
      key: r == null ? null : "" + r,
      children: e,
      containerInfo: t,
      implementation: n,
    };
  }
  function Vs(e) {
    if (!e) return bt;
    e = e._reactInternals;
    e: {
      if (Ft(e) !== e || e.tag !== 1) throw Error(d(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (T0(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(d(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (T0(n)) return xi(e, n, t);
    }
    return t;
  }
  function Ks(e, t, n, r, o, s, u, y, x) {
    return (
      (e = Dl(n, r, !0, e, o, s, u, y, x)),
      (e.context = Vs(null)),
      (n = e.current),
      (r = v0()),
      (o = Lt(n)),
      (s = ct(r, o)),
      (s.callback = t ?? null),
      Rt(n, s, o),
      (e.current.lanes = o),
      Fn(e, o, r),
      E0(e, r),
      e
    );
  }
  function P7(e, t, n, r) {
    var o = t.current,
      s = v0(),
      u = Lt(o);
    return (
      (n = Vs(n)),
      t.context === null ? (t.context = n) : (t.pendingContext = n),
      (t = ct(s, u)),
      (t.payload = { element: e }),
      (r = r === void 0 ? null : r),
      r !== null && (t.callback = r),
      (e = Rt(o, t, u)),
      e !== null && (X0(e, o, u, s), i7(e, o, u)),
      u
    );
  }
  function j7(e) {
    if (((e = e.current), !e.child)) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Gs(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Ll(e, t) {
    (Gs(e, t), (e = e.alternate) && Gs(e, t));
  }
  function E9() {
    return null;
  }
  var qs =
    typeof reportError == "function"
      ? reportError
      : function (e) {
          console.error(e);
        };
  function Ol(e) {
    this._internalRoot = e;
  }
  ((D7.prototype.render = Ol.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(d(409));
      P7(e, t, null, null);
    }),
    (D7.prototype.unmount = Ol.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          (Vt(function () {
            P7(null, e, null, null);
          }),
            (t[it] = null));
        }
      }));
  function D7(e) {
    this._internalRoot = e;
  }
  D7.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = Do();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < vt.length && t !== 0 && t < vt[n].priority; n++);
      (vt.splice(n, 0, e), n === 0 && Ao(e));
    }
  };
  function Al(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function L7(e) {
    return !(
      !e ||
      (e.nodeType !== 1 &&
        e.nodeType !== 9 &&
        e.nodeType !== 11 &&
        (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
    );
  }
  function Ys() {}
  function N9(e, t, n, r, o) {
    if (o) {
      if (typeof r == "function") {
        var s = r;
        r = function () {
          var C = j7(u);
          s.call(C);
        };
      }
      var u = Ks(t, r, e, 0, null, !1, !1, "", Ys);
      return (
        (e._reactRootContainer = u),
        (e[it] = u.current),
        Qn(e.nodeType === 8 ? e.parentNode : e),
        Vt(),
        u
      );
    }
    for (; (o = e.lastChild);) e.removeChild(o);
    if (typeof r == "function") {
      var y = r;
      r = function () {
        var C = j7(x);
        y.call(C);
      };
    }
    var x = Dl(e, 0, !1, null, null, !1, !1, "", Ys);
    return (
      (e._reactRootContainer = x),
      (e[it] = x.current),
      Qn(e.nodeType === 8 ? e.parentNode : e),
      Vt(function () {
        P7(t, x, n, r);
      }),
      x
    );
  }
  function O7(e, t, n, r, o) {
    var s = n._reactRootContainer;
    if (s) {
      var u = s;
      if (typeof o == "function") {
        var y = o;
        o = function () {
          var x = j7(u);
          y.call(x);
        };
      }
      P7(t, u, e, o);
    } else u = N9(n, t, e, o, r);
    return j7(u);
  }
  ((Po = function (e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Mn(t.pendingLanes);
          n !== 0 &&
            (lr(t, n | 1),
            E0(t, Xe()),
            (De & 6) === 0 && ((kn = Xe() + 500), Et()));
        }
        break;
      case 13:
        (Vt(function () {
          var r = dt(e, 1);
          if (r !== null) {
            var o = v0();
            X0(r, e, 1, o);
          }
        }),
          Ll(e, 1));
    }
  }),
    (or = function (e) {
      if (e.tag === 13) {
        var t = dt(e, 134217728);
        if (t !== null) {
          var n = v0();
          X0(t, e, 134217728, n);
        }
        Ll(e, 134217728);
      }
    }),
    (jo = function (e) {
      if (e.tag === 13) {
        var t = Lt(e),
          n = dt(e, t);
        if (n !== null) {
          var r = v0();
          X0(n, e, t, r);
        }
        Ll(e, t);
      }
    }),
    (Do = function () {
      return Fe;
    }),
    (Lo = function (e, t) {
      var n = Fe;
      try {
        return ((Fe = e), t());
      } finally {
        Fe = n;
      }
    }),
    (X7 = function (e, t, n) {
      switch (t) {
        case "input":
          if ((w0(e, n), (t = n.name), n.type === "radio" && t != null)) {
            for (n = e; n.parentNode;) n = n.parentNode;
            for (
              n = n.querySelectorAll(
                "input[name=" + JSON.stringify("" + t) + '][type="radio"]',
              ),
                t = 0;
              t < n.length;
              t++
            ) {
              var r = n[t];
              if (r !== e && r.form === e.form) {
                var o = Q1(r);
                if (!o) throw Error(d(90));
                (a0(r), w0(r, o));
              }
            }
          }
          break;
        case "textarea":
          io(e, n);
          break;
        case "select":
          ((t = n.value), t != null && Jt(e, !!n.multiple, t, !1));
      }
    }),
    (go = bl),
    (yo = Vt));
  var R9 = { usingClientEntryPoint: !1, Events: [Zn, un, Q1, ho, mo, bl] },
    p1 = {
      findFiberByHostInstance: Bt,
      bundleType: 0,
      version: "18.3.1",
      rendererPackageName: "react-dom",
    },
    P9 = {
      bundleType: p1.bundleType,
      version: p1.version,
      rendererPackageName: p1.rendererPackageName,
      rendererConfig: p1.rendererConfig,
      overrideHookState: null,
      overrideHookStateDeletePath: null,
      overrideHookStateRenamePath: null,
      overrideProps: null,
      overridePropsDeletePath: null,
      overridePropsRenamePath: null,
      setErrorHandler: null,
      setSuspenseHandler: null,
      scheduleUpdate: null,
      currentDispatcherRef: M.ReactCurrentDispatcher,
      findHostInstanceByFiber: function (e) {
        return ((e = wo(e)), e === null ? null : e.stateNode);
      },
      findFiberByHostInstance: p1.findFiberByHostInstance || E9,
      findHostInstancesForRefresh: null,
      scheduleRefresh: null,
      scheduleRoot: null,
      setRefreshHandler: null,
      getCurrentFiber: null,
      reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
    };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var A7 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!A7.isDisabled && A7.supportsFiber)
      try {
        ((D1 = A7.inject(P9)), (Z0 = A7));
      } catch {}
  }
  return (
    (N0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = R9),
    (N0.createPortal = function (e, t) {
      var n =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!Al(t)) throw Error(d(200));
      return b9(e, t, null, n);
    }),
    (N0.createRoot = function (e, t) {
      if (!Al(e)) throw Error(d(299));
      var n = !1,
        r = "",
        o = qs;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (n = !0),
          t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
          t.onRecoverableError !== void 0 && (o = t.onRecoverableError)),
        (t = Dl(e, 1, !1, null, null, n, !1, r, o)),
        (e[it] = t.current),
        Qn(e.nodeType === 8 ? e.parentNode : e),
        new Ol(t)
      );
    }),
    (N0.findDOMNode = function (e) {
      if (e == null) return null;
      if (e.nodeType === 1) return e;
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == "function"
          ? Error(d(188))
          : ((e = Object.keys(e).join(",")), Error(d(268, e)));
      return ((e = wo(t)), (e = e === null ? null : e.stateNode), e);
    }),
    (N0.flushSync = function (e) {
      return Vt(e);
    }),
    (N0.hydrate = function (e, t, n) {
      if (!L7(t)) throw Error(d(200));
      return O7(null, e, t, !0, n);
    }),
    (N0.hydrateRoot = function (e, t, n) {
      if (!Al(e)) throw Error(d(405));
      var r = (n != null && n.hydratedSources) || null,
        o = !1,
        s = "",
        u = qs;
      if (
        (n != null &&
          (n.unstable_strictMode === !0 && (o = !0),
          n.identifierPrefix !== void 0 && (s = n.identifierPrefix),
          n.onRecoverableError !== void 0 && (u = n.onRecoverableError)),
        (t = Ks(t, null, e, 1, n ?? null, o, !1, s, u)),
        (e[it] = t.current),
        Qn(e),
        r)
      )
        for (e = 0; e < r.length; e++)
          ((n = r[e]),
            (o = n._getVersion),
            (o = o(n._source)),
            t.mutableSourceEagerHydrationData == null
              ? (t.mutableSourceEagerHydrationData = [n, o])
              : t.mutableSourceEagerHydrationData.push(n, o));
      return new D7(t);
    }),
    (N0.render = function (e, t, n) {
      if (!L7(t)) throw Error(d(200));
      return O7(null, e, t, !1, n);
    }),
    (N0.unmountComponentAtNode = function (e) {
      if (!L7(e)) throw Error(d(40));
      return e._reactRootContainer
        ? (Vt(function () {
            O7(null, null, e, !1, function () {
              ((e._reactRootContainer = null), (e[it] = null));
            });
          }),
          !0)
        : !1;
    }),
    (N0.unstable_batchedUpdates = bl),
    (N0.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
      if (!L7(n)) throw Error(d(200));
      if (e == null || e._reactInternals === void 0) throw Error(d(38));
      return O7(e, t, n, !1, r);
    }),
    (N0.version = "18.3.1-next-f1338f8080-20240426"),
    N0
  );
}
var ra;
function B9() {
  if (ra) return Bl.exports;
  ra = 1;
  function l() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (a) {
        console.error(a);
      }
  }
  return (l(), (Bl.exports = F9()), Bl.exports);
}
var la;
function I9() {
  if (la) return M7;
  la = 1;
  var l = B9();
  return ((M7.createRoot = l.createRoot), (M7.hydrateRoot = l.hydrateRoot), M7);
}
var _9 = I9();
const U9 = [
    [1797708600, 46998.9, 47087.9, 46966.5, 47016.2, 24.23],
    [1797709500, 47014.6, 47019.5, 46865, 46889.4, 17.11],
    [1797710400, 46889.4, 46924.8, 46800.1, 46888.3, 22.84],
    [1797711300, 46888.3, 46990.4, 46840.1, 46956.8, 9.21],
    [1797712200, 46955.4, 47035.1, 46955.3, 47008.9, 7.18],
    [1797713100, 47010.9, 47032.2, 46950, 46954.3, 4.13],
    [1797714e3, 46954.3, 47281.7, 46931.9, 47164.4, 91.83],
    [1797714900, 47164.5, 47260.3, 47143.2, 47155.1, 23.16],
    [1797715800, 47155.2, 47212.7, 47142, 47191.8, 8.14],
    [1797716700, 47191.7, 47278.2, 47171, 47171.1, 32.61],
    [1797717600, 47171.1, 47182.5, 46974, 47031.5, 58.31],
    [1797718500, 47031.5, 47146.9, 47027.4, 47108.7, 10.74],
    [1797719400, 47108.8, 47180.2, 47037.9, 47179.6, 18.27],
    [1797720300, 47184.2, 47222.3, 47103.7, 47131.9, 30.83],
    [1797721200, 47129.8, 47172.7, 47067.9, 47083.8, 17.75],
    [1797722100, 47083.8, 47145.6, 47020.2, 47078.7, 16.73],
    [1797723e3, 47080, 47116.9, 47054.1, 47088.4, 5.71],
    [1797723900, 47088.4, 47088.4, 47035.6, 47040.6, 5.85],
    [1797724800, 47040.6, 47040.6, 46765.9, 46896.2, 72.66],
    [1797725700, 46895.8, 46897.6, 46828.6, 46870.5, 5.98],
    [1797726600, 46870.5, 46983.9, 46858.5, 46966.7, 9.16],
    [1797727500, 46966.6, 46999.2, 46883.3, 46939.6, 4.5],
    [1797728400, 46939.6, 47015.5, 46915.1, 47006.7, 3.67],
    [1797729300, 47006.8, 47006.8, 46900, 46918.3, 9.1],
    [1797730200, 46918.4, 47042.7, 46906.8, 46914.5, 3.68],
    [1797731100, 46914.5, 47023.9, 46872.5, 46974.1, 8.05],
    [1797732e3, 46974.1, 46974.1, 46732, 46778.3, 16.85],
    [1797732900, 46773.6, 46779.2, 46642.2, 46673.3, 32.79],
    [1797733800, 46676.7, 46733, 46614.6, 46690.1, 16.05],
    [1797734700, 46690.1, 46693.5, 46558.6, 46628.9, 7.94],
    [1797735600, 46628.9, 46631.6, 46118, 46316.3, 144.01],
    [1797736500, 46321.7, 46388.1, 46255.6, 46387.5, 24.11],
    [1797737400, 46388.2, 46481.3, 46368.2, 46368.2, 21.2],
    [1797738300, 46367, 46479.1, 46328.4, 46472.6, 3.12],
    [1797739200, 46472.6, 46472.9, 46376.2, 46409.1, 6.14],
    [1797740100, 46411, 46491.8, 46356.1, 46390.5, 9.91],
    [1797741e3, 46389.9, 46432.3, 46351.4, 46367.7, 3.58],
    [1797741900, 46367.6, 46483.4, 46335.5, 46359.3, 18.24],
    [1797742800, 46359.3, 46426.3, 46298.3, 46380.1, 31.93],
    [1797743700, 46380.3, 46394.6, 46252.4, 46304.3, 27.54],
    [1797744600, 46304.4, 46393.8, 46252.4, 46378.5, 18.06],
    [1797745500, 46378.5, 46458.6, 46348.5, 46430.4, 18.17],
    [1797746400, 46430.4, 46648.1, 46430.4, 46613.6, 23.85],
    [1797747300, 46613.4, 46653.7, 46549, 46619.2, 9.04],
    [1797748200, 46618.6, 46645.9, 46562.9, 46580, 10.19],
    [1797749100, 46579.9, 46595.5, 46484.2, 46492.6, 8.71],
    [179775e4, 46492.7, 46496.7, 46376.3, 46431, 11.82],
    [1797750900, 46430.9, 46451.4, 46395.1, 46406.6, 11.32],
    [1797751800, 46406.3, 46537.9, 46406.3, 46528.6, 11.9],
    [1797752700, 46528.6, 46592.2, 46514.6, 46524, 9.64],
    [1797753600, 46524.1, 46629.9, 46483.3, 46627.7, 13.54],
    [1797754500, 46627.9, 46629, 46459.2, 46563, 9.22],
    [1797755400, 46563, 46621, 46523.6, 46523.6, 9.98],
    [1797756300, 46523.6, 46563.7, 46505, 46550.6, 5.84],
    [1797757200, 46550.6, 46601.5, 46305.9, 46394.3, 32.98],
    [1797758100, 46394.3, 46512.9, 46347.9, 46468.1, 14.61],
    [1797759e3, 46468.1, 46603.4, 46461.9, 46523.4, 43.08],
    [1797759900, 46523.6, 46523.6, 46427.1, 46439.9, 6.37],
    [1797760800, 46440, 46449, 46344, 46368.3, 21.03],
    [1797761700, 46368.3, 46371.6, 46218.3, 46341, 22.53],
    [1797762600, 46340.9, 46395.2, 46298.3, 46364, 7.35],
    [1797763500, 46364, 46376.8, 46313, 46354, 3.69],
    [1797764400, 46354.1, 46407.4, 46316.7, 46390.9, 5.34],
    [1797765300, 46390.9, 46509.8, 46359.1, 46457.5, 14.14],
    [1797766200, 46458.7, 46519.5, 46454.1, 46508.6, 5.94],
    [1797767100, 46509.7, 46519.5, 46467, 46468.4, 16.05],
    [1797768e3, 46468.4, 46509, 46383.6, 46408.7, 24.62],
    [1797768900, 46408.6, 46558.5, 46401.2, 46519.5, 19.51],
    [1797769800, 46523.4, 46558.6, 46449.8, 46472.5, 8.07],
    [1797770700, 46477, 46513, 46446, 46466.9, 11.38],
    [1797771600, 46466.9, 47445, 46462.1, 47067.1, 153.9],
    [1797772500, 47067, 47272.8, 46968.5, 47215.5, 140.69],
    [1797773400, 47235, 47336, 47101.7, 47146, 40.82],
    [1797774300, 47141.1, 47225.9, 47047.2, 47047.3, 74.15],
    [1797775200, 47047.3, 47047.3, 45900, 46486.1, 289.78],
    [1797776100, 46486.1, 46576.1, 46410.9, 46424.2, 60.99],
    [1797777e3, 46424.2, 46424.2, 46128.9, 46262.1, 92.5],
    [1797777900, 46264.2, 46312.2, 45943.3, 46140.1, 76.36],
    [1797778800, 46140, 46276.4, 46089.8, 46211.9, 43.37],
    [1797779700, 46212.3, 46401.9, 46202.6, 46311.3, 16.44],
    [1797780600, 46308.1, 46413.6, 46262.6, 46305.1, 35.6],
    [1797781500, 46305.1, 46413.6, 46305, 46339.6, 17.19],
    [1797782400, 46339.6, 46528.3, 46292.5, 46520.3, 52.24],
    [1797783300, 46520.2, 46569.9, 46405.2, 46476.5, 35.95],
    [1797784200, 46476.5, 46557.9, 46396.1, 46529.4, 9.2],
    [1797785100, 46529.8, 46832.6, 46489, 46724.1, 47.45],
    [1797786e3, 46718.7, 46848.7, 46707.5, 46795.4, 40.68],
    [1797786900, 46795.5, 46814.7, 46685.8, 46785.9, 49.6],
    [1797787800, 46781.2, 46835.8, 46701.9, 46770.5, 15.9],
    [1797788700, 46770.5, 46790.2, 46619.7, 46680, 40.09],
    [1797789600, 46680, 46764.8, 46638.1, 46756.1, 43.85],
    [1797790500, 46756.1, 46763.6, 46693.8, 46708.6, 11.78],
    [1797791400, 46708.7, 46756.7, 46681.9, 46724.4, 19.48],
    [1797792300, 46724.5, 46953.7, 46724.5, 46833.4, 47.4],
    [1797793200, 46833.4, 46859.6, 46786.1, 46833.9, 7.11],
    [1797794100, 46834.4, 46914, 46790.4, 46851.2, 29.4],
  ],
  z9 = [
    [1797708600, 59.9, 59.99, 59.81, 59.88, 1401.5],
    [1797709500, 59.89, 59.92, 59.71, 59.85, 701.85],
    [1797710400, 59.84, 59.86, 59.61, 59.68, 3326.19],
    [1797711300, 59.68, 59.83, 59.56, 59.79, 2676.78],
    [1797712200, 59.79, 59.91, 59.79, 59.9, 663.57],
    [1797713100, 59.9, 59.96, 59.84, 59.86, 1886.53],
    [1797714e3, 59.86, 60.34, 59.81, 60.17, 8375.33],
    [1797714900, 60.17, 60.29, 60.12, 60.13, 1169.79],
    [1797715800, 60.14, 60.31, 60.13, 60.3, 1487.79],
    [1797716700, 60.29, 60.46, 60.29, 60.37, 1498.01],
    [1797717600, 60.38, 60.45, 60.05, 60.06, 1508.42],
    [1797718500, 60.06, 60.18, 60.06, 60.16, 1088.18],
    [1797719400, 60.16, 60.28, 60.11, 60.23, 1170.04],
    [1797720300, 60.23, 60.26, 60.12, 60.19, 898.85],
    [1797721200, 60.15, 60.29, 60.14, 60.19, 2292.82],
    [1797722100, 60.21, 60.34, 60.12, 60.29, 3744.88],
    [1797723e3, 60.3, 60.42, 60.23, 60.42, 1702.21],
    [1797723900, 60.42, 60.42, 60.23, 60.25, 699.43],
    [1797724800, 60.26, 60.26, 59.92, 60, 2061.15],
    [1797725700, 60, 60.08, 59.95, 60.08, 936.26],
    [1797726600, 60.08, 60.22, 60.02, 60.2, 1192.22],
    [1797727500, 60.19, 60.27, 60.09, 60.15, 452.94],
    [1797728400, 60.15, 60.27, 60.13, 60.26, 1140.78],
    [1797729300, 60.24, 60.24, 59.96, 60.01, 577.14],
    [1797730200, 59.98, 60.14, 59.95, 59.95, 730.13],
    [1797731100, 59.93, 60.1, 59.9, 60.01, 1689.53],
    [1797732e3, 60.02, 60.02, 59.74, 59.81, 1142.52],
    [1797732900, 59.81, 59.81, 59.56, 59.58, 1418.1],
    [1797733800, 59.58, 59.63, 59.4, 59.62, 1923.01],
    [1797734700, 59.62, 59.62, 59.46, 59.49, 1549.12],
    [1797735600, 59.5, 59.5, 58.85, 59.09, 16446.51],
    [1797736500, 59.08, 59.21, 58.98, 59.17, 928.61],
    [1797737400, 59.18, 59.3, 59.16, 59.26, 1100.1],
    [1797738300, 59.24, 59.45, 59.24, 59.43, 1080.97],
    [1797739200, 59.43, 59.44, 59.3, 59.33, 1079.68],
    [1797740100, 59.33, 59.39, 59.24, 59.24, 1947.98],
    [1797741e3, 59.24, 59.36, 59.24, 59.3, 964.99],
    [1797741900, 59.31, 59.41, 59.23, 59.25, 404.64],
    [1797742800, 59.25, 59.42, 59.18, 59.27, 3059.37],
    [1797743700, 59.28, 59.3, 59.04, 59.16, 4186.39],
    [1797744600, 59.15, 59.25, 59.06, 59.22, 1446.58],
    [1797745500, 59.2, 59.35, 59.18, 59.28, 547.63],
    [1797746400, 59.29, 59.55, 59.29, 59.53, 1040.06],
    [1797747300, 59.52, 59.53, 59.39, 59.49, 1352.84],
    [1797748200, 59.48, 59.57, 59.44, 59.51, 1368.01],
    [1797749100, 59.49, 59.56, 59.41, 59.47, 1075.37],
    [179775e4, 59.48, 59.48, 59.34, 59.42, 2426.24],
    [1797750900, 59.44, 59.55, 59.38, 59.53, 3463.68],
    [1797751800, 59.53, 59.72, 59.49, 59.63, 748.82],
    [1797752700, 59.64, 59.79, 59.63, 59.67, 803.23],
    [1797753600, 59.66, 59.79, 59.63, 59.79, 808.39],
    [1797754500, 59.77, 59.78, 59.51, 59.67, 437.16],
    [1797755400, 59.67, 59.75, 59.65, 59.68, 955.54],
    [1797756300, 59.69, 59.73, 59.6, 59.7, 892.92],
    [1797757200, 59.71, 59.82, 59.49, 59.55, 3719.19],
    [1797758100, 59.55, 59.74, 59.49, 59.68, 1065.05],
    [1797759e3, 59.67, 59.92, 59.66, 59.76, 2394.22],
    [1797759900, 59.73, 59.75, 59.6, 59.61, 1279.9],
    [1797760800, 59.59, 59.71, 59.56, 59.66, 3096.1],
    [1797761700, 59.66, 59.68, 59.54, 59.68, 1084.93],
    [1797762600, 59.67, 59.79, 59.67, 59.79, 1689.68],
    [1797763500, 59.77, 59.81, 59.58, 59.59, 1738.57],
    [1797764400, 59.57, 59.73, 59.52, 59.73, 514.6],
    [1797765300, 59.73, 59.9, 59.71, 59.75, 4899.35],
    [1797766200, 59.75, 59.87, 59.74, 59.86, 851],
    [1797767100, 59.87, 59.88, 59.79, 59.84, 667.73],
    [1797768e3, 59.85, 60.1, 59.77, 59.82, 5889.28],
    [1797768900, 59.8, 60.01, 59.76, 59.92, 441.13],
    [1797769800, 59.96, 60.03, 59.88, 59.94, 758.34],
    [1797770700, 59.94, 59.99, 59.88, 59.99, 1254.08],
    [1797771600, 59.99, 61.28, 59.97, 60.88, 10205.87],
    [1797772500, 60.85, 61.39, 60.72, 61.21, 10556.25],
    [1797773400, 61.21, 61.52, 60.95, 61.02, 9579.78],
    [1797774300, 61, 61.46, 60.95, 61.29, 4056.84],
    [1797775200, 61.26, 61.27, 59.43, 60.33, 16065.2],
    [1797776100, 60.31, 60.51, 60.25, 60.35, 2144.69],
    [1797777e3, 60.34, 60.35, 59.9, 60.07, 3974.1],
    [1797777900, 60.08, 60.19, 59.56, 59.95, 4296.39],
    [1797778800, 59.95, 60.17, 59.83, 59.97, 861.46],
    [1797779700, 59.95, 60.18, 59.89, 59.91, 1737.57],
    [1797780600, 59.91, 60.13, 59.73, 59.74, 2675.54],
    [1797781500, 59.74, 60.07, 59.72, 59.95, 1236.69],
    [1797782400, 59.95, 60.06, 59.78, 59.88, 1461.97],
    [1797783300, 59.88, 60.01, 59.72, 59.87, 695.86],
    [1797784200, 59.87, 59.94, 59.72, 59.93, 1430.66],
    [1797785100, 59.94, 60.09, 59.75, 60.06, 2493.79],
    [1797786e3, 60.05, 60.28, 60.04, 60.26, 1043.61],
    [1797786900, 60.24, 60.4, 60.08, 60.37, 1541.68],
    [1797787800, 60.38, 60.39, 60.19, 60.38, 639.1],
    [1797788700, 60.38, 60.47, 60.04, 60.11, 989.42],
    [1797789600, 60.1, 60.1, 59.89, 59.99, 453.27],
    [1797790500, 59.99, 60.06, 59.95, 59.97, 614.08],
    [1797791400, 59.99, 60.02, 59.83, 60.01, 714.25],
    [1797792300, 60.03, 60.4, 60, 60.4, 1267.12],
    [1797793200, 60.39, 60.46, 60.25, 60.28, 1540.35],
    [1797794100, 60.27, 60.46, 60.25, 60.31, 779.97],
  ],
  c0 = {
    "BTC/USD": {
      key: "BTC/USD",
      short: "BTC",
      last: 46805.8,
      bid: 46805.8,
      ask: 46805.9,
      open: 47040.6,
      low24: 45900,
      high24: 47445,
      vwap24: 46670.04,
      change24: -0.285,
      change1h: 0.208,
      fundingAnn: 13.678,
      fundingPredAnn: 15.431,
      oiUsd: 121984837,
      basisBps: 1.72,
      bookImbalance: 0.5739,
      takerRatio60: 1.509,
      rsi1h: 54.42,
      bias: "bullish",
      regime: "ranging",
      decimals: 0,
      candles: U9,
    },
    "SOL/USD": {
      key: "SOL/USD",
      short: "SOL",
      last: 60.27,
      bid: 60.26,
      ask: 60.27,
      open: 60.26,
      low24: 58.85,
      high24: 61.52,
      vwap24: 60.02,
      change24: 0.785,
      change1h: 0.5,
      fundingAnn: -7.295,
      fundingPredAnn: 1.21,
      oiUsd: 20028527,
      basisBps: 2.69,
      bookImbalance: 0.0591,
      takerRatio60: 0.853,
      rsi1h: 57.53,
      bias: "bullish",
      regime: "trending_up",
      decimals: 2,
      candles: z9,
    },
  },
  Ul = "11:56 AM PT",
  $ = {
    updated: "11:59",
    equity: 10018.08,
    btcQty: 0.04330335,
    btcEntry: 46185.8,
    btcMark: 46834.3,
    btcTp: 47340.5,
    btcStop: 45411.61,
    btcUnreal: 28.08,
  },
  Ce = {
    status: "OK",
    activeEquity: 20016.99,
    activeNet: 16.99,
    dailyDd: 0,
    totalDdPeak: 0.0672,
    btcExposure: 2028.34,
    grossPct: 10.133,
  },
  H0 = { equity: 9998.65, net: -1.35, closed: 6, wins: 0, losses: 6 },
  Ea = { combinedEquity: 39924 },
  A0 = {
    total: 50,
    profitable: 8,
    promote: 4,
    watch: 5,
    reject: 15,
    w3Trades: 614,
    w3Fees: 981.88,
    w2Fees: 4024,
    avgDd: 6.93,
  },
  m1 = [
    {
      id: "S50",
      name: "SOL 4h Futures SuperTrend(10,3.0) Swing [W2]",
      arch: "momentum",
      pair: "SOL/USD",
      trades: 28,
      winRate: 39.29,
      net: 117.14,
      dd: 9.13,
      pf: 1.34,
      hold: "2d 8h",
      status: "PROMOTE_CANDIDATE",
    },
    {
      id: "S32",
      name: "SOL 1h Donchian(20/10) Turtle",
      arch: "breakout",
      pair: "SOL/USD",
      trades: 27,
      winRate: 40.74,
      net: 72.45,
      dd: 13.34,
      pf: 1.18,
      hold: "12h 38m",
      status: "WATCH",
    },
    {
      id: "S44",
      name: "BTC 1h Futures Limit-Maker BB(20,2.2) Reversion [W2]",
      arch: "mean_reversion",
      pair: "BTC/USD",
      trades: 35,
      winRate: 54.29,
      net: 46.04,
      dd: 5.06,
      pf: 1.27,
      hold: "5h 53m",
      status: "PROMOTE_CANDIDATE",
    },
    {
      id: "S33",
      name: "SOL 1h ATR(14) 1.6x Vol Breakout",
      arch: "breakout",
      pair: "SOL/USD",
      trades: 20,
      winRate: 50,
      net: 43.46,
      dd: 9.27,
      pf: 1.18,
      hold: "9h 30m",
      status: "PROMOTE_CANDIDATE",
    },
    {
      id: "S10",
      name: "BTC 1h MACD(12/26/9) Trend Rider",
      arch: "momentum",
      pair: "BTC/USD",
      trades: 24,
      winRate: 33.33,
      net: 32.47,
      dd: 6.4,
      pf: 1.22,
      hold: "7h 25m",
      status: "WATCH",
    },
    {
      id: "S23",
      name: "BTC 4h Futures Trend-Pullback Swing [W2]",
      arch: "momentum",
      pair: "BTC/USD",
      trades: 13,
      winRate: 38.46,
      net: 22.98,
      dd: 5.94,
      pf: 1.21,
      hold: "2d 0h",
      status: "WATCH",
    },
    {
      id: "S49",
      name: "SOL 15m Futures ATR-Anchored Grid",
      arch: "grid",
      pair: "SOL/USD",
      trades: 19,
      winRate: 100,
      net: 7.34,
      dd: 0.86,
      pf: 9.99,
      hold: "5h 6m",
      status: "PROMOTE_CANDIDATE",
    },
    {
      id: "S12",
      name: "BTC 4h ROC(12)+SMA(30) Swing",
      arch: "momentum",
      pair: "BTC/USD",
      trades: 25,
      winRate: 32,
      net: 3.46,
      dd: 8.7,
      pf: 1.02,
      hold: "15h 31m",
      status: "WATCH",
    },
    {
      id: "S01",
      name: "BTC 5m EMA(5/13) Fast Scalp",
      arch: "scalper",
      pair: "BTC/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S02",
      name: "BTC 5m RSI(7) Micro-Bounce",
      arch: "scalper",
      pair: "BTC/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S03",
      name: "BTC 5m VWAP(20) Deviation Fade",
      arch: "scalper",
      pair: "BTC/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S04",
      name: "BTC 15m Stoch(9,3) Cross Scalp",
      arch: "scalper",
      pair: "BTC/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S05",
      name: "BTC 15m BB(14,1.8) Squeeze Scalp",
      arch: "scalper",
      pair: "BTC/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S06",
      name: "SOL 5m EMA(5/13) Fast Scalp",
      arch: "scalper",
      pair: "SOL/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S07",
      name: "SOL 5m RSI(7) Micro-Bounce",
      arch: "scalper",
      pair: "SOL/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S08",
      name: "SOL 5m VWAP(20) Deviation Fade",
      arch: "scalper",
      pair: "SOL/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S09",
      name: "SOL 15m Stoch(9,3) Cross Scalp",
      arch: "scalper",
      pair: "SOL/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S18",
      name: "SOL 4h Futures Trend-Pullback Swing [W2]",
      arch: "momentum",
      pair: "SOL/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S19",
      name: "BTC 1h BB(20,2.0) Mean Reversion",
      arch: "mean_reversion",
      pair: "BTC/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S20",
      name: "BTC 1h RSI(14) 30/70 Reversion",
      arch: "mean_reversion",
      pair: "BTC/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S21",
      name: "BTC 1h Z-Score(24) +/-2.0 Fade",
      arch: "mean_reversion",
      pair: "BTC/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S22",
      name: "BTC 4h Keltner(20,2.0) Channel Fade",
      arch: "mean_reversion",
      pair: "BTC/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S24",
      name: "SOL 1h BB(20,2.1) Mean Reversion",
      arch: "mean_reversion",
      pair: "SOL/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S25",
      name: "SOL 1h RSI(14) 28/72 Reversion [W2 50% size]",
      arch: "mean_reversion",
      pair: "SOL/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S26",
      name: "SOL 1h Z-Score(24) +/-2.0 Fade",
      arch: "mean_reversion",
      pair: "SOL/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S36",
      name: "BTC Delta-Neutral Positive Carry",
      arch: "funding_carry",
      pair: "BTC/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S37",
      name: "BTC Adaptive 2-Way Perp Carry",
      arch: "funding_carry",
      pair: "BTC/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S38",
      name: "BTC Funding-Extreme Contrarian Perp",
      arch: "funding_carry",
      pair: "BTC/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S39",
      name: "SOL Delta-Neutral Positive Carry",
      arch: "funding_carry",
      pair: "SOL/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S40",
      name: "SOL High-Yield Funding Spike Carry",
      arch: "funding_carry",
      pair: "SOL/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S41",
      name: "SOL Adaptive 2-Way Perp Carry",
      arch: "funding_carry",
      pair: "SOL/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S42",
      name: "SOL Funding-Extreme Contrarian Perp",
      arch: "funding_carry",
      pair: "SOL/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S45",
      name: "BTC 15m Futures ATR-Anchored Grid",
      arch: "grid",
      pair: "BTC/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S48",
      name: "SOL 1h Futures Limit-Maker BB(20,2.2) Reversion [W2]",
      arch: "mean_reversion",
      pair: "SOL/USD",
      trades: 0,
      winRate: 0,
      net: 0,
      dd: 0,
      pf: 0,
      hold: "0m",
      status: "INSUFFICIENT_TRADES",
    },
    {
      id: "S31",
      name: "BTC 15m 16-Bar Vol-Confirmed BO",
      arch: "breakout",
      pair: "BTC/USD",
      trades: 33,
      winRate: 45.45,
      net: -0.19,
      dd: 3.77,
      pf: 1,
      hold: "2h 6m",
      status: "WATCH",
    },
    {
      id: "S35",
      name: "SOL 15m 16-Bar Vol-Confirmed BO",
      arch: "breakout",
      pair: "SOL/USD",
      trades: 25,
      winRate: 44,
      net: -20.43,
      dd: 7.52,
      pf: 0.88,
      hold: "2h 35m",
      status: "REJECT",
    },
    {
      id: "S16",
      name: "SOL 4h ROC(10)+SMA(25) Swing",
      arch: "momentum",
      pair: "SOL/USD",
      trades: 24,
      winRate: 37.5,
      net: -41.28,
      dd: 16.38,
      pf: 0.83,
      hold: "18h 50m",
      status: "REJECT",
    },
    {
      id: "S13",
      name: "BTC 15m SuperTrend(10,2.5)",
      arch: "momentum",
      pair: "BTC/USD",
      trades: 22,
      winRate: 27.27,
      net: -42.13,
      dd: 6.21,
      pf: 0.75,
      hold: "4h 35m",
      status: "REJECT",
    },
    {
      id: "S29",
      name: "BTC 1h ATR(14) 1.5x Vol Breakout",
      arch: "breakout",
      pair: "BTC/USD",
      trades: 25,
      winRate: 36,
      net: -91.68,
      dd: 11.23,
      pf: 0.69,
      hold: "4h 48m",
      status: "REJECT",
    },
    {
      id: "S28",
      name: "BTC 1h Donchian(20/10) Turtle",
      arch: "breakout",
      pair: "BTC/USD",
      trades: 29,
      winRate: 27.59,
      net: -95.5,
      dd: 18.41,
      pf: 0.77,
      hold: "10h 19m",
      status: "REJECT",
    },
    {
      id: "S46",
      name: "BTC 4h Futures SuperTrend(10,3.0) Swing [W2]",
      arch: "momentum",
      pair: "BTC/USD",
      trades: 18,
      winRate: 16.67,
      net: -97.16,
      dd: 9.72,
      pf: 0.43,
      hold: "3d 18h",
      status: "REJECT",
    },
    {
      id: "S14",
      name: "SOL 1h MACD(12/26/9) Trend Rider",
      arch: "momentum",
      pair: "SOL/USD",
      trades: 31,
      winRate: 29.03,
      net: -97.51,
      dd: 12.25,
      pf: 0.7,
      hold: "6h 15m",
      status: "REJECT",
    },
    {
      id: "S17",
      name: "SOL 15m SuperTrend(10,2.8)",
      arch: "momentum",
      pair: "SOL/USD",
      trades: 23,
      winRate: 26.09,
      net: -111.93,
      dd: 14.75,
      pf: 0.46,
      hold: "4h 22m",
      status: "REJECT",
    },
    {
      id: "S11",
      name: "BTC 1h Dual-EMA(20/50)+ADX(14)",
      arch: "momentum",
      pair: "BTC/USD",
      trades: 30,
      winRate: 26.67,
      net: -120.98,
      dd: 20.98,
      pf: 0.71,
      hold: "13h 26m",
      status: "REJECT",
    },
    {
      id: "S43",
      name: "BTC 4h Futures Donchian(20/10) Swing [W2]",
      arch: "breakout",
      pair: "BTC/USD",
      trades: 30,
      winRate: 23.33,
      net: -125.01,
      dd: 13.17,
      pf: 0.6,
      hold: "1d 14h",
      status: "REJECT",
    },
    {
      id: "S47",
      name: "SOL 4h Futures Donchian(20/10) Swing [W2]",
      arch: "breakout",
      pair: "SOL/USD",
      trades: 29,
      winRate: 24.14,
      net: -136.96,
      dd: 16.69,
      pf: 0.61,
      hold: "2d 0h",
      status: "REJECT",
    },
    {
      id: "S34",
      name: "SOL 4h Donchian(16/8) Swing",
      arch: "breakout",
      pair: "SOL/USD",
      trades: 27,
      winRate: 29.63,
      net: -259.1,
      dd: 32.9,
      pf: 0.51,
      hold: "2d 15h",
      status: "REJECT",
    },
    {
      id: "S15",
      name: "SOL 1h Dual-EMA(20/50)+ADX(14)",
      arch: "momentum",
      pair: "SOL/USD",
      trades: 21,
      winRate: 14.29,
      net: -302.56,
      dd: 31.18,
      pf: 0.23,
      hold: "18h 14m",
      status: "REJECT",
    },
    {
      id: "S27",
      name: "SOL 4h Keltner(20,2.2) Channel Fade",
      arch: "mean_reversion",
      pair: "SOL/USD",
      trades: 25,
      winRate: 32,
      net: -338.82,
      dd: 36.41,
      pf: 0.33,
      hold: "1d 4h",
      status: "REJECT",
    },
    {
      id: "S30",
      name: "BTC 4h Donchian(16/8) Swing",
      arch: "breakout",
      pair: "BTC/USD",
      trades: 31,
      winRate: 12.9,
      net: -364.79,
      dd: 36.48,
      pf: 0.36,
      hold: "1d 23h",
      status: "REJECT",
    },
  ],
  W9 = [
    {
      id: "S50",
      pair: "SOL/USD",
      baseNet: 116.79,
      baseDd: 9.16,
      x1Net: 217.28,
      x1Dd: 17.86,
      x1Ok: !1,
      x2Net: 350.27,
      x2Dd: 33.73,
      x2Ok: !1,
      x3Net: 374.38,
      x3Dd: 47.5,
      x3Liq: !1,
      x3Ok: !1,
    },
    {
      id: "S44",
      pair: "BTC/USD",
      baseNet: 45.76,
      baseDd: 5.09,
      x1Net: 88.56,
      x1Dd: 10.14,
      x1Ok: !1,
      x2Net: 163.42,
      x2Dd: 19.99,
      x2Ok: !1,
      x3Net: 221.11,
      x3Dd: 29.41,
      x3Liq: !1,
      x3Ok: !1,
    },
    {
      id: "S33",
      pair: "SOL/USD",
      baseNet: 42.9,
      baseDd: 9.33,
      x1Net: 42.9,
      x1Dd: 9.33,
      x1Ok: !0,
      x2Net: 69.3,
      x2Dd: 18,
      x2Ok: !1,
      x3Net: 78.45,
      x3Dd: 26.03,
      x3Liq: !1,
      x3Ok: !1,
    },
    {
      id: "S31",
      pair: "BTC/USD",
      baseNet: -0.18,
      baseDd: 3.77,
      x1Net: -0.18,
      x1Dd: 3.77,
      x1Ok: !1,
      x2Net: -4.08,
      x2Dd: 7.51,
      x2Ok: !1,
      x3Net: -11.64,
      x3Dd: 11.21,
      x3Liq: !1,
      x3Ok: !1,
    },
  ],
  H9 = [
    {
      tier: "Wave 3 Base",
      capital: 4e3,
      net: 205.26,
      ret: 5.13,
      dd: 2.84,
      liqOk: !0,
      ddOk: !0,
      verdict: "PASS (3/4 sleeves pass all)",
    },
    {
      tier: "1x",
      capital: 4e3,
      net: 348.55,
      ret: 8.71,
      dd: 4.35,
      liqOk: !0,
      ddOk: !0,
      verdict: "SAFE · PASS",
    },
    {
      tier: "2x",
      capital: 4e3,
      net: 578.91,
      ret: 14.47,
      dd: 8.76,
      liqOk: !0,
      ddOk: !0,
      verdict: "CAUTION · sleeves >10% DD",
    },
    {
      tier: "3x",
      capital: 4e3,
      net: 662.3,
      ret: 16.56,
      dd: 14.95,
      liqOk: !1,
      ddOk: !1,
      verdict: "FAIL · DD >10% & LIQ BREACH",
    },
  ],
  ql = [
    {
      desk: "Spot",
      id: "MS-002",
      market: "BTC/USD",
      side: "Long · maker v2-wave3",
      entry: "$" + $.btcEntry.toLocaleString("en-US"),
      exit:
        "TP $" +
        $.btcTp.toLocaleString("en-US") +
        " · stop $" +
        $.btcStop.toLocaleString("en-US"),
      timePt: "7:11:17 AM",
      hold: "open",
      fees: 10,
      net: $.btcUnreal,
      state: "Open · " + $.btcQty.toFixed(4) + " BTC",
    },
    {
      desk: "Futures",
      id: "T006",
      market: "PF_SOLUSD",
      side: "Short 2x · scalp",
      entry: "$59.49",
      exit: "$59.50",
      timePt: "10:41:02 PM",
      hold: "39.2 s",
      fees: 0.12,
      net: -0.139,
      state: "Closed",
    },
    {
      desk: "Futures",
      id: "T005",
      market: "PF_SOLUSD",
      side: "Long 2x · scalp",
      entry: "$59.49",
      exit: "$59.49",
      timePt: "10:40:32 PM",
      hold: "29.6 s",
      fees: 0.12,
      net: -0.119,
      state: "Closed",
    },
    {
      desk: "Futures",
      id: "T004",
      market: "PF_XBTUSD",
      side: "Short 3x · scalp",
      entry: "$46,583",
      exit: "$46,598",
      timePt: "10:40:00 PM",
      hold: "30.9 s",
      fees: 0.19,
      net: -0.246,
      state: "Closed",
    },
    {
      desk: "Futures",
      id: "T003",
      market: "PF_XBTUSD",
      side: "Long 3x · scalp",
      entry: "$46,596",
      exit: "$46,581",
      timePt: "10:39:28 PM",
      hold: "30.8 s",
      fees: 0.19,
      net: -0.246,
      state: "Closed",
    },
    {
      desk: "Futures",
      id: "T002",
      market: "PF_SOLUSD",
      side: "Short · CLI probe",
      entry: "$59.51",
      exit: "$59.52",
      timePt: "10:36:36 PM",
      hold: "1.6 s",
      fees: 0.06,
      net: -0.07,
      state: "Closed",
    },
    {
      desk: "Futures",
      id: "T001",
      market: "PF_XBTUSD",
      side: "Long · CLI probe",
      entry: "$46,613",
      exit: "$46,607",
      timePt: "10:36:24 PM",
      hold: "8.2 s",
      fees: 0.47,
      net: -0.526,
      state: "Closed",
    },
    {
      desk: "Spot sleeves",
      id: "SL-BTC",
      market: "BTC/USD",
      side: "Short · daily signal",
      entry: "$46,559.71 fill",
      exit: "stop $50,309.64",
      timePt: "10:17:49 PM",
      hold: "open",
      fees: 25.91,
      net: null,
      state: "Open · 0.2140 BTC",
    },
    {
      desk: "Spot sleeves",
      id: "SL-SOL",
      market: "SOL/USD",
      side: "Short · daily signal",
      entry: "$59.48 fill",
      exit: "stop $64.27",
      timePt: "10:30:59 PM",
      hold: "open",
      fees: 25.91,
      net: null,
      state: "Open · 167.52 SOL",
    },
  ],
  f = {
    bg: "#05060f",
    panel: "#0a0d1f",
    panel2: "#0e1230",
    line: "#1d2450",
    text: "#e6ecff",
    dim: "#8b95c9",
    cyan: "#22f0ff",
    magenta: "#ff3df0",
    green: "#39ff88",
    amber: "#ffc53d",
    red: "#ff4d6d",
    violet: "#a77bff",
    orange: "#ff9a3d",
  },
  V =
    "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace";
function D(l, a) {
  return (
    "$" +
    l.toLocaleString("en-US", {
      minimumFractionDigits: a,
      maximumFractionDigits: a,
    })
  );
}
function xe(l, a) {
  return (l < 0 ? "-" : l > 0 ? "+" : "") + D(Math.abs(l), a);
}
function je(l, a = 2) {
  return (l > 0 ? "+" : "") + l.toFixed(a) + "%";
}
function oa(l) {
  return new Date(l * 1e3).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "America/Los_Angeles",
  });
}
function $e(l) {
  return l > 0 ? f.green : l < 0 ? f.red : f.dim;
}
const $9 = [
    "@keyframes tdTicker { from { transform: translateX(0); } to { transform: translateX(-50%); } }",
    "@keyframes tdPulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.35; transform: scale(0.8); } }",
    "@keyframes tdGlow { 0%, 100% { box-shadow: 0 0 0 rgba(34,240,255,0); } 50% { box-shadow: 0 0 22px rgba(34,240,255,0.35); } }",
    "@keyframes tdScan { from { background-position: 0 0; } to { background-position: 0 40px; } }",
    "@keyframes tdBar { 0%, 100% { transform: scaleY(0.35); } 50% { transform: scaleY(1); } }",
    ".td-root { background: " +
      f.bg +
      "; color: " +
      f.text +
      "; font-family: " +
      V +
      "; min-height: 100%; padding: 0 0 44px; position: relative; overflow-x: hidden; overflow-y: visible; touch-action: pan-y pinch-zoom; }",
    ".td-root::before { content: ''; position: absolute; inset: 0; pointer-events: none; background: repeating-linear-gradient(0deg, rgba(255,255,255,0.02) 0 1px, transparent 1px 4px); animation: tdScan 3s linear infinite; z-index: 0; }",
    ".td-root > * { position: relative; z-index: 1; }",
    ".td-root { font-variant-numeric: tabular-nums; }",
    ".td-root svg text { font-variant-numeric: tabular-nums; }",
    ".td-h, .td-drop-title, .td-bots-head .td-h, .td-drop-toggle { font-family: 'JetBrains Mono', ui-monospace, monospace !important; font-weight: 400 !important; text-transform: uppercase; letter-spacing: 0.1em !important; }",
    ".td-h { position: relative; padding-left: 16px; font-size: 24px !important; line-height: 1.1; background: linear-gradient(#00ff41, #00ff41); -webkit-background-clip: text; background-clip: text; color: transparent !important; -webkit-text-fill-color: transparent; filter: drop-shadow(0 0 5px rgba(226,232,240,0.55)) drop-shadow(0 1px 0 rgba(0,0,0,0.6)); transition: background-position 0.12s linear; }",
    ".td-h::before { content: ''; position: absolute; left: 0; top: 2px; bottom: 2px; width: 5px; border-radius: 2px; background: linear-gradient(180deg, #00d9f5, #00f5a0); box-shadow: 0 0 10px rgba(0,245,160,0.85); }",
    ".td-drop-toggle { font-size: 19px !important; border-left: 5px solid #ff9f1c; box-shadow: inset 0 0 14px rgba(255,159,28,0.08); }",
    ".td-drop-title { background: linear-gradient(#00ff41, #00ff41); -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent; filter: drop-shadow(0 0 5px rgba(226,232,240,0.5)); transition: background-position 0.12s linear; }",
    ".td-drop-caret { -webkit-text-fill-color: #00d9f5; }",
    ".td-drop-hint { font-family: 'JetBrains Mono', ui-monospace, monospace; font-weight: 600; letter-spacing: 0.1em; color: #00f5a0 !important; }",
    ".td-stat { border-color: rgba(0,217,245,0.55) !important; box-shadow: 0 0 12px rgba(0,217,245,0.25), inset 0 0 18px rgba(0,245,160,0.06) !important; }",
    ".td-stat .k { font-family: 'JetBrains Mono', ui-monospace, monospace; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #9fe8ff; }",
    ".td-stat .v { font-family: 'JetBrains Mono', ui-monospace, monospace; font-variant-numeric: tabular-nums; font-size: 30px !important; font-weight: 700; letter-spacing: -0.5px; text-shadow: 0 0 10px currentColor; }",
    ".td-stat .s, .td-bot-pos, .hv-tile-s, .hv-mile-s { font-family: 'JetBrains Mono', ui-monospace, monospace; font-variant-numeric: tabular-nums; }",
    ".hv-tile-v { font-size: 20px !important; font-variant-numeric: tabular-nums; }",
    ".td-bot-name { font-family: 'JetBrains Mono', ui-monospace, monospace; font-weight: 600; letter-spacing: 0.03em; }",
    ".td-table { font-family: 'JetBrains Mono', ui-monospace, monospace; font-variant-numeric: tabular-nums; }",
    ".td-table th { font-family: 'JetBrains Mono', ui-monospace, monospace; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; }",
    ".td-table td:first-child { font-weight: 700; color: #ffd166; }",
    ".td-s50-block { box-shadow: 0 0 18px rgba(0,245,160,0.35), inset 0 0 22px rgba(0,217,245,0.08) !important; border-width: 1.5px !important; }",
    ".td-s50-block span[style] { font-variant-numeric: tabular-nums; }",
    ".td-lab-panel { border-color: rgba(255,209,102,0.55) !important; box-shadow: 0 0 16px rgba(255,159,28,0.22), inset 0 0 30px rgba(255,209,102,0.04) !important; }",
    ".td-lab-panel .td-h { background: linear-gradient(#00ff41, #00ff41); -webkit-background-clip: text; background-clip: text; filter: drop-shadow(0 0 6px rgba(226,232,240,0.55)); font-size: 28px !important; }",
    ".td-lab-panel .td-h::before { background: linear-gradient(180deg, #ffd166, #ff9f1c); box-shadow: 0 0 10px rgba(255,159,28,0.85); }",


    ".td-stat .k, .hv-head, .hv-tile-k { background: linear-gradient(#00ff41, #00ff41); -webkit-background-clip: text; background-clip: text; color: transparent !important; -webkit-text-fill-color: transparent; filter: drop-shadow(0 0 4px rgba(226,232,240,0.45)); }",
    ".td-stat .k, .hv-head { font-family: 'JetBrains Mono', ui-monospace, monospace; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; }",
    ".td-stat .k { font-size: 13px; }",
    ".td-h, .td-drop-title, .td-drop-toggle, .td-bots-head .td-h, .td-lab-panel .td-h { font-family: 'JetBrains Mono', ui-monospace, monospace !important; font-weight: 700 !important; letter-spacing: 0.08em !important; }",
    ".td-stat { border-color: rgba(226,232,240,0.45) !important; box-shadow: 0 0 14px rgba(165,243,252,0.18), inset 0 0 18px rgba(240,171,252,0.06) !important; }",
    ".td-h::before, .td-lab-panel .td-h::before { background: linear-gradient(#00ff41, #39ff14) !important; box-shadow: 0 0 10px rgba(226,232,240,0.7) !important; }",
    ".td-drop-toggle { border-left-color: #00ff41 !important; }",
    "html, body, #root { background: #030804 !important; }",
    ".td-root { background: #030804 !important; color: #39ff14 !important; font-family: 'JetBrains Mono', ui-monospace, monospace !important; }",
    ".td-root::before { background: repeating-linear-gradient(0deg, rgba(0,255,65,0.06) 0 1px, transparent 1px 3px) !important; }",
    ".td-root, .td-root * { font-family: 'JetBrains Mono', ui-monospace, monospace !important; font-variant-numeric: tabular-nums; }",
    ".td-panel, .td-stat, .td-bots-section, .td-bot-card, .td-drop, .td-desk-card, .td-glance-card, .td-bigcard, .td-station, .td-modal, .td-comms-sheet, .td-comms-card, .hv-tile, .hv-pos, .hv-mile, .hv-pod, .td-s50-block, .td-motto-plaque, .td-mast, .td-hero-banner, .td-subbar, .td-pz-panel, .td-pz-detail, .td-radar-detail, .td-break, [data-section='hefe-visuals'] > div { background: #071109 !important; border-color: rgba(0,255,65,0.55) !important; box-shadow: 0 0 10px rgba(0,255,65,0.12), inset 0 0 18px rgba(0,255,65,0.04) !important; }",
    ".td-drop-toggle { background: #05100a !important; border: 1px solid rgba(0,255,65,0.6) !important; border-left: 5px solid #00ff41 !important; }",
    ".td-h, .td-drop-title, .td-drop-toggle, .td-bots-head .td-h, .td-lab-panel .td-h, .td-stat .k, .hv-head, .hv-tile-k, .td-glance-h, .td-charts-head, .td-motto-kicker, .td-mast-title, .td-mast-kicker, .td-mast-badge, .td-expand-head, .td-desk-label, .td-table th { font-family: 'JetBrains Mono', ui-monospace, monospace !important; font-weight: 700 !important; text-transform: uppercase !important; letter-spacing: 0.14em !important; background: none !important; -webkit-background-clip: border-box !important; background-clip: border-box !important; color: #00ff41 !important; -webkit-text-fill-color: #00ff41 !important; text-shadow: 0 0 5px rgba(0,255,65,0.8), 0 0 14px rgba(57,255,20,0.4) !important; filter: none !important; animation: none !important; }",
    ".td-stat .k { font-size: 12px !important; letter-spacing: 0.12em !important; }",
    ".td-h { font-size: 20px !important; padding-left: 0 !important; } .td-lab-panel .td-h { font-size: 22px !important; } .td-drop-toggle { font-size: 15px !important; }",
    ".td-h::before, .td-lab-panel .td-h::before { content: '> ' !important; position: static !important; display: inline !important; width: auto !important; height: auto !important; background: none !important; box-shadow: none !important; color: #00ff41 !important; -webkit-text-fill-color: #00ff41 !important; }",
    ".td-stat .k::before, .hv-head > span:first-child::before { content: '> '; color: #00ff41; -webkit-text-fill-color: #00ff41; }",
    ".td-drop-caret { -webkit-text-fill-color: #00ff41 !important; color: #00ff41 !important; } .td-drop-hint { font-family: 'JetBrains Mono', monospace !important; color: #00ff41 !important; text-shadow: 0 0 6px rgba(0,255,65,0.7); }",
    ".td-stat .v, .td-num, .hv-tile-v, .td-bot-pos, .td-stat .s, .td-table { font-family: 'JetBrains Mono', ui-monospace, monospace !important; font-variant-numeric: tabular-nums !important; }",
    ".td-stat .v { letter-spacing: 0 !important; }",
    ".td-bot-name { color: #b6ffc4 !important; text-shadow: 0 0 4px rgba(0,255,65,0.45); }",
    ".td-livepill, .td-reload, .td-btn, .td-expand-btn, .td-panel-expand, .td-sel { border-color: rgba(0,255,65,0.7) !important; color: #39ff14 !important; background: #05100a !important; text-shadow: 0 0 5px rgba(0,255,65,0.6); }",
    ".td-panic { background: #1a0508 !important; border: 1px solid #ff4d4d !important; color: #ff6b6b !important; text-shadow: 0 0 6px rgba(255,77,77,0.7) !important; }",
    ".td-table td, .td-table th { border-color: rgba(0,255,65,0.25) !important; } .td-table td:first-child { color: #00ff41 !important; }",
    "[style*='#ff3b7f'], [style*='#ff4d6d'], [style*='#ff3df0'], [style*='255, 59, 127'], [style*='255, 61, 240'] { color: #ff4d4d !important; }",
    "[style*='#39ff88'], [style*='#00f5a0'] { color: #39ff14 !important; }",
    "[style*='#22f0ff'], [style*='#d4af37'], [style*='#f5d76e'], [style*='#ffd166'], [style*='#ffc53d'], [style*='#a77bff'], [style*='#8b95c9'], [style*='#e6ecff'], [style*='#ff9a3d'], [style*='#ff9f1c'] { color: #7dff8f !important; }",
    "[style*='background: #070a1c'], [style*='background:#070a1c'], [style*='background: #0a0d1f'], [style*='background: #0e1230'], [style*='background: #05060f'] { background: #05100a !important; }",
    "[style*='border'][style*='#1d2450'] { border-color: rgba(0,255,65,0.45) !important; }",
    ".hv-acct-donut { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; margin: 4px 0 10px; } .hv-acct-legend { display: flex; flex-direction: column; gap: 6px; font-size: 12px; min-width: 0; flex: 1 1 200px; } .hv-acct-legend div { display: flex; gap: 8px; align-items: center; justify-content: space-between; border-bottom: 1px dashed rgba(0,255,65,0.25); padding-bottom: 3px; } .hv-acct-legend i { width: 12px; height: 12px; display: inline-block; border-radius: 2px; flex-shrink: 0; }",
    ".td-tophead { margin: 0 0 10px; }",
    ".td-motto-below .td-motto-kicker { display: none !important; }",
    ".td-motto-below .td-motto-plaque { padding: 10px 24px !important; }",
    ".td-stats.top [data-kpi] { position: relative; }",
    ".td-stats.top [data-kpi]::after { content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; opacity: 0; z-index: 3; }",
    "@keyframes flashUp { 0% { opacity: 1; } 100% { opacity: 0; } }",
    "@keyframes flashDown { 0% { opacity: 1; } 100% { opacity: 0; } }",
    ".td-stat.td-kpi-flash-up::after { background: rgba(57,255,20,0.38); box-shadow: inset 0 0 0 3px #39ff14, inset 0 0 34px rgba(57,255,20,0.7), 0 0 30px rgba(57,255,20,0.95); animation: flashUp 0.85s ease-out; }",
    ".td-stat.td-kpi-flash-down::after { background: rgba(255,40,60,0.38); box-shadow: inset 0 0 0 3px #ff2840, inset 0 0 34px rgba(255,40,60,0.7), 0 0 30px rgba(255,40,60,0.95); animation: flashDown 0.85s ease-out; }",
    "@keyframes tdBotPulse { 0% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.7); opacity: 0.45; } 100% { transform: scale(1); opacity: 1; } }",
    "@keyframes tdBotBar { 0% { transform: scaleY(0.25); } 50% { transform: scaleY(1); } 100% { transform: scaleY(0.35); } }",
    ".td-bot-card .td-bot-live { display: flex; align-items: center; gap: 6px; margin-top: 4px; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 9.5px; font-weight: 700; letter-spacing: 0.6px; color: #39ff14; white-space: nowrap; overflow: hidden; }",
    ".td-bot-card .td-bot-live .td-bot-live-dot { width: 7px; height: 7px; border-radius: 50%; background: #39ff14; box-shadow: 0 0 8px #39ff14; animation: tdBotPulse 1.2s ease-in-out infinite; flex-shrink: 0; }",
    ".td-bot-card .td-bot-live .td-bot-scan { margin-left: auto; color: #7dff8f; font-weight: 600; }",
    ".td-bot-card .td-bot-bars { display: inline-flex; align-items: flex-end; gap: 2px; height: 10px; flex-shrink: 0; }",
    ".td-bot-card .td-bot-bars i { display: block; width: 3px; height: 10px; background: #39ff14; transform-origin: bottom; animation: tdBotBar 0.9s ease-in-out infinite; }",
    ".td-bot-card .td-bot-bars i:nth-child(2) { animation-delay: 0.15s; } .td-bot-card .td-bot-bars i:nth-child(3) { animation-delay: 0.3s; } .td-bot-card .td-bot-bars i:nth-child(4) { animation-delay: 0.45s; } .td-bot-card .td-bot-bars i:nth-child(5) { animation-delay: 0.6s; }",
    ".td-jump-box { display: flex; align-items: center; justify-content: center; gap: 16px; flex-wrap: wrap; width: 100%; margin: 0 0 10px; padding: 12px 16px; border: 1px solid rgba(0,255,65,0.55); border-radius: 10px; background: #071109; }",
    ".td-jump-box select { border-color: #00ff41 !important; color: #39ff14 !important; background: #05100a !important; font-family: 'JetBrains Mono', ui-monospace, monospace !important; }",
    ".td-floor-status { margin-top: 12px; }",
    ".td-hefe-floor-row { display: grid; grid-template-columns: 1fr; gap: 14px; align-items: start; margin-top: 12px; }",
    ".td-hefe-floor-row > div { min-width: 0; }",
    ".td-hefe-floor-row .td-drop, .td-hefe-floor-row .td-panel { margin-top: 0 !important; }",
    "@media (max-width: 767px) { .td-hefe-floor-row { grid-template-columns: 1fr; } }",
    ".td-secnum { position: absolute; top: 4px; left: 4px; z-index: 40; min-width: 30px; height: 26px; padding: 0 6px; display: inline-flex; align-items: center; justify-content: center; font: 800 17px/1 'JetBrains Mono', ui-monospace, monospace; color: #050505; background: #ffe600; border: 2px solid #fff3a0; border-radius: 6px; box-shadow: 0 0 10px rgba(255,230,0,0.85); pointer-events: none; letter-spacing: 0; }",
    ".td-hdrop-host { cursor: pointer; }",
    ".td-hdrop { margin-left: auto; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 10px; letter-spacing: 1px; color: #7dff8f; white-space: nowrap; }",
    ".td-hdrop-card[data-collapsed='1'] { padding-top: 6px !important; padding-bottom: 6px !important; }",
    ".td-podium-toggle { display: flex; align-items: center; justify-content: space-between; gap: 8px; cursor: pointer; margin-top: 8px; padding: 6px 10px; border: 1px solid rgba(0,255,65,0.55); border-radius: 8px; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; font-weight: 700; letter-spacing: 1px; color: #39ff14; }",
    "[data-drop='hefe'] .td-panel { padding: 8px 10px !important; }",
    "[data-drop='hefe'] .hv-grid { gap: 6px !important; margin-top: 4px !important; }",
    "[data-drop='hefe'] .hv-grid > div { padding: 6px 8px !important; }",
    "[data-drop='hefe'] .hv-acct-donut { margin: 2px 0 4px !important; }",
    "[data-drop='hefe'] .hv-acct-donut svg { width: 220px !important; height: 220px !important; }",
    ".td-pit-layer { position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 5; }",
    ".pb { position: absolute; width: 14px; height: 22px; margin: -11px 0 0 -7px; }",
    ".pb .pb-head { position: absolute; left: 3px; top: 0; width: 8px; height: 7px; background: #f1d2a8; border: 1px solid #1a1a1a; }",
    ".pb .pb-body { position: absolute; left: 2px; top: 8px; width: 10px; height: 8px; border: 1px solid #0a0a0a; }",
    ".pb .pb-legs { position: absolute; left: 3px; top: 16px; width: 8px; height: 6px; background: repeating-linear-gradient(90deg, #222 0 3px, transparent 3px 5px); animation: pbWalk 0.35s steps(2) infinite; }",
    "@keyframes pbWalk { 50% { transform: translateY(-1px); } }",
    ".pb .pb-tag { position: absolute; left: 12px; top: -9px; padding: 1px 3px; font: 700 8px/1 'JetBrains Mono', ui-monospace, monospace; color: #050505; background: #ffe600; border-radius: 2px; box-shadow: 0 0 8px #ffe600, 0 0 14px #fff3a0; white-space: nowrap; }",
    ".pb-messenger { animation: pbMsg 14s ease-in-out infinite; }",
    "@keyframes pbMsg { 0% { left: var(--ax); top: var(--ay); } 35% { left: var(--bx); top: var(--by); } 50% { left: var(--bx); top: var(--by); } 85% { left: var(--ax); top: var(--ay); } 100% { left: var(--ax); top: var(--ay); } }",
    ".pb-huddle { position: absolute; width: 60px; height: 40px; margin: -20px 0 0 -30px; }",
    ".pb-huddle .pb-ring { position: absolute; inset: 0; border: 2px solid rgba(34,240,255,0.9); border-radius: 50%; animation: pbRing 1.6s ease-out infinite; }",
    "@keyframes pbRing { 0% { transform: scale(0.6); opacity: 1; } 100% { transform: scale(1.25); opacity: 0.15; } }",
    ".pb-huddle-bot { left: calc(50% + (var(--j) - 1) * 18px); top: 55%; animation: pbTalk 0.8s ease-in-out infinite; animation-delay: calc(var(--j) * -0.25s); }",
    "@keyframes pbTalk { 50% { transform: translateY(-2px) rotate(4deg); } }",
    ".pb-glow { position: absolute; width: 46px; height: 26px; margin: -13px 0 0 -23px; border-radius: 6px; background: radial-gradient(ellipse, rgba(57,255,20,0.55), transparent 70%); animation: pbGlow 2.2s ease-in-out infinite; }",
    "@keyframes pbGlow { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.95; } }",
    ".pb-sprinter { animation: pbSprint 8s linear infinite; }",
    "@keyframes pbSprint { 0% { left: -3%; } 45% { left: 103%; } 50% { left: 103%; transform: scaleX(-1); } 95% { left: -3%; transform: scaleX(-1); } 100% { left: -3%; } }",
    ".pb-trail { position: absolute; right: 100%; top: 9px; width: 34px; height: 3px; background: linear-gradient(90deg, transparent, rgba(255,59,59,0.9)); }",
    ".pb-fidget { position: absolute; width: 6px; height: 5px; background: #f1d2a8; border-radius: 1px; animation: pbFidget 2.4s steps(4) infinite; }",
    "@keyframes pbFidget { 0% { transform: translate(0,0); } 25% { transform: translate(2px,0); } 50% { transform: translate(2px,1px); } 75% { transform: translate(-1px,0); } 100% { transform: translate(0,0); } }",
    ".td-floor-nocs { clip-path: inset(24.5% 0 0 0); margin-top: -22%; }",
    ".td-cmdstation { margin: 6px 0 8px; padding: 6px 8px; border: 1px solid rgba(255,210,74,0.7); border-radius: 8px; background: #071109; }",
    ".td-cmdstation-h { font: 700 11px/1.2 'JetBrains Mono', ui-monospace, monospace; letter-spacing: 1px; color: #ffd24a; margin-bottom: 4px; }",
    ".td-cmdstation canvas { display: block; width: 100%; max-width: 640px; height: auto; image-rendering: pixelated; }",
    ".td-b26 { display: grid; grid-template-columns: minmax(260px, 0.8fr) minmax(0, 1.6fr); gap: 12px; height: 350px; margin-top: 8px; }",
    ".td-b26-left, .td-b26-right { min-width: 0; border: 1px solid rgba(0,255,65,0.45); border-radius: 8px; padding: 6px 8px; display: flex; flex-direction: column; background: #04100a; }",
    ".td-b26-h { font: 700 11px/1.2 'JetBrains Mono', ui-monospace, monospace; letter-spacing: 1px; color: #7dff8f; margin-bottom: 4px; }",
    ".td-b26-pie { flex: 1; display: flex; align-items: center; justify-content: center; min-height: 0; }",
    ".td-b26-svg { height: 100%; max-height: 310px; width: auto; max-width: 100%; font-family: 'JetBrains Mono', ui-monospace, monospace; }",
    ".td-b26-bars { flex: 1; display: grid; grid-template-columns: repeat(26, minmax(0, 1fr)); gap: 3px; align-items: end; min-height: 0; }",
    ".td-b26-bar { display: flex; flex-direction: column; justify-content: flex-end; align-items: center; height: 100%; min-width: 0; }",
    ".td-b26-val { font: 700 8px/1 'JetBrains Mono', ui-monospace, monospace; margin-bottom: 2px; }",
    ".td-b26-col { display: block; width: 70%; border-radius: 2px 2px 0 0; transition: height 0.6s ease; }",
    ".td-b26-lbl { font: 600 8px/1.05 'JetBrains Mono', ui-monospace, monospace; color: #9dffad; writing-mode: vertical-rl; transform: rotate(180deg); height: 78px; margin-top: 3px; overflow: hidden; white-space: nowrap; }",
    "@media (max-width: 767px) { .td-b26 { grid-template-columns: 1fr; height: auto; } .td-b26-bars { height: 240px; } }",
    ".td-bullwolf-header { width: 100%; margin: 0 0 10px; line-height: 0; border-radius: 12px; overflow: hidden; border: 1px solid rgba(0,255,65,0.55); }",
    ".td-bullwolf-header img { display: block; width: 100%; height: auto; min-height: 280px; max-height: none; object-fit: cover; object-position: center; }",
    ".td-brand-square { padding: 0 !important; overflow: hidden; cursor: default; display: flex; align-items: center; justify-content: center; background: #020503 !important; }",
    ".td-brand-square img { display: block; width: 100%; height: 100%; object-fit: fill; }",
    ".td-jump-square { cursor: default; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; }",
    ".td-jump-square select { width: 100% !important; max-width: 100% !important; border-color: #00ff41 !important; color: #39ff14 !important; background: #05100a !important; box-shadow: 0 0 10px rgba(0,255,65,0.3) !important; font-family: 'JetBrains Mono', ui-monospace, monospace !important; }",
    ".td-motto-below { margin-top: 10px; }",
    ".td-motto-below .td-motto-plaque { margin-top: 0 !important; padding: 24px 40px !important; border: 1px solid rgba(0,255,65,0.7) !important; border-radius: 6px !important; background: #071109 !important; box-shadow: 0 0 10px rgba(0,255,65,0.14) !important; }",
    ".td-motto-below .td-motto-plaque .rivet { background: #00ff41 !important; box-shadow: 0 0 5px rgba(0,255,65,0.8) !important; width: 6px !important; height: 6px !important; }",
    ".td-motto-below .td-motto-kicker { color: #7dff8f !important; -webkit-text-fill-color: #7dff8f !important; font-size: 13px !important; margin-bottom: 10px !important; letter-spacing: 0.2em !important; text-shadow: 0 0 6px rgba(0,255,65,0.5) !important; }",
    ".td-motto-below .td-motto-quote { color: #39ff14 !important; font-family: 'JetBrains Mono', ui-monospace, monospace !important; font-size: clamp(18px, 1.8vw, 22px) !important; font-weight: 700 !important; line-height: 1.4 !important; text-shadow: 0 0 8px rgba(0,255,65,0.6) !important; }",
    
    ".td-tophead-bar { display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; gap: 18px; min-height: 280px; padding: 36px 24px; border: 2px solid rgba(0,255,65,0.8); border-radius: 10px; position: relative; overflow: hidden; background-image: repeating-linear-gradient(0deg, rgba(0,255,65,0.05) 0 1px, transparent 1px 4px), radial-gradient(ellipse at center, rgba(0,255,65,0.10), transparent 70%); background: #05100a; box-shadow: 0 0 10px rgba(0,255,65,0.18), inset 0 0 14px rgba(0,255,65,0.05); }",
    ".td-tophead-title { font-family: 'JetBrains Mono', ui-monospace, monospace !important; font-weight: 700; font-size: clamp(28px, 3.2vw, 38px); line-height: 1.2; letter-spacing: 0.14em; text-transform: uppercase; color: #00ff41; text-shadow: 0 0 8px rgba(0,255,65,0.95), 0 0 22px rgba(57,255,20,0.55), 0 0 44px rgba(0,255,65,0.3); }",
    ".td-tophead-cursor { display: inline-block; margin-left: 8px; animation: tdTermBlink 1.1s steps(1) infinite; } @keyframes tdTermBlink { 50% { opacity: 0; } }",
    ".td-tophead-sub { font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: clamp(12px, 1.3vw, 16px); letter-spacing: 0.1em; color: #7dff8f; }",
    ".td-tophead .td-motto-plaque { margin-top: 10px !important; padding: 24px 40px !important; border: 1px solid rgba(0,255,65,0.7) !important; border-radius: 6px !important; background: #071109 !important; box-shadow: 0 0 10px rgba(0,255,65,0.14) !important; }",
    ".td-tophead .td-motto-plaque .rivet { background: #00ff41 !important; box-shadow: 0 0 5px rgba(0,255,65,0.8) !important; width: 6px !important; height: 6px !important; }",
    ".td-tophead .td-motto-kicker { color: #7dff8f !important; -webkit-text-fill-color: #7dff8f !important; font-size: 13px !important; margin-bottom: 10px !important; letter-spacing: 0.2em !important; text-shadow: 0 0 6px rgba(0,255,65,0.5) !important; }",
    ".td-tophead .td-motto-quote { color: #39ff14 !important; font-family: 'JetBrains Mono', ui-monospace, monospace !important; font-size: clamp(18px, 1.8vw, 22px) !important; font-weight: 700 !important; line-height: 1.4 !important; text-shadow: 0 0 8px rgba(0,255,65,0.6) !important; }",
    ".td-stats.top { margin-top: 0 !important; }",
    ".td-ticker { overflow-x: auto; overflow-y: hidden; touch-action: pan-x pan-y; white-space: nowrap; border-bottom: 2px solid " +
      f.cyan +
      "; border-top: 2px solid " +
      f.magenta +
      "; background: #07091a; height: 40px; display: flex; align-items: center; -webkit-overflow-scrolling: touch; scrollbar-width: thin; scrollbar-color: #d4af37 #22f0ff; }",
    ".td-ticker-track { display: inline-flex; animation: tdTicker 160s linear infinite; will-change: transform; }",
    ".td-ticker:hover .td-ticker-track, .td-ticker:active .td-ticker-track { animation-play-state: paused; }",
    ".td-goldscroll { max-height: 340px; overflow-y: auto; -webkit-overflow-scrolling: touch; scrollbar-gutter: stable; scrollbar-width: thin; scrollbar-color: #d4af37 #22f0ff; }",
    ".td-goldscroll::-webkit-scrollbar { width: 12px; height: 12px; }",
    ".td-goldscroll::-webkit-scrollbar-track { background: linear-gradient(180deg, #3a2e10, #0a2a30); border-radius: 8px; }",
    ".td-goldscroll::-webkit-scrollbar-thumb { background: linear-gradient(180deg, #f5d76e, #d4af37 40%, #22f0ff); border-radius: 8px; border: 2px solid #0a0d1f; }",
    ".td-ticker::-webkit-scrollbar { height: 8px; }",
    ".td-ticker::-webkit-scrollbar-thumb { background: linear-gradient(90deg, #d4af37, #22f0ff); border-radius: 8px; }",
    ".td-podbar { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; padding: 10px; border: 1px solid " +
      f.line +
      "; border-radius: 10px; background: rgba(8,11,28,0.8); }",
    ".td-pod-dot { display: inline-block; width: 11px; height: 11px; border-radius: 50%; margin-right: 6px; box-shadow: 0 0 12px currentColor; animation: td-pod-pulse 0.83s ease-in-out infinite; }",
    ".td-pod-pulse-btn { border-width: 2px !important; animation: td-pod-btn 0.83s ease-in-out infinite; }",
    "@keyframes td-pod-btn { 0%, 100% { filter: brightness(0.72); box-shadow: 0 0 6px currentColor; } 50% { filter: brightness(1.25); box-shadow: 0 0 18px currentColor; } }",
    ".td-pod-legend { flex-basis: 100%; font-family: " +
      V +
      "; font-size: 11px; letter-spacing: 0.3px; color: " +
      f.dim +
      "; }",
    ".td-pod-legend .g { color: #39ff88; } .td-pod-legend .a { color: #ffb84d; } .td-pod-legend .r { color: #ff3b7f; }",
    ".td-floor-health { position: absolute; top: 10px; right: 10px; z-index: 4; display: flex; align-items: center; gap: 8px; font-family: " +
      V +
      "; font-size: 12px; letter-spacing: 0.4px; padding: 8px 12px; border-radius: 6px; background: rgba(5,8,22,0.92); }",
    "@keyframes td-pod-pulse { 0%, 100% { opacity: 0.55; transform: scale(0.86); } 50% { opacity: 1; transform: scale(1.15); } }",
    ".td-podgrid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px; }",
    ".td-station { text-align: left; cursor: pointer; font: inherit; color: inherit; padding: 16px 16px 14px; border-radius: 12px; border: 2px solid; background: linear-gradient(160deg, #0d1230, #070a1c); min-height: 190px; transition: transform 0.15s ease; }",
    ".td-station:hover { transform: translateY(-2px); }",
    ".td-statusdot { display: inline-block; width: 12px; height: 12px; border-radius: 50%; animation: tdDot 1.4s ease-in-out infinite; }",
    "@keyframes tdDot { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.35; transform: scale(0.75); } }",
    ".td-livepill { display: inline-block; font-family: " +
      V +
      "; font-size: 12px; letter-spacing: 1px; padding: 5px 12px; border-radius: 999px; border: 1px solid " +
      f.line +
      "; }",
    ".td-reload { display: inline-flex; align-items: center; gap: 6px; font-family: " +
      V +
      "; font-size: 13px; font-weight: 700; letter-spacing: 0.6px; padding: 7px 12px; border-radius: 999px; border: 1px solid #d4af37; background: rgba(212,175,55,0.12); color: #f5d76e; cursor: pointer; box-shadow: 0 0 12px rgba(212,175,55,0.22); }",
    ".td-reload .ico { display: inline-block; font-size: 16px; line-height: 1; }",
    ".td-reload.spin .ico { animation: td-reload-spin 0.7s linear infinite; }",
    "@keyframes td-reload-spin { to { transform: rotate(360deg); } }",
    ".td-kpi-sync { color: " +
      f.amber +
      "; animation: tdPulse 1.2s ease-in-out infinite; }",
    ".td-live-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }",
    ".td-livepill.live { color: " +
      f.green +
      "; border-color: " +
      f.green +
      "88; background: rgba(57,255,136,0.08); box-shadow: 0 0 12px rgba(57,255,136,0.18); }",
    ".td-livepill.snap { color: " +
      f.amber +
      "; border-color: " +
      f.amber +
      "88; background: rgba(255,184,77,0.08); }",
    ".td-livepill.halted { color: #fff; border-color: #ff3b7f; background: #ff3b7f; font-weight: 800; animation: td-halt-pulse 0.9s ease-in-out infinite; }",
    "@keyframes td-halt-pulse { 0%, 100% { box-shadow: 0 0 8px rgba(255,59,127,0.45); opacity: 1; } 50% { box-shadow: 0 0 22px rgba(255,59,127,0.95); opacity: 0.72; } }",
    ".td-panic { display: inline-flex; align-items: center; gap: 6px; font-family: " +
      V +
      "; font-size: 13px; font-weight: 800; letter-spacing: 0.7px; padding: 8px 12px; border-radius: 999px; border: 2px solid #ff3b7f; background: #ff3b7f; color: #fff; cursor: pointer; box-shadow: 0 0 16px rgba(255,59,127,0.55); }",
    ".td-halt-banner { margin-top: 12px; padding: 12px 14px; border-radius: 10px; border: 2px solid #ff3b7f; background: rgba(255,59,127,0.16); color: #fff; }",
    ".td-halt-banner strong { display: block; font-size: 14px; letter-spacing: 0.4px; }",
    ".td-halt-banner p { margin: 8px 0 0; font-size: 12.5px; line-height: 1.45; color: #ffd0de; }",
    ".td-panic-confirm { border-color: #ff3b7f !important; background: #ff3b7f !important; color: #fff !important; font-weight: 800; }",
    ".td-flash-up { animation: tdFlashUp 0.9s ease-out; border-radius: 4px; }",
    ".td-flash-dn { animation: tdFlashDn 0.9s ease-out; border-radius: 4px; }",
    "@keyframes tdFlashUp { 0% { background: rgba(57,255,136,0.45); } 100% { background: transparent; } }",
    "@keyframes tdFlashDn { 0% { background: rgba(255,59,127,0.45); } 100% { background: transparent; } }",
    ".td-bigwrap { scroll-margin-top: 12px; }",
    ".td-bigwrap .td-panel { padding: 26px 28px; font-size: 16px; border-width: 2px; }",
    ".td-bigwrap .td-h { font-size: 24px; }",
    ".td-bigwrap .td-kv { font-size: 16px; }",
    ".td-bigwrap table { font-size: 15px; }",
    ".td-bigwrap .td-btn { font-size: 13px; padding: 8px 14px; }",
    ".td-podzoom { padding: 26px 28px; }",
    ".td-floorwrap { position: relative; }",
    ".td-expand-btn { font-family: " +
      V +
      "; font-size: 12px; letter-spacing: 0.6px; padding: 7px 12px; border-radius: 6px; border: 1px solid " +
      f.amber +
      "; background: rgba(255,197,61,0.12); color: " +
      f.amber +
      "; cursor: pointer; font-weight: 700; }",
    ".td-expand-head { cursor: pointer; }",
    ".td-comms-card { cursor: pointer; touch-action: manipulation; }",
    ".td-comms-modal { position: fixed; inset: 0; z-index: 50; background: rgba(3,6,16,0.86); display: flex; align-items: stretch; justify-content: center; padding: max(12px, env(safe-area-inset-top)) 12px max(12px, env(safe-area-inset-bottom)); }",
    ".td-comms-sheet { width: min(920px, 100%); max-height: 100%; display: flex; flex-direction: column; background: #070a1c; border: 1px solid " +
      f.cyan +
      "; border-radius: 14px; padding: 14px; box-shadow: 0 0 28px rgba(34,240,255,0.28); }",
    ".td-comms-scroll { overflow-y: auto; -webkit-overflow-scrolling: touch; flex: 1; min-height: 0; touch-action: pan-y; }",
    ".td-comms-close { margin-left: auto; font-family: " +
      V +
      "; font-size: 14px; font-weight: 800; padding: 8px 12px; border-radius: 8px; border: 1px solid " +
      f.cyan +
      "; background: rgba(34,240,255,0.12); color: " +
      f.cyan +
      "; cursor: pointer; }",
    ".td-panel-expand { transition: max-height 0.35s ease, min-height 0.35s ease, padding 0.35s ease; }",
    ".td-panel-expand.open { max-height: none !important; overflow: visible; min-height: 72vh; }",
    ".td-radar-stage { display: grid; grid-template-columns: minmax(280px, 1.15fr) minmax(260px, 0.85fr); gap: 16px; align-items: stretch; min-height: 72vh; }",
    ".td-radar-scope { position: relative; min-height: 520px; border: 1px solid " +
      f.cyan +
      "66; border-radius: 12px; background: radial-gradient(circle at center, #071428, #030614 70%); overflow: hidden; }",
    ".td-radar-scope canvas { display: block; width: 100%; height: 100%; min-height: 520px; }",
    ".td-radar-blip { position: absolute; transform: translate(-50%, -50%); z-index: 2; border: 1px solid currentColor; background: rgba(3,6,26,0.92); border-radius: 999px; padding: 5px 9px; font-family: " +
      V +
      "; font-size: 12px; font-weight: 800; letter-spacing: 0.4px; cursor: pointer; white-space: nowrap; }",
    ".td-radar-blip.on { box-shadow: 0 0 14px currentColor; background: rgba(255,255,255,0.08); }",
    ".td-radar-detail { border: 1px solid " +
      f.line +
      "; border-radius: 12px; padding: 14px; background: rgba(6,9,24,0.92); overflow: auto; }",
    "@media (max-width: 800px) { .td-radar-stage { grid-template-columns: 1fr; min-height: 0; } .td-radar-scope, .td-radar-scope canvas { min-height: 420px; } }",
    ".td-floor-back { position: absolute; top: 10px; left: 10px; z-index: 4; font-family: " +
      V +
      "; font-size: 13px; letter-spacing: 0.6px; padding: 8px 12px; border-radius: 6px; border: 1px solid " +
      f.cyan +
      "; background: rgba(5,8,22,0.92); color: " +
      f.cyan +
      "; cursor: pointer; box-shadow: 0 0 16px rgba(34,240,255,0.35); }",
    ".td-desk-label { position: absolute; z-index: 3; transform: translate(-50%, -100%); pointer-events: auto; cursor: pointer; width: 230px; min-width: 148px; max-width: 230px; padding: 6px 8px 7px; border-radius: 8px; border: 1px solid rgba(212,175,55,0.75); background: rgba(6,9,24,0.94); box-shadow: 0 0 14px rgba(34,240,255,0.18); text-align: left; color: inherit; font: inherit; }",
    ".td-desk-label.below { transform: translate(-50%, 0); }",
    ".td-desk-label .nm { display: block; font-size: 12.5px; font-weight: 800; line-height: 1.2; }",
    ".td-desk-label .st { display: block; margin-top: 2px; font-family: " +
      V +
      "; font-size: 10.5px; letter-spacing: 0.8px; }",
    ".td-desk-label .tk { display: block; margin-top: 3px; font-size: 11.5px; line-height: 1.3; color: #e8eeff; }",
    ".td-desk-label.core { width: 16.1%; min-width: 0; max-width: 16.1%; padding: 5px 6px 6px; }",
    ".td-desk-label.core .nm { font-size: 11.5px; }",
    ".td-desk-label.core .st { font-size: 10px; }",
    ".td-desk-label.core .tk { font-size: 11px; }",
    ".td-desk-label.hefe { width: 280px; min-width: 240px; max-width: 280px; }",
    ".td-desk-cards { display: none; }",
    "@media (max-width: 700px) { .td-desk-label { display: none; } .td-desk-cards { display: grid; gap: 8px; margin-top: 10px; } .td-desk-card { display: block; width: 100%; text-align: left; padding: 10px 12px; border-radius: 8px; border: 1px solid rgba(212,175,55,0.75); background: rgba(6,9,24,0.94); color: inherit; font: inherit; cursor: pointer; } .td-desk-card .nm { display: block; font-size: 15px; font-weight: 800; line-height: 1.25; } .td-desk-card .st { display: block; margin-top: 3px; font-family: " +
      V +
      "; font-size: 12px; letter-spacing: 0.6px; } .td-desk-card .tk { display: block; margin-top: 4px; font-size: 13.5px; line-height: 1.35; color: #e8eeff; } }",
    ".td-podzoom .td-station { min-height: 230px; padding: 22px; }",
    ".td-bigcard { margin-top: 0; padding: 30px 32px; border: 2px solid; border-radius: 14px; background: linear-gradient(170deg, #0e1433, #06081a); min-height: 60vh; }",
    ".td-bigcard.td-goldscroll { min-height: 0; max-height: 72vh; }",
    ".td-score { display: flex; gap: 14px; align-items: center; flex-wrap: wrap; margin: 12px 0 14px; padding: 12px; border: 1px solid " +
      f.line +
      "; border-radius: 12px; background: rgba(6,9,24,0.88); }",
    ".td-score-legend { flex: 1; min-width: 180px; display: grid; gap: 6px; font-size: 13.5px; line-height: 1.35; }",
    ".td-pos { display: grid; gap: 6px; margin: 0 0 12px; }",
    ".td-pos-row { font-family: " +
      V +
      "; font-size: 12.5px; line-height: 1.4; padding: 7px 9px; border-radius: 8px; border: 1px solid " +
      f.line +
      "; background: rgba(8,11,28,0.8); }",
    ".td-ticker.td-ticker-hold .td-ticker-track { animation-play-state: paused; }",
    ".td-bigrows { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 14px; }",
    ".td-bigrow { border: 1px solid " +
      f.line +
      "; border-radius: 10px; padding: 16px 18px; background: rgba(6,9,24,0.85); }",
    ".td-bigrow .bk { display: block; font-family: " +
      V +
      "; font-size: 13px; letter-spacing: 1.2px; text-transform: uppercase; color: " +
      f.amber +
      "; margin-bottom: 6px; }",
    ".td-bigrow .bv { display: block; font-size: 18px; line-height: 1.5; color: " +
      f.text +
      "; }",
    "@media (max-width: 700px) { .td-bigcard { padding: 20px 16px; } .td-bigcard span { font-size: inherit; } .td-bigwrap .td-panel, .td-podzoom { padding: 18px 14px; } .td-bigrows { grid-template-columns: 1fr; } }",
    ".td-motto-plaque { position: relative; margin-top: 10px; padding: 10px 28px; border: 2px solid #d4af37; border-radius: 10px; background: linear-gradient(135deg, #10142c 0%, #191529 50%, #0b0e20 100%); box-shadow: 0 0 24px rgba(212,175,55,0.22), inset 0 0 32px rgba(212,175,55,0.08); text-align: center; }",
    ".td-motto-plaque .rivet { position: absolute; width: 8px; height: 8px; border-radius: 50%; background: radial-gradient(circle at 35% 35%, #fff4c2, #b88a1e 70%, #5c4308); box-shadow: 0 0 4px rgba(212,175,55,0.6); }",
    ".td-motto-plaque .rivet.tl { top: 9px; left: 9px; } .td-motto-plaque .rivet.tr { top: 9px; right: 9px; } .td-motto-plaque .rivet.bl { bottom: 9px; left: 9px; } .td-motto-plaque .rivet.br { bottom: 9px; right: 9px; }",
    ".td-motto-kicker { font-size: 10px; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; color: #d4af37; margin-bottom: 4px; text-shadow: 0 0 8px rgba(212,175,55,0.45); }",
    ".td-motto-quote { margin: 0; font-size: clamp(14px, 1.7vw, 19px); font-weight: 800; line-height: 1.3; letter-spacing: 0.4px; color: #fff6d6; text-shadow: 0 0 12px rgba(212,175,55,0.35); }",
    ".td-charts-below { margin-top: 16px; border: 1px solid #d4af3766; border-radius: 12px; padding: 10px 12px; background: linear-gradient(180deg, #0b0f27, #070a1c); }",
    ".td-charts-head { display: flex; justify-content: space-between; gap: 8px; flex-wrap: wrap; font-family: " + V + "; font-size: 11.5px; font-weight: 800; letter-spacing: 1.6px; color: #d4af37; margin-bottom: 8px; }",
    ".td-charts-row { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr) minmax(0, 1fr); gap: 10px; align-items: stretch; }",
    ".td-pz-compact { display: grid; grid-template-columns: 124px minmax(0, 1fr); gap: 10px; align-items: center; }",
    ".td-pz-svg.sm { max-width: 122px; }",
    ".td-pz-legend.one { grid-template-columns: 1fr; gap: 3px; }",
    ".td-glance-dots { grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }",
    "@media (max-width: 1000px) { .td-charts-row { grid-template-columns: 1fr; } }",
    ".td-topcharts { margin-top: 10px; display: grid; gap: 10px; }",
    ".td-glance { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }",
    ".td-glance-card { border: 1px solid " + f.line + "; border-radius: 10px; padding: 8px 10px; background: linear-gradient(160deg, #0b0f27, #070a1c); min-width: 0; }",
    ".td-glance-h { display: flex; justify-content: space-between; gap: 8px; font-family: " + V + "; font-size: 10.5px; font-weight: 800; letter-spacing: 1.2px; color: #d4af37; margin-bottom: 4px; flex-wrap: wrap; }",
    ".td-glance-svg { display: block; width: 100%; height: auto; max-height: 128px; }",
    ".td-glance-dots { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 3px 6px; }",
    ".td-glance-dot { display: flex; align-items: center; gap: 5px; padding: 2px 6px; border-radius: 6px; border: 1px solid; background: rgba(7,10,28,0.9); color: " + f.text + "; cursor: pointer; font: inherit; text-align: left; min-width: 0; }",
    ".td-glance-dot .nm { font-size: 10px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }",
    ".td-pz-panel { border: 1px solid " + f.magenta + "88; border-radius: 12px; padding: 10px 12px; background: linear-gradient(160deg, #0d1230, #070a1c); box-shadow: 0 0 18px rgba(255,61,240,0.12); }",
    ".td-pz-piegrid { display: grid; grid-template-columns: minmax(180px, 250px) minmax(0, 1fr); gap: 14px; align-items: start; }",
    ".td-pz-svg { width: 100%; max-width: 230px; height: auto; overflow: visible; }",
    ".td-pz-legend { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 5px; }",
    ".td-pz-detail { border-radius: 10px; padding: 8px 10px; background: rgba(5,7,20,0.9); }",
    ".td-pz-rows { display: grid; gap: 2px; max-height: 150px; overflow-y: auto; }",
    ".td-pz-row { display: grid; gap: 2px; padding: 4px 2px 3px; cursor: pointer; }",
    ".td-pz-row:hover { background: rgba(34,240,255,0.06); }",
    "@media (max-width: 900px) { .td-glance { grid-template-columns: 1fr; } .td-pz-piegrid { grid-template-columns: 1fr; } }",
    ".td-drop { margin-top: 10px; border: 1px solid #d4af3766; border-radius: 9px; background: linear-gradient(180deg, #0b0f27, #070a1c); overflow: hidden; }",
    ".td-drop-toggle { display: flex; justify-content: space-between; align-items: center; gap: 10px; width: 100%; padding: 9px 14px; border: 0; background: transparent; color: #f5d76e; font: inherit; font-family: " + V + "; font-size: 12.5px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; cursor: pointer; text-align: left; }",
    ".td-drop-toggle:hover { background: rgba(212,175,55,0.08); }",
    ".td-drop-caret { color: #22f0ff; }",
    ".td-drop-hint { font-size: 10.5px; color: #22f0ff; letter-spacing: 1px; white-space: nowrap; }",
    ".td-drop-body { padding: 0 12px 12px; }",
    ".td-drop-body > .td-panel { margin-top: 0 !important; }",
    ".td-bots-section { margin-top: 12px; border: 1px solid " + f.line + "; border-radius: 10px; padding: 12px; background: linear-gradient(180deg, #0e1230, #0a0d1f); }",
    ".td-bots-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 10px; }",
    ".td-bots-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(178px, 1fr)); gap: 8px; }",
    ".td-bot-card { display: block; text-align: left; padding: 8px 10px; border-radius: 8px; border: 1px solid; background: rgba(6,9,24,0.92); color: " + f.text + "; cursor: pointer; font: inherit; min-width: 0; }",
    ".td-bot-card:hover { transform: translateY(-1px); }",
    ".td-bot-name { font-size: 13px; font-weight: 700; margin-top: 4px; line-height: 1.25; }",
    ".td-bot-pos { font-family: " + V + "; font-size: 10.5px; color: " + f.dim + "; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }",
    ".td-stats.top { margin-top: 0; }",
    ".hv-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin-top: 8px; }",
    ".hv-head { display: flex; justify-content: space-between; gap: 8px; flex-wrap: wrap; font-family: " + V + "; font-size: 11.5px; font-weight: 800; letter-spacing: 1.4px; color: #d4af37; margin-bottom: 8px; }",
    ".hv-tiles { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; margin-bottom: 8px; }",
    ".hv-tile { border: 1px solid; border-radius: 8px; padding: 6px 8px; background: rgba(7,10,28,0.9); }",
    ".hv-tile-k { font-family: " + V + "; font-size: 9.5px; color: " + f.dim + "; letter-spacing: 1px; text-transform: uppercase; }",
    ".hv-tile-v { font-family: " + V + "; font-size: 17px; font-weight: 800; margin-top: 2px; }",
    ".hv-tile-s { font-family: " + V + "; font-size: 10.5px; color: " + f.dim + "; }",
    ".hv-svg { display: block; width: 100%; height: auto; }",
    ".hv-split { display: flex; height: 8px; border-radius: 4px; overflow: hidden; background: #12183a; margin-bottom: 6px; }",
    ".hv-poslist { display: grid; gap: 3px; max-height: 260px; overflow-y: auto; }",
    ".hv-pos { display: grid; grid-template-columns: 92px minmax(0, 1fr) 44px 70px 64px; gap: 6px; align-items: center; font-family: " + V + "; font-size: 10.5px; }",
    ".hv-pos-bot { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: " + f.text + "; }",
    ".hv-pos-not { color: " + f.dim + "; text-align: right; }",
    ".hv-pos-bar { width: 100%; height: 12px; }",
    ".hv-pill { border: 1px solid; border-radius: 999px; padding: 1px 6px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }",
    ".hv-gauge { display: flex; flex-direction: column; align-items: center; }",
    ".hv-gauge-l { font-family: " + V + "; font-size: 10px; color: " + f.text + "; margin-top: -2px; }",
    ".hv-pods { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 5px; margin-top: 8px; }",
    ".hv-pod { display: flex; align-items: center; gap: 6px; border: 1px solid; border-radius: 7px; padding: 4px 8px; font-size: 11px; }",
    ".hv-pod-n { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }",
    ".hv-progress { height: 8px; border-radius: 4px; background: #12183a; overflow: hidden; margin-bottom: 8px; }",
    ".hv-progress span { display: block; height: 100%; background: linear-gradient(90deg, #39ff88, #22f0ff); }",
    ".hv-miles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }",
    ".hv-mile { display: flex; align-items: center; gap: 8px; border: 1px solid; border-radius: 8px; padding: 6px 8px; }",
    ".hv-mile-n { width: 18px; height: 18px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 800; flex-shrink: 0; }",
    ".hv-mile-l { font-family: " + V + "; font-size: 11px; font-weight: 800; letter-spacing: 0.8px; }",
    ".hv-mile-s { font-family: " + V + "; font-size: 10px; color: " + f.dim + "; }",
    "@media (max-width: 900px) { .hv-grid { grid-template-columns: 1fr; } .hv-pos { grid-template-columns: 84px minmax(0, 1fr) 60px; } .hv-pos-not, .hv-pos-bar { display: none; } }",
    ".td-hero-banner { width: 100%; border-radius: 12px; overflow: hidden; box-shadow: 0 0 26px rgba(34,240,255,0.22), 0 0 40px rgba(57,255,136,0.10); border: 1px solid rgba(180,200,220,0.35); line-height: 0; }",
    ".td-hero-banner img { display: block; width: 100%; height: auto; border-radius: 12px; }",
    ".td-subbar { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-top: 10px; padding: 8px 12px; border: 1px solid " +
      f.line +
      "; border-radius: 10px; background: rgba(10,13,31,0.85); }",
    ".td-ticker-item { display: inline-flex; align-items: center; gap: 8px; padding: 0 22px; font-size: 13.5px; letter-spacing: 0.5px; }",
    ".td-wrap { max-width: 1340px; margin: 0 auto; padding: 18px 16px 0; }",
    ".td-panel { background: linear-gradient(180deg, " +
      f.panel2 +
      ", " +
      f.panel +
      "); border: 1px solid " +
      f.line +
      "; border-radius: 10px; padding: 16px; box-shadow: inset 0 0 30px rgba(34,240,255,0.04); }",
    ".td-h { font-size: 15px; letter-spacing: 2px; text-transform: uppercase; color: " +
      f.cyan +
      "; margin: 0 0 10px; text-shadow: 0 0 8px rgba(34,240,255,0.6); }",
    ".td-hero { display: grid; grid-template-columns: minmax(0, 1.38fr) minmax(320px, 0.92fr); gap: 16px; margin-top: 16px; align-items: start; }",
    ".td-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 16px; }",
    ".td-stat { text-align: left; font-family: " +
      V +
      "; color: " +
      f.text +
      "; cursor: pointer; position: relative; transition: border-color 0.2s, transform 0.2s; }",
    ".td-stat:hover { transform: translateY(-2px); }",
    ".td-stat.on { border-color: " +
      f.cyan +
      "; box-shadow: 0 0 18px rgba(34,240,255,0.45); }",
    ".td-stat .tap { position: absolute; top: 10px; right: 10px; font-size: 10px; color: " +
      f.cyan +
      "; letter-spacing: 1px; }",
    "@keyframes tdIn { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }",
    ".td-break { animation: tdIn 0.35s ease-out; }",
    ".td-stat { background: " +
      f.panel +
      "; border: 1px solid " +
      f.line +
      "; border-radius: 8px; padding: 12px 14px; animation: tdGlow 4s ease-in-out infinite; }",
    ".td-stat .k { font-size: 11px; color: " +
      f.dim +
      "; letter-spacing: 1.5px; text-transform: uppercase; }",
    ".td-stat .v { font-size: 24px; font-weight: 700; margin-top: 4px; }",
    ".td-stat .s { font-size: 12px; color: " + f.dim + "; margin-top: 3px; }",
    ".td-dot { width: 9px; height: 9px; border-radius: 50%; display: inline-block; background: " +
      f.green +
      "; box-shadow: 0 0 10px " +
      f.green +
      "; animation: tdPulse 1.2s ease-in-out infinite; }",
    ".td-btn { font-family: " +
      V +
      "; font-size: 12px; letter-spacing: 1px; padding: 6px 12px; border-radius: 6px; border: 1px solid " +
      f.line +
      "; background: #0b0f26; color: " +
      f.dim +
      "; cursor: pointer; text-transform: uppercase; }",
    ".td-btn.on { color: #05060f; background: " +
      f.cyan +
      "; border-color: " +
      f.cyan +
      "; box-shadow: 0 0 14px rgba(34,240,255,0.6); }",
    ".td-table { width: 100%; border-collapse: collapse; font-size: 12.5px; }",
    ".td-table th { text-align: left; color: " +
      f.dim +
      "; font-weight: 500; letter-spacing: 1px; text-transform: uppercase; font-size: 10.5px; padding: 7px 8px; border-bottom: 1px solid " +
      f.line +
      "; }",
    ".td-table td { padding: 7px 8px; border-bottom: 1px solid rgba(29,36,80,0.6); }",
    ".td-table tr.td-click { cursor: pointer; }",
    ".td-table tr:hover td { background: rgba(34,240,255,0.07); }",
    ".td-table tr.td-sel td { background: rgba(34,240,255,0.14); }",
    ".td-num { text-align: right !important; font-variant-numeric: tabular-nums; }",
    ".td-kv { display: grid; grid-template-columns: 128px 1fr; gap: 7px 12px; font-size: 13px; }",
    ".td-kv .k { color: " + f.dim + "; }",
    ".td-eq { display: inline-flex; gap: 2px; align-items: flex-end; height: 12px; }",
    ".td-eq i { width: 3px; background: " +
      f.green +
      "; display: block; height: 100%; transform-origin: bottom; animation: tdBar 0.9s ease-in-out infinite; }",
    ".td-scroll { overflow-x: auto; touch-action: pan-x pan-y; -webkit-overflow-scrolling: touch; }",
    "@media (max-width: 1080px) { .td-hero { grid-template-columns: 1fr; } .td-stats { grid-template-columns: repeat(2, 1fr); } }",
    "@media (max-width: 700px) { .td-wrap { padding: 12px 10px 0; } .td-subbar { align-items: stretch; } .td-subbar select { width: 100%; max-width: 100%; } .td-livepill { white-space: normal; line-height: 1.4; } .td-stat .v { font-size: 20px; } }",
    "@keyframes tdGoldShift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }",
    "@keyframes tdBadgeGlow { 0%, 100% { box-shadow: 0 0 10px rgba(212,175,55,0.45), inset 0 0 12px rgba(57,255,136,0.12); } 50% { box-shadow: 0 0 22px rgba(57,255,136,0.55), inset 0 0 18px rgba(212,175,55,0.25); } }",
    ".td-mast { position: relative; padding: 14px 18px 12px; border: 1px solid rgba(212,175,55,0.55); border-radius: 12px; background: linear-gradient(135deg, #0b0d22 0%, #0a1230 45%, #0d0a1e 100%); box-shadow: 0 0 28px rgba(34,240,255,0.14), inset 0 0 40px rgba(212,175,55,0.06); overflow: hidden; }",
    ".td-mast::before { content: ''; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent); }",
    ".td-mast-rule { display: flex; align-items: center; gap: 10px; }",
    ".td-mast-rule.top { margin-bottom: 10px; }",
    ".td-mast-rule.bottom { margin-top: 12px; }",
    ".td-mast-rule span { flex: 1; height: 2px; background: linear-gradient(90deg, rgba(212,175,55,0), #d4af37 30%, #22f0ff 70%, rgba(34,240,255,0)); box-shadow: 0 0 8px rgba(212,175,55,0.5); }",
    ".td-mast-rule i { font-style: normal; color: #f5d76e; font-size: 11px; text-shadow: 0 0 8px #d4af37; }",
    ".td-mast-kicker { font-size: 10.5px; letter-spacing: 3.5px; color: #d4af37; text-transform: uppercase; margin-bottom: 6px; text-shadow: 0 0 6px rgba(212,175,55,0.5); }",
    ".td-mast-title { margin: 0; font-size: clamp(24px, 4.2vw, 42px); font-weight: 900; letter-spacing: 5px; text-transform: uppercase; line-height: 1.1; background: linear-gradient(100deg, #fff4c2 0%, #f5d76e 18%, #d4af37 34%, #ffffff 48%, #7df9ff 66%, #22f0ff 84%, #f5d76e 100%); background-size: 220% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent; filter: drop-shadow(0 0 10px rgba(34,240,255,0.45)) drop-shadow(0 0 18px rgba(212,175,55,0.35)); animation: tdGoldShift 7s ease-in-out infinite; }",
    ".td-mast-badge-row { display: flex; align-items: center; gap: 10px; margin-top: 10px; flex-wrap: wrap; }",
    ".td-mast-line { width: 46px; height: 1px; background: linear-gradient(90deg, #d4af37, #39ff88); }",
    ".td-mast-badge { display: inline-block; padding: 5px 14px; border-radius: 4px; border: 1.5px solid #d4af37; color: #f7e7a1; font-weight: 800; font-size: 12.5px; letter-spacing: 3px; background: linear-gradient(180deg, rgba(57,255,136,0.14), rgba(212,175,55,0.16)); text-shadow: 0 0 8px rgba(57,255,136,0.7); animation: tdBadgeGlow 3.2s ease-in-out infinite; }",
    ".td-mast-live { font-size: 11px; letter-spacing: 3px; color: #39ff88; border: 1px solid #39ff88; border-radius: 999px; padding: 3px 10px; text-shadow: 0 0 8px #39ff88; }",
    ".td-mast-sub { margin: 10px 0 0; color: #b9c3ee; font-size: 12.5px; letter-spacing: 0.4px; }",
    "@media (max-width: 640px) { .td-mast-title { letter-spacing: 2.5px; } .td-mast-badge { letter-spacing: 1.5px; font-size: 11px; } .td-mast-kicker { letter-spacing: 2px; } }",
    ".td-modal-back { position: fixed; inset: 0; background: rgba(5,6,15,0.78); z-index: 40; display: flex; align-items: flex-start; justify-content: center; padding: 28px 14px; overflow: auto; }",
    ".td-modal { width: min(760px, 100%); background: #0a0d1f; border: 1px solid #d4af37; border-radius: 12px; padding: 18px 18px 16px; box-shadow: 0 0 28px rgba(212,175,55,0.25); }",
    ".td-modal pre { white-space: pre-wrap; word-break: break-word; background: #070a1c; border: 1px solid " +
      f.line +
      "; border-radius: 8px; padding: 12px; font-size: 11.5px; line-height: 1.45; max-height: 42vh; overflow: auto; }",
  ].join(`
`),
  $7 = [
    {
      id: "core",
      name: "POD 1 · COMMAND & CORE DESK",
      color: f.cyan,
      x: 12,
      y: 492,
      w: 1256,
      h: 212,
    },
    {
      id: "listings",
      name: "POD 2 · LISTINGS & MEME-COIN HUNTERS",
      color: f.magenta,
      x: 12,
      y: 720,
      w: 620,
      h: 330,
    },
    {
      id: "exec",
      name: "POD 3 · EXECUTION & MICROSTRUCTURE",
      color: f.green,
      x: 648,
      y: 720,
      w: 620,
      h: 330,
    },
    {
      id: "strategy",
      name: "POD 4 · STRATEGY PODS",
      color: f.violet,
      x: 12,
      y: 1066,
      w: 620,
      h: 330,
    },
    {
      id: "riskqa",
      name: "POD 5 · RISK, FEES & QA",
      color: f.red,
      x: 648,
      y: 1066,
      w: 620,
      h: 330,
    },
  ],
  ze = 1280,
  ht = 1410,
  Qe = 236,
  Yl = { x: 318, y: 248, w: 624, h: 230 },
  ia = [
    "#1b6cff",
    "#7a3cff",
    "#1f9d55",
    "#c2410c",
    "#334155",
    "#d63384",
    "#f5d76e",
    "#0f172a",
    "#8b5a2b",
    "#e5e7eb",
  ],
  sa = [
    "#f1c39a",
    "#d9a273",
    "#f6d2b0",
    "#c98a5b",
    "#e8b98a",
    "#e0a878",
    "#8d5a3b",
  ],
  aa = ["#1f2a5a", "#2b2450", "#1d3a3a", "#3a2333", "#2a2f45", "#23304f"],
  Ee = c0["BTC/USD"],
  be = c0["SOL/USD"],
  T1 = [
    ["S16", "SOL 4h ROC + SMA swing", "SOL", "LONG", 5.06],
    ["S11", "BTC 1h Dual-EMA + ADX", "BTC", "LONG", 3.23],
    ["S29", "BTC 1h ATR volume breakout", "BTC", "LONG", 3.23],
    ["S30", "BTC 4h Donchian swing", "BTC", "LONG", 3.23],
    ["S50", "SOL 4h SuperTrend swing", "SOL", "LONG", 2.53],
    ["S10", "BTC 1h MACD trend rider", "BTC", "LONG", 0.41],
    ["S23", "BTC 4h trend-pullback swing", "BTC", "SHORT", -2.67],
    ["S27", "SOL 4h Keltner channel fade", "SOL", "SHORT", -7.37],
  ],
  $0 = { equity: 50008.33, net: 8.33, open: 8, tick: 12, asOf: "11:51 AM PT" },
  g0 = {
    btcEq: 9958.52,
    solEq: 9969.11,
    btcQty: 0.214,
    btcEntry: 46583,
    btcStop: 50309.64,
    solQty: 167.52,
    solEntry: 59.51,
    solStop: 64.27,
    asOf: "Dec 19, 10:31 PM PT",
  },
  zl = [
    {
      id: "hefe",
      name: "El Hefé · Chief of Staff",
      short: "EL HEFÉ",
      pod: "podium",
      color: f.amber,
      status: "PAPER",
      chart: null,
      callouts: [
        "DESK " + xe(Ce.activeNet, 2),
        "27 ON THE FLOOR",
        "PAPER ONLY",
        "1x PLAN OK",
      ],
      doing:
        "Running the bullpen from the command podium and keeping all 26 specialist bots in paper mode.",
      rows: [
        [
          "Active accounts",
          D(Ce.activeEquity, 2) +
            " in spot + futures paper (" +
            xe(Ce.activeNet, 2) +
            ")",
        ],
        [
          "Open positions",
          "One Bitcoin buy on the spot desk; futures desk is flat",
        ],
        ["Floor", "26 specialist bots in 5 pods, all reporting to El Hefé"],
        [
          "Next step",
          "Stay paper-only and review Wave 3 results before any live plan",
        ],
      ],
    },
    {
      id: "intel",
      name: "Market Intel & Signals",
      short: "MARKET INTEL",
      pod: "core",
      color: f.cyan,
      status: "ACTIVE",
      chart: "BTC/USD",
      callouts: [
        "BTC " + D(Ee.last, 0),
        "SOL " + D(be.last, 2),
        "SCAN OK",
        "FUNDING LIVE",
      ],
      doing:
        "Scanning Bitcoin and Solana every 15 minutes and feeding signals to the rest of the floor.",
      rows: [
        [
          "Bitcoin",
          D(Ee.last, 2) +
            ", " +
            je(Ee.change24) +
            " over 24 hours, leaning " +
            Ee.bias,
        ],
        [
          "Solana",
          D(be.last, 2) +
            ", " +
            je(be.change24) +
            " over 24 hours, leaning " +
            be.bias,
        ],
        [
          "Funding",
          "Bitcoin futures funding " +
            je(Ee.fundingAnn, 1) +
            " a year · Solana " +
            je(be.fundingAnn, 1) +
            " a year",
        ],
        [
          "Next step",
          "Next 15-minute scan; pass fresh signals to the traders and strategy pods",
        ],
      ],
    },
    {
      id: "spot",
      name: "Crypto Spot Trader",
      short: "SPOT TRADER",
      pod: "core",
      color: f.green,
      status: "ACTIVE",
      chart: "BTC/USD",
      callouts: [
        "BTC LONG " + xe($.btcUnreal, 0),
        "TP " + D($.btcTp, 0),
        "NO CHASING",
        "SELL!",
      ],
      doing:
        "Holding a Bitcoin buy and waiting for the price to reach the take-profit target.",
      rows: [
        ["Balance", D($.equity, 2) + " in paper money (started at $10,000)"],
        [
          "Open position",
          "Bought " +
            $.btcQty.toFixed(6) +
            " BTC at " +
            D($.btcEntry, 2) +
            ", now " +
            D($.btcMark, 2),
        ],
        [
          "Profit / loss",
          xe($.btcUnreal, 2) + " on the Bitcoin position so far (before fees)",
        ],
        [
          "Next step",
          "Sell at " +
            D($.btcTp, 2) +
            " (+3.5%) or exit at " +
            D($.btcStop, 2) +
            " to limit a loss",
        ],
      ],
    },
    {
      id: "futures",
      name: "Crypto Futures Trader",
      short: "FUTURES TRADER",
      pod: "core",
      color: f.orange,
      status: "WATCHING",
      chart: "SOL/USD",
      callouts: ["FLAT", "1x ONLY", "LAT 738ms", "WAITING"],
      doing:
        "Running the futures paper account with no open trades, waiting for a Wave 3 strategy signal.",
      rows: [
        ["Balance", D(H0.equity, 2) + " in paper money (started at $10,000)"],
        ["Open positions", "None right now"],
        [
          "Profit / loss",
          xe(H0.net, 2) +
            " from 6 short test trades, all small losses from fees",
        ],
        [
          "Next step",
          "Trade the top Wave 3 strategies at 1x leverage; 3x is blocked",
        ],
      ],
    },
    {
      id: "lab",
      name: "Strategy & Backtest Lab",
      short: "STRATEGY LAB",
      pod: "core",
      color: f.violet,
      status: "ACTIVE",
      chart: null,
      callouts: ["S50 +$117", "4 PROMOTE", "TICK #" + $0.tick, "50 STRATS"],
      doing:
        "Testing 50 Bitcoin and Solana futures strategies on paper to find the ones worth promoting.",
      rows: [
        ["Strategies tested", "50 strategies, each with $1,000 paper money"],
        [
          "Ready to promote",
          "4 candidates: S50 +$117.14 · S44 +$46.04 · S33 +$43.46 · S49 +$7.34",
        ],
        [
          "Paper loop",
          "Tick #" +
            $0.tick +
            " · " +
            $0.open +
            " strategies holding a paper position",
        ],
        [
          "Next step",
          "A strategy needs at least 20 paper trades before it can be promoted",
        ],
      ],
    },
    {
      id: "risk",
      name: "Risk & Liquidation Manager",
      short: "RISK MANAGER",
      pod: "core",
      color: f.red,
      status: "ACTIVE",
      chart: null,
      callouts: ["RISK OK", "DD 0.00%", "BREAKER ARMED", "EXP 10.1%"],
      doing:
        "Checking every 15 minutes that losses and borrowed-money risk stay inside the safety limits.",
      rows: [
        ["Status", "OK · emergency stop not triggered"],
        ["Today's drop", Ce.dailyDd.toFixed(2) + "% (trading stops at 3%)"],
        [
          "Drop from peak",
          Ce.totalDdPeak.toFixed(2) + "% (trading stops at 10%)",
        ],
        [
          "Next step",
          "Keep watching. Money in trades is " +
            Ce.grossPct.toFixed(1) +
            "% of the account",
        ],
      ],
    },
    {
      id: "ledger",
      name: "Performance & Ledger Analyst",
      short: "LEDGER ANALYST",
      pod: "core",
      color: "#ffd166",
      status: "ACTIVE",
      chart: null,
      callouts: ["1x +$348", "3x FAILS", "FEES -76%", "BOOKS OK"],
      doing:
        "Adding up profit, loss and fees across every paper account on the desk.",
      rows: [
        [
          "Active accounts",
          D(Ce.activeEquity, 2) +
            " in spot and futures (" +
            xe(Ce.activeNet, 2) +
            ")",
        ],
        [
          "Whole desk",
          D(Ea.combinedEquity, 2) +
            " of $40,000 including the daily-signal accounts (Dec 19 ledger)",
        ],
        ["Fees saved", "Strategy fees fell from $4,024 to $981.88 in Wave 3"],
        [
          "Next step",
          "Compare leverage: 1x +$348.55 passes, 3x fails the 10% loss limit",
        ],
      ],
    },
    {
      id: "meme",
      name: "Meme-Coin Listing Sniper",
      short: "MEME SNIPER",
      pod: "listings",
      color: f.magenta,
      status: "ACTIVE",
      chart: null,
      callouts: ["NEW LISTS?", "KRAKEN SCAN", "CB SCAN", "SNIPE READY"],
      doing:
        "Watching Coinbase and Kraken for brand-new coin listings and checking when each one first traded.",
      rows: [
        ["Watching", "806 Coinbase pairs and 717 Kraken pairs"],
        [
          "Recent listings",
          "8 Coinbase listings tracked: PEARL, CARD, STABLE, RITUAL, AXIS, DATA, WHUF, PONS",
        ],
        ["Found this run", "No brand-new listing"],
        [
          "Next step",
          "Flag any new listing to El Hefé before anyone trades it",
        ],
      ],
    },
    {
      id: "solscan",
      name: "Solana Ecosystem Scanner",
      short: "SOL ECO SCAN",
      pod: "listings",
      color: f.magenta,
      status: "ACTIVE",
      chart: "SOL/USD",
      callouts: ["BONK WIF?", "DEX POOLS", "TRENDING", "LIQUIDITY?"],
      doing:
        "Scanning Solana meme coins and DEX pools for trending tokens, volume and liquidity.",
      rows: [
        [
          "Scanning",
          "Solana ecosystem tokens such as JUP, RAY, BONK, WIF, POPCAT, PNUT",
        ],
        ["Checks", "Trading volume, pool liquidity, buys vs sells"],
        ["Mode", "Research only, no trades"],
        [
          "Next step",
          "Send promising Solana tokens to the listings pod for review",
        ],
      ],
    },
    {
      id: "xlist",
      name: "UTC Drop Window Scout",
      short: "UTC DROP SCOUT",
      pod: "listings",
      color: f.magenta,
      status: "ACTIVE",
      chart: null,
      callouts: ["UTC OPEN", "DROP TIME?", "FUNDING WIN", "SCOUTING"],
      doing:
        "Watching the daily UTC open window, scheduled listing times and hourly funding windows.",
      rows: [
        [
          "Daily open",
          "Scans 3:45–4:30 PM PST (23:45–00:30 UTC) around the daily candle open",
        ],
        [
          "Listing calendar",
          "Alerts 15 minutes before announced listing times",
        ],
        ["Mode", "Research only"],
        ["Next step", "Log the next UTC window"],
      ],
    },
    {
      id: "volspike",
      name: "Volume Spike Detector",
      short: "VOLUME SPIKES",
      pod: "listings",
      color: f.magenta,
      status: "ACTIVE",
      chart: null,
      callouts: ["VOL SPIKE?", "145 CB PAIRS", "601 KR PAIRS", "SCREENING"],
      doing:
        "Screening liquid coins on Coinbase and Kraken for unusual jumps in trading volume.",
      rows: [
        [
          "Screened",
          "145 Coinbase pairs (35 liquid) and 601 Kraken pairs (45 liquid)",
        ],
        [
          "Shortlist",
          "About 20 high-volume coins including ZEC, HYPE, TAO, SUI, ENA",
        ],
        ["Mode", "Research only"],
        [
          "Next step",
          "Alert the floor when a shortlisted coin shows a volume spike",
        ],
      ],
    },
    {
      id: "social",
      name: "Social & Sentiment Radar",
      short: "SENTIMENT",
      pod: "listings",
      color: f.magenta,
      status: "ACTIVE",
      chart: null,
      callouts: ["FEAR 13", "ETF FLOWS", "X FEED", "HYPE CHECK"],
      doing:
        "Reading crypto social posts and ETF flow updates to gauge market mood.",
      rows: [
        ["Market mood", "Fear & Greed reported at 13 (Extreme Fear)"],
        [
          "ETF flows",
          "Bitcoin ETFs saw about $902M of outflows in the week of Dec 14–18",
        ],
        ["Mode", "Research only"],
        ["Next step", "Pass mood changes to Market Intel"],
      ],
    },
    {
      id: "book",
      name: "Orderbook & Liquidity Analyst",
      short: "ORDERBOOK",
      pod: "exec",
      color: f.green,
      status: "ACTIVE",
      chart: "BTC/USD",
      callouts: [
        "BTC BOOK",
        "SOL BOOK",
        "DEPTH OK",
        "IMB " + Ee.bookImbalance.toFixed(2),
      ],
      doing:
        "Measuring how much buy and sell liquidity sits near the current price.",
      rows: [
        [
          "Bitcoin book",
          "Buyers vs sellers imbalance " + Ee.bookImbalance.toFixed(2),
        ],
        [
          "Solana book",
          "Buyers vs sellers imbalance " + be.bookImbalance.toFixed(2),
        ],
        ["Spread", "Bitcoin and Solana spreads are tight right now"],
        ["Next step", "Tell traders when liquidity thins out"],
      ],
    },
    {
      id: "slip",
      name: "BTC Spot Specialist",
      short: "BTC SPOT",
      pod: "exec",
      color: f.green,
      status: "ACTIVE",
      chart: "BTC/USD",
      callouts: [
        "BTC LONG " + xe($.btcUnreal, 0),
        "MAKER ONLY",
        "TP " + D($.btcTp, 0),
        "BS RULES",
      ],
      doing:
        "Managing the open Bitcoin spot paper position and watching for maker-limit entries.",
      rows: [
        [
          "Open position",
          "Bought " +
            $.btcQty.toFixed(6) +
            " BTC at " +
            D($.btcEntry, 2) +
            ", now " +
            D($.btcMark, 2),
        ],
        ["Profit so far", xe($.btcUnreal, 2) + " before fees"],
        [
          "Exit plan",
          "Take profit " + D($.btcTp, 2) + " · stop " + D($.btcStop, 2),
        ],
        ["Mode", "Paper only"],
      ],
    },
    {
      id: "basis",
      name: "Funding & Basis Analyst",
      short: "FUNDING/BASIS",
      pod: "strategy",
      color: f.green,
      status: "ACTIVE",
      chart: null,
      callouts: ["BTC FUND +", "SOL FUND -", "BASIS", "CARRY?"],
      doing:
        "Tracking futures funding payments and the gap between futures and spot prices.",
      rows: [
        [
          "Bitcoin funding",
          je(Ee.fundingAnn, 1) +
            " a year · basis +" +
            Ee.basisBps.toFixed(2) +
            " bps",
        ],
        [
          "Solana funding",
          je(be.fundingAnn, 1) +
            " a year · basis +" +
            be.basisBps.toFixed(2) +
            " bps",
        ],
        ["Snapshot", "Kraken funding & basis baseline taken 12:02 PM PT"],
        [
          "Next step",
          "Flag funding costs that would eat into short-term trades",
        ],
      ],
    },
    {
      id: "latency",
      name: "SOL Spot Specialist",
      short: "SOL SPOT",
      pod: "exec",
      color: f.green,
      status: "WATCHING",
      chart: "SOL/USD",
      callouts: ["SOL FLAT", "WATCHING", "RANGE BUY?", "XS RULES"],
      doing:
        "Watching Solana spot for a maker-limit entry; no Solana spot position is open.",
      rows: [
        ["Position", "None (flat)"],
        [
          "Solana price",
          D(be.last, 2) + ", " + je(be.change24) + " over 24 hours",
        ],
        [
          "Waiting for",
          "A pullback that passes the no-chase check, or a range-low buy while ranging",
        ],
        ["Mode", "Paper only"],
      ],
    },
    {
      id: "maker",
      name: "BTC Perp Specialist",
      short: "BTC PERP",
      pod: "exec",
      color: f.green,
      status: "WATCHING",
      chart: "BTC/USD",
      callouts: ["BTC PERP", "FLAT", "1x ONLY", "BP RULES"],
      doing:
        "Ready to carry out Bitcoin perpetual-futures paper signals from the strategy pods; nothing is open.",
      rows: [
        ["Position", "Futures desk is flat"],
        ["Fees", "0.095% maker / 0.10% taker"],
        ["Futures tests", H0.closed + " closed, net " + xe(H0.net, 2)],
        ["Mode", "Paper only"],
      ],
    },
    {
      id: "regime",
      name: "Regime & Volatility Classifier",
      short: "REGIME",
      pod: "strategy",
      color: f.violet,
      status: "ACTIVE",
      chart: "BTC/USD",
      callouts: ["BTC RANGING", "SOL RANGING", "NO FLUSH", "12:02 PM"],
      doing:
        "Labeling whether Bitcoin and Solana are trending, ranging, or in a sudden volatility flush.",
      rows: [
        ["Bitcoin", "Ranging, neutral direction (12:02 PM PT)"],
        ["Solana", "Ranging with a bullish tilt on the 4-hour chart"],
        ["Volatility", "No sudden volatility flush right now"],
        [
          "Next step",
          "Tell strategy pods which style fits: ranging favors mean reversion",
        ],
      ],
    },
    {
      id: "meanrev",
      name: "Mean Reversion Pod",
      short: "MEAN REVERSION",
      pod: "strategy",
      color: f.violet,
      status: "ACTIVE",
      chart: null,
      callouts: ["S44 +$46", "BB REVERT", "AUDIT", "RANGE FIT"],
      doing:
        "Auditing strategies that buy dips and sell spikes back toward the average price.",
      rows: [
        [
          "Lead strategy",
          "S44 BTC 1h Bollinger Band reversion, +$46.04 backtest, promote candidate",
        ],
        ["Market fit", "Both markets are ranging, which suits mean reversion"],
        ["Mode", "Paper only"],
        ["Next step", "Keep auditing results against the promotion rules"],
      ],
    },
    {
      id: "momentum",
      name: "Trend & Momentum Pod",
      short: "TREND/MOMENTUM",
      pod: "strategy",
      color: f.violet,
      status: "ACTIVE",
      chart: null,
      callouts: ["S50 +$117", "TREND", "S10 WATCH", "PAUSE?"],
      doing:
        "Following trend-riding strategies such as SuperTrend, MACD and moving-average crossovers.",
      rows: [
        ["Lead strategy", "S50 SOL 4h SuperTrend swing, +$117.14 backtest"],
        ["Watching", "S10 BTC 1h MACD trend rider, +$32.47"],
        ["Market fit", "Trend strategies pause while markets are ranging"],
        ["Next step", "Wait for a confirmed trend before leaning on momentum"],
      ],
    },
    {
      id: "grid",
      name: "SOL Perp Specialist",
      short: "SOL PERP",
      pod: "exec",
      color: f.green,
      status: "ACTIVE",
      chart: "SOL/USD",
      callouts: ["SOL PERP", "S49 GRID", "FLAT", "XP RULES"],
      doing:
        "Ready to carry out Solana perpetual-futures paper signals, including the S49 grid when the regime allows it.",
      rows: [
        ["Position", "No Solana futures position open"],
        [
          "Grid",
          "S49 SOL 15m ATR-anchored grid, +$7.34 backtest, runs only when enabled by the regime check",
        ],
        ["Solana price", D(be.last, 2)],
        ["Mode", "Paper only"],
      ],
    },
    {
      id: "breakout",
      name: "Breakout Strategy Pod",
      short: "BREAKOUT",
      pod: "strategy",
      color: f.violet,
      status: "ACTIVE",
      chart: null,
      callouts: ["S33 +$43", "BREAKOUT", "S31 WATCH", "VOL CHECK"],
      doing:
        "Testing strategies that enter when price breaks out of a range on strong volume.",
      rows: [
        [
          "Lead strategy",
          "S33 SOL 1h ATR volatility breakout, +$43.46 backtest",
        ],
        ["Watching", "S31 BTC 15m volume-confirmed breakout"],
        ["Market fit", "Breakouts are on caution while markets range"],
        ["Next step", "Keep paper testing breakouts"],
      ],
    },
    {
      id: "capital",
      name: "Capital Allocation Manager",
      short: "CAPITAL ALLOC",
      pod: "riskqa",
      color: f.red,
      status: "ACTIVE",
      chart: null,
      callouts: ["100% CASH", "0 PROMOTED", "12:03 PM", "RESERVE"],
      doing:
        "Deciding how paper money would be split once a strategy is officially promoted.",
      rows: [
        [
          "Promoted strategies",
          "None yet; the best are only promote candidates",
        ],
        [
          "Allocation",
          "100% paper cash reserve until a strategy passes the paper promotion gate",
        ],
        ["Reference", "Report written 12:03 PM PT"],
        ["Next step", "Re-check when a strategy reaches 20 paper trades"],
      ],
    },
    {
      id: "ptr",
      name: "Post-Trade Reviewer",
      short: "TRADE REVIEW",
      pod: "riskqa",
      color: f.red,
      status: "ACTIVE",
      chart: null,
      callouts: ["REVIEWING", "LAB TRADES", "SPOT LOG", "LESSONS"],
      doing:
        "Reviewing finished paper trades and lab results to find what worked and what lost money.",
      rows: [
        ["Futures tests", "6 closed, 0 wins, mostly lost to fees"],
        ["Spot", "1 open Bitcoin buy, no closed trades yet"],
        ["Mode", "Review only"],
        ["Next step", "Share lessons with the strategy pods"],
      ],
    },
    {
      id: "fees",
      name: "Fee & Slippage Auditor",
      short: "FEE & SLIPPAGE",
      pod: "riskqa",
      color: f.red,
      status: "ACTIVE",
      chart: null,
      callouts: ["FEES -76%", "$981 W3", "DRAG CHECK", "MAKER WINS"],
      doing: "Measuring how much fees eat out of each strategy's profits.",
      rows: [
        [
          "Wave 3 fees",
          "$981.88 across 614 trades, down from $4,024 in Wave 2",
        ],
        ["Fee model", "Coinbase Advanced Intro rates"],
        ["Watch", "Some strategies lose 40–100% of gross gains to fees"],
        ["Next step", "Flag strategies where fees wipe out profits"],
      ],
    },
    {
      id: "dd",
      name: "Drawdown & Circuit Breaker",
      short: "DRAWDOWN",
      pod: "riskqa",
      color: f.red,
      status: "ACTIVE",
      chart: null,
      callouts: ["DD OK", "3% DAILY", "10% MAX", "WATCHING"],
      doing: "Watching how far each account and strategy falls from its peak.",
      rows: [
        ["Desk today", Ce.dailyDd.toFixed(2) + "% drop (limit 3%)"],
        ["From peak", Ce.totalDdPeak.toFixed(2) + "% (limit 10%)"],
        ["Leverage", "3x benchmark hit 14.95% drop, which fails"],
        ["Next step", "Alert Risk Manager if any drop nears a limit"],
      ],
    },
    {
      id: "qa",
      name: "Correlation & Exposure Guard",
      short: "CORRELATION",
      pod: "riskqa",
      color: f.red,
      status: "ACTIVE",
      chart: null,
      callouts: ["BTC/SOL CORR", "EXPOSURE", "STACKING", "GUARD"],
      doing:
        "Checking whether Bitcoin and Solana positions pile up the same risk, and how much money is in trades.",
      rows: [
        [
          "Exposure",
          D(Ce.btcExposure, 2) +
            " net Bitcoin (" +
            Ce.grossPct.toFixed(1) +
            "% of equity) · Solana none",
        ],
        [
          "Rules",
          "Treat BTC and SOL as one bucket if 72h correlation is above 0.8",
        ],
        ["Mode", "Paper only"],
        ["Next step", "Flag any same-direction stacking across pods"],
      ],
    },
  ];
function V9() {
  const l = [];
  zl.filter((m) => m.pod === "core").forEach((m, p) =>
    l.push({ ...m, x: 112 + p * 211, y: 604 }),
  );
  for (const m of ["listings", "exec", "strategy", "riskqa"]) {
    const p = $7.find((h) => h.id === m);
    zl.filter((h) => h.pod === m).forEach((h, c) => {
      const S = c < 3 ? p.x + 106 + c * 204 : p.x + 208 + (c - 3) * 204,
        b = c < 3 ? p.y + 116 : p.y + 254;
      l.push({ ...h, x: S, y: b });
    });
  }
  const d = zl.find((m) => m.id === "hefe");
  return (
    l.push({ ...d, x: 640, y: 414 }),
    l.map((m, p) => ({
      ...m,
      seed: p,
      hair: ia[(p * 3) % ia.length],
      skin: sa[(p * 5) % sa.length],
      suit: aa[p % aa.length],
    }))
  );
}
const M0 = V9();
function lt(l) {
  return M0.find((a) => a.id === l) ?? M0[0];
}
const K9 = { x: 0, y: 0, w: ze, h: ht },
  Wl = { x: 0, y: Qe, w: ze, h: ht - Qe },
  Yt = { w: ze, h: Qe };
function ua(l) {
  if (l === "core") {
    const d = Qe;
    return { x: 8, y: d, w: ze - 16, h: 852 - d };
  }
  const a = C1(l);
  return a ? { x: a.x - 6, y: a.y - 108, w: a.w + 12, h: a.h + 108 + 100 } : K9;
}
function C1(l) {
  return $7.find((a) => a.id === l) ?? null;
}
function S1(l) {
  var a;
  return l === "podium"
    ? f.amber
    : (((a = C1(l)) == null ? void 0 : a.color) ?? f.cyan);
}
function En(l) {
  var a;
  return l === "podium"
    ? "COMMAND PODIUM"
    : (((a = C1(l)) == null ? void 0 : a.name) ?? "");
}
function A(l, a, d, m, p, g) {
  ((l.fillStyle = g),
    l.fillRect(Math.round(a), Math.round(d), Math.round(m), Math.round(p)));
}
function R0(l, a, d) {
  ((l.shadowColor = a), (l.shadowBlur = d));
}
function P0(l) {
  l.shadowBlur = 0;
}
function da(l, a, d, m) {
  const p = 1 - m;
  return p * p * l + 2 * p * m * a + m * m * d;
}
function Qt(l, a, d) {
  let m = a;
  for (; m.length > 3 && l.measureText(m).width > d;) m = m.slice(0, -2);
  return m === a ? m : m.slice(0, -1) + "…";
}
function ca(l, a, d, m, p, g, h) {
  (A(l, a, d, m, p, "#030714"),
    (l.strokeStyle = g.short === "BTC" ? f.cyan : f.violet),
    (l.lineWidth = 2),
    l.strokeRect(a + 1, d + 1, m - 2, p - 2),
    (l.textBaseline = "middle"),
    (l.textAlign = "left"),
    (l.font = "bold 16px " + V),
    (l.fillStyle = g.short === "BTC" ? f.cyan : f.violet),
    l.fillText(g.key, a + 12, d + 20),
    (l.font = "bold 20px " + V),
    (l.fillStyle = "#ffffff"),
    l.fillText(D(g.last, 2), a + 102, d + 20),
    (l.font = "bold 14px " + V),
    (l.fillStyle = $e(g.change24)),
    l.fillText(je(g.change24) + " 24h", a + 236, d + 20),
    (l.font = "12px " + V),
    (l.textAlign = "right"),
    (l.fillStyle = f.dim),
    l.fillText(
      "H " +
        D(g.high24, g.decimals) +
        "  L " +
        D(g.low24, g.decimals) +
        "  " +
        g.bias.toUpperCase(),
      a + m - 12,
      d + 20,
    ));
  const c = a + 12,
    S = d + 38,
    b = m - 82,
    E = p - 52,
    N = g.candles.slice(-48),
    P = Math.max(...N.map((me) => me[2])),
    R = Math.min(...N.map((me) => me[3])),
    U = (P - R) * 0.08,
    j = P + U,
    F = R - U,
    le = (me) => S + ((j - me) / (j - F || 1)) * E;
  ((l.font = "10.5px " + V), (l.textAlign = "left"));
  for (let me = 0; me <= 3; me++) {
    const Ne = F + ((j - F) * me) / 3,
      Me = le(Ne);
    ((l.strokeStyle = "rgba(34,240,255,0.1)"),
      (l.lineWidth = 1),
      l.beginPath(),
      l.moveTo(c, Me),
      l.lineTo(c + b, Me),
      l.stroke(),
      (l.fillStyle = f.dim),
      l.fillText(D(Ne, g.decimals === 0 ? 0 : 2), c + b + 6, Me));
  }
  const z = b / N.length,
    ae = Math.max(4, Math.floor(z * 0.65));
  N.forEach((me, Ne) => {
    const Me = c + Ne * z + z / 2,
      Ie = me[4] >= me[1] ? f.green : f.red;
    A(l, Me, le(me[2]), 1, Math.max(1, le(me[3]) - le(me[2])), Ie);
    const K = le(Math.max(me[1], me[4])),
      q = le(Math.min(me[1], me[4]));
    A(l, Me - ae / 2, K, ae, Math.max(2, q - K), Ie);
  });
  const M = le(g.last);
  (l.setLineDash([4, 4]),
    (l.strokeStyle = f.amber),
    (l.lineWidth = 1.5),
    l.beginPath(),
    l.moveTo(c, M),
    l.lineTo(c + b, M),
    l.stroke(),
    l.setLineDash([]));
  const pe = c + (N.length - 0.5) * z,
    he = (h * 1.1) % 1;
  ((l.strokeStyle = "rgba(255,197,61," + (0.85 * (1 - he)).toFixed(2) + ")"),
    (l.lineWidth = 2),
    l.beginPath(),
    l.arc(pe, M, 3 + he * 14, 0, Math.PI * 2),
    l.stroke(),
    R0(l, f.amber, 10),
    A(l, pe - 3, M - 3, 6, 6, "#ffffff"),
    P0(l));
  const Pe = c + ((h * 75) % b);
  A(l, Pe, S, 2, E, "rgba(34,240,255,0.2)");
}
function G9(l, a) {
  (A(l, 0, 0, ze, Qe, "#090d26"), A(l, 0, 0, ze, 28, "#0d1236"));
  for (let d = 0; d < 16; d++) {
    const m = Math.sin(a * 3.5 + d * 0.9) > 0.1;
    A(
      l,
      12 + d * 16,
      10,
      6,
      6,
      m ? (d % 3 === 0 ? f.magenta : f.cyan) : "#1a2050",
    );
  }
  ((l.font = "bold 13px " + V),
    (l.textAlign = "center"),
    (l.textBaseline = "middle"),
    (l.fillStyle = f.cyan),
    l.fillText(
      "MISSION CONTROL WALL · LIVE BTC/USD & SOL/USD 15m CANDLES · WAVE 3 PAPER DESK",
      ze / 2,
      14,
    ),
    Math.floor(a * 2) % 2 === 0 && A(l, ze - 78, 9, 9, 9, f.green),
    (l.textAlign = "left"),
    (l.fillStyle = f.green),
    l.fillText("LIVE", ze - 64, 14),
    ca(l, 16, 34, 616, 182, c0["BTC/USD"], a),
    ca(l, 648, 34, 616, 182, c0["SOL/USD"], a),
    A(l, 0, Qe - 4, ze, 4, f.cyan));
}
function q9(l, a, d, m, p, g, h, c) {
  (A(l, a, d, m, p, "#030714"),
    (l.strokeStyle = "#26306e"),
    (l.lineWidth = 1),
    l.strokeRect(a + 0.5, d + 0.5, m - 1, p - 1));
  const S = g.candles.slice(-48);
  let b = Math.max(...S.map((M) => M[2])),
    E = Math.min(...S.map((M) => M[3]));
  for (const M of c) ((b = Math.max(b, M.price)), (E = Math.min(E, M.price)));
  const N = (b - E) * 0.08,
    P = b + N,
    R = E - N,
    U = (M) => d + 6 + ((P - M) / (P - R || 1)) * (p - 12),
    j = (m - 12) / S.length,
    F = Math.max(4, Math.floor(j * 0.62));
  (S.forEach((M, pe) => {
    const he = a + 6 + pe * j + j / 2,
      Pe = M[4] >= M[1] ? f.green : f.red;
    A(l, he, U(M[2]), 1, Math.max(1, U(M[3]) - U(M[2])), Pe);
    const me = U(Math.max(M[1], M[4]));
    A(l, he - F / 2, me, F, Math.max(2, U(Math.min(M[1], M[4])) - me), Pe);
  }),
    (l.font = "bold 11px " + V),
    (l.textBaseline = "middle"),
    (l.textAlign = "left"));
  for (const M of c) {
    const pe = U(M.price);
    (l.setLineDash([6, 4]),
      (l.strokeStyle = M.color),
      (l.lineWidth = 1.5),
      l.beginPath(),
      l.moveTo(a + 4, pe),
      l.lineTo(a + m - 4, pe),
      l.stroke(),
      l.setLineDash([]));
    const he = l.measureText(M.label).width + 8;
    (A(l, a + m - he - 6, pe - 8, he, 16, "#05071a"),
      (l.fillStyle = M.color),
      l.fillText(M.label, a + m - he - 2, pe + 1));
  }
  const le = U(g.last),
    z = (h * 1.1) % 1,
    ae = a + 6 + (S.length - 0.5) * j;
  ((l.strokeStyle = "rgba(255,255,255," + (0.8 * (1 - z)).toFixed(2) + ")"),
    (l.lineWidth = 2),
    l.beginPath(),
    l.arc(ae, le, 3 + z * 12, 0, Math.PI * 2),
    l.stroke(),
    (l.font = "bold 11px " + V),
    (l.fillStyle = g.short === "BTC" ? f.cyan : f.violet),
    l.fillText(g.key + " · 15m · last " + D(g.last, 2), a + 8, d + 12));
}
const Ae = { x: 1052, y: 36, w: 212, h: 30 };
function Y9(l, a, d) {
  const m = lt(d),
    p = 16,
    g = 34,
    h = ze - 32,
    c = 190;
  (A(l, p, g, h, c, "#030714"),
    R0(l, m.color, 12),
    (l.strokeStyle = m.color),
    (l.lineWidth = 2),
    l.strokeRect(p + 1, g + 1, h - 2, c - 2),
    P0(l),
    (l.textBaseline = "middle"),
    (l.textAlign = "left"),
    (l.font = "bold 19px " + V),
    (l.fillStyle = m.color),
    l.fillText("LIVE MISSION FEED · " + m.name.toUpperCase(), p + 14, g + 18),
    (l.font = "bold 12px " + V));
  const S =
    m.status === "ACTIVE"
      ? f.green
      : m.status === "WATCHING"
        ? f.amber
        : f.cyan;
  (Math.floor(a * 2) % 2 === 0 && A(l, p + 640, g + 13, 9, 9, S),
    (l.fillStyle = S),
    l.fillText(m.status + " · " + En(m.pod), p + 654, g + 18));
  const b = 0.6 + 0.4 * Math.sin(a * 3);
  (A(l, Ae.x, Ae.y, Ae.w, Ae.h, "#0b0f26"),
    l.save(),
    (l.globalAlpha = b),
    (l.strokeStyle = f.amber),
    (l.lineWidth = 2),
    l.strokeRect(Ae.x + 1, Ae.y + 1, Ae.w - 2, Ae.h - 2),
    l.restore(),
    (l.font = "bold 13px " + V),
    (l.textAlign = "center"),
    (l.fillStyle = f.amber),
    l.fillText("[ BACK TO MARKET WALL ]", Ae.x + Ae.w / 2, Ae.y + Ae.h / 2 + 1),
    (l.textAlign = "left"),
    (l.font = "bold 14px " + V),
    (l.fillStyle = "#ffffff"),
    l.fillText("What it's doing right now: ", p + 14, g + 46));
  const E = l.measureText("What it's doing right now: ").width;
  ((l.font = "14px " + V),
    (l.fillStyle = f.text),
    l.fillText(Qt(l, m.doing, h - E - 30), p + 14 + E, g + 46));
  const N = m.chart ? 720 : h - 28;
  if (
    (m.rows.forEach((P, R) => {
      const U = g + 78 + R * 28;
      ((l.font = "bold 13px " + V),
        (l.fillStyle = m.color),
        l.fillText(P[0], p + 14, U),
        (l.font = "13px " + V),
        (l.fillStyle = f.text),
        l.fillText(Qt(l, P[1], N - 160), p + 160, U));
    }),
    m.chart)
  ) {
    const P =
      m.id === "spot" || m.id === "hefe"
        ? [
            {
              price: $.btcEntry,
              label: "BOUGHT " + D($.btcEntry, 0),
              color: f.cyan,
            },
            {
              price: $.btcTp,
              label: "TAKE PROFIT " + D($.btcTp, 0),
              color: f.green,
            },
            {
              price: $.btcStop,
              label: "STOP " + D($.btcStop, 0),
              color: f.red,
            },
          ]
        : [];
    q9(l, p + N + 10, g + 60, h - N - 26, c - 74, c0[m.chart], a, P);
  } else {
    const P = p + 880;
    for (let R = 0; R < 16; R++) {
      const U =
        10 + (0.5 + 0.5 * Math.sin(a * 2.5 + R * 0.6 + m.seed)) * (c - 110);
      A(
        l,
        P + R * 22,
        g + c - 14 - U,
        14,
        U,
        R % 3 === 0 ? m.color : "#26306e",
      );
    }
  }
}
function Q9(l, a) {
  A(l, 0, Qe, ze, ht - Qe, "#07091a");
  for (let h = Qe; h < ht; h += 32)
    for (let c = 0; c < ze; c += 32)
      (c / 32 + h / 32) % 2 === 0 && A(l, c, h, 32, 32, "#0a0d24");
  ((l.strokeStyle = "rgba(34,240,255,0.05)"), (l.lineWidth = 1));
  for (let h = 0; h <= ze; h += 32)
    (l.beginPath(), l.moveTo(h + 0.5, Qe), l.lineTo(h + 0.5, ht), l.stroke());
  for (let h = Qe; h <= ht; h += 32)
    (l.beginPath(), l.moveTo(0, h + 0.5), l.lineTo(ze, h + 0.5), l.stroke());
  const d = Qe + ((a * 60) % (ht - Qe));
  A(l, 0, d, ze, 3, "rgba(255,255,255,0.035)");
  for (let h = 0; h < 40; h++) {
    const c = (h * 197 + a * (8 + (h % 5) * 3)) % ze,
      S = Qe + ((h * 131 + a * 12) % (ht - Qe));
    Math.sin(a * 2 + h) > 0 &&
      A(
        l,
        c,
        S,
        2,
        2,
        h % 2 ? "rgba(34,240,255,0.35)" : "rgba(255,61,240,0.3)",
      );
  }
  (A(l, 0, Qe, ze, 12, "#04060f"),
    l.save(),
    l.beginPath(),
    l.rect(0, Qe, ze, 12),
    l.clip());
  const m =
    "  BTC " +
    D(Ee.last, 0) +
    "  " +
    je(Ee.change24) +
    "   SOL " +
    D(be.last, 2) +
    "  " +
    je(be.change24) +
    "   PAPER DESK " +
    D(Ce.activeEquity, 2) +
    "   S50 +$117.14   S44 +$46.04   S33 +$43.46   RISK OK   WAVE 3   ";
  ((l.font = "bold 9px " + V),
    (l.textBaseline = "middle"),
    (l.textAlign = "left"),
    (l.fillStyle = f.amber));
  const p = l.measureText(m).width,
    g = -((a * 70) % p);
  for (let h = 0; h < 4; h++) l.fillText(m, g + h * p, Qe + 6);
  l.restore();
  for (const h of $7) {
    (l.save(),
      (l.globalAlpha = 0.55),
      A(l, h.x, h.y, h.w, h.h, "#080b20"),
      l.restore());
    const c = b1(h.id),
      S = 0.5 + 0.5 * Math.sin(a * Math.PI * 2 * 1.2),
      b = 0.45 + 0.55 * S,
      E = 0.06 + S * 0.12;
    (l.save(),
      (l.globalAlpha = E),
      (l.strokeStyle = c.color),
      (l.lineWidth = 14),
      l.strokeRect(h.x + 8, h.y + 8, h.w - 16, h.h - 16),
      l.restore(),
      l.save(),
      (l.globalAlpha = b),
      R0(l, c.color, 22),
      (l.strokeStyle = c.color),
      (l.lineWidth = 4),
      l.strokeRect(h.x + 2, h.y + 2, h.w - 4, h.h - 4),
      P0(l),
      l.restore());
    const N = S > 0.45 ? 1 : 0.28;
    for (const [P, R] of [
      [h.x + 12, h.y + 12],
      [h.x + h.w - 12, h.y + 12],
    ])
      (l.save(),
        (l.globalAlpha = N),
        R0(l, c.color, 22),
        (l.fillStyle = c.color),
        l.beginPath(),
        l.arc(P, R, 7, 0, Math.PI * 2),
        l.fill(),
        P0(l),
        l.restore());
    (A(l, h.x, h.y, h.w, 22, "#0b1030"),
      A(l, h.x, h.y + 22, h.w, 3, c.color),
      (l.font = "bold 12px " + V),
      (l.textAlign = "left"),
      (l.textBaseline = "middle"),
      (l.fillStyle = h.color),
      l.fillText(h.name, h.x + 26, h.y + 12),
      (l.textAlign = "right"),
      (l.fillStyle = c.color),
      (l.font = "bold 12px " + V),
      l.fillText(c.pill, h.x + h.w - 26, h.y + 12));
  }
}
const Hl = "#39ff88",
  fa = "#22f0ff",
  F7 = "#ff3b7f",
  X9 = "#ffb84d",
  S0 = [
    {
      id: "btc",
      tag: "BTC",
      title: "Open Bitcoin long on the spot paper desk",
      cat: "Open Position",
      color: Hl,
      ring: 0,
      angle: -2.4,
      by: "Crypto Spot Trader",
      at: "12:08 PM PST",
      rows: [
        ["Position", "Bought 0.04330335 BTC at $46,185.80 (7:11 AM PST)"],
        ["Current price", "$46,880.70"],
        ["Profit so far", "+$30.09 before fees"],
        ["Take profit", "Sell at $47,340.50 (+3.5%), order already waiting"],
        ["Stop loss", "$45,411.61"],
      ],
    },
    {
      id: "risk",
      tag: "RISK",
      title: "Risk check: all clear, today's drop 0.00%",
      cat: "Desk Status",
      color: X9,
      ring: 0,
      angle: 0.7,
      by: "Risk & Liquidation Manager",
      at: "12:07 PM PST",
      rows: [
        ["Status", "OK, no alerts or warnings; emergency stop not triggered"],
        ["Today's drop", "0.00% (trading stops at 3%)"],
        ["Drop from peak", "0.06% combined (trading stops at 10%)"],
        ["Spot + futures", "$20,019.00 paper"],
      ],
    },
    {
      id: "useless",
      tag: "USELESS",
      title: "USELESS: strongest bullish setup, up 20.47% in 24 hours",
      cat: "Setup",
      color: Hl,
      ring: 1,
      angle: -2.9,
      by: "Solana Ecosystem Scanner",
      at: "12:06 PM PST",
      rows: [
        ["Price", "$0.1333 (Kraken $0.13299 · Coinbase $0.13292)"],
        ["24h move", "+20.47% on Solana exchanges, +19.86% on Coinbase"],
        ["Liquidity", "$4,121,347 in trading pools · Kraken spread 0.28%"],
        [
          "Breakout trigger",
          "A 1-hour close above $0.13689 (Kraken 24h high) with rising volume",
        ],
        [
          "Pullback entry",
          "Limit buy at $0.1280–$0.1300 while it stays above $0.1239",
        ],
        ["Setup fails if", "A 1-hour close below $0.1239"],
      ],
    },
    {
      id: "kmno",
      tag: "KMNO",
      title: "KMNO: steady DeFi uptrend, up 3.43% in 24 hours",
      cat: "Setup",
      color: Hl,
      ring: 1,
      angle: -1.3,
      by: "Solana Ecosystem Scanner",
      at: "12:06 PM PST",
      rows: [
        ["Price", "$0.01773, 1.22% under its 24h high of $0.018"],
        ["24h move", "+3.43% while Solana is flat"],
        ["Liquidity", "$1,336,939 in trading pools · Kraken spread 0.06%"],
        [
          "Trigger",
          "A confirmed 1-hour close above $0.018 with volume, or a limit buy at $0.01721–$0.01760 that holds",
        ],
        ["Setup fails if", "A 1-hour close below $0.01721"],
        ["Note", "Continuation watch, not a confirmed breakout yet"],
      ],
    },
    {
      id: "listings",
      tag: "LISTINGS",
      title: "New-listing watch: no new listings found this run",
      cat: "New Listing",
      color: fa,
      ring: 1,
      angle: 2.6,
      by: "Market Intel & Signals",
      at: "11:40 AM PST",
      rows: [
        ["Watching", "806 Coinbase pairs, 717 Kraken pairs and 8 news feeds"],
        ["New this run", "None"],
        ["Alerts", "None raised"],
        ["Scan window", "Outside the active listing-watch window right now"],
      ],
    },
    {
      id: "pearl",
      tag: "PEARL",
      title: "PEARL: recent Coinbase listing being tracked",
      cat: "New Listing",
      color: fa,
      ring: 1,
      angle: 0.5,
      by: "Market Intel & Signals",
      at: "11:40 AM PST",
      rows: [
        ["Price", "$1.51835 · spread 0.18%"],
        ["24h volume", "$770,025"],
        [
          "Since listing spike",
          "7.98% below its first-day high, up 21.0% from its low",
        ],
        ["Status", "Watching; no buy setup ready"],
        ["Listed", "Nov 13, 2026"],
      ],
    },
    {
      id: "pnut",
      tag: "PNUT",
      title:
        "PNUT: avoid, price crash after spike and Kraken price out of line",
      cat: "Risk Flag",
      color: F7,
      ring: 2,
      angle: -2.2,
      by: "Solana Ecosystem Scanner",
      at: "12:06 PM PST",
      rows: [
        ["Price", "$0.007888 on Solana exchanges · $0.00781 on Coinbase"],
        ["24h move", "+82.75%, but down 9.72% in the last hour"],
        ["Off the high", "25.0% below Coinbase 24h high of $0.01042"],
        [
          "Kraken problem",
          "Kraken shows $0.01135 with a 5.6% spread, far from other markets; don't trust Kraken's PNUT price",
        ],
        ["Coinbase spread", "1.65%"],
        [
          "Verdict",
          "Do not chase; looks like sellers cashing out after the spike",
        ],
      ],
    },
    {
      id: "jelly",
      tag: "JELLY",
      title: "JELLYJELLY: avoid, trending but falling hard",
      cat: "Risk Flag",
      color: F7,
      ring: 2,
      angle: -0.9,
      by: "Solana Ecosystem Scanner",
      at: "12:06 PM PST",
      rows: [
        ["24h move", "-25.37% (6h -6.76%)"],
        ["Liquidity", "$2,601,940 in trading pools"],
        ["Verdict", "Still falling despite good liquidity"],
      ],
    },
    {
      id: "lowliq",
      tag: "AI16Z/DRIFT",
      title: "AI16Z and DRIFT: avoid, very little trading activity",
      cat: "Risk Flag",
      color: F7,
      ring: 2,
      angle: 0.6,
      by: "Solana Ecosystem Scanner",
      at: "12:06 PM PST",
      rows: [
        [
          "AI16Z",
          "Only $1,046 traded in 24h; $36,649 liquidity; not on Kraken or Coinbase",
        ],
        [
          "DRIFT",
          "Thin pool liquidity $23,131; Solana exchanges show +2.76% but Coinbase shows -2.15%",
        ],
        ["Verdict", "Avoid; use exchange prices only if ever needed"],
      ],
    },
    {
      id: "traps",
      tag: "MICROCAPS",
      title: "30 trending micro-cap pools flagged as possible traps",
      cat: "Risk Flag",
      color: F7,
      ring: 2,
      angle: 2.2,
      by: "Solana Ecosystem Scanner",
      at: "12:06 PM PST",
      rows: [
        [
          "Why flagged",
          "Under $100k liquidity with over $500k daily volume, many only days old",
        ],
        ["Examples", "INSTAR, LAMPORT, CSM, VAR, TENEO"],
        [
          "Red flags",
          "Some show zero reported liquidity or extreme trade counts (possible bot activity)",
        ],
        ["Verdict", "Excluded from every setup list"],
      ],
    },
  ],
  __bullpenRadarExpose = (globalThis.__bullpenRadar = S0),
  y0 = { x: 156, y: 362, r: 92 };
function Na(l) {
  const a = l.ring === 0 ? 0.24 : l.ring === 1 ? 0.56 : 0.86;
  return {
    x: y0.x + Math.cos(l.angle) * y0.r * a,
    y: y0.y + Math.sin(l.angle) * y0.r * a,
  };
}
function pa(l, a, d, m, p, g, h, c) {
  (A(l, a - 3, d - 3, m + 6, p + 6, "#05071a"),
    A(l, a, d, m, p, "#02040e"),
    R0(l, c, 10),
    (l.strokeStyle = c),
    (l.lineWidth = 2),
    l.strokeRect(a + 1, d + 1, m - 2, p - 2),
    P0(l),
    A(l, a + 2, d + 2, m - 4, 20, "#0a1030"),
    (l.font = "bold 13px " + V),
    (l.textBaseline = "middle"),
    (l.textAlign = "left"),
    (l.fillStyle = c),
    l.fillText(g.key, a + 8, d + 12),
    (l.textAlign = "right"),
    (l.fillStyle = "#ffffff"),
    l.fillText(D(g.last, g.decimals === 0 ? 0 : 2), a + m - 70, d + 12),
    (l.fillStyle = $e(g.change24)),
    (l.font = "bold 11px " + V),
    l.fillText(je(g.change24), a + m - 8, d + 12));
  const S = g.candles.slice(-40),
    b = Math.max(...S.map((M) => M[2])),
    E = Math.min(...S.map((M) => M[3])),
    N = d + 28,
    P = d + p - 6,
    R = (M) => N + ((b - M) / (b - E || 1)) * (P - N);
  ((l.strokeStyle = "rgba(34,240,255,0.08)"), (l.lineWidth = 1));
  for (let M = 1; M < 4; M++) {
    const pe = N + ((P - N) * M) / 4;
    (l.beginPath(), l.moveTo(a + 4, pe), l.lineTo(a + m - 4, pe), l.stroke());
  }
  const U = (m - 12) / S.length,
    j = Math.max(3, Math.floor(U * 0.62));
  S.forEach((M, pe) => {
    const he = a + 6 + pe * U + U / 2,
      Pe = M[4] >= M[1] ? f.green : f.red,
      me = pe === S.length - 1 ? Math.sin(h * 4) * 1.2 : 0;
    A(l, he, R(M[2]), 1, Math.max(1, R(M[3]) - R(M[2])), Pe);
    const Ne = R(Math.max(M[1], M[4])) + me;
    A(
      l,
      he - j / 2,
      Ne,
      j,
      Math.max(2, R(Math.min(M[1], M[4])) - R(Math.max(M[1], M[4]))),
      Pe,
    );
  });
  const F = R(g.last);
  (l.setLineDash([4, 4]),
    (l.strokeStyle = f.amber),
    l.beginPath(),
    l.moveTo(a + 4, F),
    l.lineTo(a + m - 4, F),
    l.stroke(),
    l.setLineDash([]));
  const le = a + 6 + (S.length - 0.5) * U,
    z = (h * 1.1) % 1;
  ((l.strokeStyle = "rgba(255,197,61," + (0.85 * (1 - z)).toFixed(2) + ")"),
    (l.lineWidth = 2),
    l.beginPath(),
    l.arc(le, F, 3 + z * 10, 0, Math.PI * 2),
    l.stroke());
  const ae = a + 2 + ((h * 50) % (m - 4));
  A(l, ae, d + 23, 1, p - 25, "rgba(255,255,255,0.18)");
}
function J9(l, a, d, m) {
  const p = Yl;
  (A(l, p.x - 18, p.y + p.h - 12, p.w + 36, 16, "#141a44"),
    A(l, p.x - 36, p.y + p.h + 2, p.w + 72, 9, "#0f1436"));
  const g = 0.5 + 0.5 * Math.sin(a * 2.2);
  (R0(l, f.amber, 14 + g * 16),
    A(l, p.x, p.y, p.w, p.h - 12, "#0d1130"),
    (l.strokeStyle = f.amber),
    (l.lineWidth = 4),
    l.strokeRect(p.x + 2, p.y + 2, p.w - 4, p.h - 16),
    P0(l),
    A(l, p.x + 8, p.y + p.h - 24, p.w - 16, 7, f.amber));
  for (let z = 0; z < 30; z++) {
    const ae = Math.floor(a * 6 + z) % 5 === 0;
    A(l, p.x + 12 + z * 20, p.y + 26, 8, 3, ae ? f.amber : "#2a2f5a");
  }
  ((l.font = "bold 16px " + V),
    (l.textAlign = "center"),
    (l.textBaseline = "middle"),
    (l.fillStyle = f.amber),
    l.fillText(
      "▲ COMMAND STATION · EL HEFÉ · CHIEF OF STAFF ▲",
      p.x + p.w / 2,
      p.y + 14,
    ),
    pa(l, p.x + 14, p.y + 36, 196, 118, c0["BTC/USD"], a, f.cyan),
    pa(l, p.x + p.w - 210, p.y + 36, 196, 118, c0["SOL/USD"], a + 2, f.violet));
  const h = p.x + 222,
    c = p.y + 36,
    S = 180,
    b = 118;
  (A(l, h - 3, c - 3, S + 6, b + 6, "#05071a"),
    A(l, h, c, S, b, "#02040e"),
    R0(l, f.amber, 10),
    (l.strokeStyle = f.amber),
    (l.lineWidth = 2),
    l.strokeRect(h + 1, c + 1, S - 2, b - 2),
    P0(l),
    A(l, h + 2, c + 2, S - 4, 20, "#1a1430"),
    (l.font = "bold 12px " + V),
    (l.textAlign = "left"),
    (l.fillStyle = f.amber),
    l.fillText("DESK STATUS", h + 8, c + 12),
    Math.floor(a * 2) % 2 === 0 && A(l, h + S - 44, c + 8, 8, 8, f.green),
    (l.fillStyle = f.green),
    (l.font = "bold 10px " + V),
    l.fillText("LIVE", h + S - 32, c + 12),
    [
      ["ACTIVE S+F", D(Ce.activeEquity, 2), f.green],
      ["TODAY", xe(Ce.activeNet, 2), $e(Ce.activeNet)],
      ["BTC LONG", xe($.btcUnreal, 2), $e($.btcUnreal)],
      ["RISK", Ce.status + " · DD " + Ce.dailyDd.toFixed(2) + "%", f.green],
      ["MODE", "PAPER ONLY", f.amber],
    ].forEach((z, ae) => {
      const M = c + 34 + ae * 16;
      ((l.font = "10px " + V),
        (l.textAlign = "left"),
        (l.fillStyle = f.dim),
        l.fillText(z[0], h + 8, M),
        (l.font = "bold 11px " + V),
        (l.textAlign = "right"),
        (l.fillStyle = z[2]),
        l.fillText(z[1], h + S - 8, M));
    }));
  const N = y0.x,
    P = y0.y,
    R = y0.r;
  (A(l, N - R - 4, P - R - 4, R * 2 + 8, R * 2 + 8, "#03061a"),
    (l.strokeStyle = "rgba(34,240,255,0.4)"),
    (l.lineWidth = 1.5));
  for (let z = 1; z <= 3; z++)
    (l.beginPath(), l.arc(N, P, (R * z) / 3, 0, Math.PI * 2), l.stroke());
  ((l.strokeStyle = "rgba(34,240,255,0.18)"),
    l.beginPath(),
    l.moveTo(N - R, P),
    l.lineTo(N + R, P),
    l.moveTo(N, P - R),
    l.lineTo(N, P + R),
    l.stroke());
  const U = typeof globalThis.__radarSweepAngle === "number" ? globalThis.__radarSweepAngle : -Math.PI / 2;
  (l.save(), l.beginPath(), l.arc(N, P, R, 0, Math.PI * 2), l.clip());
  for (let z = 0; z < 14; z++) {
    const ae = U - z * 0.045;
    ((l.strokeStyle =
      "rgba(57,255,136," + (0.28 * (1 - z / 14)).toFixed(3) + ")"),
      (l.lineWidth = 3),
      l.beginPath(),
      l.moveTo(N, P),
      l.lineTo(N + Math.cos(ae) * R, P + Math.sin(ae) * R),
      l.stroke());
  }
  (l.restore(),
    (l.strokeStyle = f.green),
    (l.lineWidth = 2),
    l.beginPath(),
    l.moveTo(N, P),
    l.lineTo(N + Math.cos(U) * R, P + Math.sin(U) * R),
    l.stroke());
  for (const z of S0) {
    const ae = Na(z);
    let M = (U - z.angle) % (Math.PI * 2);
    M < 0 && (M += Math.PI * 2);
    const pe = M < 0.9 ? 1 - M / 0.9 : 0,
      he = d === z.id || m === z.id;
    R0(l, z.color, 4 + pe * 12 + (he ? 10 : 0));
    const Pe = he ? 10 : 7;
    (A(l, ae.x - Pe / 2, ae.y - Pe / 2, Pe, Pe, z.color),
      P0(l),
      he &&
        ((l.strokeStyle = "#ffffff"),
        (l.lineWidth = 1.5),
        l.strokeRect(ae.x - 8.5, ae.y - 8.5, 17, 17)),
      (l.font = "bold 8px " + V),
      (l.textBaseline = "middle"));
    const me = l.measureText(z.tag).width,
      Ne = z._lx != null ? z._lx : Math.max(2, Math.min(ze - me - 4, ae.x - me / 2)),
      Me = z._ly != null ? z._ly : Math.sin(z.angle) < -0.2 ? ae.y - 10 : ae.y + 10;
    (A(l, Ne - 2, Me - 5, me + 4, 10, "rgba(3,6,26,0.85)"),
      (l.textAlign = "left"),
      (l.fillStyle = he ? "#ffffff" : z.color),
      l.fillText(z.tag, Ne, Me));
  }
  ((l.textAlign = "center"),
    (l.font = "bold 10px " + V),
    (l.fillStyle = f.cyan),
    l.fillText("FLOOR RADAR · " + S0.length + " REAL SIGNALS", N, P + R + 14),
    (l.fillStyle = f.dim),
    (l.font = "9px " + V),
    l.fillText("TAP RADAR OR A BLIP", N, P + R + 26));
  const j = 962,
    F = 262;
  (A(l, j, F, 300, 214, "#05081c"),
    (l.strokeStyle = f.magenta),
    (l.lineWidth = 2),
    l.strokeRect(j + 1, F + 1, 298, 212),
    (l.textAlign = "left"),
    (l.font = "bold 13px " + V),
    (l.fillStyle = f.magenta),
    l.fillText("BULLPEN BOARD", j + 12, F + 16),
    [
      ["BOTS ON FLOOR", "27", f.text],
      ["ACTIVE S+F", D(Ce.activeEquity, 2), f.green],
      ["BTC LONG", xe($.btcUnreal, 2), $e($.btcUnreal)],
      ["RISK", Ce.status, f.green],
      ["RADAR SIGNALS", String(S0.length), f.cyan],
      [
        "SETUPS / RISK",
        S0.filter((z) => z.cat === "Setup").length +
          " / " +
          S0.filter((z) => z.cat === "Risk Flag").length,
        f.amber,
      ],
    ].forEach((z, ae) => {
      ((l.font = "11px " + V),
        (l.fillStyle = f.dim),
        l.fillText(z[0], j + 12, F + 44 + ae * 27),
        (l.font = "bold 13px " + V),
        (l.fillStyle = z[2]),
        (l.textAlign = "right"),
        l.fillText(z[1], j + 288, F + 44 + ae * 27),
        (l.textAlign = "left"));
    }));
}
function Z9(l, a, d) {
  A(l, 0, 0, ze, Qe, "#090d26");
  const m = 16,
    p = 30,
    g = ze - 32,
    h = Qe - 40;
  (A(l, m, p, g, h, "#030714"),
    R0(l, f.cyan, 12),
    (l.strokeStyle = f.cyan),
    (l.lineWidth = 2),
    l.strokeRect(m + 1, p + 1, g - 2, h - 2),
    P0(l),
    (l.textBaseline = "middle"),
    (l.textAlign = "left"),
    (l.font = "bold 18px " + V),
    (l.fillStyle = f.cyan),
    l.fillText(
      "FLOOR RADAR SIGNAL FEED · " + S0.length + " REAL DESK SIGNALS",
      m + 14,
      p + 16,
    ),
    A(l, Ae.x, Ae.y - 2, Ae.w, Ae.h, "#0b0f26"),
    (l.strokeStyle = f.amber),
    (l.lineWidth = 2),
    l.strokeRect(Ae.x + 1, Ae.y - 1, Ae.w - 2, Ae.h - 2),
    (l.font = "bold 13px " + V),
    (l.textAlign = "center"),
    (l.fillStyle = f.amber),
    l.fillText("[ BACK TO MARKET WALL ]", Ae.x + Ae.w / 2, Ae.y + Ae.h / 2));
  const c = d ? (S0.find((S) => S.id === d) ?? null) : null;
  if (!c)
    S0.forEach((S, b) => {
      const E = b < 5 ? 0 : 1,
        N = b % 5,
        P = m + 14 + E * 620,
        R = p + 46 + N * 30,
        U = Math.sin(a * 3 + b) > -0.3;
      (A(l, P, R - 5, 10, 10, U ? S.color : "#1d2450"),
        (l.textAlign = "left"),
        (l.font = "bold 13px " + V),
        (l.fillStyle = S.color),
        l.fillText(S.tag, P + 18, R),
        (l.font = "12px " + V),
        (l.fillStyle = f.text),
        l.fillText(Qt(l, S.title, 440), P + 118, R),
        (l.fillStyle = f.dim),
        (l.font = "11px " + V),
        (l.textAlign = "right"),
        l.fillText(S.cat.toUpperCase(), P + 600, R));
    });
  else {
    const S = c;
    ((l.textAlign = "left"),
      A(l, m + 14, p + 36, 12, 12, S.color),
      (l.font = "bold 16px " + V),
      (l.fillStyle = S.color),
      l.fillText(Qt(l, S.title, 900), m + 34, p + 42),
      (l.font = "12px " + V),
      (l.fillStyle = f.dim),
      l.fillText(
        S.cat.toUpperCase() + " · spotted by " + S.by + " · " + S.at,
        m + 34,
        p + 62,
      ),
      S.rows.slice(0, 4).forEach((b, E) => {
        const N = p + 88 + E * 24;
        ((l.font = "bold 13px " + V),
          (l.fillStyle = S.color),
          l.fillText(b[0], m + 14, N),
          (l.font = "13px " + V),
          (l.fillStyle = f.text),
          l.fillText(Qt(l, b[1], g - 190), m + 170, N));
      }));
  }
  for (let S = 0; S < 16; S++) {
    const b = Math.sin(a * 3.5 + S * 0.9) > 0.1;
    A(l, 12 + S * 16, 10, 6, 6, b ? f.cyan : "#1a2050");
  }
}
function e5(l, a, d, m, p, g, h, c) {
  (A(l, a, d, m, p, "#02040e"),
    R0(l, c, 6),
    (l.strokeStyle = c),
    (l.lineWidth = 1.5),
    l.strokeRect(a + 0.5, d + 0.5, m - 1, p - 1),
    P0(l));
  const S = g.candles.slice(-18);
  let b = Math.max(...S.map((j) => j[2])),
    E = Math.min(...S.map((j) => j[3]));
  const N = (j) => d + 14 + ((b - j) / (b - E || 1)) * (p - 20),
    P = (m - 8) / S.length,
    R = Math.floor(h * 2) % 2;
  S.forEach((j, F) => {
    const le = a + 4 + F * P + P / 2,
      z = j[4] >= j[1] ? f.green : f.red,
      ae = F === S.length - 1 ? Math.sin(h * 5) * 1.5 : 0;
    A(l, le, N(j[2]), 1, Math.max(1, N(j[3]) - N(j[2])), z);
    const M = N(Math.max(j[1], j[4])) + ae;
    A(
      l,
      le - Math.max(1, P * 0.3),
      M,
      Math.max(2, P * 0.6),
      Math.max(2, N(Math.min(j[1], j[4])) - N(Math.max(j[1], j[4]))),
      z,
    );
  });
  const U = a + ((h * 40 + R) % m);
  (A(l, U, d + 1, 1, p - 2, "rgba(255,255,255,0.25)"),
    (l.font = "bold 9px " + V),
    (l.textAlign = "left"),
    (l.textBaseline = "middle"),
    (l.fillStyle = c),
    l.fillText(g.short + " " + D(g.last, g.decimals), a + 4, d + 7));
}
function ha(l, a, d, m, p) {
  const g = a.x,
    h = a.y,
    c = S1(a.pod),
    S = 0.5 + 0.5 * Math.sin(d * 2 + a.seed * 0.7);
  (a.id === "hefe" &&
    (A(l, g - 150, h - 8, 300, 50, "#141a44"),
    A(l, g - 150, h - 8, 300, 5, f.amber)),
    A(l, g - 92, h - 6, 184, 44, "#10153a"),
    A(l, g - 92, h - 6, 184, 4, c),
    A(l, g - 88, h + 38, 6, 14, "#0a0d26"),
    A(l, g + 82, h + 38, 6, 14, "#0a0d26"),
    l.save(),
    (l.globalAlpha = 0.25 + S * 0.35),
    (l.strokeStyle = a.color),
    (l.lineWidth = 2),
    l.strokeRect(g - 96, h - 62, 192, 116),
    l.restore(),
    (m || p) &&
      (R0(l, a.color, m ? 18 : 10),
      (l.strokeStyle = m ? "#ffffff" : a.color),
      (l.lineWidth = m ? 3 : 2),
      l.strokeRect(g - 98, h - 64, 196, 120),
      P0(l)));
  const b = a.seed % 2 === 0 ? c0["BTC/USD"] : c0["SOL/USD"];
  (a.id !== "hefe" && e5(l, g - 86, h - 58, 62, 46, b, d + a.seed, a.color),
    a.id !== "hefe" && t5(l, g - 18, h - 58, 60, 46, a, d),
    A(l, g + 50, h - 16, 14, 9, "#1b2150"),
    A(
      l,
      g + 52,
      h - 19,
      10,
      3,
      Math.sin(d * 4 + a.seed) > 0.6 ? f.red : "#2a3270",
    ),
    A(l, g + 72, h - 18, 8, 10, "#f5f5f5"),
    A(l, g + 80, h - 16, 3, 5, "#f5f5f5"),
    Math.sin(d * 3 + a.seed) > 0 &&
      (A(l, g + 74, h - 24, 1, 4, "rgba(255,255,255,0.5)"),
      A(l, g + 77, h - 26, 1, 4, "rgba(255,255,255,0.35)")),
    n5(l, a, d),
    A(l, g - 30, h - 4, 60, 8, "#1a2150"));
  for (let N = 0; N < 10; N++) {
    const P = Math.sin(d * 14 + N * 1.7 + a.seed) > 0.2;
    A(l, g - 28 + N * 6, h - 2, 4, 3, P ? a.color : "#2c3570");
  }
  (A(l, g - 70, h + 12, 140, 20, "#05071a"),
    (l.strokeStyle = a.color),
    (l.lineWidth = 1),
    l.strokeRect(g - 69.5, h + 12.5, 139, 19),
    (l.font = "bold 11px " + V),
    (l.textAlign = "center"),
    (l.textBaseline = "middle"),
    (l.fillStyle = a.color),
    l.fillText(Qt(l, a.short, 132), g, h + 22));
  const E =
    a.status === "ACTIVE"
      ? f.green
      : a.status === "WATCHING"
        ? f.amber
        : f.cyan;
  Math.floor(d * 2 + a.seed) % 2 === 0
    ? (R0(l, E, 8), A(l, g - 90, h + 2, 6, 6, E), P0(l))
    : A(l, g - 90, h + 2, 6, 6, "#1d2450");
}
function t5(l, a, d, m, p, g, h) {
  (A(l, a, d, m, p, "#02040e"),
    (l.strokeStyle = g.color),
    (l.lineWidth = 1.5),
    l.strokeRect(a + 0.5, d + 0.5, m - 1, p - 1));
  for (let S = 0; S < 6; S++) {
    const b = d + 5 + S * 6.5,
      E = 8 + ((Math.sin(h * 1.5 + S * 2.1 + g.seed) + 1) / 2) * (m - 16);
    A(
      l,
      a + 4,
      b,
      E,
      3,
      S % 3 === 0 ? g.color : S % 3 === 1 ? f.green : "#2f6f8f",
    );
  }
  const c = d + ((h * 22 + g.seed * 5) % p);
  A(l, a + 1, c, m - 2, 1, "rgba(255,255,255,0.2)");
}
function n5(l, a, d) {
  const m = a.x,
    p = Math.round(Math.sin(d * 3 + a.seed * 1.3) * 1.5),
    g = a.y + 8 + p,
    h = Math.sin(d * 1.1 + a.seed * 2.3) > 0.75,
    c = !h && Math.sin(d * 0.7 + a.seed * 1.9) > 0.85;
  (A(l, m - 16, g - 8, 32, 22, "#0c1030"),
    A(l, m - 12, g - 22 - (h ? 3 : 0), 24, 20, a.suit),
    A(l, m - 3, g - 22 - (h ? 3 : 0), 6, 12, "#f8fafc"),
    A(
      l,
      m - 1,
      g - 20 - (h ? 3 : 0),
      3,
      10,
      a.seed % 3 === 0 ? f.red : a.color,
    ));
  const S = g - 38 - (h ? 3 : 0);
  (A(l, m - 8, S, 16, 15, a.skin),
    A(l, m - 9, S - 3, 18, 6, a.hair),
    A(l, m - 9, S, 3, 6, a.hair));
  const b = Math.sin(d * 1.7 + a.seed * 3.1) > 0.93;
  (A(l, m - 5, S + 6, 3, b ? 1 : 3, "#0b0f26"),
    A(l, m + 2, S + 6, 3, b ? 1 : 3, "#0b0f26"),
    c && A(l, m + 8, S + 5, 3, 7, "#111827"),
    a.seed % 2 === 0 &&
      (A(l, m - 10, S + 4, 2, 6, "#94a3b8"),
      A(l, m - 10, S + 10, 6, 1, "#94a3b8")));
  const E = Math.round(Math.sin(d * 16 + a.seed) * 1.5);
  h
    ? (A(l, m - 18, g - 34, 6, 14, a.suit),
      A(l, m - 18, g - 38, 6, 5, a.skin),
      A(l, m + 12, g - 18 + E, 12, 5, a.suit))
    : c
      ? (A(l, m + 8, g - 26, 6, 12, a.suit),
        A(l, m - 18, g - 14 + E, 10, 5, a.suit),
        A(l, m - 10, g - 13 + E, 4, 4, a.skin))
      : (A(l, m - 20, g - 16 + E, 10, 5, a.suit),
        A(l, m + 10, g - 16 - E, 10, 5, a.suit),
        A(l, m - 12, g - 15 + E, 4, 4, a.skin),
        A(l, m + 8, g - 15 - E, 4, 4, a.skin));
}
function r5(l, a, d) {
  const m = (d * 0.55 + a.seed * 0.37) % 9;
  if (Math.floor(m) !== a.seed % 3) return;
  const p = Math.min(1, (m % 1) * 6, (1 - (m % 1)) * 6),
    g = a.callouts[Math.floor(d / 3 + a.seed) % a.callouts.length];
  l.font = "bold 10px " + V;
  const h = Math.min(150, l.measureText(g).width + 12),
    c = a.id === "hefe" ? a.y - 50 : a.y - 74,
    S = Math.max(4, Math.min(ze - h - 4, a.x - h / 2)),
    b = c - 18;
  (l.save(),
    (l.globalAlpha = Math.max(0, p)),
    A(l, S, b, h, 16, "#f8fafc"),
    A(l, a.x - 3, b + 16, 6, 4, "#f8fafc"),
    (l.strokeStyle = a.color),
    (l.lineWidth = 1.5),
    l.strokeRect(S + 0.5, b + 0.5, h - 1, 15),
    (l.fillStyle = "#0b0f26"),
    (l.textAlign = "center"),
    (l.textBaseline = "middle"),
    l.fillText(Qt(l, g, h - 8), S + h / 2, b + 8),
    l.restore());
}
const B7 = [
  { from: "intel", to: "spot", msg: "BTC holding above $46.8k" },
  { from: "spot", to: "risk", msg: "BTC long open, stop set" },
  { from: "risk", to: "hefe", msg: "Risk OK, breaker armed" },
  { from: "lab", to: "futures", msg: "S50 leads Wave 3" },
  { from: "regime", to: "meanrev", msg: "Both markets ranging" },
  { from: "meme", to: "intel", msg: "No new listings this run" },
  { from: "book", to: "maker", msg: "Spread tight, use limits" },
  { from: "fees", to: "ledger", msg: "Fees down 76% in Wave 3" },
  { from: "capital", to: "hefe", msg: "No strategy promoted yet" },
  { from: "hefe", to: "lab", msg: "Keep the paper loop running" },
  { from: "volspike", to: "momentum", msg: "Screening volume spikes" },
  { from: "dd", to: "risk", msg: "Drawdown well inside limits" },
  { from: "momentum", to: "grid", msg: "Trend pods paused in range" },
  { from: "latency", to: "futures", msg: "Avg order time 738 ms" },
  { from: "social", to: "solscan", msg: "Extreme fear on sentiment" },
  { from: "ptr", to: "hefe", msg: "Reviewing futures test trades" },
  {
    from: "ledger",
    to: "hefe",
    msg: "Books: active desk " + xe(Ce.activeNet, 2),
  },
  { from: "qa", to: "lab", msg: "Re-checking lab results" },
];
function l5(l) {
  const a = lt(l.from),
    d = lt(l.to),
    m = (a.x + d.x) / 2,
    p = (a.y + d.y) / 2,
    g = d.x - a.x,
    h = d.y - a.y,
    c = Math.hypot(g, h) || 1,
    S = Math.min(120, c * 0.25);
  return { a, b: d, cx: m + (-h / c) * S, cy: p + (g / c) * S - 30 };
}
function o5(l, a, d) {
  B7.forEach((m, p) => {
    const { a: g, b: h, cx: c, cy: S } = l5(m),
      b = d !== null && (m.from === d || m.to === d);
    (l.save(),
      (l.globalAlpha = b ? 0.85 : 0.16),
      (l.strokeStyle = b ? g.color : "#3a4588"),
      (l.lineWidth = b ? 2 : 1),
      l.setLineDash([5, 6]),
      (l.lineDashOffset = -a * 30),
      l.beginPath(),
      l.moveTo(g.x, g.y - 30),
      l.quadraticCurveTo(c, S, h.x, h.y - 30),
      l.stroke(),
      l.restore());
    for (let E = 0; E < 2; E++) {
      const N = (a * (b ? 0.55 : 0.3) + E / 2 + p * 0.13) % 1,
        P = da(g.x, c, h.x, N),
        R = da(g.y - 30, S, h.y - 30, N);
      (l.save(),
        (l.globalAlpha = b ? 1 : 0.55),
        R0(l, E === 0 ? f.amber : h.color, 8),
        A(l, P - 3, R - 3, 6, 6, E === 0 ? "#fff3c4" : h.color),
        P0(l),
        l.restore());
    }
  });
}
function i5(l, a) {
  for (let d = 0; d < 3; d++) {
    const m = (a * 0.08 + d / 3) % 1,
      p = 20 + m * (ze - 40),
      g = 504 + d * 290 + Math.sin(a * 2 + d * 2) * 18 - m * 40;
    (l.save(),
      l.translate(p, g),
      l.rotate(Math.sin(a * 2 + d) * 0.2),
      A(l, 0, 0, 12, 3, "#f8fafc"),
      A(l, 4, -3, 6, 3, "#dbe4ff"),
      A(l, 8, 3, 4, 2, "#cbd5ff"),
      l.restore());
  }
}
function s5(l, a, d) {
  const m = lt(d),
    p = m.x,
    g = m.y + 54,
    h = ht - 8;
  if (!(h <= g)) {
    (l.save(),
      (l.globalAlpha = 0.3),
      A(l, p - 6, g, 12, h - g, m.color),
      l.restore(),
      R0(l, m.color, 14),
      A(l, p - 1, g, 3, h - g, m.color),
      P0(l));
    for (let c = 0; c < 5; c++) {
      const S = (a * 0.6 + c / 5) % 1;
      A(l, p - 5, g + S * (h - g), 11, 6, "#ffffff");
    }
  }
}
function a5({ part,
  selected: l,
  onSelect: a,
  wallFocus: d,
  onBack: m,
  radarOpen: p,
  radarSel: g,
  onRadar: h,
  onPod: c,
  podZoom: S,
  onExitPod: b,
  wallBar: E,
}) {
  const N = se.useRef(null),
    P = se.useRef(null),
    R = se.useRef(null),
    U = se.useRef(l);
  U.current = l;
  const j = se.useRef(d);
  j.current = d;
  const F = se.useRef(null),
    le = se.useRef(g);
  le.current = g;
  const z = se.useRef(p);
  z.current = p;
  const ae = se.useRef(S);
  ae.current = S;
  const M = se.useRef(Wl);
  se.useEffect(() => {
    const K = N.current;
    let q = P.current;
    if (!K) return;
    if (!q) q = document.createElement("canvas");
    const ne = K.getContext("2d"),
      ve = q.getContext("2d");
    if (!ne || !ve) return;
    let ye = 0;
    const de = performance.now(),
      W = () => (ae.current ? ua(ae.current) : Wl),
      Y = (L, ie) => {
        const Z = L.getBoundingClientRect(),
          we = Math.min(window.devicePixelRatio || 1, 2);
        ((L.width = Math.max(1, Math.round(Z.width * we))),
          (L.height = Math.max(1, Math.round(Z.width * (ie.h / ie.w) * we))));
      },
      G = () => {
        const L = W();
        ((M.current = L), Y(K, L), Y(q, Yt));
      };
    (G(), window.addEventListener("resize", G));
    const w = (L) => {
      const ie = (L - de) / 1e3,
        Z = W();
      M.current = Z;
      const we = K.getBoundingClientRect(),
        Te = Math.min(window.devicePixelRatio || 1, 2),
        X = Math.max(1, Math.round(we.width * (Z.h / Z.w) * Te));
      (K.width !== Math.max(1, Math.round(we.width * Te)) || K.height !== X) &&
        G();
      const re = K.width / Z.w;
      (ne.setTransform(re, 0, 0, re, -Z.x * re, -Z.y * re),
        (ne.imageSmoothingEnabled = !1));
      const ke = U.current,
        Be = R.current,
        s0 = Be ?? ke,
        a0 = j.current,
        F0 = ae.current;
      (Q9(ne, ie),
        J9(ne, ie, le.current, F.current),
        o5(ne, ie, s0),
        a0 && !F0 && s5(ne, ie, a0));
      for (const qe of M0)
        qe.id !== "hefe" && ha(ne, qe, ie, qe.id === ke, qe.id === Be);
      const O = lt("hefe");
      (ha(ne, O, ie, ke === "hefe", Be === "hefe"), i5(ne, ie));
      for (const qe of M0) r5(ne, qe, ie);
      if (F0) {
        const qe = C1(F0),
          Pn = F0 === "core" ? Yl.y : qe ? qe.y : Z.y,
          gt = F0 === "core" ? 704 : qe ? qe.y + qe.h : Z.y + Z.h;
        (A(ne, Z.x, Z.y, Z.w, Math.max(0, Pn - Z.y), "#050714"),
          A(ne, Z.x, gt, Z.w, Math.max(0, Z.y + Z.h - gt), "#050714"));
      }
      const ge = q.getBoundingClientRect(),
        Le = Math.max(1, Math.round(ge.width * (Yt.h / Yt.w) * Te));
      (q.width !== Math.max(1, Math.round(ge.width * Te)) || q.height !== Le) &&
        Y(q, Yt);
      const w0 = q.width / Yt.w;
      (ve.setTransform(w0, 0, 0, w0, 0, 0),
        (ve.imageSmoothingEnabled = !1),
        A(ve, 0, 0, ze, Qe, "#090d26"),
        z.current ? Z9(ve, ie, le.current) : a0 ? Y9(ve, ie, a0) : G9(ve, ie),
        (ye = requestAnimationFrame(w)));
    };
    return (
      (ye = requestAnimationFrame(w)),
      () => {
        (cancelAnimationFrame(ye), window.removeEventListener("resize", G));
      }
    );
  }, []);
  const pe = (K) => {
      const q = N.current;
      if (!q) return null;
      const ne = q.getBoundingClientRect(),
        ve = M.current;
      return {
        lx: ve.x + ((K.clientX - ne.left) / ne.width) * ve.w,
        ly: ve.y + ((K.clientY - ne.top) / ne.height) * ve.h,
      };
    },
    he = (K) => {
      const q = pe(K);
      if (!q) return { onRadar: !1, blip: null };
      for (const ve of S0) {
        const ye = Na(ve);
        if (Math.hypot(q.lx - ye.x, q.ly - ye.y) <= 12)
          return { onRadar: !0, blip: ve.id };
      }
      return {
        onRadar:
          Math.hypot(q.lx - y0.x, q.ly - y0.y) <= y0.r + 6 ||
          (Math.abs(q.lx - y0.x) <= y0.r + 10 &&
            q.ly > y0.y + y0.r &&
            q.ly <= y0.y + y0.r + 32),
        blip: null,
      };
    },
    Pe = (K) => {
      const q = pe(K);
      if (!q) return null;
      for (const ne of $7)
        if (
          q.lx >= ne.x &&
          q.lx <= ne.x + ne.w &&
          q.ly >= ne.y &&
          q.ly <= ne.y + ne.h
        )
          return ne.id;
      return null;
    },
    me = (K) => {
      const q = pe(K);
      if (!q) return null;
      const ne = q.lx,
        ve = q.ly;
      if (!ae.current && he(K).onRadar) return null;
      for (const ye of M0)
        if (Math.abs(ne - ye.x) <= 98 && ve >= ye.y - 76 && ve <= ye.y + 54)
          return ye.id;
      return null;
    },
    Ne = S ? ua(S) : Wl,
    Me = S ? R5(S) : [],
    Ie = S ? b1(S) : null;
  return i.jsxs("div", {
    children: [part !== "floor" && i.jsx(DropSection, { id: "wall", title: "Mission Control Wall (26 Bots)", forceOpen: !!(p || d), children: i.jsxs(i.Fragment, { children: [
      i.jsxs("div", {
        "data-section": "wall",
        style: { marginTop: 14 },
        children: [
          i.jsx("h2", { className: "td-h", children: "Mission Control Wall" }),
          i.jsx("canvas", {
            ref: P,
            role: "img",
            "aria-label":
              "Mission Control Wall with live BTC and SOL 15-minute candles",
            style: {
              display: "block",
              width: "100%",
              aspectRatio: String(Yt.w) + " / " + String(Yt.h),
              imageRendering: "pixelated",
              borderRadius: 8,
              cursor: "pointer",
              border: "1px solid " + f.line,
              touchAction: "pan-y",
            },
            onClick: (K) => {
              if (!(j.current || z.current)) return;
              const q = P.current;
              if (!q) return;
              const ne = q.getBoundingClientRect(),
                ve = ((K.clientX - ne.left) / ne.width) * ze,
                ye = ((K.clientY - ne.top) / ne.height) * Qe;
              ve >= Ae.x - 6 &&
                ve <= Ae.x + Ae.w + 6 &&
                ye >= Ae.y - 6 &&
                ye <= Ae.y + Ae.h + 6 &&
                m();
            },
          }),
        ],
      }),
      E, ] }) }),
,(part !== "nofloor") && i.jsx(DropSection, { id: "floor", title: "Trading Floor Bullpen · Pods & Agents", forceOpen: !!S, defaultOpen: true, children: i.jsxs(i.Fragment, { children: [
      i.jsx("h2", {
        className: "td-h",
        style: { marginTop: 16 },
        children: "Trading Floor Bullpen / Agents (Tap Any Bot)",
      }),
      i.jsxs("div", {
        className: "td-floorwrap",
        "data-section": "floor",
        children: [
          S &&
            i.jsx("button", {
              type: "button",
              className: "td-floor-back",
              onClick: b,
              children: "← Back to Full Floor",
            }),
          S &&
            Ie &&
            i.jsxs("div", {
              className: "td-floor-health",
              style: {
                border: "1px solid " + Ie.color,
                color: Ie.color,
                boxShadow: "0 0 14px " + Ie.color + "66",
              },
              children: [
                i.jsx("span", {
                  className: "td-pod-dot",
                  style: { background: Ie.color, color: Ie.color },
                }),
                w1(S),
                " ",
                Ie.pill,
              ],
            }),
          i.jsx("canvas", {
            ref: N,
            role: "img",
            "aria-label": S
              ? "Zoomed bullpen view of " + w1(S)
              : "Wolf of Wall Street style trading floor bullpen with El Hefé on the command podium and 26 specialist bots in five pods",
            style: {
              display: "block",
              width: "100%",
              aspectRatio: String(Ne.w) + " / " + String(Ne.h),
              imageRendering: S ? "auto" : "pixelated",
              borderRadius: 8,
              cursor: "pointer",
              border: "1px solid " + (Ie ? Ie.color : f.line),
              boxShadow: Ie ? "0 0 18px " + Ie.color + "55" : "none",
              touchAction: "pan-y",
            },
            onPointerMove: (K) => {
              ((R.current = me(K)), (F.current = he(K).blip));
            },
            onPointerLeave: () => {
              ((R.current = null), (F.current = null));
            },
            onClick: (K) => {
              if (ae.current) {
                const ye = me(K);
                ye && a(ye);
                return;
              }
              const q = he(K);
              if (q.onRadar) {
                h(q.blip);
                return;
              }
              const ne = Pe(K);
              if (ne) {
                c(ne);
                return;
              }
              const ve = me(K);
              ve && a(ve);
            },
          }),
          Me.map((K) => {
            const q = C1(K.pod === "podium" ? "core" : K.pod),
              ve =
                (q ? K.y > q.y + 180 : !1) || (S === "core" && K.id !== "hefe"),
              ye =
                K.id === "hefe"
                  ? Yl.y - 12
                  : ve
                    ? K.y + 58
                    : q
                      ? q.y - 10
                      : K.y - 70,
              de = ((K.x - Ne.x) / Ne.w) * 100,
              W = ((ye - Ne.y) / Ne.h) * 100,
              Y = e0(K.id),
              G = Y
                ? Nn(Y.status, Y.pnl) === "green"
                  ? x1
                  : v1
                : U7(K.status);
            return i.jsxs(
              "button",
              {
                type: "button",
                className:
                  "td-desk-label" +
                  (ve ? " below" : "") +
                  (S === "core" && K.id !== "hefe" ? " core" : "") +
                  (K.id === "hefe" ? " hefe" : ""),
                style: {
                  left: de + "%",
                  top: W + "%",
                  borderColor: K.color,
                  width:
                    K.id === "hefe" ? "280px" : Me.length > 5 ? "16.1%" : "30%",
                  maxWidth:
                    K.id === "hefe" ? "280px" : Me.length > 5 ? "16.1%" : "30%",
                },
                onClick: () => a(K.id),
                children: [
                  i.jsx("span", {
                    className: "nm",
                    style: { color: K.color },
                    children: K.name,
                  }),
                  i.jsxs("span", {
                    className: "st",
                    style: { color: G },
                    children: [
                      "● ",
                      Y
                        ? Y.status.toUpperCase() +
                          " · " +
                          Y.open_positions_count +
                          " open · " +
                          xe(Y.pnl, 2)
                        : K.status + " · " + z7(K.id),
                    ],
                  }),
                  i.jsx("span", { className: "tk", children: E1(K) }),
                  Y &&
                    i.jsx("span", {
                      className: "tk",
                      children: Y.positions_summary,
                    }),
                ],
              },
              K.id,
            );
          }),
          S &&
            i.jsx("div", {
              className: "td-desk-cards",
              children: Me.map((K) => {
                const q = e0(K.id),
                  ne = q
                    ? Nn(q.status, q.pnl) === "green"
                      ? x1
                      : v1
                    : U7(K.status);
                return i.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "td-desk-card",
                    style: { borderColor: K.color },
                    onClick: () => a(K.id),
                    children: [
                      i.jsx("span", {
                        className: "nm",
                        style: { color: K.color },
                        children: K.name,
                      }),
                      i.jsxs("span", {
                        className: "st",
                        style: { color: ne },
                        children: [
                          "● ",
                          q
                            ? q.status.toUpperCase() +
                              " · " +
                              q.open_positions_count +
                              " open · " +
                              xe(q.pnl, 2)
                            : K.status + " · " + z7(K.id),
                        ],
                      }),
                      i.jsx("span", { className: "tk", children: E1(K) }),
                      q &&
                        i.jsx("span", {
                          className: "tk",
                          children: q.positions_summary,
                        }),
                    ],
                  },
                  K.id,
                );
              }),
            }),
        ],
      }),
      S === "listings" &&
        i.jsx("div", {
          className: "td-pz-panel",
          "data-section": "listings-podzoom-pie",
          style: { marginTop: 12 },
          children: i.jsx(ListingsPieChart, { feedTick: Ql, onBot: (O) => { a(O); } }),
        })] }) })
,
    ],
  });
}

const _e = {
    BTC: {
      sym: "BTC",
      src: "Coinbase",
      pair: "BTC-USD",
      last: 46872.11,
      chg24: -0.18,
      high24: 47383.04,
      low24: 45900,
      dec: 1,
      filled: 0,
      name: "Bitcoin",
      status: "Active Position",
      agents:
        "Crypto Spot Trader, Risk & Liquidation Manager, Market Intel & Signals",
      candles: [
        [1797740100, 46414.61, 46500, 46357.92, 46394.83, 31.10820148],
        [1797741e3, 46394.84, 46435.86, 46352.77, 46376.17, 11.16550856],
        [1797741900, 46376.16, 46481.29, 46332.42, 46367.16, 53.50588341],
        [1797742800, 46367.17, 46423.86, 46300, 46382.24, 63.20501051],
        [1797743700, 46382.25, 46402.74, 46254.17, 46313.32, 106.79317586],
        [1797744600, 46313.32, 46399.86, 46261.91, 46385.36, 36.19987923],
        [1797745500, 46385.36, 46459.86, 46350, 46431.76, 29.39237403],
        [1797746400, 46431.75, 46659.91, 46431.75, 46617.67, 39.57142803],
        [1797747300, 46618.86, 46667.51, 46554.4, 46622.38, 30.39323141],
        [1797748200, 46622.38, 46653.41, 46563.01, 46580.82, 19.0741605],
        [1797749100, 46580.83, 46602.88, 46487.09, 46500.89, 21.81513474],
        [179775e4, 46500.9, 46500.91, 46380.73, 46433.46, 27.56713822],
        [1797750900, 46433.45, 46453.86, 46393.99, 46413.33, 22.3596181],
        [1797751800, 46413.33, 46538.69, 46408.85, 46525.96, 35.7024711],
        [1797752700, 46525.97, 46585.98, 46506.94, 46517.9, 14.4071976],
        [1797753600, 46517.91, 46631.9, 46485.4, 46631.68, 14.20019989],
        [1797754500, 46631.69, 46632.64, 46458.5, 46563.59, 18.93442269],
        [1797755400, 46563.59, 46628.07, 46524.4, 46530.79, 18.83876254],
        [1797756300, 46530.79, 46567.45, 46500.4, 46554.63, 17.76077282],
        [1797757200, 46554.64, 46602.74, 46307, 46385.75, 69.42762228],
        [1797758100, 46385.75, 46518.83, 46341.93, 46473.83, 25.53708736],
        [1797759e3, 46473.84, 46611.3, 46467.06, 46527.14, 25.33472362],
        [1797759900, 46527.14, 46527.15, 46426.86, 46444.02, 10.45003312],
        [1797760800, 46444.02, 46456.26, 46340.01, 46369.07, 61.35156513],
        [1797761700, 46369.07, 46373.86, 46213.31, 46337.52, 34.83225542],
        [1797762600, 46337.53, 46401.35, 46297.89, 46362.71, 21.32454139],
        [1797763500, 46362.71, 46378.72, 46314.4, 46357.1, 28.89688172],
        [1797764400, 46357.1, 46416.09, 46311.7, 46399.79, 17.76095114],
        [1797765300, 46396.83, 46515.14, 46360.58, 46460.72, 20.70020825],
        [1797766200, 46460.73, 46523.71, 46450.31, 46521.38, 19.19911799],
        [1797767100, 46521.86, 46528.45, 46457.83, 46466.6, 27.40371405],
        [1797768e3, 46466.61, 46513, 46384.76, 46409.45, 24.17054836],
        [1797768900, 46409.46, 46560.83, 46398.94, 46522.69, 30.12777311],
        [1797769800, 46522.7, 46561.86, 46449.74, 46481.44, 19.54536322],
        [1797770700, 46482.37, 46524.9, 46437.4, 46471.49, 27.64832996],
        [1797771600, 46471.5, 47383.04, 46460.44, 47069.52, 508.83846526],
        [1797772500, 47069.52, 47281.11, 46974.02, 47235.01, 152.21372014],
        [1797773400, 47235.02, 47354.97, 47100.1, 47144.36, 144.78576129],
        [1797774300, 47144.36, 47234.88, 47046.69, 47048.26, 97.72632878],
        [1797775200, 47047.95, 47049.29, 45900, 46480.43, 444.37287381],
        [1797776100, 46480.43, 46574.44, 46404.4, 46419.96, 98.98800635],
        [1797777e3, 46419.96, 46428.33, 46144.5, 46265.57, 154.78469175],
        [1797777900, 46265.57, 46316.51, 45932.01, 46135.79, 109.37208641],
        [1797778800, 46135.8, 46269.31, 46092.84, 46208.91, 77.54266962],
        [1797779700, 46208.91, 46411.54, 46204.85, 46312.11, 84.34717117],
        [1797780600, 46312.12, 46423.86, 46262.19, 46308.17, 59.16430963],
        [1797781500, 46308.17, 46419.95, 46300.7, 46346.72, 38.10335587],
        [1797782400, 46346.71, 46527.12, 46301.2, 46516.24, 103.7038296],
        [1797783300, 46516.24, 46574.51, 46395.06, 46473.63, 53.9290815],
        [1797784200, 46473.63, 46559.83, 46390.73, 46529.46, 34.62854748],
        [1797785100, 46529.7, 46808.27, 46485.4, 46723.19, 87.0473675],
        [1797786e3, 46722.13, 46844.6, 46711.45, 46794.6, 82.15499602],
        [1797786900, 46793.67, 46823.4, 46670.07, 46784.34, 55.25264257],
        [1797787800, 46784.34, 46837.85, 46692.16, 46769.83, 60.42997868],
        [1797788700, 46769.83, 46780.22, 46623.7, 46679.22, 205.77852704],
        [1797789600, 46679.21, 46760.89, 46641.48, 46754.87, 29.5665965],
        [1797790500, 46754.87, 46766.46, 46691.46, 46705.83, 23.26258294],
        [1797791400, 46705.84, 46766.2, 46679.44, 46727.07, 29.14449447],
        [1797792300, 46726.34, 46960.34, 46726.34, 46837.04, 62.79919837],
        [1797793200, 46837.04, 46861.84, 46790.73, 46834.69, 19.04750589],
        [1797794100, 46834.69, 46911.37, 46792.05, 46845.55, 34.11373263],
        [1797795e3, 46845.56, 46891.85, 46798.26, 46868.96, 29.16933991],
        [1797795900, 46868.96, 46906.82, 46827.74, 46841.29, 34.87904427],
        [1797796800, 46841.29, 46925.1, 46810.04, 46873.98, 22.78500752],
      ],
    },
    SOL: {
      sym: "SOL",
      src: "Coinbase",
      pair: "SOL-USD",
      last: 60.51,
      chg24: 1.09,
      high24: 61.53,
      low24: 58.83,
      dec: 4,
      filled: 0,
      name: "Solana",
      status: "Liquidity Watch",
      agents:
        "Crypto Spot Trader, Crypto Futures Trader, Solana Ecosystem Scanner",
      candles: [
        [1797740100, 59.34, 59.42, 59.23, 59.24, 2648.43074787],
        [1797741e3, 59.24, 59.37, 59.24, 59.29, 2109.51125553],
        [1797741900, 59.3, 59.42, 59.21, 59.25, 3392.72041635],
        [1797742800, 59.24, 59.43, 59.18, 59.27, 4896.67159084],
        [1797743700, 59.27, 59.31, 59.02, 59.16, 13075.97399121],
        [1797744600, 59.16, 59.26, 59.06, 59.21, 4605.16120833],
        [1797745500, 59.2, 59.35, 59.17, 59.29, 17183.83819179],
        [1797746400, 59.28, 59.55, 59.28, 59.52, 5457.38632879],
        [1797747300, 59.52, 59.54, 59.38, 59.5, 12278.03287299],
        [1797748200, 59.49, 59.59, 59.43, 59.49, 1991.72993901],
        [1797749100, 59.49, 59.56, 59.4, 59.48, 1576.98653917],
        [179775e4, 59.48, 59.49, 59.32, 59.45, 2646.09518243],
        [1797750900, 59.45, 59.56, 59.34, 59.53, 7611.3085843],
        [1797751800, 59.54, 59.73, 59.49, 59.65, 2357.0712133],
        [1797752700, 59.66, 59.79, 59.63, 59.66, 3842.08540246],
        [1797753600, 59.67, 59.79, 59.61, 59.79, 2104.54913175],
        [1797754500, 59.78, 59.79, 59.49, 59.68, 1591.12842778],
        [1797755400, 59.66, 59.76, 59.64, 59.68, 16012.06272481],
        [1797756300, 59.69, 59.73, 59.59, 59.71, 5209.30974832],
        [1797757200, 59.72, 59.82, 59.47, 59.55, 5026.56543893],
        [1797758100, 59.53, 59.74, 59.47, 59.67, 11675.23942047],
        [1797759e3, 59.66, 59.94, 59.65, 59.74, 2661.87581423],
        [1797759900, 59.74, 59.75, 59.6, 59.61, 3536.15118064],
        [1797760800, 59.61, 59.72, 59.56, 59.66, 3462.25858716],
        [1797761700, 59.66, 59.68, 59.52, 59.67, 3266.56460592],
        [1797762600, 59.67, 59.81, 59.66, 59.77, 1193.64920509],
        [1797763500, 59.77, 59.82, 59.59, 59.6, 1395.49930545],
        [1797764400, 59.58, 59.73, 59.48, 59.73, 1438.16517058],
        [1797765300, 59.71, 59.91, 59.71, 59.77, 5223.64559221],
        [1797766200, 59.76, 59.9, 59.73, 59.9, 2060.53032307],
        [1797767100, 59.89, 59.9, 59.79, 59.86, 807.57020903],
        [1797768e3, 59.84, 60.11, 59.78, 59.81, 3775.25827267],
        [1797768900, 59.8, 60.03, 59.75, 59.95, 3074.6564807],
        [1797769800, 59.96, 60.04, 59.87, 59.95, 2293.30192501],
        [1797770700, 59.95, 60, 59.89, 60, 1001.74963363],
        [1797771600, 59.99, 61.3, 59.97, 60.87, 53173.03394355],
        [1797772500, 60.85, 61.39, 60.73, 61.21, 17774.29454887],
        [1797773400, 61.22, 61.53, 60.95, 61.02, 11826.26658962],
        [1797774300, 61, 61.48, 60.96, 61.26, 18298.17357524],
        [1797775200, 61.26, 61.28, 59.59, 60.34, 61700.34288283],
        [1797776100, 60.32, 60.53, 60.25, 60.35, 8922.30157836],
        [1797777e3, 60.34, 60.35, 59.88, 60.1, 19991.44344332],
        [1797777900, 60.08, 60.2, 59.58, 59.95, 11089.82649898],
        [1797778800, 59.94, 60.18, 59.81, 59.97, 5431.32897951],
        [1797779700, 59.95, 60.2, 59.87, 59.91, 7137.05107226],
        [1797780600, 59.91, 60.15, 59.73, 59.74, 4958.1813156],
        [1797781500, 59.74, 60.07, 59.72, 59.95, 4452.78665915],
        [1797782400, 59.96, 60.06, 59.78, 59.92, 17228.6605308],
        [1797783300, 59.89, 60.04, 59.72, 59.87, 15585.08894867],
        [1797784200, 59.86, 59.94, 59.71, 59.94, 3613.52075456],
        [1797785100, 59.94, 60.11, 59.74, 60.06, 17922.10363448],
        [1797786e3, 60.05, 60.3, 60.03, 60.23, 9286.8658176],
        [1797786900, 60.23, 60.41, 60.07, 60.38, 6102.79694553],
        [1797787800, 60.37, 60.4, 60.17, 60.38, 8381.26662448],
        [1797788700, 60.38, 60.49, 60.04, 60.11, 7432.93383324],
        [1797789600, 60.09, 60.09, 59.89, 59.99, 3962.67789351],
        [1797790500, 59.99, 60.06, 59.94, 59.99, 2232.15508354],
        [1797791400, 59.99, 60.02, 59.83, 60.02, 3571.61313286],
        [1797792300, 60.03, 60.42, 60, 60.41, 5965.1769991],
        [1797793200, 60.42, 60.46, 60.27, 60.29, 6874.2116751],
        [1797794100, 60.29, 60.47, 60.24, 60.32, 4477.67858992],
        [1797795e3, 60.3, 60.39, 60.24, 60.37, 2704.20390874],
        [1797795900, 60.37, 60.46, 60.25, 60.27, 2096.38459036],
        [1797796800, 60.26, 60.37, 60.24, 60.33, 2835.4170101],
      ],
    },
    ETH: {
      sym: "ETH",
      src: "Coinbase",
      pair: "ETH-USD",
      last: 1554.67,
      chg24: 0.4,
      high24: 1582.1,
      low24: 1516,
      dec: 1,
      filled: 0,
      name: "Ethereum",
      status: "Liquidity Watch",
      agents: "Volume Spike Detector",
      candles: [
        [1797740100, 1545.84, 1549.97, 1542.57, 1545, 904.72722249],
        [1797741e3, 1544.87, 1547.09, 1544.04, 1546.28, 268.84932573],
        [1797741900, 1546.24, 1549.07, 1540.95, 1543.62, 911.45255137],
        [1797742800, 1543.59, 1546.08, 1541.03, 1544.25, 677.11188216],
        [1797743700, 1544.25, 1544.57, 1537.62, 1540.43, 914.18541622],
        [1797744600, 1540.23, 1544.04, 1537.93, 1543.29, 677.48488542],
        [1797745500, 1543.27, 1546.71, 1541.96, 1544.44, 707.58785802],
        [1797746400, 1544.44, 1553.12, 1544.44, 1551.16, 985.88799165],
        [1797747300, 1551, 1554.11, 1548.37, 1552.18, 915.33716573],
        [1797748200, 1552.13, 1553.76, 1548.93, 1550.02, 419.22183001],
        [1797749100, 1550.11, 1550.73, 1544.32, 1546.53, 755.27740386],
        [179775e4, 1546.4, 1546.51, 1541.4, 1543.39, 638.9093551],
        [1797750900, 1543.45, 1544.26, 1542.1, 1542.84, 288.5259743],
        [1797751800, 1542.7, 1549.44, 1541.99, 1549.08, 310.15909011],
        [1797752700, 1548.96, 1552.31, 1548.79, 1550.03, 330.9736509],
        [1797753600, 1549.87, 1552.64, 1549, 1552.59, 278.6304469],
        [1797754500, 1552.57, 1552.61, 1545.92, 1549.22, 752.29133319],
        [1797755400, 1549.35, 1552.68, 1549.35, 1550.69, 595.55614567],
        [1797756300, 1550.86, 1552.36, 1549.06, 1551.15, 756.03604181],
        [1797757200, 1551.27, 1553.95, 1544.92, 1546.38, 1275.33864211],
        [1797758100, 1546.38, 1552.57, 1544.19, 1550.46, 1096.94877014],
        [1797759e3, 1550.16, 1556.75, 1550.08, 1552.01, 488.91789834],
        [1797759900, 1551.93, 1551.97, 1548.35, 1548.7, 173.23933646],
        [1797760800, 1548.64, 1551.03, 1547.27, 1548.7, 1137.77471697],
        [1797761700, 1548.62, 1549.88, 1544.63, 1549.88, 567.13198039],
        [1797762600, 1549.76, 1551.53, 1549.53, 1550.19, 260.7386393],
        [1797763500, 1550.04, 1550.42, 1545.53, 1546.12, 279.39608958],
        [1797764400, 1546.01, 1547.99, 1542.9, 1546.9, 250.11924067],
        [1797765300, 1546.91, 1551.39, 1546.03, 1548.52, 447.39349792],
        [1797766200, 1548.55, 1551.96, 1548.46, 1551.96, 207.72645839],
        [1797767100, 1551.99, 1552.32, 1549.86, 1551.58, 431.05944094],
        [1797768e3, 1551.65, 1553.13, 1548.37, 1549.66, 495.62338074],
        [1797768900, 1549.62, 1554.98, 1549.47, 1553.36, 433.66456514],
        [1797769800, 1553.59, 1555.82, 1552.08, 1553.59, 238.86594295],
        [1797770700, 1553.6, 1557.02, 1552.15, 1554.24, 654.7642461],
        [1797771600, 1554.22, 1582.1, 1553.61, 1566.92, 4500.59708091],
        [1797772500, 1566.83, 1572.05, 1561.1, 1570.53, 2699.47534532],
        [1797773400, 1570.54, 1572.9, 1563.44, 1565, 973.44379612],
        [1797774300, 1564.92, 1568.96, 1563.12, 1563.14, 443.33999925],
        [1797775200, 1563.14, 1563.28, 1516, 1538.4, 4662.63188792],
        [1797776100, 1538.41, 1542.1, 1535.49, 1537.2, 872.63014465],
        [1797777e3, 1537.18, 1537.18, 1522.02, 1529.66, 3041.82131466],
        [1797777900, 1529.68, 1531.56, 1517.67, 1523.34, 1400.07511208],
        [1797778800, 1522.98, 1529.9, 1521.44, 1526.15, 1735.29589189],
        [1797779700, 1525.69, 1533.46, 1525.53, 1529.37, 883.61154204],
        [1797780600, 1529.21, 1535.07, 1528.1, 1529.51, 1340.93695477],
        [1797781500, 1529.65, 1533.99, 1529.4, 1532.72, 742.21435447],
        [1797782400, 1532.85, 1538.56, 1529.78, 1537.53, 1543.70642153],
        [1797783300, 1537.48, 1541.1, 1534.5, 1537.68, 864.49760495],
        [1797784200, 1537.67, 1541.06, 1534.74, 1539.88, 466.88842574],
        [1797785100, 1539.83, 1547.91, 1537.67, 1542.37, 1502.00707074],
        [1797786e3, 1542.32, 1549.75, 1541.89, 1546.69, 1126.77741982],
        [1797786900, 1546.55, 1552.04, 1544.13, 1549.6, 2071.18896645],
        [1797787800, 1549.48, 1552.12, 1544.67, 1549.64, 1646.85306693],
        [1797788700, 1549.42, 1550.38, 1545.64, 1546.98, 627.16155786],
        [1797789600, 1546.96, 1547.38, 1541.8, 1544.44, 728.34811513],
        [1797790500, 1544.44, 1545.26, 1542.22, 1542.66, 774.99537721],
        [1797791400, 1542.64, 1545.25, 1540.88, 1544.62, 795.01476534],
        [1797792300, 1544.62, 1556, 1544.62, 1551.82, 1559.23035023],
        [1797793200, 1551.82, 1552.84, 1549.2, 1551.03, 676.30510281],
        [1797794100, 1551.03, 1555.67, 1549.27, 1551.44, 641.87495729],
        [1797795e3, 1551.41, 1553.49, 1550.08, 1552.71, 333.95704368],
        [1797795900, 1552.89, 1558.03, 1551.92, 1554.29, 1410.85440005],
        [1797796800, 1554.19, 1558.01, 1553.63, 1554.67, 655.14725665],
      ],
    },
    USELESS: {
      sym: "USELESS",
      src: "Coinbase",
      pair: "USELESS-USD",
      last: 0.1335,
      chg24: 20.38,
      high24: 0.13714,
      low24: 0.10999,
      dec: 5,
      filled: 0,
      name: "Useless",
      status: "Setup Watch",
      agents: "Solana Ecosystem Scanner, Solana Ecosystem Scanner",
      candles: [
        [1797740100, 0.11253, 0.11279, 0.11228, 0.11251, 14531.9],
        [1797741e3, 0.1121, 0.11279, 0.11173, 0.11251, 31298.9],
        [1797741900, 0.11271, 0.11441, 0.11271, 0.11318, 584187.4],
        [1797742800, 0.11345, 0.1137, 0.11328, 0.11331, 38038.5],
        [1797743700, 0.11331, 0.11331, 0.11262, 0.11314, 34268.6],
        [1797744600, 0.11327, 0.11515, 0.11327, 0.11481, 54412.9],
        [1797745500, 0.11455, 0.11477, 0.11423, 0.11436, 9924.8],
        [1797746400, 0.11501, 0.11549, 0.11488, 0.11525, 61291.9],
        [1797747300, 0.11521, 0.11574, 0.11465, 0.1155, 45714.3],
        [1797748200, 0.1156, 0.11619, 0.11488, 0.11614, 236184.2],
        [1797749100, 0.11666, 0.11698, 0.11541, 0.11591, 55595.5],
        [179775e4, 0.11588, 0.11641, 0.11473, 0.11526, 24280],
        [1797750900, 0.11539, 0.11678, 0.11539, 0.11648, 14260.1],
        [1797751800, 0.11615, 0.11818, 0.11614, 0.11799, 604321],
        [1797752700, 0.11797, 0.11812, 0.11665, 0.11704, 184066.3],
        [1797753600, 0.11656, 0.11694, 0.11574, 0.11659, 103406.9],
        [1797754500, 0.11653, 0.11695, 0.11653, 0.1167, 10956.9],
        [1797755400, 0.11685, 0.11685, 0.1145, 0.11517, 183678.8],
        [1797756300, 0.11539, 0.11759, 0.11525, 0.11691, 127505.3],
        [1797757200, 0.1171, 0.11724, 0.11624, 0.11645, 142720.8],
        [1797758100, 0.11678, 0.11811, 0.11678, 0.11774, 115881.8],
        [1797759e3, 0.11775, 0.11797, 0.11696, 0.11696, 96722.3],
        [1797759900, 0.11684, 0.11732, 0.11625, 0.11696, 83023.6],
        [1797760800, 0.11716, 0.11777, 0.11698, 0.11709, 49162],
        [1797761700, 0.11719, 0.11788, 0.11697, 0.11788, 5276.4],
        [1797762600, 0.118, 0.1192, 0.11753, 0.1182, 327396.2],
        [1797763500, 0.11803, 0.11806, 0.1169, 0.1175, 68579],
        [1797764400, 0.1175, 0.11962, 0.11729, 0.11959, 321192.7],
        [1797765300, 0.1197, 0.1235, 0.11913, 0.1229, 10297196e-1],
        [1797766200, 0.12298, 0.12298, 0.11919, 0.12, 371060.8],
        [1797767100, 0.12069, 0.12429, 0.12069, 0.12368, 269168.1],
        [1797768e3, 0.12379, 0.12421, 0.12262, 0.12295, 438691.9],
        [1797768900, 0.12287, 0.12653, 0.12238, 0.12505, 573828.4],
        [1797769800, 0.1248, 0.1314, 0.1248, 0.1297, 745775.8],
        [1797770700, 0.12995, 0.13172, 0.12719, 0.128, 52350979e-1],
        [1797771600, 0.12785, 0.13309, 0.12661, 0.13229, 15113287e-1],
        [1797772500, 0.13215, 0.1341, 0.13142, 0.13283, 315141.3],
        [1797773400, 0.13283, 0.13456, 0.13143, 0.13244, 591377.6],
        [1797774300, 0.13165, 0.13415, 0.13152, 0.13414, 466006.4],
        [1797775200, 0.13389, 0.1339, 0.12716, 0.13203, 19366257e-1],
        [1797776100, 0.13179, 0.13714, 0.12991, 0.13103, 20763679e-1],
        [1797777e3, 0.13107, 0.13152, 0.12832, 0.12848, 11069814e-1],
        [1797777900, 0.12897, 0.13, 0.12827, 0.12908, 183321],
        [1797778800, 0.12887, 0.1345, 0.12845, 0.13294, 545497],
        [1797779700, 0.1335, 0.135, 0.13233, 0.13233, 222015.8],
        [1797780600, 0.13228, 0.13385, 0.13228, 0.13355, 81507.5],
        [1797781500, 0.13399, 0.1345, 0.13089, 0.13207, 694931.3],
        [1797782400, 0.13232, 0.13242, 0.12645, 0.1282, 767028.3],
        [1797783300, 0.12748, 0.13229, 0.12748, 0.13057, 424724.4],
        [1797784200, 0.13071, 0.13197, 0.13055, 0.13123, 154940.4],
        [1797785100, 0.13081, 0.1315, 0.12979, 0.13037, 177694.1],
        [1797786e3, 0.13047, 0.13224, 0.12974, 0.13, 61231.5],
        [1797786900, 0.13, 0.13128, 0.12872, 0.12949, 94877.9],
        [1797787800, 0.12968, 0.12968, 0.12427, 0.12658, 797867],
        [1797788700, 0.12583, 0.12939, 0.12583, 0.12794, 201417.7],
        [1797789600, 0.12792, 0.1291, 0.127, 0.12834, 392200.9],
        [1797790500, 0.12822, 0.12886, 0.12793, 0.12828, 12962.9],
        [1797791400, 0.1283, 0.13228, 0.1283, 0.1316, 300330.5],
        [1797792300, 0.1318, 0.13341, 0.13153, 0.13183, 344730],
        [1797793200, 0.13141, 0.13165, 0.13011, 0.13165, 154655.2],
        [1797794100, 0.13198, 0.1332, 0.13189, 0.13277, 259740.4],
        [1797795e3, 0.1327, 0.1327, 0.13076, 0.13209, 13540909e-1],
        [1797795900, 0.13198, 0.13301, 0.13198, 0.13276, 40272],
        [1797796800, 0.13267, 0.13353, 0.1326, 0.13345, 261730.4],
      ],
    },
    KMNO: {
      sym: "KMNO",
      src: "Coinbase",
      pair: "KMNO-USD",
      last: 0.0177,
      chg24: 2.97,
      high24: 0.01807,
      low24: 0.01719,
      dec: 5,
      filled: 0,
      name: "Kamino",
      status: "Setup Watch",
      agents: "Solana Ecosystem Scanner",
      candles: [
        [1797740100, 0.01746, 0.01747, 0.01741, 0.01744, 35299.9],
        [1797741e3, 0.01743, 0.01747, 0.01743, 0.01746, 32453.6],
        [1797741900, 0.01745, 0.01751, 0.01745, 0.01748, 40141.4],
        [1797742800, 0.01747, 0.01747, 0.01738, 0.01747, 39738.4],
        [1797743700, 0.01746, 0.01747, 0.01736, 0.01738, 66199.2],
        [1797744600, 0.01737, 0.01745, 0.01737, 0.01744, 100608.7],
        [1797745500, 0.01741, 0.01745, 0.01735, 0.01741, 39494.5],
        [1797746400, 0.01739, 0.01748, 0.01739, 0.01748, 37319.5],
        [1797747300, 0.01746, 0.01749, 0.01744, 0.01749, 32465.1],
        [1797748200, 0.01749, 0.01751, 0.01746, 0.01749, 33698.5],
        [1797749100, 0.01749, 0.01758, 0.01749, 0.01757, 35647.6],
        [179775e4, 0.01755, 0.01758, 0.01752, 0.01758, 42875.4],
        [1797750900, 0.01758, 0.01762, 0.01753, 0.01758, 38051.2],
        [1797751800, 0.01762, 0.01771, 0.01757, 0.01763, 62916.3],
        [1797752700, 0.01765, 0.01779, 0.01765, 0.01773, 124577.4],
        [1797753600, 0.01776, 0.01782, 0.01761, 0.01762, 100353.3],
        [1797754500, 0.01765, 0.01766, 0.01757, 0.01765, 46169.2],
        [1797755400, 0.01765, 0.01765, 0.01755, 0.01757, 91237],
        [1797756300, 0.01758, 0.01763, 0.01757, 0.01763, 94964.3],
        [1797757200, 0.01761, 0.0177, 0.01761, 0.01764, 39857.3],
        [1797758100, 0.01764, 0.01768, 0.01764, 0.01767, 36335.9],
        [1797759e3, 0.01764, 0.01776, 0.01763, 0.01775, 45151.9],
        [1797759900, 0.01774, 0.01781, 0.01769, 0.01775, 50039.1],
        [1797760800, 0.01774, 0.01776, 0.0177, 0.01772, 37728.8],
        [1797761700, 0.01771, 0.01781, 0.01767, 0.01781, 44904.6],
        [1797762600, 0.01782, 0.01782, 0.01773, 0.01782, 40666],
        [1797763500, 0.01782, 0.01788, 0.01758, 0.01759, 105111.7],
        [1797764400, 0.01758, 0.01763, 0.01756, 0.01759, 61326],
        [1797765300, 0.01761, 0.01765, 0.01759, 0.0176, 40159.4],
        [1797766200, 0.01759, 0.01764, 0.01757, 0.0176, 38820],
        [1797767100, 0.01764, 0.01765, 0.01759, 0.01763, 42234.2],
        [1797768e3, 0.01764, 0.01764, 0.01733, 0.01737, 178768.8],
        [1797768900, 0.0174, 0.01745, 0.01739, 0.01741, 42471.6],
        [1797769800, 0.0174, 0.01747, 0.01739, 0.01744, 47319.2],
        [1797770700, 0.01743, 0.01744, 0.01734, 0.01734, 41753.9],
        [1797771600, 0.01732, 0.01748, 0.0172, 0.01744, 173760.7],
        [1797772500, 0.01742, 0.01758, 0.0174, 0.01758, 175815.4],
        [1797773400, 0.01757, 0.0176, 0.01748, 0.01748, 44715.1],
        [1797774300, 0.01746, 0.01779, 0.01745, 0.01775, 179581.4],
        [1797775200, 0.01775, 0.01775, 0.01738, 0.0177, 137529.1],
        [1797776100, 0.01768, 0.01773, 0.0176, 0.01761, 95089.7],
        [1797777e3, 0.01759, 0.01767, 0.0175, 0.01766, 135393.4],
        [1797777900, 0.01766, 0.01773, 0.01758, 0.01773, 50144.9],
        [1797778800, 0.01774, 0.01778, 0.01764, 0.0177, 57907.5],
        [1797779700, 0.01775, 0.01776, 0.01765, 0.01765, 43407.9],
        [1797780600, 0.01767, 0.01776, 0.01764, 0.01766, 59140.2],
        [1797781500, 0.01766, 0.01771, 0.01763, 0.01768, 48594.3],
        [1797782400, 0.01767, 0.01773, 0.01758, 0.01761, 117731.3],
        [1797783300, 0.01762, 0.0177, 0.01755, 0.01767, 52982.6],
        [1797784200, 0.01766, 0.01777, 0.01762, 0.0177, 62382.8],
        [1797785100, 0.01768, 0.01768, 0.01756, 0.01768, 215658.5],
        [1797786e3, 0.01769, 0.01775, 0.0176, 0.01764, 154711.5],
        [1797786900, 0.01764, 0.01773, 0.0176, 0.0177, 47492.4],
        [1797787800, 0.01769, 0.01775, 0.01767, 0.01775, 48520.3],
        [1797788700, 0.01774, 0.01784, 0.01771, 0.01784, 44591.1],
        [1797789600, 0.01785, 0.01786, 0.01775, 0.01785, 45933.3],
        [1797790500, 0.01787, 0.01796, 0.01787, 0.01793, 54647.6],
        [1797791400, 0.01794, 0.01795, 0.01784, 0.01791, 47257.4],
        [1797792300, 0.0179, 0.01807, 0.01779, 0.01779, 267668],
        [1797793200, 0.01782, 0.01786, 0.01777, 0.0178, 53962.6],
        [1797794100, 0.0178, 0.0178, 0.01774, 0.01778, 22327.4],
        [1797795e3, 0.01773, 0.01775, 0.01769, 0.01775, 23311],
        [1797795900, 0.01776, 0.01781, 0.01771, 0.01771, 136019.1],
        [1797796800, 0.01773, 0.01773, 0.01768, 0.01768, 13802.3],
      ],
    },
    PENGU: {
      sym: "PENGU",
      src: "Coinbase",
      pair: "PENGU-USD",
      last: 0.00339,
      chg24: 0.21,
      high24: 0.003439,
      low24: 0.003284,
      dec: 7,
      filled: 1,
      name: "Pudgy Penguins",
      status: "Liquidity Watch",
      agents: "Solana Ecosystem Scanner",
      candles: [
        [1797740100, 0.003371, 0.003371, 0.003366, 0.003366, 219915],
        [1797741e3, 0.003366, 0.00337, 0.003365, 0.00337, 189739],
        [1797741900, 0.00337, 0.003375, 0.00337, 0.003375, 29716],
        [1797742800, 0.003368, 0.003379, 0.003368, 0.003379, 29039],
        [1797743700, 0.003369, 0.003373, 0.003364, 0.003364, 184751],
        [1797744600, 0.003365, 0.003371, 0.003365, 0.003371, 65095],
        [1797745500, 0.003366, 0.00337, 0.003365, 0.00337, 276688],
        [1797746400, 0.003377, 0.003379, 0.003374, 0.003376, 360989],
        [1797747300, 0.003381, 0.003383, 0.003376, 0.003379, 279380],
        [1797748200, 0.003375, 0.003375, 0.003375, 0.003375, 293],
        [1797749100, 0.003373, 0.003373, 0.00337, 0.00337, 268614],
        [179775e4, 0.003363, 0.003369, 0.003363, 0.003369, 125277],
        [1797750900, 0.003372, 0.003373, 0.003364, 0.003368, 641625],
        [1797751800, 0.003367, 0.003371, 0.003363, 0.003363, 140761],
        [1797752700, 0.003372, 0.003374, 0.003367, 0.00337, 347314],
        [1797753600, 0.003372, 0.003372, 0.003372, 0.003372, 1285],
        [1797754500, 0.003377, 0.003377, 0.003377, 0.003377, 142258],
        [1797755400, 0.003387, 0.003387, 0.00337, 0.00337, 19008],
        [1797756300, 0.00337, 0.00337, 0.00337, 0.00337, 0],
        [1797757200, 0.003361, 0.003361, 0.003352, 0.003352, 944326],
        [1797758100, 0.003363, 0.003365, 0.003363, 0.003365, 1173131],
        [1797759e3, 0.003363, 0.003366, 0.003362, 0.003366, 164524],
        [1797759900, 0.003361, 0.003361, 0.003356, 0.003356, 68118],
        [1797760800, 0.003351, 0.003351, 0.003351, 0.003351, 103257],
        [1797761700, 0.003349, 0.003349, 0.003349, 0.003349, 80119],
        [1797762600, 0.003353, 0.003353, 0.00335, 0.003352, 142581],
        [1797763500, 0.003353, 0.003353, 0.003337, 0.003337, 81903],
        [1797764400, 0.003332, 0.003334, 0.003329, 0.003331, 148429],
        [1797765300, 0.003333, 0.003337, 0.003333, 0.003336, 351493],
        [1797766200, 0.003333, 0.003338, 0.003333, 0.003338, 175696],
        [1797767100, 0.003332, 0.003332, 0.003327, 0.003327, 13157],
        [1797768e3, 0.003325, 0.003328, 0.003325, 0.003328, 80392],
        [1797768900, 0.003329, 0.003329, 0.003329, 0.003329, 215528],
        [1797769800, 0.003321, 0.003323, 0.003321, 0.003323, 455003],
        [1797770700, 0.003323, 0.003326, 0.003321, 0.003324, 528304],
        [1797771600, 0.003317, 0.003383, 0.003317, 0.003361, 3352295],
        [1797772500, 0.003351, 0.003382, 0.003351, 0.003382, 353900],
        [1797773400, 0.003386, 0.003394, 0.003383, 0.003388, 1208968],
        [1797774300, 0.003388, 0.003397, 0.003388, 0.003397, 164933],
        [1797775200, 0.003388, 0.003388, 0.003284, 0.00335, 9105789],
        [1797776100, 0.003343, 0.003361, 0.003342, 0.003342, 14244208],
        [1797777e3, 0.003335, 0.003343, 0.003319, 0.00333, 3838283],
        [1797777900, 0.003331, 0.003331, 0.003303, 0.003325, 2215750],
        [1797778800, 0.003333, 0.003333, 0.003318, 0.00332, 44933],
        [1797779700, 0.003323, 0.003323, 0.003311, 0.003318, 948702],
        [1797780600, 0.003312, 0.003312, 0.003308, 0.003308, 995],
        [1797781500, 0.003309, 0.003315, 0.003309, 0.003315, 88617],
        [1797782400, 0.003309, 0.003311, 0.003297, 0.003305, 200581],
        [1797783300, 0.003309, 0.003319, 0.003307, 0.003319, 761736],
        [1797784200, 0.003313, 0.003316, 0.003313, 0.003316, 237578],
        [1797785100, 0.003316, 0.003322, 0.003311, 0.003312, 834786],
        [1797786e3, 0.003315, 0.003325, 0.003314, 0.003324, 791136],
        [1797786900, 0.003324, 0.003335, 0.003317, 0.003333, 1926387],
        [1797787800, 0.003331, 0.003336, 0.003327, 0.003332, 2045996],
        [1797788700, 0.003334, 0.003362, 0.003327, 0.003348, 7436110],
        [1797789600, 0.003347, 0.003347, 0.003337, 0.00334, 865622],
        [1797790500, 0.003337, 0.00335, 0.003336, 0.003347, 178039],
        [1797791400, 0.003345, 0.003349, 0.003342, 0.003349, 1151803],
        [1797792300, 0.003352, 0.003384, 0.003352, 0.003375, 2590329],
        [1797793200, 0.003374, 0.003374, 0.003369, 0.003369, 66973],
        [1797794100, 0.003369, 0.003378, 0.003369, 0.003378, 533689],
        [1797795e3, 0.003374, 0.003374, 0.00337, 0.003374, 119819],
        [1797795900, 0.003384, 0.003384, 0.003372, 0.003372, 14836],
        [1797796800, 0.00338, 0.00339, 0.00338, 0.003386, 230646],
      ],
    },
    FARTCOIN: {
      sym: "FARTCOIN",
      src: "Coinbase",
      pair: "FARTCOIN-USD",
      last: 0.06649,
      chg24: -1.92,
      high24: 0.06928,
      low24: 0.06529,
      dec: 5,
      filled: 1,
      name: "Fartcoin",
      status: "Liquidity Watch",
      agents: "Solana Ecosystem Scanner",
      candles: [
        [1797740100, 0.06772, 0.06777, 0.06765, 0.06769, 14146.6],
        [1797741e3, 0.06769, 0.06786, 0.06769, 0.06786, 17296.61],
        [1797741900, 0.06795, 0.06795, 0.06781, 0.06788, 10464.25],
        [1797742800, 0.06768, 0.06792, 0.06766, 0.0678, 17431.76],
        [1797743700, 0.06776, 0.06787, 0.06768, 0.0677, 15034],
        [1797744600, 0.06756, 0.0677, 0.06736, 0.0677, 13790.92],
        [1797745500, 0.06767, 0.06767, 0.06766, 0.06766, 5726.81],
        [1797746400, 0.0678, 0.06816, 0.0678, 0.06815, 17720.89],
        [1797747300, 0.06803, 0.06815, 0.06792, 0.06809, 5257.41],
        [1797748200, 0.06808, 0.06821, 0.06808, 0.06816, 5327.85],
        [1797749100, 0.06814, 0.06825, 0.06811, 0.06819, 4760.13],
        [179775e4, 0.0682, 0.06863, 0.06818, 0.0686, 18591.07],
        [1797750900, 0.06858, 0.06886, 0.06856, 0.0688, 30741.45],
        [1797751800, 0.06899, 0.06918, 0.06876, 0.06876, 21726.62],
        [1797752700, 0.06878, 0.06881, 0.06869, 0.06869, 15513.16],
        [1797753600, 0.06873, 0.06897, 0.06873, 0.06879, 12353.58],
        [1797754500, 0.06872, 0.06881, 0.0686, 0.06871, 20083.33],
        [1797755400, 0.06873, 0.06897, 0.06835, 0.06838, 162496.02],
        [1797756300, 0.06828, 0.06828, 0.06802, 0.06817, 175698.76],
        [1797757200, 0.06811, 0.06818, 0.06792, 0.06792, 7595.19],
        [1797758100, 0.06802, 0.06815, 0.06799, 0.06799, 25979.03],
        [1797759e3, 0.06805, 0.06805, 0.06805, 0.06805, 5259.07],
        [1797759900, 0.06794, 0.06803, 0.06792, 0.06803, 11094.64],
        [1797760800, 0.06783, 0.06783, 0.06756, 0.06763, 32949.64],
        [1797761700, 0.06775, 0.06776, 0.06757, 0.06757, 22052.04],
        [1797762600, 0.06757, 0.06757, 0.06757, 0.06757, 0],
        [1797763500, 0.06754, 0.06754, 0.06728, 0.06728, 113823.26],
        [1797764400, 0.06725, 0.06729, 0.06707, 0.06718, 294830.95],
        [1797765300, 0.0671, 0.0671, 0.06682, 0.06692, 73126.01],
        [1797766200, 0.06685, 0.067, 0.0668, 0.0668, 45899.14],
        [1797767100, 0.06683, 0.06704, 0.06674, 0.06704, 32129.46],
        [1797768e3, 0.0669, 0.0669, 0.06673, 0.06684, 11860.68],
        [1797768900, 0.06666, 0.06666, 0.06575, 0.06629, 166789.36],
        [1797769800, 0.06633, 0.0666, 0.06633, 0.06649, 47863.38],
        [1797770700, 0.0666, 0.06662, 0.06655, 0.06659, 7122.75],
        [1797771600, 0.06657, 0.06765, 0.06656, 0.06727, 185247.72],
        [1797772500, 0.06722, 0.06791, 0.06713, 0.06791, 40838.9],
        [1797773400, 0.06793, 0.06815, 0.06788, 0.06788, 57808.83],
        [1797774300, 0.06777, 0.06794, 0.06776, 0.06776, 38203.84],
        [1797775200, 0.0675, 0.0675, 0.06529, 0.06715, 233341.55],
        [1797776100, 0.06739, 0.06754, 0.06694, 0.06694, 72085.77],
        [1797777e3, 0.0669, 0.06701, 0.06666, 0.06691, 72408.27],
        [1797777900, 0.06678, 0.06682, 0.06639, 0.06675, 97174.35],
        [1797778800, 0.06685, 0.06696, 0.06673, 0.06678, 10821.06],
        [1797779700, 0.06687, 0.06693, 0.06658, 0.06668, 26285.04],
        [1797780600, 0.06657, 0.06657, 0.0661, 0.0661, 53135.75],
        [1797781500, 0.06624, 0.06628, 0.06606, 0.06606, 6438.82],
        [1797782400, 0.06601, 0.06618, 0.06579, 0.06618, 123072.73],
        [1797783300, 0.06622, 0.06634, 0.06622, 0.06634, 509.21],
        [1797784200, 0.06634, 0.06636, 0.06622, 0.06626, 13668.99],
        [1797785100, 0.06623, 0.06649, 0.0662, 0.06627, 5120.84],
        [1797786e3, 0.06649, 0.06649, 0.0663, 0.06631, 26259.35],
        [1797786900, 0.06669, 0.06714, 0.0666, 0.0671, 17862.41],
        [1797787800, 0.06701, 0.06708, 0.06677, 0.06677, 109896.25],
        [1797788700, 0.06673, 0.06676, 0.06646, 0.06646, 8177.37],
        [1797789600, 0.06628, 0.06646, 0.06628, 0.06637, 3560.5],
        [1797790500, 0.06606, 0.06617, 0.06606, 0.06611, 5227.07],
        [1797791400, 0.06618, 0.06618, 0.06617, 0.06617, 917.1],
        [1797792300, 0.06637, 0.0665, 0.06637, 0.0665, 687.48],
        [1797793200, 0.06642, 0.06675, 0.06642, 0.06675, 263589.58],
        [1797794100, 0.06678, 0.0668, 0.06671, 0.06675, 31390.46],
        [1797795e3, 0.0667, 0.0667, 0.06654, 0.06659, 6234.71],
        [1797795900, 0.0666, 0.06668, 0.06645, 0.06645, 6683.52],
        [1797796800, 0.06644, 0.06649, 0.06644, 0.06649, 814.06],
      ],
    },
    RAY: {
      sym: "RAY",
      src: "Coinbase",
      pair: "RAY-USD",
      last: 1.2839,
      chg24: 0.27,
      high24: 1.3191,
      low24: 1.26,
      dec: 4,
      filled: 4,
      name: "Raydium",
      status: "Liquidity Watch",
      agents: "Solana Ecosystem Scanner",
      candles: [
        [1797740100, 1.2819, 1.2819, 1.2819, 1.2819, 168.92],
        [1797741e3, 1.2839, 1.2846, 1.2839, 1.2846, 154.17],
        [1797741900, 1.2874, 1.2874, 1.2874, 1.2874, 0.77],
        [1797742800, 1.2926, 1.3021, 1.2926, 1.3021, 550.35],
        [1797743700, 1.2954, 1.2954, 1.2954, 1.2954, 89.37],
        [1797744600, 1.2942, 1.296, 1.2942, 1.2956, 419.18],
        [1797745500, 1.2907, 1.2907, 1.2907, 1.2907, 14.16],
        [1797746400, 1.293, 1.295, 1.293, 1.295, 19.78],
        [1797747300, 1.2895, 1.2895, 1.2885, 1.2885, 65.3],
        [1797748200, 1.2947, 1.2947, 1.2947, 1.2947, 1.22],
        [1797749100, 1.2947, 1.2947, 1.2947, 1.2947, 0],
        [179775e4, 1.2916, 1.2939, 1.2898, 1.2898, 611.69],
        [1797750900, 1.2898, 1.2898, 1.2898, 1.2898, 0],
        [1797751800, 1.2914, 1.2914, 1.2914, 1.2914, 0.88],
        [1797752700, 1.2914, 1.2914, 1.2914, 1.2914, 0],
        [1797753600, 1.2909, 1.2909, 1.2909, 1.2909, 2.35],
        [1797754500, 1.2931, 1.2931, 1.2931, 1.2931, 0.82],
        [1797755400, 1.2939, 1.2939, 1.2921, 1.2921, 4.16],
        [1797756300, 1.2867, 1.2874, 1.2867, 1.2874, 62.61],
        [1797757200, 1.2892, 1.2892, 1.2841, 1.2841, 174.8],
        [1797758100, 1.2832, 1.2841, 1.2831, 1.2841, 553.42],
        [1797759e3, 1.2891, 1.2891, 1.2891, 1.2891, 7.33],
        [1797759900, 1.2867, 1.2869, 1.2833, 1.2833, 984.8],
        [1797760800, 1.2833, 1.2833, 1.2833, 1.2833, 0],
        [1797761700, 1.2854, 1.2874, 1.2854, 1.2874, 1416.09],
        [1797762600, 1.2881, 1.291, 1.2881, 1.291, 3.84],
        [1797763500, 1.2909, 1.2909, 1.2909, 1.2909, 1.17],
        [1797764400, 1.2877, 1.2877, 1.2846, 1.2846, 24.82],
        [1797765300, 1.2915, 1.2915, 1.2915, 1.2915, 3.98],
        [1797766200, 1.2917, 1.2917, 1.2917, 1.2917, 1.83],
        [1797767100, 1.2881, 1.2881, 1.2847, 1.2847, 973.27],
        [1797768e3, 1.2864, 1.2864, 1.2862, 1.2862, 21.5],
        [1797768900, 1.2881, 1.2881, 1.2881, 1.2881, 1.79],
        [1797769800, 1.2862, 1.2862, 1.2861, 1.2861, 130.38],
        [1797770700, 1.2886, 1.2886, 1.2886, 1.2886, 0.92],
        [1797771600, 1.2926, 1.3063, 1.2926, 1.305, 1673.02],
        [1797772500, 1.305, 1.3152, 1.305, 1.3152, 274.22],
        [1797773400, 1.3173, 1.3177, 1.3097, 1.3157, 752.67],
        [1797774300, 1.319, 1.3191, 1.3148, 1.3148, 422.09],
        [1797775200, 1.311, 1.311, 1.285, 1.3018, 3942.47],
        [1797776100, 1.3009, 1.3036, 1.2997, 1.2997, 216.75],
        [1797777e3, 1.297, 1.297, 1.2921, 1.2943, 2794.11],
        [1797777900, 1.2963, 1.2963, 1.2791, 1.2901, 1356.61],
        [1797778800, 1.289, 1.289, 1.289, 1.289, 7.68],
        [1797779700, 1.2919, 1.2942, 1.2919, 1.2921, 952.4],
        [1797780600, 1.2864, 1.2864, 1.2851, 1.2851, 190.36],
        [1797781500, 1.289, 1.289, 1.289, 1.289, 1.18],
        [1797782400, 1.2858, 1.2858, 1.2803, 1.2825, 297.49],
        [1797783300, 1.279, 1.2802, 1.2789, 1.2802, 5.35],
        [1797784200, 1.2778, 1.2778, 1.2778, 1.2778, 6.35],
        [1797785100, 1.2784, 1.2797, 1.2784, 1.2797, 214.61],
        [1797786e3, 1.2822, 1.2825, 1.2775, 1.2775, 277.22],
        [1797786900, 1.2782, 1.2786, 1.2758, 1.2785, 94.1],
        [1797787800, 1.2834, 1.2842, 1.2834, 1.2842, 1.65],
        [1797788700, 1.2859, 1.2859, 1.2749, 1.2759, 3887.33],
        [1797789600, 1.276, 1.2796, 1.276, 1.2796, 198.15],
        [1797790500, 1.277, 1.2791, 1.277, 1.2791, 102.55],
        [1797791400, 1.2742, 1.2744, 1.26, 1.2683, 28849.99],
        [1797792300, 1.2763, 1.2782, 1.2763, 1.277, 491.33],
        [1797793200, 1.2757, 1.2757, 1.2747, 1.2747, 703.01],
        [1797794100, 1.2744, 1.2787, 1.2744, 1.2787, 989.47],
        [1797795e3, 1.2752, 1.2762, 1.2752, 1.276, 24.37],
        [1797795900, 1.2748, 1.2767, 1.2748, 1.2767, 29.92],
        [1797796800, 1.2805, 1.2842, 1.2805, 1.2839, 2004.13],
      ],
    },
    PNUT: {
      sym: "PNUT",
      src: "Coinbase",
      pair: "PNUT-USD",
      last: 0.00814,
      chg24: 93.81,
      high24: 0.01042,
      low24: 0.0041,
      dec: 7,
      filled: 0,
      name: "Peanut the Squirrel",
      status: "Risk Flag",
      agents: "Solana Ecosystem Scanner, Meme-Coin Listing Sniper",
      candles: [
        [1797740100, 0.00538, 0.00548, 0.00514, 0.00514, 715555.25],
        [1797741e3, 0.00514, 0.00556, 0.00514, 0.00537, 107553564e-2],
        [1797741900, 0.00538, 0.0054, 0.00526, 0.0054, 139077.89],
        [1797742800, 0.0053, 0.00576, 0.00526, 0.0057, 125271495e-2],
        [1797743700, 0.00565, 0.00569, 0.00546, 0.00568, 1351990],
        [1797744600, 0.00565, 0.00568, 0.00516, 0.00541, 173525521e-2],
        [1797745500, 0.0054, 0.006, 0.0054, 0.00569, 292192856e-2],
        [1797746400, 0.00564, 0.00569, 0.00535, 0.00559, 203023746e-2],
        [1797747300, 0.00536, 0.00565, 0.00527, 0.00563, 416565759e-2],
        [1797748200, 0.0056, 0.00564, 0.00531, 0.00533, 379159.14],
        [1797749100, 0.00532, 0.00547, 0.00529, 0.00545, 617883.92],
        [179775e4, 0.00545, 0.00566, 0.00533, 0.0056, 848315.77],
        [1797750900, 0.00559, 0.00563, 0.00512, 0.00548, 134737803e-2],
        [1797751800, 0.00548, 0.00562, 0.00524, 0.00526, 349689.33],
        [1797752700, 0.00526, 0.00549, 0.00513, 0.00547, 554935.62],
        [1797753600, 0.00534, 0.0056, 0.00523, 0.0055, 965323.49],
        [1797754500, 0.00559, 0.006, 0.00545, 0.0057, 419832235e-2],
        [1797755400, 0.00566, 0.0061, 0.00563, 0.006, 250754394e-2],
        [1797756300, 0.006, 0.0065, 0.00575, 0.00628, 759163581e-2],
        [1797757200, 0.00628, 0.00669, 0.0062, 0.00662, 795221421e-2],
        [1797758100, 0.0066, 0.00688, 0.00655, 0.00683, 440638471e-2],
        [1797759e3, 0.00683, 0.0069, 0.00625, 0.00669, 398210487e-2],
        [1797759900, 0.00667, 0.00751, 0.00666, 0.00705, 494713203e-2],
        [1797760800, 0.00715, 0.00775, 0.0069, 0.00729, 593440238e-2],
        [1797761700, 0.00732, 0.00789, 0.00678, 0.00724, 612805953e-2],
        [1797762600, 0.00712, 0.0075, 0.00675, 0.0072, 551352043e-2],
        [1797763500, 0.00732, 0.00739, 0.0069, 0.00717, 133374935e-2],
        [1797764400, 0.00703, 0.00717, 0.00691, 0.0071, 149317476e-2],
        [1797765300, 0.00709, 0.00719, 0.00696, 0.00716, 117994675e-2],
        [1797766200, 0.00717, 0.00717, 0.00697, 0.00716, 700354.43],
        [1797767100, 0.00716, 0.00719, 0.00668, 0.00684, 443045249e-2],
        [1797768e3, 0.00685, 0.00702, 0.0066, 0.00668, 35452208e-1],
        [1797768900, 0.00668, 0.00668, 0.0062, 0.00626, 497581086e-2],
        [1797769800, 0.00621, 0.0065, 0.00607, 0.00642, 321113897e-2],
        [1797770700, 0.0064, 0.0064, 0.00614, 0.00621, 139527485e-2],
        [1797771600, 0.00634, 0.0069, 0.0062, 0.00685, 545965735e-2],
        [1797772500, 0.0068, 0.00684, 0.00661, 0.00675, 18333992e-1],
        [1797773400, 0.00675, 0.00718, 0.0066, 0.00699, 390461834e-2],
        [1797774300, 0.00699, 0.00731, 0.00677, 0.0072, 26656933e-1],
        [1797775200, 0.00719, 0.00727, 0.00678, 0.0069, 346136978e-2],
        [1797776100, 0.00683, 0.0072, 0.00667, 0.0068, 286418179e-2],
        [1797777e3, 0.00682, 0.007, 0.00665, 0.00697, 147469568e-2],
        [1797777900, 0.00684, 0.007, 0.00679, 0.007, 560115.52],
        [1797778800, 0.007, 0.00779, 0.007, 0.0077, 73536619e-1],
        [1797779700, 0.0076, 0.0082, 0.0076, 0.00784, 971049333e-2],
        [1797780600, 0.00772, 0.0081, 0.00756, 0.0079, 494195145e-2],
        [1797781500, 0.00788, 0.0085, 0.00772, 0.00808, 619443925e-2],
        [1797782400, 0.00812, 0.00824, 0.00787, 0.00799, 329656829e-2],
        [1797783300, 0.00799, 0.01042, 0.00799, 0.00916, 1371672047e-2],
        [1797784200, 0.00914, 0.00938, 0.00851, 0.00888, 731549124e-2],
        [1797785100, 0.00894, 0.00903, 0.0085, 0.00853, 515730516e-2],
        [1797786e3, 0.00853, 0.0088, 0.00842, 0.00868, 282710475e-2],
        [1797786900, 0.00866, 0.0087, 0.00846, 0.0086, 219870368e-2],
        [1797787800, 0.0086, 0.00875, 0.00807, 0.00847, 295117775e-2],
        [1797788700, 0.00829, 0.00846, 0.00812, 0.00822, 248891443e-2],
        [1797789600, 0.00817, 0.00909, 0.00817, 0.00861, 76613169e-1],
        [1797790500, 0.00869, 0.00895, 0.00853, 0.00865, 350430065e-2],
        [1797791400, 0.0086, 0.00881, 0.00846, 0.00869, 184552984e-2],
        [1797792300, 0.0086, 0.00885, 0.00848, 0.00872, 159295776e-2],
        [1797793200, 0.00878, 0.0088, 0.00848, 0.00866, 306716781e-2],
        [1797794100, 0.00856, 0.00875, 0.00834, 0.00834, 293099092e-2],
        [1797795e3, 0.00833, 0.00859, 0.00776, 0.00795, 885464157e-2],
        [1797795900, 0.00796, 0.00817, 0.00778, 0.00797, 522286315e-2],
        [1797796800, 0.00798, 0.0083, 0.0078, 0.00817, 141442345e-2],
      ],
    },
    JUP: {
      sym: "JUP",
      src: "Kraken",
      pair: "JUP/USD",
      last: 0.1982,
      chg24: -1.54,
      high24: 0.20311,
      low24: 0.19618,
      dec: 5,
      filled: 0,
      name: "Jupiter",
      status: "Watchlist",
      agents: "Solana Ecosystem Scanner",
      candles: [
        [1797740100, 0.19906, 0.19931, 0.19906, 0.19931, 600],
        [1797741e3, 0.19917, 0.19917, 0.1988, 0.1988, 16606.50941],
        [1797741900, 0.19882, 0.19882, 0.19882, 0.19882, 2575.18291],
        [1797742800, 0.19875, 0.19938, 0.19875, 0.19938, 11439.74127],
        [1797743700, 0.19905, 0.19905, 0.19879, 0.19879, 527.5842],
        [1797744600, 0.199, 0.19901, 0.199, 0.19901, 641.13418],
        [1797745500, 0.19938, 0.19938, 0.19938, 0.19938, 33.71432],
        [1797746400, 0.19995, 0.20045, 0.19995, 0.20045, 93.19427],
        [1797747300, 0.20047, 0.20064, 0.20047, 0.20064, 355.68712],
        [1797748200, 0.20049, 0.20049, 0.20049, 0.20049, 202.8209],
        [1797749100, 0.20019, 0.20019, 0.20015, 0.20015, 1059.12251],
        [179775e4, 0.19983, 0.19983, 0.19933, 0.19977, 1110.04225],
        [1797750900, 0.19887, 0.19887, 0.19887, 0.19887, 500],
        [1797751800, 0.1988, 0.19904, 0.19879, 0.19889, 13708.12971],
        [1797752700, 0.19878, 0.19878, 0.19878, 0.19878, 50],
        [1797753600, 0.19847, 0.19847, 0.19842, 0.19845, 5742.19624],
        [1797754500, 0.19845, 0.19845, 0.19845, 0.19845, 0],
        [1797755400, 0.19918, 0.19918, 0.19895, 0.19895, 7892.36243],
        [1797756300, 0.19895, 0.19895, 0.19895, 0.19895, 0],
        [1797757200, 0.19913, 0.19914, 0.19786, 0.19786, 18236.09576],
        [1797758100, 0.19824, 0.19839, 0.19824, 0.19825, 8133.30695],
        [1797759e3, 0.19826, 0.19895, 0.19826, 0.19895, 45425.81511],
        [1797759900, 0.19874, 0.19874, 0.19874, 0.19874, 3091.19623],
        [1797760800, 0.19874, 0.19874, 0.19874, 0.19874, 0],
        [1797761700, 0.19796, 0.19817, 0.19794, 0.19815, 3463.42186],
        [1797762600, 0.19893, 0.19926, 0.19893, 0.19926, 70.16599],
        [1797763500, 0.19883, 0.19883, 0.19837, 0.19837, 318.48126],
        [1797764400, 0.19837, 0.19837, 0.19837, 0.19837, 0],
        [1797765300, 0.19912, 0.19933, 0.19906, 0.19933, 433.32851],
        [1797766200, 0.19933, 0.19933, 0.19933, 0.19933, 0],
        [1797767100, 0.19784, 0.19787, 0.19784, 0.19787, 7515.86515],
        [1797768e3, 0.19772, 0.19784, 0.19772, 0.19784, 12565.01704],
        [1797768900, 0.19784, 0.19784, 0.19784, 0.19784, 0],
        [1797769800, 0.19789, 0.19814, 0.19789, 0.19803, 13010.11113],
        [1797770700, 0.19803, 0.19803, 0.19803, 0.19803, 0],
        [1797771600, 0.19873, 0.20111, 0.19873, 0.20036, 13329.89874],
        [1797772500, 0.20027, 0.20158, 0.20025, 0.20151, 9773.62344],
        [1797773400, 0.202, 0.20243, 0.202, 0.20226, 8164.14895],
        [1797774300, 0.20243, 0.20311, 0.20243, 0.20311, 2863.26904],
        [1797775200, 0.20278, 0.20278, 0.19821, 0.20053, 70482.60201],
        [1797776100, 0.20041, 0.20072, 0.19994, 0.20072, 3292.70253],
        [1797777e3, 0.19918, 0.19973, 0.19864, 0.19956, 29374.23304],
        [1797777900, 0.19809, 0.19809, 0.197, 0.197, 14288.57596],
        [1797778800, 0.19821, 0.19867, 0.19821, 0.19835, 5339.84328],
        [1797779700, 0.19803, 0.19803, 0.19803, 0.19803, 647.43],
        [1797780600, 0.19739, 0.19741, 0.19739, 0.19741, 2526.25422],
        [1797781500, 0.19727, 0.19727, 0.19727, 0.19727, 7480.2962],
        [1797782400, 0.19666, 0.19721, 0.19649, 0.19721, 24037.04528],
        [1797783300, 0.19721, 0.19721, 0.19721, 0.19721, 0],
        [1797784200, 0.19721, 0.19721, 0.19721, 0.19721, 0],
        [1797785100, 0.19618, 0.19732, 0.19618, 0.19732, 24359.52088],
        [1797786e3, 0.19782, 0.19822, 0.19774, 0.19822, 3208.81631],
        [1797786900, 0.19836, 0.19875, 0.19812, 0.19875, 8590.68627],
        [1797787800, 0.19905, 0.19905, 0.19865, 0.19872, 291.54857],
        [1797788700, 0.19854, 0.19854, 0.198, 0.198, 23439.84483],
        [1797789600, 0.1975, 0.1975, 0.197, 0.197, 20271.08593],
        [1797790500, 0.19691, 0.19716, 0.19689, 0.19716, 1701.47229],
        [1797791400, 0.197, 0.19718, 0.1967, 0.19718, 7934.41552],
        [1797792300, 0.19844, 0.19844, 0.19833, 0.19833, 3726.63554],
        [1797793200, 0.19833, 0.19833, 0.19797, 0.19797, 9252.08519],
        [1797794100, 0.19797, 0.19814, 0.19764, 0.19814, 15698.28674],
        [1797795e3, 0.19767, 0.19797, 0.19766, 0.19787, 2748.29854],
        [1797795900, 0.19825, 0.1983, 0.19812, 0.19812, 15327.8306],
        [1797796800, 0.1977, 0.1982, 0.1977, 0.1982, 195.33427],
      ],
    },
    JTO: {
      sym: "JTO",
      src: "Coinbase",
      pair: "JTO-USD",
      last: 0.1509,
      chg24: -2.77,
      high24: 0.157,
      low24: 0.1486,
      dec: 5,
      filled: 1,
      name: "Jito",
      status: "Watchlist",
      agents: "Solana Ecosystem Scanner",
      candles: [
        [1797740100, 0.1518, 0.1519, 0.1518, 0.1519, 252.9],
        [1797741e3, 0.1513, 0.1516, 0.1512, 0.1512, 916],
        [1797741900, 0.1514, 0.1516, 0.1514, 0.1516, 2739.7],
        [1797742800, 0.1513, 0.1518, 0.1512, 0.1518, 1504.6],
        [1797743700, 0.1517, 0.1517, 0.151, 0.1511, 1227.1],
        [1797744600, 0.1508, 0.151, 0.1506, 0.1509, 8159.4],
        [1797745500, 0.1507, 0.1512, 0.1505, 0.1512, 1612],
        [1797746400, 0.1512, 0.1527, 0.1512, 0.1527, 7252.6],
        [1797747300, 0.1525, 0.1526, 0.1524, 0.1525, 1208.1],
        [1797748200, 0.1524, 0.1524, 0.1521, 0.1523, 906.8],
        [1797749100, 0.1523, 0.1523, 0.1519, 0.152, 3668.7],
        [179775e4, 0.1517, 0.1517, 0.1515, 0.1517, 493.3],
        [1797750900, 0.152, 0.152, 0.1515, 0.1516, 4344.5],
        [1797751800, 0.1517, 0.152, 0.1517, 0.152, 662.3],
        [1797752700, 0.152, 0.1526, 0.152, 0.1522, 335.7],
        [1797753600, 0.1524, 0.1528, 0.1524, 0.1528, 840.7],
        [1797754500, 0.1528, 0.1532, 0.1524, 0.1532, 2856],
        [1797755400, 0.1533, 0.1535, 0.1525, 0.1525, 959.2],
        [1797756300, 0.1524, 0.1528, 0.1524, 0.1525, 818.6],
        [1797757200, 0.1527, 0.1528, 0.1522, 0.1522, 563.3],
        [1797758100, 0.1521, 0.153, 0.152, 0.1528, 5732.7],
        [1797759e3, 0.1528, 0.1531, 0.1526, 0.1528, 1151.2],
        [1797759900, 0.1528, 0.1528, 0.1528, 0.1528, 0],
        [1797760800, 0.152, 0.152, 0.1514, 0.1515, 2522.7],
        [1797761700, 0.151, 0.1517, 0.1508, 0.1517, 28744.9],
        [1797762600, 0.1516, 0.1521, 0.1515, 0.152, 14779.9],
        [1797763500, 0.152, 0.152, 0.1506, 0.1506, 7114],
        [1797764400, 0.1505, 0.1507, 0.1502, 0.1506, 6774.2],
        [1797765300, 0.1507, 0.1514, 0.1507, 0.1512, 3713.3],
        [1797766200, 0.151, 0.1511, 0.151, 0.151, 3881.8],
        [1797767100, 0.1508, 0.1509, 0.1498, 0.1499, 5570.4],
        [1797768e3, 0.1497, 0.1499, 0.149, 0.1492, 47750.3],
        [1797768900, 0.1494, 0.1501, 0.1492, 0.1501, 31522.1],
        [1797769800, 0.1497, 0.1502, 0.1496, 0.1501, 12984.7],
        [1797770700, 0.1499, 0.1502, 0.1498, 0.1499, 12111],
        [1797771600, 0.1499, 0.1526, 0.1496, 0.1524, 23769.2],
        [1797772500, 0.1527, 0.154, 0.1523, 0.1538, 11931.7],
        [1797773400, 0.1539, 0.1544, 0.1537, 0.1542, 15448.3],
        [1797774300, 0.1539, 0.1545, 0.1539, 0.1543, 10971.9],
        [1797775200, 0.1539, 0.1539, 0.15, 0.1523, 42991.3],
        [1797776100, 0.1523, 0.1525, 0.1518, 0.1518, 2249.3],
        [1797777e3, 0.151, 0.1517, 0.1505, 0.1514, 4579.3],
        [1797777900, 0.1513, 0.1515, 0.15, 0.1506, 14328.3],
        [1797778800, 0.1504, 0.1505, 0.1496, 0.1497, 5376.2],
        [1797779700, 0.15, 0.1502, 0.1491, 0.1496, 7945.3],
        [1797780600, 0.1493, 0.1499, 0.1486, 0.1487, 1975.7],
        [1797781500, 0.1489, 0.1493, 0.1489, 0.1492, 1108.3],
        [1797782400, 0.1493, 0.1498, 0.1488, 0.1498, 4665.6],
        [1797783300, 0.1496, 0.1497, 0.1491, 0.1495, 2451.9],
        [1797784200, 0.1492, 0.1495, 0.1492, 0.1493, 526.5],
        [1797785100, 0.149, 0.1495, 0.1486, 0.1489, 7547.8],
        [1797786e3, 0.1492, 0.1495, 0.1492, 0.1495, 856.4],
        [1797786900, 0.1492, 0.1503, 0.1491, 0.1503, 2468.3],
        [1797787800, 0.1502, 0.1504, 0.1497, 0.1504, 694.8],
        [1797788700, 0.1497, 0.1497, 0.1497, 0.1497, 248.9],
        [1797789600, 0.1496, 0.1499, 0.1496, 0.1499, 2132],
        [1797790500, 0.1498, 0.1499, 0.1496, 0.1496, 491.6],
        [1797791400, 0.1494, 0.1497, 0.1493, 0.1497, 1649],
        [1797792300, 0.1503, 0.1504, 0.15, 0.1501, 661.7],
        [1797793200, 0.1502, 0.1502, 0.1502, 0.1502, 324.4],
        [1797794100, 0.1499, 0.1503, 0.1499, 0.1503, 1151.8],
        [1797795e3, 0.1503, 0.1507, 0.1503, 0.1507, 362.5],
        [1797795900, 0.1508, 0.1509, 0.1508, 0.1509, 190.7],
        [1797796800, 0.1509, 0.1509, 0.1509, 0.1509, 85.7],
      ],
    },
    PYTH: {
      sym: "PYTH",
      src: "Coinbase",
      pair: "PYTH-USD",
      last: 0.04362,
      chg24: -2.98,
      high24: 0.04625,
      low24: 0.04344,
      dec: 5,
      filled: 4,
      name: "Pyth Network",
      status: "Watchlist",
      agents: "Solana Ecosystem Scanner",
      candles: [
        [1797740100, 0.04419, 0.04426, 0.04419, 0.04426, 10792.9],
        [1797741e3, 0.04428, 0.04428, 0.04417, 0.04417, 36758.4],
        [1797741900, 0.0442, 0.0442, 0.04406, 0.04406, 26474.6],
        [1797742800, 0.04418, 0.04447, 0.04413, 0.04447, 106404.5],
        [1797743700, 0.04439, 0.04439, 0.04424, 0.04425, 24496.1],
        [1797744600, 0.04428, 0.04435, 0.04417, 0.04435, 42244.7],
        [1797745500, 0.04431, 0.04462, 0.04431, 0.04462, 14991.9],
        [1797746400, 0.04465, 0.04476, 0.04459, 0.04472, 23030.3],
        [1797747300, 0.04468, 0.04469, 0.0446, 0.0446, 14400.2],
        [1797748200, 0.04459, 0.04477, 0.04457, 0.04473, 40246.1],
        [1797749100, 0.04472, 0.04472, 0.04459, 0.04459, 23148.9],
        [179775e4, 0.0445, 0.0445, 0.04427, 0.04427, 14559.9],
        [1797750900, 0.04436, 0.04436, 0.04432, 0.04434, 9697.9],
        [1797751800, 0.04434, 0.04447, 0.04429, 0.04447, 16053.3],
        [1797752700, 0.04441, 0.04453, 0.04441, 0.04453, 5432.7],
        [1797753600, 0.04444, 0.04444, 0.0444, 0.0444, 8680.2],
        [1797754500, 0.04442, 0.04442, 0.04432, 0.04432, 4667.9],
        [1797755400, 0.04427, 0.04433, 0.04421, 0.04424, 5103.4],
        [1797756300, 0.04409, 0.0443, 0.04408, 0.0443, 13275.2],
        [1797757200, 0.04433, 0.04445, 0.04433, 0.04436, 34522.5],
        [1797758100, 0.04434, 0.04463, 0.04434, 0.04444, 83496.1],
        [1797759e3, 0.04443, 0.04475, 0.04443, 0.04475, 15994.3],
        [1797759900, 0.04465, 0.04465, 0.04446, 0.04452, 15328.7],
        [1797760800, 0.04446, 0.04457, 0.04446, 0.04457, 11500.4],
        [1797761700, 0.04449, 0.04454, 0.04432, 0.04441, 16232.8],
        [1797762600, 0.04441, 0.04441, 0.04441, 0.04441, 5006.5],
        [1797763500, 0.0444, 0.0444, 0.0442, 0.0442, 4815],
        [1797764400, 0.0442, 0.0442, 0.0442, 0.0442, 0],
        [1797765300, 0.04425, 0.04432, 0.04418, 0.04432, 11385.6],
        [1797766200, 0.04409, 0.04409, 0.04409, 0.04409, 2583.5],
        [1797767100, 0.04415, 0.04415, 0.04406, 0.04406, 9861.7],
        [1797768e3, 0.044, 0.044, 0.0438, 0.0438, 13053.4],
        [1797768900, 0.04386, 0.04399, 0.04386, 0.04392, 9038.5],
        [1797769800, 0.04405, 0.04406, 0.04394, 0.04398, 17926.8],
        [1797770700, 0.04396, 0.04402, 0.04396, 0.04402, 5424.9],
        [1797771600, 0.04406, 0.04484, 0.04406, 0.0447, 34694],
        [1797772500, 0.04471, 0.04511, 0.0447, 0.04511, 152672.9],
        [1797773400, 0.04497, 0.04522, 0.04497, 0.04522, 3750.2],
        [1797774300, 0.04523, 0.04532, 0.04521, 0.04522, 7984.3],
        [1797775200, 0.04502, 0.04502, 0.04345, 0.04415, 97869.6],
        [1797776100, 0.04431, 0.04443, 0.04421, 0.04422, 129857.7],
        [1797777e3, 0.04407, 0.04423, 0.04387, 0.0439, 15187.2],
        [1797777900, 0.04372, 0.04385, 0.04351, 0.04385, 76214.3],
        [1797778800, 0.04387, 0.04389, 0.04383, 0.04389, 5760.1],
        [1797779700, 0.04397, 0.04405, 0.04381, 0.04396, 42970.9],
        [1797780600, 0.0438, 0.04387, 0.0438, 0.04387, 3509.6],
        [1797781500, 0.04376, 0.04376, 0.04358, 0.0436, 309402],
        [1797782400, 0.04356, 0.04356, 0.04352, 0.04354, 24409.8],
        [1797783300, 0.04357, 0.04357, 0.04357, 0.04357, 1137.3],
        [1797784200, 0.04363, 0.04374, 0.04355, 0.04355, 12445.7],
        [1797785100, 0.04355, 0.04363, 0.04344, 0.04348, 38545.8],
        [1797786e3, 0.04355, 0.0437, 0.04355, 0.04355, 32865.7],
        [1797786900, 0.04354, 0.04373, 0.04349, 0.04371, 69375.4],
        [1797787800, 0.04391, 0.04393, 0.04379, 0.04384, 10471.9],
        [1797788700, 0.04391, 0.04391, 0.04391, 0.04391, 1000.3],
        [1797789600, 0.04376, 0.04376, 0.04376, 0.04376, 773.7],
        [1797790500, 0.04369, 0.04369, 0.04367, 0.04367, 6415],
        [1797791400, 0.04367, 0.04367, 0.04367, 0.04367, 0],
        [1797792300, 0.04365, 0.04379, 0.04365, 0.04375, 834.6],
        [1797793200, 0.04372, 0.04372, 0.04372, 0.04372, 856.5],
        [1797794100, 0.04372, 0.04372, 0.04372, 0.04372, 0],
        [1797795e3, 0.04364, 0.04364, 0.04356, 0.04356, 2395.3],
        [1797795900, 0.04351, 0.04351, 0.04351, 0.04351, 701.8],
        [1797796800, 0.04351, 0.04351, 0.04351, 0.04351, 0],
      ],
    },
    W: {
      sym: "W",
      src: "Coinbase",
      pair: "W-USD",
      last: 0.00643,
      chg24: -4,
      high24: 0.006779,
      low24: 0.00633,
      dec: 7,
      filled: 17,
      name: "Wormhole",
      status: "Watchlist",
      agents: "Solana Ecosystem Scanner",
      candles: [
        [1797740100, 0.006541, 0.006541, 0.006541, 0.006541, 585.54],
        [1797741e3, 0.006541, 0.006541, 0.006541, 0.006541, 0],
        [1797741900, 0.006541, 0.006541, 0.006541, 0.006541, 0],
        [1797742800, 0.006541, 0.006541, 0.006541, 0.006541, 0],
        [1797743700, 0.006541, 0.006541, 0.006541, 0.006541, 0],
        [1797744600, 0.006455, 0.006455, 0.006455, 0.006455, 31572.02],
        [1797745500, 0.006496, 0.006496, 0.006496, 0.006496, 690.94],
        [1797746400, 0.006496, 0.006496, 0.006496, 0.006496, 0],
        [1797747300, 0.006496, 0.006496, 0.006496, 0.006496, 0],
        [1797748200, 0.006496, 0.006496, 0.006496, 0.006496, 0],
        [1797749100, 0.006525, 0.006525, 0.006511, 0.006519, 13220.91],
        [179775e4, 0.006528, 0.006528, 0.006528, 0.006528, 467.8],
        [1797750900, 0.00654, 0.00654, 0.00654, 0.00654, 11e3],
        [1797751800, 0.00651, 0.00651, 0.00651, 0.00651, 1369.16],
        [1797752700, 0.006549, 0.00655, 0.006535, 0.00655, 77785.32],
        [1797753600, 0.00655, 0.00655, 0.00655, 0.00655, 0],
        [1797754500, 0.006588, 0.006588, 0.006568, 0.006568, 2171.48],
        [1797755400, 0.006627, 0.006627, 0.006627, 0.006627, 15319.08],
        [1797756300, 0.006627, 0.006627, 0.006627, 0.006627, 0],
        [1797757200, 0.006589, 0.006589, 0.006589, 0.006589, 4015.85],
        [1797758100, 0.006589, 0.006589, 0.006589, 0.006589, 0],
        [1797759e3, 0.006589, 0.006589, 0.006589, 0.006589, 0],
        [1797759900, 0.006589, 0.006589, 0.006589, 0.006589, 0],
        [1797760800, 0.006589, 0.006589, 0.006589, 0.006589, 0],
        [1797761700, 0.006589, 0.006589, 0.006589, 0.006589, 0],
        [1797762600, 0.006589, 0.006589, 0.006589, 0.006589, 0],
        [1797763500, 0.006569, 0.006569, 0.006541, 0.006541, 5945.75],
        [1797764400, 0.006541, 0.006541, 0.006541, 0.006541, 0],
        [1797765300, 0.006522, 0.006522, 0.00652, 0.00652, 30395.78],
        [1797766200, 0.006515, 0.006515, 0.006515, 0.006515, 261085.03],
        [1797767100, 0.00651, 0.00651, 0.00648, 0.00648, 60522.62],
        [1797768e3, 0.00648, 0.00648, 0.006475, 0.006475, 14584.79],
        [1797768900, 0.006475, 0.006475, 0.006475, 0.006475, 0],
        [1797769800, 0.006437, 0.006452, 0.006437, 0.006452, 1822.18],
        [1797770700, 0.006429, 0.006437, 0.006423, 0.006423, 7067.52],
        [1797771600, 0.006482, 0.00652, 0.006482, 0.006509, 93756.06],
        [1797772500, 0.006511, 0.006549, 0.006511, 0.006549, 2295.34],
        [1797773400, 0.006565, 0.00658, 0.006565, 0.00658, 11333.29],
        [1797774300, 0.00659, 0.0066, 0.00659, 0.006593, 501627.83],
        [1797775200, 0.006499, 0.0065, 0.006414, 0.0065, 173214.49],
        [1797776100, 0.00648, 0.006482, 0.00648, 0.006482, 119906.03],
        [1797777e3, 0.006472, 0.006472, 0.00646, 0.006466, 16072.25],
        [1797777900, 0.00646, 0.00646, 0.006401, 0.006427, 29887.24],
        [1797778800, 0.00644, 0.00646, 0.006431, 0.006431, 6978.89],
        [1797779700, 0.006419, 0.006428, 0.006419, 0.006428, 2316.94],
        [1797780600, 0.006412, 0.006412, 0.00637, 0.00637, 787.29],
        [1797781500, 0.006406, 0.006406, 0.006376, 0.006377, 7048.08],
        [1797782400, 0.00633, 0.006398, 0.00633, 0.006398, 18396.34],
        [1797783300, 0.006385, 0.00639, 0.00638, 0.00639, 2957.94],
        [1797784200, 0.006371, 0.00639, 0.006371, 0.006387, 19824.62],
        [1797785100, 0.00639, 0.006408, 0.00638, 0.00638, 1798.98],
        [1797786e3, 0.00639, 0.006418, 0.00639, 0.006418, 3200.69],
        [1797786900, 0.00642, 0.00643, 0.0064, 0.00642, 110213.24],
        [1797787800, 0.006421, 0.006429, 0.006398, 0.006398, 21982.48],
        [1797788700, 0.006389, 0.006398, 0.006378, 0.00638, 18048.2],
        [1797789600, 0.00639, 0.00639, 0.006371, 0.00638, 5377],
        [1797790500, 0.006361, 0.006397, 0.006361, 0.00638, 4005.56],
        [1797791400, 0.006399, 0.006399, 0.006399, 0.006399, 639.63],
        [1797792300, 0.006427, 0.006445, 0.006427, 0.006445, 1455.89],
        [1797793200, 0.006438, 0.006438, 0.00643, 0.00643, 12761.46],
        [1797794100, 0.00643, 0.00643, 0.006419, 0.00643, 3204.5],
        [1797795e3, 0.006401, 0.006418, 0.006401, 0.006418, 1296.99],
        [1797795900, 0.00641, 0.006424, 0.00641, 0.006411, 14075.09],
        [1797796800, 0.00643, 0.00643, 0.00643, 0.00643, 2560.51],
      ],
    },
    ORCA: {
      sym: "ORCA",
      src: "Coinbase",
      pair: "ORCA-USD",
      last: 0.9934,
      chg24: -0.79,
      high24: 1.0214,
      low24: 0.9843,
      dec: 5,
      filled: 0,
      name: "Orca",
      status: "Watchlist",
      agents: "Solana Ecosystem Scanner",
      candles: [
        [1797740100, 0.9973, 0.9982, 0.9955, 0.9964, 1922.99],
        [1797741e3, 0.9962, 0.9976, 0.9953, 0.9965, 635.03],
        [1797741900, 0.9952, 0.9975, 0.9951, 0.9951, 616.69],
        [1797742800, 0.995, 0.9977, 0.9943, 0.9977, 750.43],
        [1797743700, 0.9962, 0.9962, 0.9913, 0.9924, 659.42],
        [1797744600, 0.9931, 0.9944, 0.9918, 0.9944, 849.85],
        [1797745500, 0.9939, 0.9962, 0.9939, 0.9962, 849.96],
        [1797746400, 0.9954, 0.9989, 0.9954, 0.9989, 499.64],
        [1797747300, 0.9975, 1.0054, 0.9964, 1.0002, 12528.59],
        [1797748200, 1.0011, 1.0011, 0.9985, 0.9993, 1482],
        [1797749100, 0.9994, 0.9994, 0.9971, 0.9971, 1218.77],
        [179775e4, 0.9975, 0.9975, 0.9953, 0.9975, 447.08],
        [1797750900, 0.9964, 0.9979, 0.9962, 0.9977, 760.35],
        [1797751800, 0.9985, 1, 0.9973, 1, 478.31],
        [1797752700, 1.0001, 1.0006, 0.9987, 0.9997, 833.31],
        [1797753600, 0.9985, 0.9997, 0.9981, 0.9997, 698.22],
        [1797754500, 1.0014, 1.0022, 0.9987, 1.0004, 1391.93],
        [1797755400, 1.0004, 1.0004, 0.9995, 0.9995, 696.21],
        [1797756300, 0.9992, 0.9992, 0.9983, 0.9983, 516.17],
        [1797757200, 1, 1.0002, 0.9967, 0.9974, 569.23],
        [1797758100, 0.998, 0.9999, 0.9978, 0.9999, 1151.05],
        [1797759e3, 0.9983, 1.006, 0.9983, 1.0023, 3250.6],
        [1797759900, 1.0001, 1.0001, 0.9991, 0.9991, 353.15],
        [1797760800, 0.997, 0.9976, 0.9946, 0.9976, 2408.28],
        [1797761700, 0.9946, 0.9965, 0.9936, 0.9965, 498.15],
        [1797762600, 0.9985, 0.9988, 0.9967, 0.9967, 885.48],
        [1797763500, 0.9962, 0.9973, 0.9932, 0.9932, 624.42],
        [1797764400, 0.9949, 0.9966, 0.9936, 0.9966, 622.92],
        [1797765300, 0.9992, 1.001, 0.9986, 1.0003, 1181.09],
        [1797766200, 0.9998, 1.0008, 0.9986, 0.9999, 1636],
        [1797767100, 0.9985, 0.9999, 0.9953, 0.9975, 2348.63],
        [1797768e3, 0.9962, 0.9992, 0.9957, 0.9992, 641.58],
        [1797768900, 0.9962, 0.9973, 0.9947, 0.9947, 625.28],
        [1797769800, 0.9943, 0.9961, 0.9933, 0.9943, 628.81],
        [1797770700, 0.9959, 0.9959, 0.9929, 0.9952, 809.78],
        [1797771600, 0.9921, 1.0058, 0.992, 1.0045, 6614.81],
        [1797772500, 1.0069, 1.0106, 1.0063, 1.0106, 1790.54],
        [1797773400, 1.0111, 1.0153, 1.0111, 1.0124, 1565.66],
        [1797774300, 1.0114, 1.0148, 1.011, 1.011, 2469.48],
        [1797775200, 1.0098, 1.0098, 0.9932, 1.0035, 7109],
        [1797776100, 1.0058, 1.0058, 1.0038, 1.0038, 1151.41],
        [1797777e3, 1.0024, 1.0024, 0.9986, 1.0004, 1069.2],
        [1797777900, 0.9985, 0.9993, 0.996, 0.996, 1548.75],
        [1797778800, 0.9979, 0.9997, 0.9936, 0.9951, 1897.89],
        [1797779700, 0.9974, 0.9984, 0.9952, 0.9952, 1554.34],
        [1797780600, 0.994, 0.9962, 0.9908, 0.9908, 1506.37],
        [1797781500, 0.9919, 0.9939, 0.9908, 0.9939, 988.71],
        [1797782400, 0.9919, 0.9932, 0.9891, 0.9932, 1823.78],
        [1797783300, 0.9907, 0.9932, 0.9899, 0.9932, 1637.57],
        [1797784200, 0.9902, 0.9904, 0.9886, 0.9895, 673.91],
        [1797785100, 0.9905, 0.991, 0.9875, 0.9894, 4601.1],
        [1797786e3, 0.9893, 0.9935, 0.9893, 0.9922, 2376.58],
        [1797786900, 0.9918, 0.9937, 0.9917, 0.9937, 853.19],
        [1797787800, 0.9937, 0.9937, 0.9906, 0.9917, 629.99],
        [1797788700, 0.9934, 0.9934, 0.989, 0.9893, 1727.94],
        [1797789600, 0.9893, 0.9893, 0.9867, 0.9868, 1134.66],
        [1797790500, 0.9875, 0.9893, 0.9874, 0.9876, 918.16],
        [1797791400, 0.9872, 0.9884, 0.9843, 0.9883, 1401.54],
        [1797792300, 0.9899, 0.9905, 0.9891, 0.9904, 1581.11],
        [1797793200, 0.9897, 0.9908, 0.9887, 0.9905, 921.69],
        [1797794100, 0.9902, 0.9914, 0.989, 0.9902, 775.48],
        [1797795e3, 0.9888, 0.991, 0.9887, 0.991, 740.31],
        [1797795900, 0.9907, 0.9911, 0.988, 0.988, 2201.08],
        [1797796800, 0.9885, 0.9901, 0.9885, 0.9891, 540.98],
      ],
    },
    RENDER: {
      sym: "RENDER",
      src: "Coinbase",
      pair: "RENDER-USD",
      last: 1.0751,
      chg24: -0.56,
      high24: 1.106,
      low24: 1.06,
      dec: 4,
      filled: 0,
      name: "Render",
      status: "Watchlist",
      agents: "Solana Ecosystem Scanner",
      candles: [
        [1797740100, 1.079, 1.0797, 1.0771, 1.0781, 1179.93],
        [1797741e3, 1.0783, 1.0798, 1.0771, 1.0779, 2328.93],
        [1797741900, 1.0781, 1.0802, 1.0777, 1.0777, 1763.6],
        [1797742800, 1.0777, 1.0782, 1.075, 1.0757, 3188.1],
        [1797743700, 1.0751, 1.0761, 1.0741, 1.0741, 5086.23],
        [1797744600, 1.0731, 1.0757, 1.0718, 1.0757, 1061.49],
        [1797745500, 1.0751, 1.0771, 1.0748, 1.0771, 1113.48],
        [1797746400, 1.0783, 1.0801, 1.0771, 1.0801, 415.85],
        [1797747300, 1.08, 1.0802, 1.0781, 1.0793, 450.03],
        [1797748200, 1.0791, 1.0801, 1.0781, 1.0801, 1917.03],
        [1797749100, 1.0791, 1.0802, 1.0759, 1.0775, 7793.12],
        [179775e4, 1.0751, 1.0761, 1.0747, 1.0747, 1173.83],
        [1797750900, 1.0771, 1.0781, 1.0761, 1.0771, 1884.5],
        [1797751800, 1.0772, 1.0782, 1.0751, 1.0771, 817.29],
        [1797752700, 1.0771, 1.0792, 1.0771, 1.0792, 1092.67],
        [1797753600, 1.0792, 1.0801, 1.0781, 1.0801, 479.08],
        [1797754500, 1.0801, 1.0804, 1.077, 1.0791, 1315.56],
        [1797755400, 1.0801, 1.0801, 1.078, 1.078, 721.65],
        [1797756300, 1.0781, 1.0781, 1.0771, 1.0772, 557.9],
        [1797757200, 1.0781, 1.079, 1.0736, 1.0738, 2309.01],
        [1797758100, 1.0741, 1.0768, 1.0741, 1.0751, 1902.22],
        [1797759e3, 1.0751, 1.0782, 1.0751, 1.0769, 720.02],
        [1797759900, 1.0761, 1.0762, 1.0761, 1.0761, 136.73],
        [1797760800, 1.0741, 1.0742, 1.0711, 1.0711, 2676.79],
        [1797761700, 1.0712, 1.0722, 1.0691, 1.0721, 2293.2],
        [1797762600, 1.0721, 1.0742, 1.072, 1.0728, 1051.14],
        [1797763500, 1.0732, 1.0733, 1.0672, 1.0691, 2864.57],
        [1797764400, 1.0683, 1.0684, 1.0662, 1.0682, 2411.03],
        [1797765300, 1.0692, 1.0703, 1.0682, 1.07, 1678.72],
        [1797766200, 1.0694, 1.0726, 1.0687, 1.0726, 1864.42],
        [1797767100, 1.072, 1.0721, 1.0701, 1.0701, 2489.29],
        [1797768e3, 1.069, 1.071, 1.068, 1.0681, 1377.42],
        [1797768900, 1.0681, 1.0713, 1.0681, 1.0691, 701.32],
        [1797769800, 1.0691, 1.0702, 1.0669, 1.069, 1058.22],
        [1797770700, 1.0691, 1.0695, 1.0667, 1.0681, 12406.46],
        [1797771600, 1.068, 1.086, 1.068, 1.081, 6934.2],
        [1797772500, 1.08, 1.0871, 1.0781, 1.0864, 10386.83],
        [1797773400, 1.0864, 1.0969, 1.086, 1.0888, 54076.05],
        [1797774300, 1.0891, 1.0938, 1.0888, 1.0888, 1789.15],
        [1797775200, 1.0881, 1.0881, 1.06, 1.0798, 22540.31],
        [1797776100, 1.078, 1.0811, 1.0768, 1.0781, 2858.25],
        [1797777e3, 1.0766, 1.0766, 1.0696, 1.0725, 12548.86],
        [1797777900, 1.0731, 1.0752, 1.0661, 1.0731, 24705.32],
        [1797778800, 1.0723, 1.0756, 1.0676, 1.0691, 3960.89],
        [1797779700, 1.0701, 1.0731, 1.0671, 1.0692, 5673.16],
        [1797780600, 1.0692, 1.0723, 1.0664, 1.0671, 3190.66],
        [1797781500, 1.0681, 1.0696, 1.0661, 1.0671, 10909.19],
        [1797782400, 1.0671, 1.0682, 1.06, 1.0671, 10067.73],
        [1797783300, 1.0671, 1.0691, 1.0639, 1.0661, 7935.35],
        [1797784200, 1.0661, 1.0665, 1.0631, 1.0641, 2775.39],
        [1797785100, 1.0641, 1.0661, 1.0611, 1.0629, 5704.46],
        [1797786e3, 1.0631, 1.0675, 1.0621, 1.0652, 10412.73],
        [1797786900, 1.0641, 1.0682, 1.0623, 1.0682, 5555.54],
        [1797787800, 1.0681, 1.0702, 1.0671, 1.0701, 15963.81],
        [1797788700, 1.0699, 1.0712, 1.0651, 1.0661, 5110.94],
        [1797789600, 1.0661, 1.0661, 1.0621, 1.0621, 1955.55],
        [1797790500, 1.0621, 1.0647, 1.0612, 1.0641, 5670.56],
        [1797791400, 1.0631, 1.0646, 1.0611, 1.0646, 1986.1],
        [1797792300, 1.0655, 1.0706, 1.0651, 1.0696, 1911.54],
        [1797793200, 1.0701, 1.0721, 1.0691, 1.0721, 853.04],
        [1797794100, 1.072, 1.0752, 1.0716, 1.0737, 1743.28],
        [1797795e3, 1.073, 1.0736, 1.0715, 1.0732, 708.1],
        [1797795900, 1.0731, 1.0751, 1.072, 1.072, 702.89],
        [1797796800, 1.0721, 1.0742, 1.0721, 1.0742, 318.54],
      ],
    },
    HNT: {
      sym: "HNT",
      src: "Coinbase",
      pair: "HNT-USD",
      last: 0.1784,
      chg24: -1.44,
      high24: 0.1834,
      low24: 0.1764,
      dec: 5,
      filled: 10,
      name: "Helium",
      status: "Watchlist",
      agents: "Solana Ecosystem Scanner",
      candles: [
        [1797740100, 0.1794, 0.1795, 0.1791, 0.1791, 606.47],
        [1797741e3, 0.1791, 0.1791, 0.1791, 0.1791, 0],
        [1797741900, 0.1787, 0.1819, 0.1787, 0.1817, 37633.24],
        [1797742800, 0.1796, 0.1802, 0.1796, 0.1802, 2880],
        [1797743700, 0.1805, 0.1809, 0.1804, 0.1804, 5845.31],
        [1797744600, 0.1805, 0.1827, 0.1805, 0.1827, 6352.34],
        [1797745500, 0.1816, 0.1816, 0.1805, 0.1805, 337.08],
        [1797746400, 0.1809, 0.1825, 0.1809, 0.1825, 4500.34],
        [1797747300, 0.1825, 0.1825, 0.1825, 0.1825, 0],
        [1797748200, 0.1825, 0.1834, 0.182, 0.182, 10674.46],
        [1797749100, 0.1821, 0.1821, 0.1821, 0.1821, 334.97],
        [179775e4, 0.1815, 0.182, 0.181, 0.1812, 23967.94],
        [1797750900, 0.1812, 0.1812, 0.1812, 0.1812, 0],
        [1797751800, 0.1812, 0.1823, 0.1803, 0.1823, 13952.18],
        [1797752700, 0.1821, 0.1821, 0.1815, 0.1815, 1606.16],
        [1797753600, 0.1809, 0.1815, 0.1809, 0.1815, 976.36],
        [1797754500, 0.1803, 0.1803, 0.1803, 0.1803, 326.4],
        [1797755400, 0.1803, 0.1803, 0.1803, 0.1803, 0],
        [1797756300, 0.181, 0.181, 0.181, 0.181, 711.6],
        [1797757200, 0.181, 0.181, 0.181, 0.181, 0],
        [1797758100, 0.181, 0.181, 0.181, 0.181, 0],
        [1797759e3, 0.181, 0.181, 0.181, 0.181, 0],
        [1797759900, 0.1803, 0.1803, 0.1803, 0.1803, 7.3],
        [1797760800, 0.1798, 0.1805, 0.1798, 0.1805, 452.73],
        [1797761700, 0.1805, 0.1808, 0.1778, 0.1778, 23377.19],
        [1797762600, 0.1785, 0.1785, 0.1785, 0.1785, 139.89],
        [1797763500, 0.1788, 0.1788, 0.1776, 0.1776, 926.72],
        [1797764400, 0.1777, 0.1777, 0.1776, 0.1776, 984.54],
        [1797765300, 0.1776, 0.1776, 0.1776, 0.1776, 0],
        [1797766200, 0.1772, 0.1772, 0.1771, 0.1771, 3552.98],
        [1797767100, 0.1771, 0.1771, 0.1771, 0.1771, 0],
        [1797768e3, 0.1771, 0.1771, 0.1764, 0.1764, 13439.99],
        [1797768900, 0.1775, 0.178, 0.1775, 0.178, 3735.41],
        [1797769800, 0.178, 0.178, 0.178, 0.178, 0],
        [1797770700, 0.1775, 0.1775, 0.1775, 0.1775, 1318.19],
        [1797771600, 0.1785, 0.179, 0.178, 0.179, 3780.01],
        [1797772500, 0.1795, 0.1798, 0.1787, 0.1798, 11854.11],
        [1797773400, 0.1797, 0.1797, 0.1794, 0.1794, 1420.04],
        [1797774300, 0.1796, 0.1797, 0.1795, 0.1797, 1759.82],
        [1797775200, 0.1792, 0.1792, 0.1771, 0.1787, 24243.46],
        [1797776100, 0.1785, 0.1789, 0.1782, 0.1787, 2208.05],
        [1797777e3, 0.1779, 0.1779, 0.1779, 0.1779, 339.54],
        [1797777900, 0.177, 0.1771, 0.1769, 0.1771, 752.53],
        [1797778800, 0.1775, 0.1778, 0.1775, 0.1778, 820.71],
        [1797779700, 0.1791, 0.1796, 0.1779, 0.1781, 5411.96],
        [1797780600, 0.1775, 0.1775, 0.1775, 0.1775, 323],
        [1797781500, 0.1776, 0.1778, 0.1774, 0.1777, 1112.67],
        [1797782400, 0.1774, 0.1774, 0.1769, 0.1769, 375.83],
        [1797783300, 0.1766, 0.1776, 0.1766, 0.1776, 6836.06],
        [1797784200, 0.1776, 0.1784, 0.1774, 0.1784, 1992.03],
        [1797785100, 0.1781, 0.1781, 0.1768, 0.1768, 11990.21],
        [1797786e3, 0.1776, 0.1776, 0.1776, 0.1776, 69.54],
        [1797786900, 0.178, 0.1793, 0.178, 0.1793, 226.79],
        [1797787800, 0.1786, 0.1803, 0.1784, 0.1803, 3670.34],
        [1797788700, 0.1803, 0.1804, 0.1803, 0.1804, 399.24],
        [1797789600, 0.1786, 0.1795, 0.1786, 0.1795, 80.97],
        [1797790500, 0.1792, 0.1792, 0.1785, 0.1787, 64.69],
        [1797791400, 0.1781, 0.1792, 0.178, 0.1788, 1412.77],
        [1797792300, 0.1789, 0.1795, 0.1789, 0.1792, 1452.11],
        [1797793200, 0.1802, 0.1802, 0.1797, 0.1797, 466.09],
        [1797794100, 0.1794, 0.1795, 0.1794, 0.1795, 162.83],
        [1797795e3, 0.1801, 0.1801, 0.1787, 0.1793, 5724.72],
        [1797795900, 0.1788, 0.179, 0.1781, 0.1781, 2399.27],
        [1797796800, 0.1784, 0.1784, 0.1784, 0.1784, 27.75],
      ],
    },
    DRIFT: {
      sym: "DRIFT",
      src: "Coinbase",
      pair: "DRIFT-USD",
      last: 0.00602,
      chg24: -0.66,
      high24: 0.00618,
      low24: 0.00578,
      dec: 7,
      filled: 2,
      name: "Drift",
      status: "Risk Flag",
      agents: "Solana Ecosystem Scanner",
      candles: [
        [1797740100, 0.00604, 0.00604, 0.00604, 0.00604, 0],
        [1797741e3, 0.00602, 0.00603, 0.00602, 0.00603, 37021.76],
        [1797741900, 0.006, 0.00602, 0.006, 0.00601, 232451.37],
        [1797742800, 0.006, 0.006, 0.006, 0.006, 157647.1],
        [1797743700, 0.006, 0.00601, 0.006, 0.00601, 43732.38],
        [1797744600, 0.006, 0.00601, 0.00598, 0.00599, 154661.1],
        [1797745500, 0.00598, 0.00599, 0.00598, 0.00599, 148549.19],
        [1797746400, 0.00599, 0.006, 0.00599, 0.006, 19305.98],
        [1797747300, 0.00602, 0.00602, 0.00601, 0.00602, 37820.27],
        [1797748200, 0.00603, 0.00604, 0.00603, 0.00604, 71760.72],
        [1797749100, 0.00605, 0.00605, 0.00604, 0.00604, 89413.99],
        [179775e4, 0.00603, 0.00603, 0.00603, 0.00603, 28541.22],
        [1797750900, 0.00604, 0.00607, 0.00604, 0.00606, 98106.12],
        [1797751800, 0.00606, 0.00607, 0.00606, 0.00607, 53262.34],
        [1797752700, 0.00605, 0.00605, 0.00605, 0.00605, 12163.91],
        [1797753600, 0.00605, 0.00605, 0.00603, 0.00604, 27434.52],
        [1797754500, 0.00607, 0.00607, 0.00607, 0.00607, 14770.61],
        [1797755400, 0.00611, 0.00611, 0.00607, 0.00607, 86847.33],
        [1797756300, 0.00605, 0.00607, 0.00605, 0.00606, 71381.25],
        [1797757200, 0.00605, 0.00605, 0.00604, 0.00604, 12666.2],
        [1797758100, 0.00604, 0.00604, 0.00604, 0.00604, 12163.91],
        [1797759e3, 0.00603, 0.00603, 0.00601, 0.00602, 38760.6],
        [1797759900, 0.00601, 0.00601, 0.00599, 0.00599, 116730.99],
        [1797760800, 0.00596, 0.00596, 0.00591, 0.00594, 139628.06],
        [1797761700, 0.00595, 0.00595, 0.00592, 0.00593, 176261.22],
        [1797762600, 0.00592, 0.00592, 0.00591, 0.00592, 46754.78],
        [1797763500, 0.00593, 0.00595, 0.00593, 0.00595, 77166.53],
        [1797764400, 0.00592, 0.00593, 0.0059, 0.0059, 107809.92],
        [1797765300, 0.00589, 0.0059, 0.00588, 0.00589, 68047.97],
        [1797766200, 0.00588, 0.00589, 0.00588, 0.00589, 24183.18],
        [1797767100, 0.00588, 0.00589, 0.00588, 0.00589, 71690.86],
        [1797768e3, 0.00588, 0.00588, 0.00586, 0.00587, 144451.61],
        [1797768900, 0.00587, 0.00591, 0.00587, 0.0059, 226263.48],
        [1797769800, 0.0059, 0.0059, 0.00588, 0.00589, 161975.14],
        [1797770700, 0.00588, 0.0059, 0.00588, 0.00588, 232903.16],
        [1797771600, 0.00587, 0.006, 0.00587, 0.00597, 369765.76],
        [1797772500, 0.00596, 0.006, 0.00596, 0.00598, 174590.67],
        [1797773400, 0.00598, 0.00599, 0.00598, 0.00599, 147916.86],
        [1797774300, 0.006, 0.00601, 0.006, 0.00601, 160773.72],
        [1797775200, 0.00594, 0.00607, 0.00585, 0.00604, 697297.03],
        [1797776100, 0.00603, 0.00604, 0.006, 0.00601, 77532.58],
        [1797777e3, 0.00598, 0.00598, 0.00597, 0.00597, 180657.41],
        [1797777900, 0.00594, 0.00596, 0.00594, 0.00596, 140591.9],
        [1797778800, 0.00594, 0.00594, 0.00578, 0.00582, 453457202e-2],
        [1797779700, 0.00582, 0.00585, 0.00582, 0.00585, 197581.92],
        [1797780600, 0.00586, 0.00589, 0.00586, 0.00588, 318390.81],
        [1797781500, 0.00589, 0.0059, 0.00588, 0.00589, 67502.01],
        [1797782400, 0.00589, 0.0059, 0.00588, 0.0059, 27319.53],
        [1797783300, 0.00588, 0.00588, 0.00585, 0.00587, 221357.48],
        [1797784200, 0.00586, 0.00589, 0.00586, 0.00589, 12841.37],
        [1797785100, 0.00586, 0.0059, 0.00586, 0.00587, 228329.76],
        [1797786e3, 0.00589, 0.00597, 0.00588, 0.00597, 891542.64],
        [1797786900, 0.00598, 0.00599, 0.00594, 0.00596, 68766.91],
        [1797787800, 0.00596, 0.00596, 0.00596, 0.00596, 0],
        [1797788700, 0.00594, 0.00595, 0.00593, 0.00593, 58082.44],
        [1797789600, 0.00593, 0.00599, 0.00593, 0.00595, 258788.88],
        [1797790500, 0.00595, 0.00595, 0.00594, 0.00594, 128435.49],
        [1797791400, 0.00593, 0.00593, 0.00592, 0.00592, 43306.26],
        [1797792300, 0.00593, 0.00597, 0.00593, 0.00597, 114652.67],
        [1797793200, 0.00596, 0.00598, 0.00596, 0.00598, 95696.99],
        [1797794100, 0.00597, 0.006, 0.00597, 0.00598, 178853.76],
        [1797795e3, 0.00598, 0.00601, 0.00598, 0.006, 308570.97],
        [1797795900, 0.006, 0.00602, 0.006, 0.00601, 62483.16],
        [1797796800, 0.00602, 0.00602, 0.00602, 0.00602, 164.45],
      ],
    },
    BONK: {
      sym: "BONK",
      src: "Coinbase",
      pair: "BONK-USD",
      last: 202e-8,
      chg24: -0.98,
      high24: 207e-8,
      low24: 2e-6,
      dec: 9,
      filled: 5,
      name: "Bonk",
      status: "Watchlist",
      agents: "Solana Ecosystem Scanner, Solana Ecosystem Scanner",
      candles: [
        [1797740100, 204e-8, 204e-8, 203e-8, 203e-8, 982344433],
        [1797741e3, 203e-8, 204e-8, 203e-8, 203e-8, 369714298],
        [1797741900, 202e-8, 203e-8, 202e-8, 203e-8, 1457816140],
        [1797742800, 203e-8, 204e-8, 203e-8, 203e-8, 65169159],
        [1797743700, 203e-8, 203e-8, 203e-8, 203e-8, 253310577],
        [1797744600, 203e-8, 204e-8, 202e-8, 204e-8, 52450241],
        [1797745500, 203e-8, 203e-8, 203e-8, 203e-8, 42817611],
        [1797746400, 203e-8, 204e-8, 203e-8, 204e-8, 669309057],
        [1797747300, 204e-8, 204e-8, 204e-8, 204e-8, 1182637062],
        [1797748200, 204e-8, 204e-8, 204e-8, 204e-8, 390769727],
        [1797749100, 203e-8, 203e-8, 203e-8, 203e-8, 1147079216],
        [179775e4, 203e-8, 203e-8, 202e-8, 202e-8, 30424121],
        [1797750900, 202e-8, 202e-8, 202e-8, 202e-8, 0],
        [1797751800, 202e-8, 203e-8, 202e-8, 203e-8, 2312625],
        [1797752700, 203e-8, 203e-8, 203e-8, 203e-8, 270142311],
        [1797753600, 203e-8, 203e-8, 203e-8, 203e-8, 0],
        [1797754500, 203e-8, 204e-8, 203e-8, 204e-8, 5617068],
        [1797755400, 203e-8, 203e-8, 203e-8, 203e-8, 310081071],
        [1797756300, 202e-8, 202e-8, 202e-8, 202e-8, 1811472],
        [1797757200, 202e-8, 202e-8, 202e-8, 202e-8, 26890965],
        [1797758100, 203e-8, 203e-8, 203e-8, 203e-8, 2599896],
        [1797759e3, 203e-8, 203e-8, 203e-8, 203e-8, 1130319179],
        [1797759900, 202e-8, 203e-8, 202e-8, 203e-8, 845329639],
        [1797760800, 202e-8, 202e-8, 202e-8, 202e-8, 353063326],
        [1797761700, 203e-8, 203e-8, 202e-8, 202e-8, 2260034431],
        [1797762600, 202e-8, 202e-8, 202e-8, 202e-8, 0],
        [1797763500, 202e-8, 202e-8, 202e-8, 202e-8, 144162695],
        [1797764400, 201e-8, 201e-8, 201e-8, 201e-8, 1439735503],
        [1797765300, 201e-8, 201e-8, 201e-8, 201e-8, 0],
        [1797766200, 202e-8, 202e-8, 202e-8, 202e-8, 2e7],
        [1797767100, 201e-8, 201e-8, 201e-8, 201e-8, 27017149],
        [1797768e3, 201e-8, 202e-8, 201e-8, 202e-8, 51981032],
        [1797768900, 201e-8, 201e-8, 201e-8, 201e-8, 125e4],
        [1797769800, 202e-8, 202e-8, 202e-8, 202e-8, 442131609],
        [1797770700, 202e-8, 202e-8, 201e-8, 201e-8, 12894622],
        [1797771600, 201e-8, 204e-8, 201e-8, 204e-8, 4008339221],
        [1797772500, 204e-8, 205e-8, 204e-8, 205e-8, 798013676],
        [1797773400, 205e-8, 205e-8, 205e-8, 205e-8, 92985538],
        [1797774300, 206e-8, 206e-8, 206e-8, 206e-8, 133035377],
        [1797775200, 205e-8, 205e-8, 2e-6, 202e-8, 16860163950],
        [1797776100, 203e-8, 205e-8, 203e-8, 203e-8, 23319112699],
        [1797777e3, 203e-8, 203e-8, 202e-8, 203e-8, 5372317291],
        [1797777900, 201e-8, 201e-8, 201e-8, 201e-8, 324597131],
        [1797778800, 202e-8, 202e-8, 201e-8, 201e-8, 263117733],
        [1797779700, 201e-8, 201e-8, 201e-8, 201e-8, 0],
        [1797780600, 201e-8, 201e-8, 201e-8, 201e-8, 4e7],
        [1797781500, 202e-8, 202e-8, 2e-6, 2e-6, 37574837],
        [1797782400, 201e-8, 202e-8, 2e-6, 201e-8, 1093053461],
        [1797783300, 201e-8, 201e-8, 201e-8, 201e-8, 1559398635],
        [1797784200, 202e-8, 202e-8, 201e-8, 201e-8, 291522648],
        [1797785100, 201e-8, 202e-8, 201e-8, 201e-8, 797908741],
        [1797786e3, 201e-8, 202e-8, 201e-8, 201e-8, 14141432],
        [1797786900, 201e-8, 202e-8, 201e-8, 202e-8, 271787962],
        [1797787800, 202e-8, 202e-8, 202e-8, 202e-8, 200559e3],
        [1797788700, 202e-8, 202e-8, 202e-8, 202e-8, 29750012],
        [1797789600, 202e-8, 202e-8, 202e-8, 202e-8, 239390395],
        [1797790500, 201e-8, 202e-8, 201e-8, 202e-8, 332751573],
        [1797791400, 201e-8, 201e-8, 201e-8, 201e-8, 247956316],
        [1797792300, 202e-8, 203e-8, 202e-8, 203e-8, 908930859],
        [1797793200, 203e-8, 203e-8, 203e-8, 203e-8, 2452711],
        [1797794100, 203e-8, 203e-8, 203e-8, 203e-8, 1522678],
        [1797795e3, 203e-8, 203e-8, 202e-8, 202e-8, 9735654],
        [1797795900, 202e-8, 202e-8, 202e-8, 202e-8, 1499060],
        [1797796800, 202e-8, 202e-8, 202e-8, 202e-8, 75743],
      ],
    },
    WIF: {
      sym: "WIF",
      src: "Coinbase",
      pair: "WIF-USD",
      last: 0.11724,
      chg24: -1.4,
      high24: 0.12011,
      low24: 0.11468,
      dec: 5,
      filled: 0,
      name: "dogwifhat",
      status: "Watchlist",
      agents: "Solana Ecosystem Scanner, Solana Ecosystem Scanner",
      candles: [
        [1797740100, 0.11629, 0.11655, 0.11625, 0.11637, 33603.36],
        [1797741e3, 0.11634, 0.11643, 0.1163, 0.1163, 14677.92],
        [1797741900, 0.11634, 0.11655, 0.11634, 0.11655, 14670.19],
        [1797742800, 0.11653, 0.11674, 0.11653, 0.11669, 18511.49],
        [1797743700, 0.11668, 0.1167, 0.11641, 0.11642, 21610.25],
        [1797744600, 0.11641, 0.11675, 0.1162, 0.11675, 15441.73],
        [1797745500, 0.11675, 0.11675, 0.1167, 0.1167, 1726.51],
        [1797746400, 0.11691, 0.11727, 0.11682, 0.11719, 37253.03],
        [1797747300, 0.11713, 0.11762, 0.11703, 0.11747, 34849.44],
        [1797748200, 0.11783, 0.11783, 0.11742, 0.11742, 24972.38],
        [1797749100, 0.11738, 0.11738, 0.11709, 0.11709, 3094.71],
        [179775e4, 0.117, 0.11711, 0.11689, 0.11693, 22527.31],
        [1797750900, 0.11719, 0.11726, 0.11702, 0.11704, 8491.46],
        [1797751800, 0.11706, 0.11717, 0.11702, 0.11706, 20726.92],
        [1797752700, 0.11736, 0.11742, 0.11734, 0.11742, 8331.72],
        [1797753600, 0.11729, 0.1176, 0.11729, 0.11747, 28127.11],
        [1797754500, 0.11751, 0.11751, 0.11716, 0.11724, 17204.58],
        [1797755400, 0.11734, 0.11766, 0.11706, 0.11706, 28138.91],
        [1797756300, 0.11701, 0.11725, 0.11692, 0.11725, 13728.27],
        [1797757200, 0.11732, 0.11742, 0.11716, 0.11735, 30431.02],
        [1797758100, 0.11722, 0.1175, 0.11722, 0.1175, 25246.43],
        [1797759e3, 0.11763, 0.1178, 0.11756, 0.11758, 4733.55],
        [1797759900, 0.11749, 0.11749, 0.11718, 0.11733, 7566.47],
        [1797760800, 0.1173, 0.11735, 0.11718, 0.11728, 16149.54],
        [1797761700, 0.11697, 0.11711, 0.11662, 0.11681, 31200.44],
        [1797762600, 0.11693, 0.11709, 0.11693, 0.11706, 15739.12],
        [1797763500, 0.11679, 0.1169, 0.11637, 0.11651, 100032.58],
        [1797764400, 0.11623, 0.11629, 0.11609, 0.11609, 1324.68],
        [1797765300, 0.11653, 0.11653, 0.11653, 0.11653, 34.68],
        [1797766200, 0.11648, 0.1167, 0.11648, 0.11655, 3245.8],
        [1797767100, 0.11657, 0.11657, 0.11627, 0.11627, 23600.13],
        [1797768e3, 0.11622, 0.11652, 0.11615, 0.11615, 14165.09],
        [1797768900, 0.11614, 0.11639, 0.11588, 0.11591, 30170.4],
        [1797769800, 0.11589, 0.11616, 0.11589, 0.11597, 8284.5],
        [1797770700, 0.11598, 0.11603, 0.11593, 0.11595, 9583.61],
        [1797771600, 0.11593, 0.11819, 0.11593, 0.1175, 47770.87],
        [1797772500, 0.11765, 0.11821, 0.11757, 0.11799, 49240.75],
        [1797773400, 0.11813, 0.11864, 0.11801, 0.11801, 22467.29],
        [1797774300, 0.11795, 0.11844, 0.11795, 0.11823, 7464],
        [1797775200, 0.11749, 0.11749, 0.11468, 0.11695, 156571.74],
        [1797776100, 0.11665, 0.11672, 0.11616, 0.11643, 65413.22],
        [1797777e3, 0.11636, 0.11638, 0.11573, 0.11616, 51405.3],
        [1797777900, 0.11615, 0.1162, 0.11544, 0.11619, 72736.14],
        [1797778800, 0.11623, 0.11667, 0.11609, 0.11622, 51807.48],
        [1797779700, 0.11618, 0.11643, 0.11614, 0.11635, 20713.38],
        [1797780600, 0.11628, 0.11641, 0.11557, 0.11557, 27974.39],
        [1797781500, 0.1154, 0.11597, 0.1154, 0.11553, 20935.76],
        [1797782400, 0.11559, 0.11622, 0.11552, 0.11606, 24742.55],
        [1797783300, 0.11597, 0.11629, 0.11578, 0.11627, 37665.48],
        [1797784200, 0.11606, 0.11611, 0.1159, 0.1159, 11514.62],
        [1797785100, 0.11575, 0.11598, 0.11555, 0.11561, 21825.79],
        [1797786e3, 0.11586, 0.1164, 0.11569, 0.11617, 768948.23],
        [1797786900, 0.11591, 0.11706, 0.11591, 0.117, 264985.56],
        [1797787800, 0.11704, 0.11706, 0.11678, 0.11688, 64348.54],
        [1797788700, 0.11724, 0.11724, 0.11678, 0.11678, 9433.32],
        [1797789600, 0.11669, 0.11669, 0.11667, 0.11667, 1035.7],
        [1797790500, 0.11628, 0.11646, 0.11628, 0.11646, 169.96],
        [1797791400, 0.11632, 0.11646, 0.11632, 0.11646, 7151.08],
        [1797792300, 0.11685, 0.11712, 0.11681, 0.11705, 58665.39],
        [1797793200, 0.11703, 0.11704, 0.11689, 0.11703, 13574.69],
        [1797794100, 0.1171, 0.11754, 0.11709, 0.1173, 30059.05],
        [1797795e3, 0.11699, 0.1171, 0.11694, 0.1171, 21212.35],
        [1797795900, 0.11694, 0.11694, 0.11678, 0.11678, 10050.92],
        [1797796800, 0.11683, 0.11724, 0.11678, 0.11724, 16260.76],
      ],
    },
    POPCAT: {
      sym: "POPCAT",
      src: "Coinbase",
      pair: "POPCAT-USD",
      last: 0.02472,
      chg24: -1,
      high24: 0.02529,
      low24: 0.02435,
      dec: 5,
      filled: 11,
      name: "Popcat",
      status: "Watchlist",
      agents: "Solana Ecosystem Scanner, Solana Ecosystem Scanner",
      candles: [
        [1797740100, 0.0247, 0.0247, 0.0247, 0.0247, 0],
        [1797741e3, 0.0247, 0.0247, 0.0247, 0.0247, 0],
        [1797741900, 0.02486, 0.02486, 0.02472, 0.02472, 44157.89],
        [1797742800, 0.0247, 0.0247, 0.0246, 0.02465, 58305.68],
        [1797743700, 0.02454, 0.02458, 0.02454, 0.02458, 15283.43],
        [1797744600, 0.02462, 0.02462, 0.02462, 0.02462, 3037.73],
        [1797745500, 0.02464, 0.02464, 0.02464, 0.02464, 429.37],
        [1797746400, 0.02478, 0.02478, 0.02478, 0.02478, 359.44],
        [1797747300, 0.02482, 0.02482, 0.02482, 0.02482, 2769.91],
        [1797748200, 0.02482, 0.02482, 0.02482, 0.02482, 0],
        [1797749100, 0.02479, 0.02479, 0.02473, 0.02473, 26372.87],
        [179775e4, 0.02469, 0.0247, 0.02468, 0.0247, 2678.65],
        [1797750900, 0.02478, 0.02478, 0.02478, 0.02478, 2941.23],
        [1797751800, 0.02476, 0.02476, 0.02476, 0.02476, 218.68],
        [1797752700, 0.02476, 0.02476, 0.02476, 0.02476, 0],
        [1797753600, 0.02478, 0.02501, 0.02478, 0.02501, 201110.33],
        [1797754500, 0.025, 0.02501, 0.02493, 0.02494, 244635.6],
        [1797755400, 0.0249, 0.0249, 0.02482, 0.02482, 18316.74],
        [1797756300, 0.02477, 0.02482, 0.02477, 0.02482, 8488.69],
        [1797757200, 0.02486, 0.0249, 0.02482, 0.02483, 165880.22],
        [1797758100, 0.02483, 0.02492, 0.02483, 0.02488, 101078.87],
        [1797759e3, 0.02487, 0.02487, 0.02487, 0.02487, 8282.2],
        [1797759900, 0.02481, 0.02481, 0.02476, 0.02476, 22754.85],
        [1797760800, 0.02471, 0.02471, 0.02465, 0.02468, 38759.03],
        [1797761700, 0.02466, 0.02466, 0.0246, 0.02461, 37195.07],
        [1797762600, 0.02461, 0.02463, 0.02459, 0.0246, 51496.41],
        [1797763500, 0.0246, 0.0246, 0.0246, 0.0246, 0],
        [1797764400, 0.02457, 0.0246, 0.02451, 0.02457, 109163.01],
        [1797765300, 0.02459, 0.02465, 0.02456, 0.02456, 75153.99],
        [1797766200, 0.02457, 0.02461, 0.02457, 0.02461, 12966.16],
        [1797767100, 0.02461, 0.02461, 0.02461, 0.02461, 0],
        [1797768e3, 0.02452, 0.02459, 0.02452, 0.02459, 1150.68],
        [1797768900, 0.02458, 0.02459, 0.02453, 0.02453, 55077.62],
        [1797769800, 0.02453, 0.02454, 0.02453, 0.02454, 22373.14],
        [1797770700, 0.02454, 0.02454, 0.02454, 0.02454, 0],
        [1797771600, 0.02458, 0.02501, 0.02458, 0.02488, 200795.8],
        [1797772500, 0.02481, 0.02489, 0.02481, 0.02489, 8458.43],
        [1797773400, 0.02495, 0.02495, 0.02495, 0.02495, 156.39],
        [1797774300, 0.02504, 0.02505, 0.02504, 0.02505, 260],
        [1797775200, 0.02495, 0.02495, 0.02447, 0.02486, 556601.6],
        [1797776100, 0.02486, 0.02492, 0.02484, 0.02486, 22528.95],
        [1797777e3, 0.02472, 0.02478, 0.02472, 0.02475, 25615.44],
        [1797777900, 0.02479, 0.02479, 0.02467, 0.02469, 26989.51],
        [1797778800, 0.02472, 0.02475, 0.02463, 0.02465, 87347.62],
        [1797779700, 0.02459, 0.02459, 0.02459, 0.02459, 468.09],
        [1797780600, 0.02452, 0.02452, 0.0245, 0.0245, 673.79],
        [1797781500, 0.02449, 0.02453, 0.0244, 0.0244, 41878.33],
        [1797782400, 0.0244, 0.02445, 0.02435, 0.02445, 21325.35],
        [1797783300, 0.02437, 0.02437, 0.02436, 0.02436, 1082.26],
        [1797784200, 0.02436, 0.02436, 0.02436, 0.02436, 0],
        [1797785100, 0.02441, 0.02442, 0.02441, 0.02442, 675.03],
        [1797786e3, 0.0244, 0.0244, 0.02439, 0.02439, 14778.04],
        [1797786900, 0.02446, 0.02456, 0.02446, 0.02454, 8938.88],
        [1797787800, 0.02458, 0.02458, 0.02458, 0.02458, 450.25],
        [1797788700, 0.02454, 0.02454, 0.02453, 0.02454, 4938.02],
        [1797789600, 0.02452, 0.02456, 0.02449, 0.0245, 28684.71],
        [1797790500, 0.0245, 0.02451, 0.0245, 0.0245, 9877.22],
        [1797791400, 0.02451, 0.02451, 0.02444, 0.02445, 33666.46],
        [1797792300, 0.02456, 0.02456, 0.02456, 0.02456, 497.44],
        [1797793200, 0.02464, 0.02469, 0.02464, 0.02469, 37374.86],
        [1797794100, 0.02469, 0.02469, 0.02469, 0.02469, 0],
        [1797795e3, 0.02469, 0.02469, 0.02469, 0.02469, 0],
        [1797795900, 0.02469, 0.02469, 0.02469, 0.02469, 0],
        [1797796800, 0.02475, 0.02475, 0.02475, 0.02475, 7288.29],
      ],
    },
    TRUMP: {
      sym: "TRUMP",
      src: "Coinbase",
      pair: "TRUMP-USD",
      last: 0.7541,
      chg24: -2.66,
      high24: 0.7803,
      low24: 0.744,
      dec: 5,
      filled: 0,
      name: "Official Trump",
      status: "Watchlist",
      agents: "Solana Ecosystem Scanner",
      candles: [
        [1797740100, 0.7569, 0.7596, 0.7569, 0.7596, 48.842],
        [1797741e3, 0.7569, 0.7584, 0.7558, 0.7558, 502.072],
        [1797741900, 0.7583, 0.7584, 0.7554, 0.7554, 113.513],
        [1797742800, 0.7561, 0.7609, 0.7561, 0.7591, 892.959],
        [1797743700, 0.7584, 0.7589, 0.7547, 0.7563, 863.68],
        [1797744600, 0.7557, 0.7598, 0.7557, 0.7593, 1052.445],
        [1797745500, 0.7596, 0.7603, 0.7596, 0.7603, 104.357],
        [1797746400, 0.7611, 0.7648, 0.7602, 0.7648, 780.508],
        [1797747300, 0.7625, 0.7639, 0.7624, 0.7636, 1580.764],
        [1797748200, 0.7636, 0.7636, 0.7617, 0.7624, 110.85],
        [1797749100, 0.7614, 0.7616, 0.7605, 0.7613, 17225.672],
        [179775e4, 0.7596, 0.7596, 0.7569, 0.7569, 71.647],
        [1797750900, 0.7569, 0.7587, 0.7569, 0.7583, 1797.658],
        [1797751800, 0.756, 0.7582, 0.756, 0.7582, 810.765],
        [1797752700, 0.7584, 0.7592, 0.757, 0.7587, 25210.623],
        [1797753600, 0.7572, 0.7574, 0.7569, 0.7574, 743.716],
        [1797754500, 0.7575, 0.7575, 0.7555, 0.7574, 438.903],
        [1797755400, 0.7585, 0.759, 0.755, 0.755, 801.862],
        [1797756300, 0.7544, 0.7571, 0.7542, 0.7566, 1272.543],
        [1797757200, 0.7566, 0.7573, 0.7552, 0.7569, 645.772],
        [1797758100, 0.7571, 0.7588, 0.7569, 0.7588, 2206.184],
        [1797759e3, 0.7587, 0.761, 0.7583, 0.7591, 1607.609],
        [1797759900, 0.7601, 0.7601, 0.7562, 0.7562, 1798.782],
        [1797760800, 0.756, 0.7592, 0.7559, 0.7566, 5249.032],
        [1797761700, 0.7551, 0.7551, 0.7515, 0.7525, 4021.141],
        [1797762600, 0.7533, 0.7567, 0.7533, 0.7562, 373.469],
        [1797763500, 0.7561, 0.7561, 0.753, 0.7535, 8596.47],
        [1797764400, 0.7528, 0.7543, 0.7528, 0.7534, 374.871],
        [1797765300, 0.755, 0.7555, 0.7531, 0.7531, 2116.442],
        [1797766200, 0.7539, 0.7542, 0.753, 0.7533, 390.728],
        [1797767100, 0.7547, 0.7547, 0.752, 0.7523, 719.358],
        [1797768e3, 0.7515, 0.7515, 0.7477, 0.7497, 33561.174],
        [1797768900, 0.7494, 0.7515, 0.7494, 0.7498, 4038.427],
        [1797769800, 0.749, 0.7501, 0.7479, 0.75, 2956.688],
        [1797770700, 0.7498, 0.75, 0.748, 0.748, 738.007],
        [1797771600, 0.75, 0.7588, 0.7495, 0.7573, 3583.364],
        [1797772500, 0.7557, 0.7615, 0.7557, 0.7591, 1197.721],
        [1797773400, 0.7617, 0.7677, 0.7605, 0.7656, 13463.806],
        [1797774300, 0.7648, 0.7695, 0.7644, 0.7691, 3430.279],
        [1797775200, 0.7683, 0.7683, 0.744, 0.7587, 58913.208],
        [1797776100, 0.7582, 0.7599, 0.757, 0.7579, 4496.3],
        [1797777e3, 0.7564, 0.7564, 0.75, 0.7536, 10932.672],
        [1797777900, 0.7536, 0.7538, 0.7486, 0.7524, 26097.11],
        [1797778800, 0.7508, 0.7527, 0.7463, 0.7477, 3631.13],
        [1797779700, 0.7485, 0.7512, 0.7476, 0.7498, 2206.514],
        [1797780600, 0.7494, 0.7525, 0.7493, 0.7513, 10674.752],
        [1797781500, 0.7509, 0.7542, 0.7469, 0.7471, 31387.554],
        [1797782400, 0.7464, 0.7507, 0.7446, 0.7485, 5373.771],
        [1797783300, 0.7489, 0.7541, 0.7489, 0.7529, 3516.199],
        [1797784200, 0.7519, 0.7532, 0.7488, 0.7517, 1219.684],
        [1797785100, 0.7523, 0.7548, 0.7511, 0.7524, 3595.996],
        [1797786e3, 0.752, 0.7564, 0.7519, 0.7539, 3068.01],
        [1797786900, 0.7527, 0.7578, 0.752, 0.7578, 4636.214],
        [1797787800, 0.7574, 0.7584, 0.7525, 0.7544, 10513.757],
        [1797788700, 0.7537, 0.7538, 0.7503, 0.7511, 4285.682],
        [1797789600, 0.7506, 0.752, 0.7476, 0.7485, 625.753],
        [1797790500, 0.7489, 0.7501, 0.7481, 0.7488, 6716.211],
        [1797791400, 0.7484, 0.749, 0.7464, 0.748, 1122.008],
        [1797792300, 0.7488, 0.7523, 0.7488, 0.7501, 5012.635],
        [1797793200, 0.7504, 0.7522, 0.7492, 0.7501, 4568.607],
        [1797794100, 0.7498, 0.7512, 0.7485, 0.7498, 6140.994],
        [1797795e3, 0.7501, 0.7501, 0.7476, 0.7481, 92.518],
        [1797795900, 0.7476, 0.7506, 0.7476, 0.7484, 12804.234],
        [1797796800, 0.7481, 0.754, 0.7464, 0.754, 3641.352],
      ],
    },
    MEW: {
      sym: "MEW",
      src: "Kraken",
      pair: "MEW/USD",
      last: 2677e-7,
      chg24: -1.94,
      high24: 2733e-7,
      low24: 2653e-7,
      dec: 7,
      filled: 0,
      name: "cat in a dogs world",
      status: "Watchlist",
      agents: "Solana Ecosystem Scanner",
      candles: [
        [1797740100, 27e-5, 27e-5, 27e-5, 27e-5, 0],
        [1797741e3, 27e-5, 27e-5, 27e-5, 27e-5, 0],
        [1797741900, 2692e-7, 2692e-7, 2692e-7, 2692e-7, 408627.05525],
        [1797742800, 2692e-7, 2692e-7, 2692e-7, 2692e-7, 0],
        [1797743700, 2681e-7, 2681e-7, 2681e-7, 2681e-7, 372995.15106],
        [1797744600, 2691e-7, 2691e-7, 2684e-7, 2684e-7, 416563.25141],
        [1797745500, 2684e-7, 2684e-7, 2684e-7, 2684e-7, 0],
        [1797746400, 2692e-7, 2692e-7, 2691e-7, 2691e-7, 473895.24314],
        [1797747300, 2691e-7, 2691e-7, 2691e-7, 2691e-7, 0],
        [1797748200, 2696e-7, 2696e-7, 2695e-7, 2695e-7, 525129.62573],
        [1797749100, 2695e-7, 2695e-7, 2695e-7, 2695e-7, 0],
        [179775e4, 2695e-7, 2695e-7, 2695e-7, 2695e-7, 0],
        [1797750900, 2695e-7, 2695e-7, 2695e-7, 2695e-7, 0],
        [1797751800, 2695e-7, 2695e-7, 2695e-7, 2695e-7, 0],
        [1797752700, 2695e-7, 2695e-7, 2695e-7, 2695e-7, 0],
        [1797753600, 2695e-7, 2695e-7, 2695e-7, 2695e-7, 0],
        [1797754500, 2691e-7, 2691e-7, 2691e-7, 2691e-7, 17671.96551],
        [1797755400, 2691e-7, 2691e-7, 2691e-7, 2691e-7, 0],
        [1797756300, 2691e-7, 2691e-7, 2691e-7, 2691e-7, 0],
        [1797757200, 2691e-7, 2691e-7, 2691e-7, 2691e-7, 0],
        [1797758100, 2682e-7, 2685e-7, 2682e-7, 2685e-7, 893600.68179],
        [1797759e3, 2687e-7, 2687e-7, 2687e-7, 2687e-7, 221927.335],
        [1797759900, 2682e-7, 2682e-7, 2681e-7, 2681e-7, 80891.446],
        [1797760800, 2681e-7, 2681e-7, 2681e-7, 2681e-7, 99515.62],
        [1797761700, 268e-6, 268e-6, 268e-6, 268e-6, 79254.551],
        [1797762600, 2676e-7, 268e-6, 2676e-7, 268e-6, 187072.73469],
        [1797763500, 268e-6, 268e-6, 268e-6, 268e-6, 0],
        [1797764400, 268e-6, 268e-6, 268e-6, 268e-6, 0],
        [1797765300, 268e-6, 268e-6, 268e-6, 268e-6, 0],
        [1797766200, 268e-6, 268e-6, 268e-6, 268e-6, 0],
        [1797767100, 2671e-7, 2671e-7, 267e-6, 267e-6, 447200.02288],
        [1797768e3, 267e-6, 267e-6, 267e-6, 267e-6, 0],
        [1797768900, 2665e-7, 267e-6, 2665e-7, 267e-6, 749602.46616],
        [1797769800, 2667e-7, 2668e-7, 2664e-7, 2668e-7, 46179147748e-4],
        [1797770700, 2661e-7, 2661e-7, 2661e-7, 2661e-7, 375898.02597],
        [1797771600, 2658e-7, 2694e-7, 2658e-7, 269e-6, 2015319193479e-5],
        [1797772500, 2686e-7, 2705e-7, 2686e-7, 2705e-7, 122638198976e-5],
        [1797773400, 2705e-7, 2705e-7, 2705e-7, 2705e-7, 0],
        [1797774300, 2715e-7, 2715e-7, 2715e-7, 2715e-7, 93512.913],
        [1797775200, 2702e-7, 2702e-7, 2653e-7, 2692e-7, 642152116567e-5],
        [1797776100, 2692e-7, 2692e-7, 2692e-7, 2692e-7, 0],
        [1797777e3, 2678e-7, 2678e-7, 2677e-7, 2677e-7, 145522.729],
        [1797777900, 2677e-7, 2677e-7, 2677e-7, 2677e-7, 0],
        [1797778800, 2677e-7, 2677e-7, 2677e-7, 2677e-7, 0],
        [1797779700, 2677e-7, 2677e-7, 2677e-7, 2677e-7, 0],
        [1797780600, 2677e-7, 2677e-7, 2677e-7, 2677e-7, 0],
        [1797781500, 2677e-7, 2677e-7, 2677e-7, 2677e-7, 0],
        [1797782400, 2677e-7, 2677e-7, 2677e-7, 2677e-7, 0],
        [1797783300, 2677e-7, 2677e-7, 2677e-7, 2677e-7, 0],
        [1797784200, 2676e-7, 2676e-7, 2676e-7, 2676e-7, 15e3],
        [1797785100, 2676e-7, 2676e-7, 2676e-7, 2676e-7, 0],
        [1797786e3, 2676e-7, 2676e-7, 2676e-7, 2676e-7, 0],
        [1797786900, 2676e-7, 2676e-7, 2676e-7, 2676e-7, 0],
        [1797787800, 2676e-7, 2676e-7, 2676e-7, 2676e-7, 0],
        [1797788700, 2676e-7, 2676e-7, 2676e-7, 2676e-7, 0],
        [1797789600, 2665e-7, 2665e-7, 2665e-7, 2665e-7, 8046.7],
        [1797790500, 2665e-7, 2665e-7, 2665e-7, 2665e-7, 0],
        [1797791400, 2665e-7, 2665e-7, 2665e-7, 2665e-7, 0],
        [1797792300, 2676e-7, 2679e-7, 2674e-7, 2674e-7, 282741685332e-5],
        [1797793200, 2673e-7, 2673e-7, 2673e-7, 2673e-7, 374111.48522],
        [1797794100, 2683e-7, 2683e-7, 2675e-7, 2675e-7, 877492.2837],
        [1797795e3, 2675e-7, 2675e-7, 2675e-7, 2675e-7, 0],
        [1797795900, 2677e-7, 2677e-7, 2677e-7, 2677e-7, 103820.831],
        [1797796800, 2677e-7, 2677e-7, 2677e-7, 2677e-7, 0],
      ],
    },
    MOODENG: {
      sym: "MOODENG",
      src: "Coinbase",
      pair: "MOODENG-USD",
      last: 0.024436,
      chg24: -1.59,
      high24: 0.025258,
      low24: 0.0241,
      dec: 5,
      filled: 27,
      name: "Moo Deng",
      status: "Watchlist",
      agents: "Solana Ecosystem Scanner",
      candles: [
        [1797740100, 0.0246, 0.0246, 0.0246, 0.0246, 0],
        [1797741e3, 0.024648, 0.024648, 0.024647, 0.024647, 14e3],
        [1797741900, 0.024587, 0.024587, 0.024587, 0.024587, 977.48],
        [1797742800, 0.024544, 0.024568, 0.024518, 0.024568, 7080.69],
        [1797743700, 0.024568, 0.024568, 0.024568, 0.024568, 0],
        [1797744600, 0.024446, 0.024446, 0.024429, 0.024429, 14332.86],
        [1797745500, 0.024429, 0.024429, 0.024429, 0.024429, 0],
        [1797746400, 0.024486, 0.0245, 0.024486, 0.0245, 7196.43],
        [1797747300, 0.0245, 0.0245, 0.0245, 0.0245, 0],
        [1797748200, 0.0245, 0.0245, 0.0245, 0.0245, 0],
        [1797749100, 0.024482, 0.024482, 0.024482, 0.024482, 6415.3],
        [179775e4, 0.024506, 0.024506, 0.024506, 0.024506, 4630.56],
        [1797750900, 0.024506, 0.024506, 0.024506, 0.024506, 0],
        [1797751800, 0.024531, 0.024531, 0.024531, 0.024531, 786.4],
        [1797752700, 0.024514, 0.024514, 0.02448, 0.02448, 11537.35],
        [1797753600, 0.02448, 0.02448, 0.02448, 0.02448, 0],
        [1797754500, 0.024611, 0.024629, 0.024574, 0.024627, 903.34],
        [1797755400, 0.024627, 0.024627, 0.024627, 0.024627, 0],
        [1797756300, 0.024517, 0.024517, 0.024517, 0.024517, 3248.6],
        [1797757200, 0.024413, 0.024413, 0.024412, 0.024412, 3248.6],
        [1797758100, 0.024416, 0.024416, 0.024387, 0.024387, 49855.28],
        [1797759e3, 0.024371, 0.024413, 0.02437, 0.02439, 24343.61],
        [1797759900, 0.024387, 0.024387, 0.024353, 0.024354, 13295.55],
        [1797760800, 0.0243, 0.0243, 0.024151, 0.024181, 29284.19],
        [1797761700, 0.024181, 0.024181, 0.024181, 0.024181, 0],
        [1797762600, 0.024181, 0.024181, 0.024181, 0.024181, 0],
        [1797763500, 0.024181, 0.024181, 0.024181, 0.024181, 0],
        [1797764400, 0.024181, 0.024181, 0.024181, 0.024181, 0],
        [1797765300, 0.024181, 0.024181, 0.024181, 0.024181, 0],
        [1797766200, 0.024181, 0.024181, 0.024181, 0.024181, 0],
        [1797767100, 0.024181, 0.024181, 0.024181, 0.024181, 0],
        [1797768e3, 0.024181, 0.024181, 0.024181, 0.024181, 0],
        [1797768900, 0.024181, 0.024181, 0.024181, 0.024181, 0],
        [1797769800, 0.024163, 0.024163, 0.024143, 0.024143, 25999.29],
        [1797770700, 0.024129, 0.024129, 0.024129, 0.024129, 11653.64],
        [1797771600, 0.024125, 0.024416, 0.024124, 0.024315, 57652.25],
        [1797772500, 0.024428, 0.024541, 0.024428, 0.024536, 11955.82],
        [1797773400, 0.0246, 0.024618, 0.024549, 0.024589, 2137.26],
        [1797774300, 0.024634, 0.024727, 0.024634, 0.024639, 883.9],
        [1797775200, 0.024629, 0.024629, 0.0241, 0.0245, 165638.51],
        [1797776100, 0.024434, 0.024434, 0.024434, 0.024434, 125.09],
        [1797777e3, 0.024434, 0.024434, 0.024434, 0.024434, 0],
        [1797777900, 0.02429, 0.02429, 0.0242, 0.02424, 44509.36],
        [1797778800, 0.02419, 0.02419, 0.02419, 0.02419, 81.68],
        [1797779700, 0.02419, 0.02419, 0.02419, 0.02419, 0],
        [1797780600, 0.024206, 0.024206, 0.024199, 0.024201, 4116.67],
        [1797781500, 0.024201, 0.024201, 0.024201, 0.024201, 0],
        [1797782400, 0.024156, 0.024156, 0.024156, 0.024156, 6730.74],
        [1797783300, 0.024268, 0.024269, 0.024189, 0.02421, 68869.71],
        [1797784200, 0.02421, 0.02421, 0.02421, 0.02421, 0],
        [1797785100, 0.024171, 0.024171, 0.024157, 0.024157, 7e3],
        [1797786e3, 0.024165, 0.024216, 0.024134, 0.024134, 54207.3],
        [1797786900, 0.024227, 0.024227, 0.024227, 0.024227, 427.12],
        [1797787800, 0.024227, 0.024227, 0.024227, 0.024227, 0],
        [1797788700, 0.024227, 0.024227, 0.024227, 0.024227, 0],
        [1797789600, 0.024227, 0.024227, 0.024227, 0.024227, 0],
        [1797790500, 0.024227, 0.024227, 0.024227, 0.024227, 0],
        [1797791400, 0.0241, 0.0241, 0.0241, 0.0241, 1.57],
        [1797792300, 0.0241, 0.0241, 0.0241, 0.0241, 0],
        [1797793200, 0.0241, 0.0241, 0.0241, 0.0241, 0],
        [1797794100, 0.024186, 0.024192, 0.024161, 0.024184, 16972.51],
        [1797795e3, 0.024162, 0.024162, 0.024162, 0.024162, 213.93],
        [1797795900, 0.024303, 0.024342, 0.024303, 0.024317, 49962.96],
        [1797796800, 0.024365, 0.0245, 0.024365, 0.0245, 7354.21],
      ],
    },
    PEARL: {
      sym: "PEARL",
      src: "Coinbase",
      pair: "PEARL-USD",
      last: 1.5324,
      chg24: 3.49,
      high24: 1.5352,
      low24: 1.4279,
      dec: 4,
      filled: 0,
      name: "Pearl",
      status: "New Listing Watch",
      agents: "Market Intel & Signals, Meme-Coin Listing Sniper",
      candles: [
        [1797740100, 1.4943, 1.4977, 1.4929, 1.4977, 882.54],
        [1797741e3, 1.4958, 1.501, 1.4951, 1.5004, 296.59],
        [1797741900, 1.5002, 1.5008, 1.4996, 1.5002, 741.36],
        [1797742800, 1.4982, 1.4993, 1.473, 1.4829, 8041.76],
        [1797743700, 1.4831, 1.485, 1.4745, 1.4775, 1897.99],
        [1797744600, 1.4769, 1.4812, 1.4659, 1.469, 3861.26],
        [1797745500, 1.4696, 1.4697, 1.4536, 1.4575, 6490.31],
        [1797746400, 1.4557, 1.4557, 1.4401, 1.4476, 8623.23],
        [1797747300, 1.4467, 1.4602, 1.4421, 1.4476, 10457.52],
        [1797748200, 1.4476, 1.47, 1.4476, 1.4616, 19328.64],
        [1797749100, 1.4616, 1.4616, 1.4508, 1.4558, 1514.72],
        [179775e4, 1.4569, 1.4592, 1.4553, 1.4592, 1637.36],
        [1797750900, 1.4588, 1.4647, 1.4587, 1.4627, 2604.38],
        [1797751800, 1.4627, 1.4658, 1.4601, 1.4658, 1895.07],
        [1797752700, 1.4643, 1.4693, 1.455, 1.4555, 4678.21],
        [1797753600, 1.4555, 1.4682, 1.4506, 1.4657, 3289.27],
        [1797754500, 1.4661, 1.4791, 1.4621, 1.4756, 3969.84],
        [1797755400, 1.4773, 1.4965, 1.4773, 1.4946, 2076.95],
        [1797756300, 1.4951, 1.4951, 1.4857, 1.4898, 3443.93],
        [1797757200, 1.4917, 1.4917, 1.4832, 1.4851, 3005.51],
        [1797758100, 1.4825, 1.4827, 1.4703, 1.4703, 3631.09],
        [1797759e3, 1.4711, 1.4743, 1.4622, 1.4717, 3038.26],
        [1797759900, 1.4707, 1.4756, 1.4707, 1.4722, 789.99],
        [1797760800, 1.4723, 1.4773, 1.471, 1.4749, 908.25],
        [1797761700, 1.4762, 1.4814, 1.473, 1.4814, 2281.09],
        [1797762600, 1.4794, 1.4794, 1.4642, 1.4703, 2244.25],
        [1797763500, 1.4726, 1.4788, 1.4698, 1.4774, 2160.77],
        [1797764400, 1.4763, 1.4895, 1.4712, 1.4895, 5837.33],
        [1797765300, 1.4839, 1.5009, 1.4807, 1.488, 8453.5],
        [1797766200, 1.4855, 1.5007, 1.4813, 1.4899, 6250.74],
        [1797767100, 1.4882, 1.4882, 1.4832, 1.4851, 1020.67],
        [1797768e3, 1.4844, 1.4997, 1.4793, 1.4842, 6516.88],
        [1797768900, 1.4855, 1.4903, 1.4716, 1.4728, 11095.59],
        [1797769800, 1.4723, 1.4819, 1.4717, 1.4799, 3414.96],
        [1797770700, 1.4802, 1.4827, 1.4783, 1.4827, 2188.28],
        [1797771600, 1.4827, 1.5004, 1.4808, 1.4982, 8189.83],
        [1797772500, 1.4985, 1.5084, 1.4975, 1.5025, 2589.16],
        [1797773400, 1.5012, 1.5034, 1.4926, 1.4941, 3484.84],
        [1797774300, 1.4927, 1.5028, 1.4908, 1.4964, 5636.8],
        [1797775200, 1.494, 1.4953, 1.4835, 1.489, 3885.23],
        [1797776100, 1.4891, 1.4903, 1.4739, 1.4791, 11044.3],
        [1797777e3, 1.4783, 1.4875, 1.4744, 1.4875, 1493.88],
        [1797777900, 1.4864, 1.4949, 1.4837, 1.4912, 3899.36],
        [1797778800, 1.4941, 1.4948, 1.4838, 1.4918, 3739.89],
        [1797779700, 1.492, 1.4949, 1.4885, 1.4908, 1570.8],
        [1797780600, 1.4908, 1.5029, 1.4908, 1.4999, 10246.5],
        [1797781500, 1.5007, 1.5023, 1.497, 1.5002, 2217.84],
        [1797782400, 1.5004, 1.5016, 1.4959, 1.5003, 992.06],
        [1797783300, 1.5001, 1.5022, 1.4989, 1.501, 948.42],
        [1797784200, 1.501, 1.501, 1.496, 1.4976, 1020.6],
        [1797785100, 1.4971, 1.5009, 1.4971, 1.4976, 3703.78],
        [1797786e3, 1.4979, 1.4984, 1.4822, 1.4883, 6043.31],
        [1797786900, 1.4887, 1.4971, 1.4834, 1.4888, 5010.92],
        [1797787800, 1.4899, 1.4937, 1.4879, 1.493, 1134.5],
        [1797788700, 1.4933, 1.4987, 1.4926, 1.4987, 1046.02],
        [1797789600, 1.4977, 1.4999, 1.4929, 1.4952, 1833.2],
        [1797790500, 1.4953, 1.5009, 1.4948, 1.4999, 1277.98],
        [1797791400, 1.5, 1.5063, 1.4968, 1.5037, 7290],
        [1797792300, 1.5033, 1.5102, 1.5022, 1.51, 1716.55],
        [1797793200, 1.5098, 1.5184, 1.5077, 1.5184, 4282.69],
        [1797794100, 1.515, 1.5188, 1.5118, 1.5179, 1876.22],
        [1797795e3, 1.5159, 1.5271, 1.5159, 1.5271, 1882.79],
        [1797795900, 1.5269, 1.5352, 1.5248, 1.5337, 2622.85],
        [1797796800, 1.5334, 1.535, 1.5324, 1.5324, 393.35],
      ],
    },
    CARD: {
      sym: "CARD",
      src: "Coinbase",
      pair: "CARD-USD",
      last: 0.15417,
      chg24: 3.71,
      high24: 0.15641,
      low24: 0.14822,
      dec: 5,
      filled: 28,
      name: "Collector Crypt",
      status: "New Listing Watch",
      agents: "Market Intel & Signals",
      candles: [
        [1797740100, 0.1516, 0.1516, 0.1516, 0.1516, 0],
        [1797741e3, 0.1516, 0.1516, 0.1516, 0.1516, 0],
        [1797741900, 0.1516, 0.1516, 0.1516, 0.1516, 0],
        [1797742800, 0.1516, 0.1516, 0.1516, 0.1516, 0],
        [1797743700, 0.1516, 0.1516, 0.1516, 0.1516, 0],
        [1797744600, 0.1516, 0.1516, 0.1516, 0.1516, 0],
        [1797745500, 0.1516, 0.1516, 0.1516, 0.1516, 0],
        [1797746400, 0.15193, 0.15225, 0.15193, 0.15225, 1945.6],
        [1797747300, 0.15225, 0.15225, 0.15225, 0.15225, 0],
        [1797748200, 0.15225, 0.15225, 0.15225, 0.15225, 0],
        [1797749100, 0.15225, 0.15225, 0.15225, 0.15225, 681.5],
        [179775e4, 0.15225, 0.15225, 0.15225, 0.15225, 0],
        [1797750900, 0.1524, 0.1524, 0.1524, 0.1524, 1274.9],
        [1797751800, 0.15241, 0.15241, 0.15241, 0.15241, 1195.9],
        [1797752700, 0.15236, 0.15257, 0.15236, 0.15257, 1182.5],
        [1797753600, 0.15257, 0.15257, 0.15257, 0.15257, 0],
        [1797754500, 0.15257, 0.15257, 0.15257, 0.15257, 0],
        [1797755400, 0.15273, 0.15305, 0.15273, 0.15305, 2196.2],
        [1797756300, 0.15321, 0.154, 0.15321, 0.15384, 68022.1],
        [1797757200, 0.15384, 0.15384, 0.15384, 0.15384, 0],
        [1797758100, 0.15384, 0.15384, 0.15384, 0.15384, 0],
        [1797759e3, 0.15384, 0.15384, 0.15384, 0.15384, 0],
        [1797759900, 0.15338, 0.15338, 0.15297, 0.15297, 21296],
        [1797760800, 0.15337, 0.15337, 0.15337, 0.15337, 797.2],
        [1797761700, 0.15353, 0.15353, 0.15353, 0.15353, 689.3],
        [1797762600, 0.15353, 0.15497, 0.15353, 0.15449, 5517.2],
        [1797763500, 0.15449, 0.15449, 0.15449, 0.15449, 746.6],
        [1797764400, 0.15449, 0.15449, 0.15449, 0.15449, 0],
        [1797765300, 0.15449, 0.15449, 0.15449, 0.15449, 0],
        [1797766200, 0.155, 0.155, 0.155, 0.155, 116],
        [1797767100, 0.15481, 0.15481, 0.15481, 0.15481, 128.2],
        [1797768e3, 0.15468, 0.15481, 0.15468, 0.15481, 1413.9],
        [1797768900, 0.15496, 0.155, 0.15496, 0.155, 25.4],
        [1797769800, 0.15497, 0.155, 0.15497, 0.155, 4152.5],
        [1797770700, 0.155, 0.155, 0.155, 0.155, 5236.4],
        [1797771600, 0.155, 0.15561, 0.155, 0.15561, 45202.1],
        [1797772500, 0.15554, 0.15554, 0.15554, 0.15554, 26.2],
        [1797773400, 0.15574, 0.15641, 0.15574, 0.15641, 4066.7],
        [1797774300, 0.15641, 0.15641, 0.15623, 0.15623, 125.8],
        [1797775200, 0.15632, 0.15632, 0.15577, 0.15611, 21020.1],
        [1797776100, 0.15611, 0.15625, 0.15611, 0.15625, 204.8],
        [1797777e3, 0.15577, 0.15609, 0.15577, 0.15579, 915.1],
        [1797777900, 0.15577, 0.15577, 0.15529, 0.15529, 2024],
        [1797778800, 0.15561, 0.15577, 0.15561, 0.15577, 32.1],
        [1797779700, 0.15553, 0.15553, 0.15547, 0.15553, 11907.5],
        [1797780600, 0.15529, 0.15563, 0.15529, 0.15534, 12571.3],
        [1797781500, 0.15534, 0.15534, 0.15534, 0.15534, 0],
        [1797782400, 0.15533, 0.15533, 0.15529, 0.15529, 2595.9],
        [1797783300, 0.15529, 0.15529, 0.15529, 0.15529, 0],
        [1797784200, 0.15529, 0.15529, 0.15529, 0.15529, 0],
        [1797785100, 0.15529, 0.15529, 0.15529, 0.15529, 0],
        [1797786e3, 0.15529, 0.15529, 0.15529, 0.15529, 0],
        [1797786900, 0.15529, 0.15529, 0.15529, 0.15529, 0],
        [1797787800, 0.15481, 0.15481, 0.15427, 0.15427, 18436.5],
        [1797788700, 0.15427, 0.15427, 0.15427, 0.15427, 0],
        [1797789600, 0.15427, 0.15427, 0.15427, 0.15427, 0],
        [1797790500, 0.15427, 0.15427, 0.15427, 0.15427, 0],
        [1797791400, 0.15391, 0.15391, 0.15391, 0.15391, 86.7],
        [1797792300, 0.15391, 0.15391, 0.15391, 0.15391, 126.3],
        [1797793200, 0.15391, 0.15391, 0.15391, 0.15391, 0],
        [1797794100, 0.15385, 0.15385, 0.15369, 0.15369, 1520.4],
        [1797795e3, 0.15369, 0.15369, 0.15369, 0.15369, 851],
        [1797795900, 0.15369, 0.15369, 0.15369, 0.15369, 0],
        [1797796800, 0.15401, 0.15417, 0.15401, 0.15417, 3467.4],
      ],
    },
    STABLE: {
      sym: "STABLE",
      src: "Coinbase",
      pair: "STABLE-USD",
      last: 0.01161,
      chg24: -2.6,
      high24: 0.0121,
      low24: 0.0114,
      dec: 5,
      filled: 23,
      name: "Stable",
      status: "New Listing - Extended Drop",
      agents: "Market Intel & Signals",
      candles: [
        [1797740100, 0.0117, 0.0117, 0.0117, 0.0117, 917],
        [1797741e3, 0.01168, 0.01168, 0.01162, 0.01162, 20701],
        [1797741900, 0.01162, 0.01162, 0.01158, 0.01158, 4039],
        [1797742800, 0.0116, 0.01162, 0.0116, 0.01162, 1513],
        [1797743700, 0.01159, 0.01159, 0.01158, 0.01158, 2308],
        [1797744600, 0.01157, 0.01157, 0.01156, 0.01156, 8906],
        [1797745500, 0.01156, 0.01156, 0.01156, 0.01156, 0],
        [1797746400, 0.01156, 0.01156, 0.01156, 0.01156, 0],
        [1797747300, 0.01158, 0.01159, 0.01158, 0.01159, 2277],
        [1797748200, 0.0116, 0.0116, 0.01158, 0.0116, 6468],
        [1797749100, 0.01158, 0.01158, 0.01158, 0.01158, 433],
        [179775e4, 0.01158, 0.01158, 0.01153, 0.01153, 7005],
        [1797750900, 0.01153, 0.01153, 0.01153, 0.01153, 0],
        [1797751800, 0.01153, 0.01153, 0.01153, 0.01153, 0],
        [1797752700, 0.01153, 0.01153, 0.01153, 0.01153, 0],
        [1797753600, 0.01153, 0.01153, 0.01153, 0.01153, 0],
        [1797754500, 0.01153, 0.01153, 0.01153, 0.01153, 0],
        [1797755400, 0.01153, 0.01153, 0.01153, 0.01153, 0],
        [1797756300, 0.01153, 0.01153, 0.01149, 0.01149, 11398],
        [1797757200, 0.01149, 0.01149, 0.01149, 0.01149, 0],
        [1797758100, 0.01149, 0.01149, 0.01149, 0.01149, 0],
        [1797759e3, 0.01149, 0.01149, 0.01149, 0.01149, 0],
        [1797759900, 0.01149, 0.01149, 0.01149, 0.01149, 0],
        [1797760800, 0.01149, 0.01149, 0.01143, 0.01143, 18266],
        [1797761700, 0.01145, 0.0115, 0.01145, 0.0115, 8329],
        [1797762600, 0.0115, 0.0115, 0.0115, 0.0115, 0],
        [1797763500, 0.0115, 0.0115, 0.0115, 0.0115, 0],
        [1797764400, 0.01147, 0.01147, 0.01145, 0.01145, 4367],
        [1797765300, 0.01146, 0.01146, 0.01146, 0.01146, 1737],
        [1797766200, 0.01146, 0.01146, 0.01146, 0.01146, 0],
        [1797767100, 0.01148, 0.01153, 0.01148, 0.01153, 19624],
        [1797768e3, 0.01151, 0.01151, 0.01148, 0.01148, 4904],
        [1797768900, 0.01148, 0.01148, 0.01148, 0.01148, 0],
        [1797769800, 0.01148, 0.01148, 0.0114, 0.0114, 33563],
        [1797770700, 0.01142, 0.01148, 0.01142, 0.01148, 17575],
        [1797771600, 0.01146, 0.01155, 0.01146, 0.01155, 23428],
        [1797772500, 0.01156, 0.01168, 0.01156, 0.01168, 74096],
        [1797773400, 0.01169, 0.01173, 0.01169, 0.01172, 12307],
        [1797774300, 0.01173, 0.01179, 0.01173, 0.01175, 27075],
        [1797775200, 0.01174, 0.0118, 0.01158, 0.0118, 160880],
        [1797776100, 0.01182, 0.01183, 0.01175, 0.01175, 26234],
        [1797777e3, 0.01174, 0.01174, 0.01171, 0.01172, 13782],
        [1797777900, 0.01171, 0.01171, 0.01169, 0.01169, 12584],
        [1797778800, 0.01168, 0.01168, 0.01157, 0.01157, 43309],
        [1797779700, 0.01157, 0.01157, 0.01157, 0.01157, 0],
        [1797780600, 0.01161, 0.01161, 0.0116, 0.0116, 1722],
        [1797781500, 0.0116, 0.0116, 0.0116, 0.0116, 0],
        [1797782400, 0.0116, 0.0116, 0.0116, 0.0116, 0],
        [1797783300, 0.0116, 0.0116, 0.01158, 0.01158, 1781],
        [1797784200, 0.01158, 0.01158, 0.01158, 0.01158, 0],
        [1797785100, 0.01158, 0.01158, 0.01153, 0.01153, 15258],
        [1797786e3, 0.01155, 0.01155, 0.01155, 0.01155, 1090],
        [1797786900, 0.01156, 0.01159, 0.01156, 0.01159, 9020],
        [1797787800, 0.01159, 0.01159, 0.01159, 0.01159, 0],
        [1797788700, 0.0116, 0.0116, 0.0116, 0.0116, 108],
        [1797789600, 0.01157, 0.01157, 0.01157, 0.01157, 2443],
        [1797790500, 0.01157, 0.01157, 0.01157, 0.01157, 0],
        [1797791400, 0.01158, 0.01159, 0.01158, 0.01159, 1727],
        [1797792300, 0.01159, 0.01164, 0.01159, 0.01164, 16526],
        [1797793200, 0.01166, 0.01166, 0.01166, 0.01166, 10034],
        [1797794100, 0.01165, 0.01165, 0.01165, 0.01165, 1182],
        [1797795e3, 0.01164, 0.01164, 0.01162, 0.01162, 7512],
        [1797795900, 0.01162, 0.01162, 0.01162, 0.01162, 0],
        [1797796800, 0.01164, 0.01164, 0.0116, 0.0116, 8018],
      ],
    },
    RITUAL: {
      sym: "RITUAL",
      src: "Coinbase",
      pair: "RITUAL-USD",
      last: 0.03299,
      chg24: -3.68,
      high24: 0.03587,
      low24: 0.03248,
      dec: 5,
      filled: 5,
      name: "Ritual",
      status: "New Listing - Extended Drop",
      agents: "Market Intel & Signals",
      candles: [
        [1797740100, 0.03391, 0.03391, 0.03384, 0.03384, 3041],
        [1797741e3, 0.03384, 0.03384, 0.03364, 0.0338, 3627],
        [1797741900, 0.03379, 0.03379, 0.03371, 0.03371, 256],
        [1797742800, 0.03383, 0.03383, 0.03381, 0.03381, 186],
        [1797743700, 0.03384, 0.03391, 0.03384, 0.03391, 255],
        [1797744600, 0.03371, 0.03371, 0.03371, 0.03371, 33],
        [1797745500, 0.03374, 0.0338, 0.03374, 0.0338, 300],
        [1797746400, 0.03373, 0.03373, 0.03354, 0.03371, 17571],
        [1797747300, 0.03371, 0.03371, 0.03371, 0.03371, 0],
        [1797748200, 0.03372, 0.03372, 0.03369, 0.03372, 588],
        [1797749100, 0.03372, 0.03372, 0.03338, 0.03338, 5158],
        [179775e4, 0.03338, 0.03355, 0.033, 0.03302, 27201],
        [1797750900, 0.03308, 0.03316, 0.033, 0.033, 5671],
        [1797751800, 0.03301, 0.03319, 0.03289, 0.03308, 4945],
        [1797752700, 0.03318, 0.03318, 0.03318, 0.03318, 35],
        [1797753600, 0.03338, 0.03343, 0.03338, 0.03343, 300],
        [1797754500, 0.03358, 0.03369, 0.03347, 0.03347, 2265],
        [1797755400, 0.03349, 0.03349, 0.03347, 0.03347, 70],
        [1797756300, 0.03351, 0.03351, 0.03345, 0.03345, 300],
        [1797757200, 0.0335, 0.0335, 0.0335, 0.0335, 32],
        [1797758100, 0.0335, 0.0336, 0.03349, 0.03349, 37628],
        [1797759e3, 0.03339, 0.03343, 0.03339, 0.03339, 1497],
        [1797759900, 0.03339, 0.03339, 0.03339, 0.03339, 0],
        [1797760800, 0.03339, 0.03339, 0.03339, 0.03339, 0],
        [1797761700, 0.03338, 0.03338, 0.03309, 0.03309, 737],
        [1797762600, 0.0332, 0.03322, 0.03318, 0.03318, 200],
        [1797763500, 0.03309, 0.03309, 0.03308, 0.03308, 7537],
        [1797764400, 0.03309, 0.03311, 0.03309, 0.03311, 53],
        [1797765300, 0.0331, 0.0331, 0.03294, 0.03308, 175],
        [1797766200, 0.03299, 0.03299, 0.03299, 0.03299, 52],
        [1797767100, 0.03298, 0.03298, 0.03278, 0.03278, 160],
        [1797768e3, 0.03278, 0.03278, 0.03278, 0.03278, 936],
        [1797768900, 0.0327, 0.03288, 0.0327, 0.03288, 296],
        [1797769800, 0.03298, 0.03314, 0.03298, 0.03314, 267],
        [1797770700, 0.03316, 0.03331, 0.03299, 0.03299, 3987],
        [1797771600, 0.03303, 0.03319, 0.03303, 0.03319, 35843],
        [1797772500, 0.03323, 0.03346, 0.03323, 0.03346, 20468],
        [1797773400, 0.03329, 0.03345, 0.03326, 0.03345, 488],
        [1797774300, 0.03339, 0.03339, 0.03329, 0.03329, 70],
        [1797775200, 0.03314, 0.03319, 0.03314, 0.03319, 135],
        [1797776100, 0.03319, 0.03319, 0.03304, 0.03304, 42665],
        [1797777e3, 0.03304, 0.03305, 0.033, 0.033, 41007],
        [1797777900, 0.03294, 0.03308, 0.03294, 0.03308, 14039],
        [1797778800, 0.03308, 0.03308, 0.03308, 0.03308, 0],
        [1797779700, 0.03293, 0.03335, 0.0326, 0.03297, 109326],
        [1797780600, 0.03287, 0.03297, 0.0328, 0.03291, 1058],
        [1797781500, 0.03292, 0.03299, 0.03289, 0.03289, 4976],
        [1797782400, 0.03279, 0.03282, 0.03261, 0.03282, 8207],
        [1797783300, 0.03278, 0.03278, 0.03248, 0.03248, 48748],
        [1797784200, 0.03258, 0.03285, 0.03258, 0.03285, 672],
        [1797785100, 0.03272, 0.03289, 0.03272, 0.03289, 385],
        [1797786e3, 0.03285, 0.03285, 0.03282, 0.03282, 16610],
        [1797786900, 0.03282, 0.03282, 0.03282, 0.03282, 0],
        [1797787800, 0.0329, 0.03318, 0.0329, 0.03311, 8449],
        [1797788700, 0.03318, 0.03322, 0.0331, 0.0331, 448],
        [1797789600, 0.03308, 0.03308, 0.03308, 0.03308, 33],
        [1797790500, 0.03304, 0.03304, 0.03274, 0.03287, 90324],
        [1797791400, 0.03283, 0.03298, 0.03256, 0.03298, 4356],
        [1797792300, 0.033, 0.03317, 0.033, 0.03317, 16353],
        [1797793200, 0.0331, 0.0331, 0.03271, 0.03271, 7504],
        [1797794100, 0.0329, 0.03291, 0.03252, 0.03278, 12827],
        [1797795e3, 0.03279, 0.0329, 0.03279, 0.0329, 26e3],
        [1797795900, 0.033, 0.03321, 0.0329, 0.0329, 59663],
        [1797796800, 0.03307, 0.03307, 0.03279, 0.03292, 1494],
      ],
    },
    AXIS: {
      sym: "AXIS",
      src: "Coinbase",
      pair: "AXIS-USD",
      last: 0.06671,
      chg24: -1.9,
      high24: 0.0748,
      low24: 0.06271,
      dec: 5,
      filled: 12,
      name: "Axis",
      status: "New Listing - Extended Drop",
      agents: "Market Intel & Signals",
      candles: [
        [1797740100, 0.0672, 0.0672, 0.0672, 0.0672, 0],
        [1797741e3, 0.0672, 0.0672, 0.0672, 0.0672, 0],
        [1797741900, 0.0672, 0.0672, 0.0672, 0.0672, 0],
        [1797742800, 0.0672, 0.0672, 0.0672, 0.0672, 0],
        [1797743700, 0.0672, 0.0672, 0.0672, 0.0672, 0],
        [1797744600, 0.0672, 0.0672, 0.0672, 0.0672, 0],
        [1797745500, 0.0672, 0.0672, 0.06271, 0.06646, 67143],
        [1797746400, 0.06618, 0.06621, 0.06618, 0.06621, 1100],
        [1797747300, 0.06639, 0.06682, 0.06602, 0.06603, 10334],
        [1797748200, 0.06603, 0.06637, 0.06603, 0.0662, 3094],
        [1797749100, 0.06702, 0.06712, 0.06667, 0.06679, 2538],
        [179775e4, 0.06679, 0.0668, 0.06628, 0.06628, 41804],
        [1797750900, 0.06608, 0.06608, 0.06608, 0.06608, 25821],
        [1797751800, 0.06608, 0.0661, 0.06568, 0.0661, 3197],
        [1797752700, 0.06596, 0.06596, 0.06596, 0.06596, 303],
        [1797753600, 0.06546, 0.06546, 0.06546, 0.06546, 7600],
        [1797754500, 0.06574, 0.06579, 0.06465, 0.06511, 48744],
        [1797755400, 0.06511, 0.06583, 0.06511, 0.06583, 2618],
        [1797756300, 0.06528, 0.0654, 0.06528, 0.0654, 187],
        [1797757200, 0.06521, 0.06521, 0.06521, 0.06521, 18432],
        [1797758100, 0.06521, 0.06521, 0.06521, 0.06521, 0],
        [1797759e3, 0.06542, 0.06717, 0.06541, 0.06549, 88350],
        [1797759900, 0.0657, 0.0657, 0.0657, 0.0657, 1],
        [1797760800, 0.0658, 0.06602, 0.0658, 0.0658, 6397],
        [1797761700, 0.06581, 0.06581, 0.06581, 0.06581, 7425],
        [1797762600, 0.06599, 0.06618, 0.0658, 0.0658, 556],
        [1797763500, 0.06602, 0.06689, 0.0658, 0.06666, 12367],
        [1797764400, 0.0665, 0.06662, 0.06611, 0.06613, 6027],
        [1797765300, 0.06612, 0.06616, 0.06606, 0.06606, 3495],
        [1797766200, 0.06624, 0.06653, 0.06623, 0.06653, 3114],
        [1797767100, 0.06628, 0.06667, 0.06628, 0.06667, 2119],
        [1797768e3, 0.06667, 0.06667, 0.06667, 0.06667, 0],
        [1797768900, 0.06611, 0.06621, 0.06611, 0.06614, 3633],
        [1797769800, 0.06617, 0.06617, 0.06606, 0.06606, 3400],
        [1797770700, 0.06606, 0.06606, 0.06606, 0.06606, 0],
        [1797771600, 0.0661, 0.06696, 0.06593, 0.06681, 13759],
        [1797772500, 0.06695, 0.06715, 0.06676, 0.06712, 3816],
        [1797773400, 0.06714, 0.06898, 0.06714, 0.06766, 8961],
        [1797774300, 0.06759, 0.06958, 0.06758, 0.06801, 24665],
        [1797775200, 0.06772, 0.06772, 0.06666, 0.06693, 66102],
        [1797776100, 0.0676, 0.0715, 0.06722, 0.06817, 91311],
        [1797777e3, 0.06765, 0.06846, 0.06733, 0.06733, 991],
        [1797777900, 0.06727, 0.06842, 0.06688, 0.06704, 4510],
        [1797778800, 0.06717, 0.06717, 0.06682, 0.06682, 2611],
        [1797779700, 0.06634, 0.06634, 0.06634, 0.06634, 779],
        [1797780600, 0.06634, 0.06634, 0.06634, 0.06634, 0],
        [1797781500, 0.06603, 0.06603, 0.06445, 0.0659, 201525],
        [1797782400, 0.06589, 0.06598, 0.06471, 0.06471, 32930],
        [1797783300, 0.06573, 0.06573, 0.06573, 0.06573, 1520],
        [1797784200, 0.06577, 0.0662, 0.06577, 0.06617, 15438],
        [1797785100, 0.06598, 0.06646, 0.06598, 0.06638, 4069],
        [1797786e3, 0.06666, 0.06679, 0.06664, 0.06664, 10230],
        [1797786900, 0.06668, 0.06707, 0.06668, 0.06707, 7968],
        [1797787800, 0.06713, 0.06713, 0.06713, 0.06713, 1412],
        [1797788700, 0.06653, 0.06772, 0.0664, 0.06772, 4744],
        [1797789600, 0.06666, 0.06666, 0.06642, 0.06663, 6523],
        [1797790500, 0.06663, 0.06674, 0.06661, 0.06661, 1606],
        [1797791400, 0.06661, 0.06661, 0.06661, 0.06661, 0],
        [1797792300, 0.06687, 0.06797, 0.06687, 0.06716, 4710],
        [1797793200, 0.06706, 0.06706, 0.06706, 0.06706, 673],
        [1797794100, 0.06706, 0.06706, 0.06678, 0.06678, 1495],
        [1797795e3, 0.06675, 0.06675, 0.06645, 0.06645, 3865],
        [1797795900, 0.06645, 0.06645, 0.06645, 0.06645, 0],
        [1797796800, 0.06671, 0.06671, 0.06671, 0.06671, 167],
      ],
    },
    DATA: {
      sym: "DATA",
      src: "Coinbase",
      pair: "DATA-USD",
      last: 0.06,
      chg24: -2.91,
      high24: 0.0656,
      low24: 0.0588,
      dec: 5,
      filled: 1,
      name: "Data",
      status: "New Listing - Extended Drop",
      agents: "Market Intel & Signals",
      candles: [
        [1797740100, 0.0604, 0.0604, 0.0602, 0.0604, 24369.4],
        [1797741e3, 0.0603, 0.0603, 0.06, 0.0601, 4518.7],
        [1797741900, 0.0601, 0.0602, 0.0598, 0.0598, 29463.1],
        [1797742800, 0.06, 0.06, 0.06, 0.06, 795.2],
        [1797743700, 0.0601, 0.0601, 0.0598, 0.0599, 2639],
        [1797744600, 0.0599, 0.0601, 0.0597, 0.0601, 6167.8],
        [1797745500, 0.06, 0.0601, 0.0599, 0.0601, 1542.4],
        [1797746400, 0.0602, 0.0603, 0.0601, 0.0601, 298.6],
        [1797747300, 0.0602, 0.0602, 0.0601, 0.0602, 884.4],
        [1797748200, 0.0602, 0.0602, 0.0602, 0.0602, 166.3],
        [1797749100, 0.0602, 0.0602, 0.06, 0.06, 620.1],
        [179775e4, 0.0601, 0.0605, 0.06, 0.0601, 6383.4],
        [1797750900, 0.0601, 0.0606, 0.0601, 0.0605, 7074],
        [1797751800, 0.0605, 0.0605, 0.0604, 0.0604, 437.4],
        [1797752700, 0.0604, 0.0604, 0.0604, 0.0604, 91.3],
        [1797753600, 0.0603, 0.0603, 0.0603, 0.0603, 77],
        [1797754500, 0.0602, 0.0604, 0.0602, 0.0604, 4010.3],
        [1797755400, 0.0604, 0.0605, 0.0604, 0.0605, 1203.9],
        [1797756300, 0.0604, 0.0604, 0.0603, 0.0603, 4526.5],
        [1797757200, 0.0601, 0.0601, 0.0595, 0.0597, 11066.6],
        [1797758100, 0.0598, 0.06, 0.0598, 0.06, 5453.7],
        [1797759e3, 0.06, 0.06, 0.06, 0.06, 3971.4],
        [1797759900, 0.0599, 0.06, 0.0599, 0.0599, 2242.6],
        [1797760800, 0.0598, 0.0598, 0.059, 0.0591, 4938],
        [1797761700, 0.0591, 0.0591, 0.0588, 0.059, 3945.3],
        [1797762600, 0.0591, 0.0592, 0.0591, 0.0592, 562.3],
        [1797763500, 0.0592, 0.0592, 0.0591, 0.0591, 965],
        [1797764400, 0.0591, 0.0592, 0.0591, 0.0592, 2089.2],
        [1797765300, 0.0592, 0.0592, 0.0592, 0.0592, 1726.3],
        [1797766200, 0.0592, 0.0592, 0.0592, 0.0592, 2137.4],
        [1797767100, 0.0592, 0.0592, 0.0592, 0.0592, 1742.6],
        [1797768e3, 0.0592, 0.0593, 0.0592, 0.0593, 3744.5],
        [1797768900, 0.0593, 0.0593, 0.0593, 0.0593, 0],
        [1797769800, 0.0593, 0.0593, 0.059, 0.059, 3697.9],
        [1797770700, 0.0591, 0.0592, 0.0591, 0.0592, 1909.3],
        [1797771600, 0.0591, 0.06, 0.0591, 0.0596, 22017.3],
        [1797772500, 0.0597, 0.0601, 0.0597, 0.0601, 2435.9],
        [1797773400, 0.0603, 0.0604, 0.0602, 0.0603, 16863.2],
        [1797774300, 0.0602, 0.0604, 0.06, 0.0602, 3330.7],
        [1797775200, 0.0602, 0.0608, 0.0591, 0.0599, 64302],
        [1797776100, 0.06, 0.0601, 0.0598, 0.0599, 569.5],
        [1797777e3, 0.0598, 0.0598, 0.0594, 0.0595, 13175.9],
        [1797777900, 0.0594, 0.0595, 0.0592, 0.0595, 4111.6],
        [1797778800, 0.0595, 0.0596, 0.0592, 0.0592, 951.6],
        [1797779700, 0.0596, 0.0596, 0.0592, 0.0592, 356.3],
        [1797780600, 0.0593, 0.0595, 0.0592, 0.0593, 14003],
        [1797781500, 0.0594, 0.0594, 0.0592, 0.0592, 5316.3],
        [1797782400, 0.0594, 0.0595, 0.0592, 0.0595, 7401.9],
        [1797783300, 0.0594, 0.0594, 0.0592, 0.0593, 12273.3],
        [1797784200, 0.0592, 0.0594, 0.0592, 0.0593, 12473],
        [1797785100, 0.0594, 0.0597, 0.0594, 0.0596, 27250],
        [1797786e3, 0.0597, 0.0599, 0.0597, 0.0598, 10364.7],
        [1797786900, 0.0598, 0.0599, 0.0597, 0.0598, 8263.8],
        [1797787800, 0.0598, 0.06, 0.0598, 0.0599, 14755.3],
        [1797788700, 0.0599, 0.0601, 0.0597, 0.0597, 21979.4],
        [1797789600, 0.0598, 0.0598, 0.0595, 0.0595, 28352.6],
        [1797790500, 0.0596, 0.0597, 0.0596, 0.0597, 2509.1],
        [1797791400, 0.0597, 0.06, 0.0597, 0.06, 9714.6],
        [1797792300, 0.06, 0.0602, 0.06, 0.0601, 4701.7],
        [1797793200, 0.0601, 0.0601, 0.0599, 0.0601, 1524.4],
        [1797794100, 0.06, 0.06, 0.06, 0.06, 473.7],
        [1797795e3, 0.0601, 0.0601, 0.0601, 0.0601, 1346.1],
        [1797795900, 0.0601, 0.0602, 0.0599, 0.0599, 1406],
        [1797796800, 0.06, 0.06, 0.06, 0.06, 27.4],
      ],
    },
    WHUF: {
      sym: "WHUF",
      src: "Coinbase",
      pair: "WHUF-USD",
      last: 0.648,
      chg24: -0.15,
      high24: 0.683,
      low24: 0.612,
      dec: 5,
      filled: 24,
      name: "Ethos",
      status: "New Listing Watch",
      agents: "Market Intel & Signals",
      candles: [
        [1797740100, 0.647, 0.647, 0.647, 0.647, 2089.575],
        [1797741e3, 0.647, 0.647, 0.647, 0.647, 0],
        [1797741900, 0.647, 0.647, 0.647, 0.647, 0],
        [1797742800, 0.647, 0.647, 0.647, 0.647, 0],
        [1797743700, 0.646, 0.647, 0.646, 0.647, 667.667],
        [1797744600, 0.647, 0.647, 0.647, 0.647, 0],
        [1797745500, 0.647, 0.647, 0.647, 0.647, 0],
        [1797746400, 0.647, 0.647, 0.647, 0.647, 0],
        [1797747300, 0.647, 0.647, 0.647, 0.647, 0],
        [1797748200, 0.647, 0.647, 0.63, 0.63, 341.476],
        [1797749100, 0.633, 0.643, 0.617, 0.619, 162.585],
        [179775e4, 0.644, 0.645, 0.621, 0.621, 620.496],
        [1797750900, 0.628, 0.628, 0.628, 0.628, 8.577],
        [1797751800, 0.628, 0.628, 0.628, 0.628, 0],
        [1797752700, 0.628, 0.628, 0.628, 0.628, 0],
        [1797753600, 0.646, 0.65, 0.646, 0.649, 421.658],
        [1797754500, 0.656, 0.656, 0.656, 0.656, 58.344],
        [1797755400, 0.63, 0.63, 0.63, 0.63, 56.319],
        [1797756300, 0.63, 0.63, 0.63, 0.63, 2.024],
        [1797757200, 0.63, 0.63, 0.63, 0.63, 0],
        [1797758100, 0.63, 0.63, 0.63, 0.63, 0],
        [1797759e3, 0.63, 0.63, 0.63, 0.63, 0],
        [1797759900, 0.63, 0.63, 0.63, 0.63, 0],
        [1797760800, 0.63, 0.63, 0.63, 0.63, 0],
        [1797761700, 0.63, 0.63, 0.63, 0.63, 0],
        [1797762600, 0.63, 0.63, 0.63, 0.63, 0],
        [1797763500, 0.63, 0.63, 0.63, 0.63, 0],
        [1797764400, 0.63, 0.63, 0.63, 0.63, 0],
        [1797765300, 0.632, 0.632, 0.621, 0.622, 2457.548],
        [1797766200, 0.626, 0.631, 0.626, 0.631, 312.656],
        [1797767100, 0.631, 0.631, 0.631, 0.631, 0],
        [1797768e3, 0.631, 0.631, 0.631, 0.631, 0],
        [1797768900, 0.65, 0.65, 0.627, 0.65, 2942.74],
        [1797769800, 0.646, 0.646, 0.623, 0.633, 1028.478],
        [1797770700, 0.633, 0.633, 0.633, 0.633, 0],
        [1797771600, 0.623, 0.656, 0.623, 0.651, 567.729],
        [1797772500, 0.649, 0.651, 0.628, 0.64, 4509.844],
        [1797773400, 0.646, 0.649, 0.624, 0.635, 5766.193],
        [1797774300, 0.645, 0.659, 0.63, 0.645, 8098.093],
        [1797775200, 0.652, 0.658, 0.64, 0.649, 3868.116],
        [1797776100, 0.649, 0.649, 0.649, 0.649, 0],
        [1797777e3, 0.659, 0.659, 0.647, 0.659, 1.997],
        [1797777900, 0.659, 0.659, 0.647, 0.647, 211.747],
        [1797778800, 0.656, 0.657, 0.647, 0.647, 19.536],
        [1797779700, 0.651, 0.659, 0.647, 0.659, 310.124],
        [1797780600, 0.659, 0.659, 0.659, 0.659, 0],
        [1797781500, 0.648, 0.648, 0.648, 0.648, 629.012],
        [1797782400, 0.656, 0.657, 0.627, 0.627, 5073.221],
        [1797783300, 0.629, 0.658, 0.629, 0.656, 908.273],
        [1797784200, 0.658, 0.659, 0.649, 0.659, 680.434],
        [1797785100, 0.651, 0.659, 0.648, 0.659, 51.135],
        [1797786e3, 0.65, 0.65, 0.65, 0.65, 11.01],
        [1797786900, 0.656, 0.656, 0.634, 0.64, 594.257],
        [1797787800, 0.641, 0.651, 0.628, 0.628, 133.538],
        [1797788700, 0.643, 0.643, 0.643, 0.643, 5.406],
        [1797789600, 0.635, 0.643, 0.635, 0.643, 2430.985],
        [1797790500, 0.643, 0.643, 0.643, 0.643, 0],
        [1797791400, 0.649, 0.649, 0.625, 0.647, 6.304],
        [1797792300, 0.654, 0.657, 0.632, 0.646, 1308.449],
        [1797793200, 0.654, 0.66, 0.637, 0.649, 12015.809],
        [1797794100, 0.654, 0.658, 0.639, 0.647, 10581.958],
        [1797795e3, 0.645, 0.66, 0.642, 0.653, 15490.955],
        [1797795900, 0.646, 0.66, 0.638, 0.653, 11739.962],
        [1797796800, 0.653, 0.659, 0.647, 0.65, 1514.411],
      ],
    },
    PONS: {
      sym: "PONS",
      src: "Coinbase",
      pair: "PONS-USD",
      last: 0.158,
      chg24: 3.61,
      high24: 0.1716,
      low24: 0.1516,
      dec: 5,
      filled: 0,
      name: "Pons",
      status: "New Listing - Extended Drop",
      agents: "Market Intel & Signals",
      candles: [
        [1797740100, 0.1541, 0.1544, 0.1536, 0.1536, 25094],
        [1797741e3, 0.1534, 0.1552, 0.1534, 0.155, 86422.6],
        [1797741900, 0.155, 0.156, 0.1547, 0.1547, 61468],
        [1797742800, 0.1546, 0.1556, 0.1542, 0.1549, 58571.2],
        [1797743700, 0.1551, 0.1562, 0.1542, 0.156, 79118.7],
        [1797744600, 0.1559, 0.1572, 0.1541, 0.1572, 44996],
        [1797745500, 0.1573, 0.1582, 0.156, 0.158, 45913.2],
        [1797746400, 0.1583, 0.1607, 0.1572, 0.1607, 113164.9],
        [1797747300, 0.1607, 0.1616, 0.1592, 0.1599, 103749.4],
        [1797748200, 0.1597, 0.1602, 0.1591, 0.1598, 72896.2],
        [1797749100, 0.1599, 0.1599, 0.1578, 0.1584, 121565.1],
        [179775e4, 0.1583, 0.1587, 0.1572, 0.1578, 188152.7],
        [1797750900, 0.1578, 0.1609, 0.1568, 0.1587, 182737.7],
        [1797751800, 0.1589, 0.1591, 0.1579, 0.1584, 94106.5],
        [1797752700, 0.1579, 0.1589, 0.1565, 0.157, 133406.3],
        [1797753600, 0.1572, 0.1587, 0.1571, 0.1587, 32767.5],
        [1797754500, 0.1586, 0.1596, 0.1573, 0.158, 51118.7],
        [1797755400, 0.1581, 0.1589, 0.1576, 0.1578, 75985],
        [1797756300, 0.1579, 0.1599, 0.1578, 0.1596, 58034],
        [1797757200, 0.1596, 0.1603, 0.1566, 0.1566, 146125.4],
        [1797758100, 0.1567, 0.158, 0.1563, 0.1568, 68935],
        [1797759e3, 0.1567, 0.1568, 0.1558, 0.1558, 36796.7],
        [1797759900, 0.1559, 0.1571, 0.1548, 0.1571, 53897.6],
        [1797760800, 0.1573, 0.158, 0.1564, 0.1566, 71175.2],
        [1797761700, 0.1564, 0.1568, 0.1555, 0.1564, 76193.2],
        [1797762600, 0.1566, 0.1581, 0.1563, 0.1564, 84330.9],
        [1797763500, 0.1566, 0.1589, 0.1551, 0.1586, 165518.9],
        [1797764400, 0.1586, 0.1598, 0.1578, 0.158, 43577.8],
        [1797765300, 0.158, 0.1582, 0.1555, 0.1556, 49342.5],
        [1797766200, 0.1558, 0.1565, 0.1556, 0.156, 60598.7],
        [1797767100, 0.156, 0.1561, 0.1553, 0.1553, 71817.7],
        [1797768e3, 0.1553, 0.1557, 0.154, 0.154, 116338.7],
        [1797768900, 0.1543, 0.1547, 0.1532, 0.1546, 71522.2],
        [1797769800, 0.1547, 0.1584, 0.1547, 0.1579, 191656],
        [1797770700, 0.1581, 0.1599, 0.1581, 0.1581, 133260.7],
        [1797771600, 0.1582, 0.1659, 0.1582, 0.1657, 340676.5],
        [1797772500, 0.1654, 0.1693, 0.1636, 0.1682, 11630814e-1],
        [1797773400, 0.1683, 0.1713, 0.1676, 0.1697, 577671.5],
        [1797774300, 0.1692, 0.1716, 0.1663, 0.1682, 651414.5],
        [1797775200, 0.1682, 0.1682, 0.1598, 0.1657, 679124.6],
        [1797776100, 0.1658, 0.1673, 0.1633, 0.1659, 318960],
        [1797777e3, 0.1659, 0.1663, 0.1634, 0.1642, 224888.6],
        [1797777900, 0.164, 0.1647, 0.1618, 0.163, 254015.6],
        [1797778800, 0.1631, 0.1649, 0.1619, 0.1626, 143601.3],
        [1797779700, 0.1625, 0.1654, 0.161, 0.161, 137992],
        [1797780600, 0.1607, 0.1615, 0.1596, 0.1604, 153093.8],
        [1797781500, 0.1604, 0.1628, 0.1604, 0.1623, 112420.7],
        [1797782400, 0.1622, 0.1628, 0.1602, 0.1618, 183409.7],
        [1797783300, 0.162, 0.1624, 0.1609, 0.1612, 91971.8],
        [1797784200, 0.1613, 0.1631, 0.1613, 0.1629, 113838.4],
        [1797785100, 0.1626, 0.1626, 0.1589, 0.1597, 90508.5],
        [1797786e3, 0.1598, 0.1616, 0.1595, 0.1605, 98177.7],
        [1797786900, 0.1609, 0.1616, 0.1602, 0.1616, 42556],
        [1797787800, 0.1618, 0.1622, 0.1563, 0.1567, 144017.9],
        [1797788700, 0.157, 0.1583, 0.1569, 0.1582, 41013.8],
        [1797789600, 0.1581, 0.1582, 0.1551, 0.1557, 63048.6],
        [1797790500, 0.1556, 0.1558, 0.1545, 0.1557, 56433.4],
        [1797791400, 0.1556, 0.156, 0.1543, 0.1547, 49818],
        [1797792300, 0.1548, 0.1572, 0.1548, 0.1572, 39642.6],
        [1797793200, 0.1573, 0.1582, 0.1564, 0.1582, 61968.4],
        [1797794100, 0.1579, 0.1581, 0.1571, 0.1572, 43057.2],
        [1797795e3, 0.1569, 0.1574, 0.156, 0.1566, 91724.6],
        [1797795900, 0.1565, 0.1588, 0.1564, 0.1575, 232768.6],
        [1797796800, 0.1577, 0.1583, 0.1577, 0.1582, 42894.5],
      ],
    },
    LINK: {"sym": "LINK", "src": "Coinbase", "pair": "LINK-USD", "last": 7.779, "chg24": -1.53, "high24": 7.985, "low24": 7.73, "dec": 3, "filled": 0, "name": "Chainlink", "status": "Watching", "agents": "", "candles": [[1798263900, 7.787, 7.794, 7.781, 7.788, 225.84], [1798264800, 7.787, 7.798, 7.773, 7.773, 981], [1798265700, 7.773, 7.786, 7.769, 7.78, 1547.55], [1798266600, 7.781, 7.782, 7.771, 7.771, 628.56], [1798267500, 7.777, 7.804, 7.768, 7.804, 1726.53], [1798268400, 7.804, 7.812, 7.789, 7.804, 3183.64], [1798269300, 7.806, 7.817, 7.806, 7.807, 143.08], [1798270200, 7.807, 7.808, 7.784, 7.794, 272.34], [1798271100, 7.79, 7.823, 7.788, 7.813, 2868.44], [1798272000, 7.818, 7.831, 7.801, 7.826, 4120.45], [1798272900, 7.82, 7.828, 7.805, 7.805, 1258.9], [1798273800, 7.805, 7.811, 7.794, 7.804, 228.23], [1798274700, 7.804, 7.815, 7.799, 7.811, 109.12], [1798275600, 7.814, 7.822, 7.809, 7.814, 128.06], [1798276500, 7.812, 7.818, 7.803, 7.811, 451.91], [1798277400, 7.82, 7.82, 7.784, 7.784, 1289.4], [1798278300, 7.787, 7.787, 7.754, 7.754, 337.68], [1798279200, 7.76, 7.766, 7.73, 7.762, 1703], [1798280100, 7.764, 7.776, 7.754, 7.763, 475.9], [1798281000, 7.763, 7.791, 7.763, 7.776, 652.92], [1798281900, 7.779, 7.841, 7.779, 7.828, 1554], [1798282800, 7.825, 7.854, 7.822, 7.829, 1463.86], [1798283700, 7.83, 7.831, 7.811, 7.813, 263.98], [1798284600, 7.809, 7.809, 7.802, 7.805, 198.39], [1798285500, 7.804, 7.812, 7.799, 7.801, 181.21], [1798286400, 7.798, 7.82, 7.794, 7.81, 1552.94], [1798287300, 7.808, 7.815, 7.798, 7.809, 298.45], [1798288200, 7.81, 7.81, 7.796, 7.8, 666.96], [1798289100, 7.801, 7.807, 7.792, 7.799, 415.23], [1798290000, 7.801, 7.846, 7.801, 7.838, 294.77], [1798290900, 7.837, 7.844, 7.818, 7.824, 237.61], [1798291800, 7.82, 7.836, 7.813, 7.82, 608.66], [1798292700, 7.821, 7.835, 7.817, 7.828, 1229.69], [1798293600, 7.834, 7.838, 7.817, 7.817, 790.02], [1798294500, 7.817, 7.819, 7.808, 7.811, 2834.82], [1798295400, 7.811, 7.817, 7.806, 7.814, 392.16], [1798296300, 7.822, 7.84, 7.822, 7.822, 1074.65], [1798297200, 7.83, 7.839, 7.822, 7.838, 1265.93], [1798298100, 7.839, 7.853, 7.834, 7.838, 2023.56], [1798299000, 7.833, 7.836, 7.809, 7.821, 424.52], [1798299900, 7.816, 7.826, 7.815, 7.821, 345.38], [1798300800, 7.821, 7.823, 7.8, 7.801, 673.85], [1798301700, 7.804, 7.822, 7.798, 7.802, 733.48], [1798302600, 7.808, 7.809, 7.797, 7.806, 355.78], [1798303500, 7.803, 7.805, 7.792, 7.795, 2032.8], [1798304400, 7.797, 7.812, 7.794, 7.811, 1176.34], [1798305300, 7.812, 7.815, 7.805, 7.809, 5090.24], [1798306200, 7.81, 7.812, 7.792, 7.795, 1774.02], [1798307100, 7.795, 7.802, 7.792, 7.792, 899.46], [1798308000, 7.798, 7.844, 7.798, 7.824, 2801.21], [1798308900, 7.83, 7.843, 7.821, 7.84, 3392.02], [1798309800, 7.836, 7.862, 7.828, 7.857, 2196.01], [1798310700, 7.857, 7.857, 7.842, 7.854, 2473.1], [1798311600, 7.853, 7.853, 7.81, 7.829, 4842.56], [1798312500, 7.83, 7.844, 7.829, 7.839, 773.06], [1798313400, 7.839, 7.842, 7.825, 7.828, 544.32], [1798314300, 7.827, 7.844, 7.826, 7.841, 705.7], [1798315200, 7.841, 7.845, 7.824, 7.83, 538.44], [1798316100, 7.828, 7.832, 7.821, 7.826, 531.56], [1798317000, 7.826, 7.842, 7.826, 7.836, 286.55], [1798317900, 7.839, 7.843, 7.834, 7.837, 684], [1798318800, 7.833, 7.833, 7.819, 7.822, 656.12], [1798319700, 7.825, 7.825, 7.769, 7.783, 4224.5], [1798320600, 7.778, 7.779, 7.768, 7.769, 55.99]]},
    ADA: {"sym": "ADA", "src": "Coinbase", "pair": "ADA-USD", "last": 0.12614, "chg24": -2.6, "high24": 0.13117, "low24": 0.12602, "dec": 5, "filled": 0, "name": "Cardano", "status": "Watching", "agents": "", "candles": [[1798263000, 0.12755, 0.12779, 0.1273, 0.12771, 532986.26161128], [1798263900, 0.12769, 0.12804, 0.12766, 0.1279, 337398.07107014], [1798264800, 0.12792, 0.12805, 0.12772, 0.12773, 472555.44568298], [1798265700, 0.12772, 0.12798, 0.12772, 0.12784, 393602.18718628], [1798266600, 0.12784, 0.12785, 0.1275, 0.1278, 382194.4879777], [1798267500, 0.12782, 0.128, 0.1277, 0.12792, 176976.87302194], [1798268400, 0.12794, 0.12807, 0.12769, 0.12778, 422387.2916796], [1798269300, 0.1277, 0.12786, 0.12762, 0.12762, 90993.62575688], [1798270200, 0.12763, 0.12766, 0.12723, 0.12735, 358915.65498191], [1798271100, 0.12741, 0.1279, 0.12731, 0.12755, 542423.24439125], [1798272000, 0.12751, 0.12799, 0.12732, 0.12786, 389689.76745311], [1798272900, 0.12791, 0.12796, 0.12757, 0.12769, 470974.27817041], [1798273800, 0.1277, 0.12775, 0.12743, 0.12769, 522213.3053328], [1798274700, 0.12773, 0.12774, 0.12732, 0.12747, 409437.1062184], [1798275600, 0.12755, 0.12768, 0.12731, 0.12748, 424525.05826291], [1798276500, 0.12745, 0.12746, 0.12704, 0.12708, 441282.6055387], [1798277400, 0.12708, 0.12738, 0.12696, 0.12696, 515121.87867766], [1798278300, 0.12696, 0.12707, 0.12656, 0.12679, 475244.20713071], [1798279200, 0.1268, 0.1268, 0.12629, 0.12659, 596231.45130135], [1798280100, 0.12658, 0.12676, 0.12648, 0.12659, 710838.86382876], [1798281000, 0.12658, 0.12699, 0.12652, 0.12672, 359866.54908612], [1798281900, 0.12679, 0.12756, 0.12679, 0.1274, 552909.15133327], [1798282800, 0.12738, 0.12753, 0.12718, 0.12718, 335405.32839957], [1798283700, 0.1272, 0.12724, 0.12693, 0.127, 402354.37436476], [1798284600, 0.12696, 0.12704, 0.12681, 0.12695, 288522.02025026], [1798285500, 0.12698, 0.12703, 0.12686, 0.12702, 153747.29761894], [1798286400, 0.12695, 0.1272, 0.12682, 0.12682, 310034.77255279], [1798287300, 0.12681, 0.12704, 0.12674, 0.1269, 289899.69125673], [1798288200, 0.12687, 0.12688, 0.12662, 0.1267, 301254.07809611], [1798289100, 0.12669, 0.12684, 0.12664, 0.12672, 195568.36417019], [1798290000, 0.12674, 0.12748, 0.12674, 0.12737, 374322.15432597], [1798290900, 0.1274, 0.12749, 0.12691, 0.12703, 135516.7113848], [1798291800, 0.12699, 0.12721, 0.1269, 0.12697, 331179.06117209], [1798292700, 0.12697, 0.12724, 0.12688, 0.12722, 276042.78101717], [1798293600, 0.12723, 0.12736, 0.1268, 0.12685, 244705.10441219], [1798294500, 0.12677, 0.12688, 0.12664, 0.12671, 267049.15544493], [1798295400, 0.12671, 0.12704, 0.12655, 0.1269, 604080.55603855], [1798296300, 0.12689, 0.12714, 0.12685, 0.12709, 295328.44257309], [1798297200, 0.12711, 0.12744, 0.12711, 0.12733, 316433.50758127], [1798298100, 0.12738, 0.12777, 0.12737, 0.12748, 225233.66890759], [1798299000, 0.12741, 0.12749, 0.12684, 0.12707, 428962.40331452], [1798299900, 0.12703, 0.12726, 0.12696, 0.12723, 197966.52278549], [1798300800, 0.12719, 0.12733, 0.12693, 0.127, 592185.47627226], [1798301700, 0.127, 0.12736, 0.12684, 0.1271, 451959.29316735], [1798302600, 0.12708, 0.12745, 0.12698, 0.12733, 469237.57584491], [1798303500, 0.12728, 0.1273, 0.12707, 0.1271, 432830.44939152], [1798304400, 0.1271, 0.12729, 0.12696, 0.12721, 319493.0163296], [1798305300, 0.12725, 0.12753, 0.12717, 0.12737, 593115.17916848], [1798306200, 0.12738, 0.12748, 0.12685, 0.12699, 302181.88232043], [1798307100, 0.127, 0.12718, 0.12699, 0.12718, 271864.6180189], [1798308000, 0.12719, 0.12782, 0.12715, 0.12734, 799389.27920485], [1798308900, 0.12734, 0.12802, 0.1273, 0.12785, 559941.50185837], [1798309800, 0.12782, 0.12811, 0.12765, 0.12796, 511696.78359684], [1798310700, 0.12793, 0.12798, 0.12772, 0.12788, 530430.7024404], [1798311600, 0.12786, 0.12798, 0.12715, 0.12754, 742961.33755769], [1798312500, 0.12754, 0.12778, 0.12748, 0.12765, 547735.62340378], [1798313400, 0.12766, 0.12779, 0.12747, 0.12755, 306961.93387969], [1798314300, 0.12754, 0.12768, 0.12739, 0.12765, 371902.78091736], [1798315200, 0.12759, 0.12765, 0.12732, 0.12742, 317294.42998996], [1798316100, 0.12747, 0.12752, 0.12721, 0.12746, 198587.61588001], [1798317000, 0.1275, 0.12776, 0.1275, 0.12756, 158831.65105572], [1798317900, 0.12755, 0.12803, 0.12755, 0.12777, 296584.63998357], [1798318800, 0.12776, 0.12776, 0.12746, 0.12761, 352002.4144066], [1798319700, 0.12761, 0.12765, 0.1265, 0.12655, 524017.96053687]]},
    AVAX: {"sym": "AVAX", "src": "Coinbase", "pair": "AVAX-USD", "last": 5.701, "chg24": -3.49, "high24": 5.948, "low24": 5.68, "dec": 3, "filled": 0, "name": "Avalanche", "status": "Watching", "agents": "", "candles": [[1798263000, 5.76, 5.762, 5.75, 5.761, 2529.55539272], [1798263900, 5.761, 5.767, 5.757, 5.762, 624.13097528], [1798264800, 5.761, 5.764, 5.736, 5.736, 4421.47284168], [1798265700, 5.736, 5.746, 5.734, 5.746, 2834.20677986], [1798266600, 5.737, 5.747, 5.731, 5.732, 825.63918513], [1798267500, 5.734, 5.766, 5.733, 5.766, 1640.83086947], [1798268400, 5.766, 5.789, 5.762, 5.777, 2243.846521], [1798269300, 5.778, 5.78, 5.767, 5.768, 3213.02424054], [1798270200, 5.768, 5.771, 5.755, 5.762, 798.12798429], [1798271100, 5.763, 5.776, 5.757, 5.765, 1932.22283939], [1798272000, 5.759, 5.762, 5.742, 5.752, 3680.18634863], [1798272900, 5.752, 5.759, 5.743, 5.756, 2069.2197796], [1798273800, 5.754, 5.759, 5.746, 5.751, 2101.71365718], [1798274700, 5.749, 5.752, 5.74, 5.744, 2876.79608514], [1798275600, 5.747, 5.749, 5.733, 5.735, 1950.13403171], [1798276500, 5.732, 5.732, 5.719, 5.727, 3031.17732136], [1798277400, 5.727, 5.734, 5.709, 5.713, 5890.37453398], [1798278300, 5.712, 5.715, 5.686, 5.693, 7091.18479898], [1798279200, 5.694, 5.701, 5.68, 5.701, 2984.75679029], [1798280100, 5.7, 5.709, 5.694, 5.698, 1028.91212365], [1798281000, 5.699, 5.716, 5.693, 5.697, 2537.13037293], [1798281900, 5.697, 5.74, 5.697, 5.734, 6611.97135738], [1798282800, 5.733, 5.748, 5.73, 5.738, 1925.11542202], [1798283700, 5.738, 5.738, 5.725, 5.727, 1155.29585307], [1798284600, 5.724, 5.728, 5.72, 5.72, 770.82446888], [1798285500, 5.723, 5.729, 5.72, 5.722, 1702.26444384], [1798286400, 5.718, 5.731, 5.715, 5.721, 778.57596323], [1798287300, 5.721, 5.725, 5.717, 5.72, 531.69216619], [1798288200, 5.72, 5.722, 5.715, 5.718, 1522.60046464], [1798289100, 5.714, 5.718, 5.709, 5.712, 1164.90071864], [1798290000, 5.712, 5.739, 5.712, 5.736, 1775.396441], [1798290900, 5.735, 5.741, 5.721, 5.722, 1029.19040082], [1798291800, 5.72, 5.727, 5.708, 5.711, 2401.1751522], [1798292700, 5.711, 5.723, 5.711, 5.722, 3468.53246784], [1798293600, 5.721, 5.73, 5.712, 5.712, 4529.00479689], [1798294500, 5.712, 5.715, 5.709, 5.71, 1838.32084288], [1798295400, 5.709, 5.721, 5.702, 5.714, 3939.99097953], [1798296300, 5.712, 5.733, 5.712, 5.731, 961.01137351], [1798297200, 5.733, 5.739, 5.728, 5.739, 1331.45476098], [1798298100, 5.739, 5.754, 5.736, 5.736, 2645.55059593], [1798299000, 5.737, 5.738, 5.715, 5.72, 1428.31167993], [1798299900, 5.718, 5.724, 5.718, 5.718, 850.88710368], [1798300800, 5.72, 5.723, 5.704, 5.704, 1653.06172244], [1798301700, 5.704, 5.718, 5.695, 5.703, 2048.18421942], [1798302600, 5.702, 5.709, 5.697, 5.704, 1678.62320999], [1798303500, 5.704, 5.708, 5.699, 5.701, 2945.57631658], [1798304400, 5.701, 5.721, 5.701, 5.721, 2664.68948926], [1798305300, 5.721, 5.732, 5.716, 5.731, 1607.38538527], [1798306200, 5.73, 5.735, 5.722, 5.727, 1576.04281671], [1798307100, 5.728, 5.731, 5.725, 5.728, 1749.99704647], [1798308000, 5.732, 5.759, 5.731, 5.745, 8274.39566429], [1798308900, 5.745, 5.762, 5.745, 5.761, 1757.10213419], [1798309800, 5.756, 5.771, 5.754, 5.766, 2749.21273035], [1798310700, 5.763, 5.763, 5.747, 5.757, 1841.86239119], [1798311600, 5.755, 5.755, 5.732, 5.746, 2344.98469], [1798312500, 5.747, 5.754, 5.743, 5.75, 2252.19845788], [1798313400, 5.751, 5.751, 5.744, 5.745, 876.59843326], [1798314300, 5.745, 5.754, 5.742, 5.752, 2452.81525957], [1798315200, 5.751, 5.751, 5.733, 5.733, 2894.38501771], [1798316100, 5.737, 5.737, 5.73, 5.735, 1559.9351138], [1798317000, 5.735, 5.749, 5.735, 5.745, 877.01920618], [1798317900, 5.742, 5.747, 5.739, 5.744, 2152.23844151], [1798318800, 5.745, 5.745, 5.732, 5.74, 1577.15020658], [1798319700, 5.74, 5.743, 5.722, 5.727, 2691.19924683]]},
    SUI: {"sym": "SUI", "src": "Coinbase", "pair": "SUI-USD", "last": 0.5652, "chg24": -3.42, "high24": 0.5913, "low24": 0.5649, "dec": 4, "filled": 0, "name": "Sui", "status": "Watching", "agents": "", "candles": [[1798263000, 0.576, 0.5769, 0.5751, 0.5769, 3254.2], [1798263900, 0.5767, 0.5772, 0.576, 0.5768, 7029.2], [1798264800, 0.577, 0.5775, 0.5759, 0.5761, 18922], [1798265700, 0.5768, 0.5772, 0.5765, 0.5771, 22381.5], [1798266600, 0.5764, 0.5771, 0.5762, 0.5766, 3272.4], [1798267500, 0.5766, 0.5766, 0.576, 0.576, 7405.9], [1798268400, 0.5765, 0.5768, 0.5752, 0.5754, 59717.3], [1798269300, 0.5752, 0.5761, 0.5746, 0.5748, 30306.8], [1798270200, 0.5752, 0.5752, 0.5729, 0.5733, 134650.1], [1798271100, 0.5736, 0.5763, 0.5732, 0.574, 67588.5], [1798272000, 0.574, 0.5753, 0.5729, 0.5747, 12948.1], [1798272900, 0.5748, 0.5761, 0.5736, 0.5755, 63857.2], [1798273800, 0.5753, 0.5761, 0.5752, 0.5758, 32797.5], [1798274700, 0.5756, 0.5767, 0.5751, 0.5754, 31121.3], [1798275600, 0.5754, 0.577, 0.575, 0.577, 19840.9], [1798276500, 0.5764, 0.5776, 0.576, 0.577, 36083.8], [1798277400, 0.577, 0.5785, 0.5764, 0.5771, 62148.2], [1798278300, 0.5769, 0.5771, 0.5746, 0.5757, 29144.2], [1798279200, 0.5752, 0.576, 0.572, 0.5738, 43540.8], [1798280100, 0.5739, 0.5748, 0.5726, 0.573, 16941.8], [1798281000, 0.5727, 0.5744, 0.5703, 0.5713, 58607.3], [1798281900, 0.5716, 0.5751, 0.5713, 0.5744, 79839.6], [1798282800, 0.5743, 0.5757, 0.5738, 0.5739, 19899], [1798283700, 0.5736, 0.5736, 0.572, 0.5728, 5762.8], [1798284600, 0.5725, 0.5726, 0.5719, 0.572, 4387.1], [1798285500, 0.5717, 0.5722, 0.571, 0.5716, 11781.8], [1798286400, 0.5714, 0.5722, 0.5706, 0.5706, 14705.2], [1798287300, 0.5704, 0.5709, 0.5704, 0.5705, 3291.8], [1798288200, 0.57, 0.57, 0.5688, 0.5694, 19513.7], [1798289100, 0.5693, 0.5701, 0.5682, 0.5686, 18543.9], [1798290000, 0.5687, 0.5728, 0.5687, 0.5717, 84827], [1798290900, 0.5715, 0.572, 0.5707, 0.5713, 10045.4], [1798291800, 0.571, 0.5724, 0.57, 0.5705, 9026], [1798292700, 0.5703, 0.5713, 0.57, 0.5711, 16880.9], [1798293600, 0.5712, 0.5727, 0.5708, 0.5709, 31553.3], [1798294500, 0.5709, 0.5709, 0.5694, 0.5694, 6752.1], [1798295400, 0.5696, 0.571, 0.569, 0.5701, 16899.8], [1798296300, 0.5696, 0.5702, 0.569, 0.5701, 20843.9], [1798297200, 0.5703, 0.572, 0.5696, 0.572, 33193], [1798298100, 0.5718, 0.5726, 0.57, 0.5706, 39547.1], [1798299000, 0.5705, 0.5705, 0.5684, 0.5694, 44352], [1798299900, 0.5693, 0.5702, 0.5691, 0.57, 85387.9], [1798300800, 0.5697, 0.5702, 0.5671, 0.5677, 29592.8], [1798301700, 0.5675, 0.5687, 0.5661, 0.5675, 135780.2], [1798302600, 0.5675, 0.5688, 0.5668, 0.5682, 168067.1], [1798303500, 0.5681, 0.5683, 0.5672, 0.5674, 16006.1], [1798304400, 0.5679, 0.5688, 0.5679, 0.5688, 40443.6], [1798305300, 0.5686, 0.5704, 0.5682, 0.5702, 28642.2], [1798306200, 0.5703, 0.5704, 0.5678, 0.5681, 62168.7], [1798307100, 0.5681, 0.5688, 0.5679, 0.5685, 22413.5], [1798308000, 0.5687, 0.5718, 0.5686, 0.5704, 127159.1], [1798308900, 0.5707, 0.5734, 0.5699, 0.5732, 74200.2], [1798309800, 0.5724, 0.5738, 0.5718, 0.5736, 10189.3], [1798310700, 0.5731, 0.5732, 0.5721, 0.5729, 7700.5], [1798311600, 0.5725, 0.5731, 0.5703, 0.5714, 48256], [1798312500, 0.5718, 0.5733, 0.5718, 0.5728, 13505.3], [1798313400, 0.5728, 0.5734, 0.5715, 0.5715, 21966.5], [1798314300, 0.5717, 0.5727, 0.5708, 0.5723, 54378.5], [1798315200, 0.5723, 0.5723, 0.5703, 0.571, 13515.2], [1798316100, 0.5707, 0.5712, 0.5701, 0.571, 2020.5], [1798317000, 0.5712, 0.5727, 0.5712, 0.5714, 12417], [1798317900, 0.5716, 0.5721, 0.5713, 0.5719, 10589.7], [1798318800, 0.5717, 0.5717, 0.5707, 0.5707, 4470.4], [1798319700, 0.5709, 0.5709, 0.5668, 0.5671, 60801.1]]},
    HBAR: {"sym": "HBAR", "src": "Coinbase", "pair": "HBAR-USD", "last": 0.0463, "chg24": -1.91, "high24": 0.04776, "low24": 0.04617, "dec": 5, "filled": 0, "name": "Hedera", "status": "Watching", "agents": "", "candles": [[1798263000, 0.04663, 0.0468, 0.0466, 0.0468, 71612.6], [1798263900, 0.04678, 0.04685, 0.04674, 0.0468, 51329.5], [1798264800, 0.04688, 0.04691, 0.0468, 0.04689, 27599.8], [1798265700, 0.04697, 0.04706, 0.04693, 0.04702, 240830], [1798266600, 0.04705, 0.04705, 0.04694, 0.04697, 49426.6], [1798267500, 0.04692, 0.047, 0.0469, 0.04698, 454569.9], [1798268400, 0.04698, 0.04706, 0.04688, 0.04699, 136066], [1798269300, 0.04694, 0.04698, 0.04694, 0.04694, 66192.4], [1798270200, 0.04689, 0.04694, 0.04683, 0.04686, 168126.1], [1798271100, 0.04685, 0.04699, 0.04682, 0.04687, 160428.9], [1798272000, 0.04686, 0.04692, 0.04676, 0.04687, 105874.5], [1798272900, 0.04685, 0.04688, 0.04661, 0.04667, 261515.8], [1798273800, 0.04663, 0.04665, 0.04653, 0.04659, 138267.5], [1798274700, 0.04659, 0.04659, 0.04649, 0.04649, 51031.6], [1798275600, 0.04652, 0.04663, 0.04648, 0.04662, 107875.6], [1798276500, 0.04656, 0.0466, 0.04651, 0.04655, 78709.1], [1798277400, 0.04658, 0.04665, 0.04644, 0.04646, 95187.2], [1798278300, 0.04645, 0.04648, 0.04636, 0.0464, 20845.5], [1798279200, 0.0464, 0.04643, 0.04617, 0.04622, 111962.5], [1798280100, 0.04639, 0.04639, 0.04625, 0.04629, 79022], [1798281000, 0.04631, 0.04644, 0.04627, 0.0463, 30369.2], [1798281900, 0.04633, 0.04668, 0.04632, 0.0466, 165543.3], [1798282800, 0.04658, 0.04668, 0.04657, 0.04662, 99150.7], [1798283700, 0.04662, 0.04662, 0.04647, 0.04647, 108478.3], [1798284600, 0.04647, 0.04649, 0.04638, 0.04644, 53030.6], [1798285500, 0.04645, 0.04647, 0.04639, 0.0464, 206745.4], [1798286400, 0.04637, 0.04655, 0.04634, 0.04648, 330217.8], [1798287300, 0.04644, 0.04653, 0.04644, 0.04649, 184506.7], [1798288200, 0.04649, 0.04649, 0.04636, 0.04639, 97663], [1798289100, 0.04639, 0.04645, 0.04636, 0.04637, 33245.6], [1798290000, 0.04639, 0.04672, 0.0463, 0.0467, 140720.6], [1798290900, 0.04673, 0.04673, 0.04658, 0.04666, 133279], [1798291800, 0.04666, 0.04672, 0.04655, 0.04659, 41539], [1798292700, 0.04662, 0.04672, 0.0466, 0.04672, 108111.6], [1798293600, 0.04672, 0.04692, 0.04672, 0.04687, 959829.4], [1798294500, 0.04682, 0.04686, 0.04675, 0.04676, 90376], [1798295400, 0.04679, 0.04695, 0.04679, 0.04686, 76326.4], [1798296300, 0.04686, 0.04697, 0.04679, 0.04695, 111915.1], [1798297200, 0.04702, 0.04707, 0.04691, 0.04694, 1143466.2], [1798298100, 0.04695, 0.04706, 0.04686, 0.04692, 182536.2], [1798299000, 0.04692, 0.04699, 0.04687, 0.04695, 111418.8], [1798299900, 0.0469, 0.04698, 0.04686, 0.04686, 148714.9], [1798300800, 0.04685, 0.04695, 0.04659, 0.04667, 245849.6], [1798301700, 0.04667, 0.04669, 0.04648, 0.04663, 397567.5], [1798302600, 0.04663, 0.04671, 0.04657, 0.04663, 192998.5], [1798303500, 0.04663, 0.04663, 0.04646, 0.0465, 175129.7], [1798304400, 0.04646, 0.04652, 0.0464, 0.04647, 175282.3], [1798305300, 0.04648, 0.04652, 0.04642, 0.0465, 540571.5], [1798306200, 0.04652, 0.04652, 0.04637, 0.04642, 95882.3], [1798307100, 0.04644, 0.04648, 0.04642, 0.04642, 74770.7], [1798308000, 0.04645, 0.04662, 0.04644, 0.04654, 616177.6], [1798308900, 0.04654, 0.04683, 0.04654, 0.04682, 402161.4], [1798309800, 0.0468, 0.04688, 0.04672, 0.04686, 413075.1], [1798310700, 0.04684, 0.04684, 0.04671, 0.0468, 423000.7], [1798311600, 0.04678, 0.04679, 0.04652, 0.04663, 182182.5], [1798312500, 0.04665, 0.04677, 0.04659, 0.04671, 114973.4], [1798313400, 0.04675, 0.04678, 0.04668, 0.04671, 202020.7], [1798314300, 0.04672, 0.04681, 0.04667, 0.04675, 255716.8], [1798315200, 0.04676, 0.04677, 0.0467, 0.04672, 209745.5], [1798316100, 0.04672, 0.04672, 0.0465, 0.04658, 212068.3], [1798317000, 0.04659, 0.04666, 0.04658, 0.04659, 185608.8], [1798317900, 0.04659, 0.04663, 0.04657, 0.04657, 33770.2], [1798318800, 0.04658, 0.04668, 0.04654, 0.04668, 199587.2], [1798319700, 0.04667, 0.04669, 0.04629, 0.04629, 112789.9]]},
    DOGE: {"sym": "DOGE", "src": "Coinbase", "pair": "DOGE-USD", "last": 0.04882, "chg24": -2.44, "high24": 0.05056, "low24": 0.04872, "dec": 5, "filled": 0, "name": "Dogecoin", "status": "Watching", "agents": "", "candles": [[1798263000, 0.04919, 0.0492, 0.04912, 0.0492, 178530.7], [1798263900, 0.04923, 0.04928, 0.04919, 0.04926, 333466.9], [1798264800, 0.04926, 0.04929, 0.04916, 0.04921, 115868.9], [1798265700, 0.04925, 0.04927, 0.04916, 0.04919, 370578.2], [1798266600, 0.04914, 0.04921, 0.04913, 0.04915, 148913.5], [1798267500, 0.04915, 0.04918, 0.04912, 0.04916, 47940.1], [1798268400, 0.04919, 0.04927, 0.04908, 0.04925, 1560096.2], [1798269300, 0.04923, 0.04932, 0.04921, 0.04924, 118080.8], [1798270200, 0.04922, 0.04926, 0.04912, 0.04919, 305012.3], [1798271100, 0.04919, 0.04933, 0.04917, 0.04928, 190513.7], [1798272000, 0.04928, 0.04936, 0.04925, 0.04933, 701147.6], [1798272900, 0.0493, 0.04933, 0.04917, 0.04921, 576597.2], [1798273800, 0.0492, 0.04925, 0.04917, 0.04923, 126464.9], [1798274700, 0.04925, 0.0493, 0.0492, 0.04925, 107859], [1798275600, 0.04928, 0.04931, 0.0492, 0.04931, 77538.7], [1798276500, 0.04925, 0.04926, 0.04921, 0.04921, 91473.9], [1798277400, 0.04921, 0.0493, 0.04912, 0.04912, 68858.7], [1798278300, 0.04912, 0.04914, 0.04893, 0.04893, 1266568.3], [1798279200, 0.04896, 0.04904, 0.04887, 0.04904, 87373.9], [1798280100, 0.04903, 0.04906, 0.04897, 0.04903, 196518.5], [1798281000, 0.04902, 0.04915, 0.049, 0.04912, 1185873], [1798281900, 0.04913, 0.04942, 0.04913, 0.0494, 494302.1], [1798282800, 0.04935, 0.04944, 0.04933, 0.04936, 349948.8], [1798283700, 0.04936, 0.04936, 0.04918, 0.04918, 42536.1], [1798284600, 0.04923, 0.04923, 0.04917, 0.04918, 55716.9], [1798285500, 0.0492, 0.04923, 0.04917, 0.04917, 10259.4], [1798286400, 0.04917, 0.04925, 0.04914, 0.04915, 46076.1], [1798287300, 0.04912, 0.04917, 0.04911, 0.04916, 7725.1], [1798288200, 0.04914, 0.04914, 0.04907, 0.0491, 819111.4], [1798289100, 0.0491, 0.04913, 0.04905, 0.04909, 897023.8], [1798290000, 0.04907, 0.04932, 0.04907, 0.04929, 153636.8], [1798290900, 0.04927, 0.0493, 0.04915, 0.04918, 33588.5], [1798291800, 0.04923, 0.04926, 0.04913, 0.04913, 7117.7], [1798292700, 0.0492, 0.04931, 0.04917, 0.04925, 291470], [1798293600, 0.04929, 0.04934, 0.04923, 0.04925, 153423.1], [1798294500, 0.04929, 0.04929, 0.0492, 0.04924, 51128.5], [1798295400, 0.04925, 0.04931, 0.04919, 0.04925, 11920.5], [1798296300, 0.04924, 0.04929, 0.04922, 0.04927, 28302.4], [1798297200, 0.04929, 0.04936, 0.04924, 0.04936, 210896.1], [1798298100, 0.04935, 0.04951, 0.04934, 0.04943, 35155.7], [1798299000, 0.04943, 0.04943, 0.04923, 0.04926, 50783.3], [1798299900, 0.04926, 0.04931, 0.04924, 0.04931, 93276.6], [1798300800, 0.04927, 0.04929, 0.04919, 0.04923, 115595.2], [1798301700, 0.04922, 0.04936, 0.04915, 0.04926, 397611.8], [1798302600, 0.04926, 0.04935, 0.04923, 0.04935, 176808.8], [1798303500, 0.04934, 0.04934, 0.04922, 0.04925, 221151.5], [1798304400, 0.04925, 0.0493, 0.04921, 0.04929, 88769.2], [1798305300, 0.04927, 0.04928, 0.0492, 0.04924, 122296.5], [1798306200, 0.04922, 0.04922, 0.04904, 0.04913, 1325717.1], [1798307100, 0.04911, 0.04914, 0.04907, 0.0491, 140039.6], [1798308000, 0.04913, 0.04937, 0.0491, 0.04927, 500645.4], [1798308900, 0.04923, 0.04935, 0.04923, 0.0493, 257022.3], [1798309800, 0.0493, 0.04938, 0.04925, 0.04936, 43825.5], [1798310700, 0.04935, 0.04935, 0.04929, 0.0493, 126233.1], [1798311600, 0.0493, 0.0493, 0.04905, 0.04913, 30885.8], [1798312500, 0.04914, 0.04924, 0.04914, 0.04919, 7246.1], [1798313400, 0.04921, 0.04921, 0.04911, 0.04914, 90655.6], [1798314300, 0.04912, 0.04918, 0.04911, 0.04918, 22108.4], [1798315200, 0.04916, 0.04919, 0.04905, 0.04911, 142703.6], [1798316100, 0.04909, 0.04911, 0.04906, 0.04911, 32913.6], [1798317000, 0.0491, 0.04921, 0.04909, 0.04914, 124130.5], [1798317900, 0.04917, 0.04921, 0.04915, 0.0492, 333524.9], [1798318800, 0.04917, 0.04919, 0.04914, 0.04916, 777882.4], [1798319700, 0.04916, 0.04918, 0.0489, 0.0489, 388191.3]]},
    PEPE: {"sym": "PEPE", "src": "Coinbase", "pair": "PEPE-USD", "last": 3.84e-06, "chg24": -2.29, "high24": 3.98e-06, "low24": 3.83e-06, "dec": 8, "filled": 0, "name": "Pepe", "status": "Watching", "agents": "", "candles": [[1798263000, 3.89e-06, 3.9e-06, 3.89e-06, 3.89e-06, 3161394130], [1798263900, 3.89e-06, 3.89e-06, 3.89e-06, 3.89e-06, 3530595], [1798264800, 3.89e-06, 3.89e-06, 3.89e-06, 3.89e-06, 2717749612], [1798265700, 3.89e-06, 3.9e-06, 3.89e-06, 3.89e-06, 1310547565], [1798266600, 3.89e-06, 3.89e-06, 3.88e-06, 3.89e-06, 176959282], [1798267500, 3.88e-06, 3.89e-06, 3.88e-06, 3.89e-06, 781308868], [1798268400, 3.89e-06, 3.89e-06, 3.88e-06, 3.89e-06, 2448065057], [1798269300, 3.89e-06, 3.89e-06, 3.89e-06, 3.89e-06, 3926877424], [1798270200, 3.89e-06, 3.9e-06, 3.89e-06, 3.89e-06, 233433686], [1798271100, 3.89e-06, 3.9e-06, 3.89e-06, 3.9e-06, 2931622931], [1798272000, 3.9e-06, 3.91e-06, 3.9e-06, 3.91e-06, 2241953409], [1798272900, 3.9e-06, 3.91e-06, 3.89e-06, 3.9e-06, 3984399959], [1798273800, 3.9e-06, 3.9e-06, 3.89e-06, 3.89e-06, 250362804], [1798274700, 3.89e-06, 3.89e-06, 3.89e-06, 3.89e-06, 1153401], [1798275600, 3.9e-06, 3.9e-06, 3.89e-06, 3.89e-06, 106515148], [1798276500, 3.89e-06, 3.89e-06, 3.89e-06, 3.89e-06, 1294618012], [1798277400, 3.89e-06, 3.89e-06, 3.88e-06, 3.89e-06, 1038823450], [1798278300, 3.89e-06, 3.9e-06, 3.88e-06, 3.89e-06, 1700211694], [1798279200, 3.89e-06, 3.89e-06, 3.86e-06, 3.87e-06, 12708348482], [1798280100, 3.86e-06, 3.87e-06, 3.86e-06, 3.87e-06, 50947387], [1798281000, 3.88e-06, 3.89e-06, 3.88e-06, 3.88e-06, 38860765], [1798281900, 3.89e-06, 3.91e-06, 3.88e-06, 3.91e-06, 5537525289], [1798282800, 3.91e-06, 3.91e-06, 3.9e-06, 3.9e-06, 2020209596], [1798283700, 3.89e-06, 3.89e-06, 3.89e-06, 3.89e-06, 225964209], [1798284600, 3.88e-06, 3.88e-06, 3.88e-06, 3.88e-06, 319093746], [1798285500, 3.88e-06, 3.89e-06, 3.88e-06, 3.88e-06, 69825052], [1798286400, 3.88e-06, 3.89e-06, 3.88e-06, 3.88e-06, 1910119539], [1798287300, 3.88e-06, 3.89e-06, 3.87e-06, 3.87e-06, 1197966875], [1798288200, 3.87e-06, 3.88e-06, 3.87e-06, 3.88e-06, 1229441567], [1798289100, 3.87e-06, 3.87e-06, 3.87e-06, 3.87e-06, 2570840], [1798290000, 3.88e-06, 3.89e-06, 3.88e-06, 3.88e-06, 2715128154], [1798290900, 3.89e-06, 3.89e-06, 3.88e-06, 3.88e-06, 424863381], [1798291800, 3.88e-06, 3.89e-06, 3.87e-06, 3.87e-06, 1850595454], [1798292700, 3.88e-06, 3.9e-06, 3.88e-06, 3.9e-06, 1281129076], [1798293600, 3.9e-06, 3.9e-06, 3.89e-06, 3.89e-06, 3128388432], [1798294500, 3.9e-06, 3.91e-06, 3.89e-06, 3.89e-06, 5094303455], [1798295400, 3.9e-06, 3.91e-06, 3.9e-06, 3.9e-06, 3382051690], [1798296300, 3.91e-06, 3.91e-06, 3.89e-06, 3.9e-06, 1397450011], [1798297200, 3.9e-06, 3.9e-06, 3.9e-06, 3.9e-06, 20369250], [1798298100, 3.9e-06, 3.9e-06, 3.89e-06, 3.89e-06, 2456627905], [1798299000, 3.89e-06, 3.9e-06, 3.89e-06, 3.89e-06, 1506384062], [1798299900, 3.88e-06, 3.89e-06, 3.87e-06, 3.87e-06, 14296072573], [1798300800, 3.88e-06, 3.88e-06, 3.88e-06, 3.88e-06, 13419618], [1798301700, 3.88e-06, 3.89e-06, 3.88e-06, 3.89e-06, 4101561792], [1798302600, 3.88e-06, 3.89e-06, 3.88e-06, 3.89e-06, 3173826], [1798303500, 3.88e-06, 3.88e-06, 3.87e-06, 3.88e-06, 2279988271], [1798304400, 3.88e-06, 3.88e-06, 3.87e-06, 3.87e-06, 2660550666], [1798305300, 3.88e-06, 3.88e-06, 3.87e-06, 3.88e-06, 1654964413], [1798306200, 3.88e-06, 3.88e-06, 3.87e-06, 3.88e-06, 3265854798], [1798307100, 3.87e-06, 3.88e-06, 3.87e-06, 3.88e-06, 812830541], [1798308000, 3.87e-06, 3.89e-06, 3.87e-06, 3.89e-06, 150977305], [1798308900, 3.89e-06, 3.89e-06, 3.89e-06, 3.89e-06, 1045199528], [1798309800, 3.89e-06, 3.89e-06, 3.88e-06, 3.88e-06, 120959560], [1798310700, 3.89e-06, 3.89e-06, 3.89e-06, 3.89e-06, 2233630217], [1798311600, 3.89e-06, 3.89e-06, 3.87e-06, 3.89e-06, 3080374915], [1798312500, 3.89e-06, 3.89e-06, 3.88e-06, 3.88e-06, 2819509816], [1798313400, 3.87e-06, 3.88e-06, 3.86e-06, 3.87e-06, 7010907323], [1798314300, 3.87e-06, 3.88e-06, 3.87e-06, 3.87e-06, 857904544], [1798315200, 3.87e-06, 3.88e-06, 3.86e-06, 3.86e-06, 2971497172], [1798316100, 3.86e-06, 3.86e-06, 3.86e-06, 3.86e-06, 374164], [1798317000, 3.87e-06, 3.88e-06, 3.87e-06, 3.87e-06, 3770592997], [1798317900, 3.87e-06, 3.88e-06, 3.86e-06, 3.87e-06, 1115422965], [1798318800, 3.87e-06, 3.87e-06, 3.86e-06, 3.87e-06, 1125967440], [1798319700, 3.88e-06, 3.88e-06, 3.85e-06, 3.85e-06, 6942694867]]},
  },
  ot = [
    "BTC",
    "SOL",
    "ETH",
    "LINK",
    "ADA",
    "AVAX",
    "SUI",
    "HBAR",
    "DOGE",
    "PEPE",
    "BONK",
    "WIF",
    "POPCAT",
    "MEW",
    "USELESS",
  ],
  __bullpenExpose = (globalThis.__bullpenCoins = { ot: ot, meta: _e }),
  u5 = Object.fromEntries(ot.map((l) => [l, _e[l].last])),
  d5 = 46805.8,
  c5 = 60.27,
  x1 = "#39ff88",
  v1 = "#ff3b7f";
function Nn(l, a) {
  return l === "red" ? "red" : l === "green" || a >= 0 ? "green" : "red";
}
function f5(l, a) {
  return a || l < 0 ? "red" : "green";
}
function p5(l, a) {
  return "● " + (l === "red" ? "RED " : "GREEN ") + xe(a, 2);
}
function h5() {
  const l = (g0.btcEntry - Ee.last) * g0.btcQty,
    a = (g0.solEntry - be.last) * g0.solQty,
    d = $.btcUnreal + l + a,
    m =
      $.btcMark <= $.btcStop ||
      Ee.last >= g0.btcStop ||
      be.last >= g0.solStop ||
      Ra().breach;
  return { pnl: d, risk: m };
}
function m5() {
  var g;
  const l = ot.filter((h) => h !== "BTC" && h !== "SOL" && h !== "ETH");
  let a = 0,
    d = 0,
    m = !1;
  for (const h of l) {
    const c = u5[h],
      S = (g = _e[h]) == null ? void 0 : g.last;
    if (!c || !S) continue;
    const b = (S - c) / c;
    ((a += b), d++, _e[h].status === "Risk Flag" && b <= -0.05 && (m = !0));
  }
  return { pnl: (d ? a / d : 0) * 1e3, risk: m };
}
function g5() {
  let l = $0.net;
  for (const a of T1) {
    const d = a[2],
      m = a[3] === "SHORT" ? -1 : 1,
      p = d === "SOL" ? c5 : d5,
      g = d === "SOL" ? be.last : Ee.last;
    p > 0 && g > 0 && (l += m * 1e3 * ((g - p) / p));
  }
  return l;
}
function Ra() {
  const l = Ce.activeEquity,
    a = y1 / (1 - Ce.totalDdPeak / 100),
    d = Math.max(a, l),
    m = d > 0 ? ((d - l) / d) * 100 : 0,
    p = Math.max(Ce.dailyDd, l < y1 ? ((y1 - l) / y1) * 100 : 0),
    g = p >= 3 || m >= 10,
    h = !g && (p >= 2 || m >= 8);
  return { breach: g, near: h };
}
function b1(l) {
  var g;
  const a = (g = ue == null ? void 0 : ue.pods) == null ? void 0 : g[l];
  if (a) {
    const h = Number(a.pnl) || 0,
      c = Nn(a.status, h);
    return {
      tone: c,
      color: c === "green" ? x1 : v1,
      pill: "● " + c.toUpperCase() + " " + xe(h, 2),
      pnl: h,
    };
  }
  if (l === "riskqa") {
    const c = Ra().breach ? "red" : "green";
    return {
      tone: c,
      color: c === "green" ? x1 : v1,
      pill: c === "green" ? "● GREEN HEALTHY" : "● RED RISK",
      pnl: 0,
    };
  }
  let d = 0,
    m = !1;
  if (l === "core" || l === "exec") {
    const h = h5();
    ((d = h.pnl), (m = h.risk));
  } else if (l === "strategy") d = g5();
  else if (l === "listings") {
    const h = m5();
    ((d = h.pnl), (m = h.risk));
  }
  const p = f5(d, m);
  return { tone: p, color: p === "green" ? x1 : v1, pill: p5(p, d), pnl: d };
}
function J0(l, a) {
  return (
    "$" +
    a.toLocaleString("en-US", {
      minimumFractionDigits: l.dec,
      maximumFractionDigits: l.dec,
    })
  );
}
function Xt(l) {
  return l > 0 ? "#39ff88" : l < 0 ? "#ff4d6d" : "#8b95c9";
}
function Rn(l) {
  return l > 0 ? "▲ " : l < 0 ? "▼ " : "■ ";
}
function y5({ seq: l }) {
  const [a, d] = se.useState(!1),
    m = c0["BTC/USD"],
    p = c0["SOL/USD"],
    g = [
      {
        label: "BTC-USD",
        value: D(m.last, 2) + " " + je(m.change24) + " 24h",
        color: $e(m.change24),
      },
      {
        label: "SOL-USD",
        value: D(p.last, 2) + " " + je(p.change24) + " 24h",
        color: $e(p.change24),
      },
      ...ot
        .filter((c) => c !== "BTC" && c !== "SOL")
        .map((c) => {
          const S = _e[c];
          return {
            label: c + "-USD",
            value: J0(S, S.last) + " " + Rn(S.chg24) + je(S.chg24) + " 24h",
            color: Xt(S.chg24),
          };
        }),
      {
        label: "OPEN PAPER POSITIONS",
        value:
          1 +
          T1.length +
          2 +
          " · 1 SPOT BTC LONG " +
          xe($.btcUnreal, 2) +
          " · " +
          T1.length +
          " LAB · 2 SLEEVES",
        color: f.green,
      },
      { label: "SPOT v2-wave3", value: D($.equity, 2), color: f.green },
      {
        label: "WAVE 3 PROMOTE (4)",
        value: "S50 +$117.14 · S44 +$46.04 · S33 +$43.46 · S49 +$7.34",
        color: f.green,
      },
      {
        label: "LEVERAGE BENCH",
        value:
          "1x +$348.55 (4.35% DD PASS) · 2x +$578.91 (8.76%) · 3x 14.95% FAIL",
        color: f.amber,
      },
      {
        label: "WAVE 3 FEES",
        value: "$4,024 → $981.88 (-76%) · TRADES -78%",
        color: f.cyan,
      },
      {
        label: "CB INTRO FUTURES",
        value: "0.095% maker / 0.10% taker",
        color: f.orange,
      },
      {
        label: "CB INTRO SPOT",
        value: "0.50% maker / 0.90% taker",
        color: f.orange,
      },
      {
        label: "RISK",
        value: "OK · DAY DD 0.00% · LIQ 25%/30%",
        color: f.green,
      },
      { label: "MODE", value: "PAPER ONLY · NO LIVE ORDERS", color: f.cyan },
    ],
    h = (c) =>
      g.map((S, b) =>
        i.jsxs(
          "span",
          {
            className: "td-ticker-item",
            children: [
              i.jsx("span", { style: { color: f.dim }, children: S.label }),
              i.jsx("span", {
                style: { color: S.color, fontWeight: 700 },
                children: S.value,
              }),
              i.jsx("span", { style: { color: f.magenta }, children: "◆" }),
            ],
          },
          c + b,
        ),
      );
  return i.jsx("div", {
    className: "td-ticker" + (a ? " td-ticker-hold" : ""),
    "aria-label": "Live ticker",
    onPointerDown: () => d(!0),
    onPointerUp: () => d(!1),
    onPointerCancel: () => d(!1),
    onPointerLeave: () => d(!1),
    children: i.jsxs("div", {
      className: "td-ticker-track",
      children: [h("a"), h("b")],
    }),
  });
}
function ma({ label: l }) {
  return i.jsxs("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 7,
      fontSize: 11,
      letterSpacing: 1.5,
      color: f.green,
      border: "1px solid " + f.green,
      borderRadius: 999,
      padding: "3px 10px",
      textTransform: "uppercase",
    },
    children: [i.jsx("span", { className: "td-dot" }), l],
  });
}
function S5() {
  return i.jsxs("span", {
    className: "td-eq",
    "aria-hidden": "true",
    children: [
      i.jsx("i", { style: { animationDelay: "0s" } }),
      i.jsx("i", { style: { animationDelay: "0.2s" } }),
      i.jsx("i", { style: { animationDelay: "0.4s" } }),
      i.jsx("i", { style: { animationDelay: "0.1s" } }),
    ],
  });
}
function x5({ coin: l }) {
  const a = se.useRef(null),
    d = se.useRef(null),
    m = se.useRef(l);
  m.current = l;
  const p = 720,
    g = 370;
  return (
    se.useEffect(() => {
      const h = a.current;
      if (!h) return;
      const c = h.getContext("2d");
      if (!c) return;
      let S = 0;
      const b = performance.now(),
        E = () => {
          const P = h.getBoundingClientRect(),
            R = Math.min(window.devicePixelRatio || 1, 2);
          ((h.width = Math.max(1, Math.round(P.width * R))),
            (h.height = Math.max(1, Math.round(P.width * (g / p) * R))));
        };
      (E(), window.addEventListener("resize", E));
      const N = (P) => {
        const R = (P - b) / 1e3,
          U = _e[m.current] ?? _e.BTC,
          j = U.candles;
        if (!j.length) {
          S = requestAnimationFrame(N);
          return;
        }
        const F = {
            decimals: U.dec >= 2 ? U.dec : 0,
            last: U.last || j[j.length - 1][4],
          },
          le = h.getBoundingClientRect(),
          z = Math.min(window.devicePixelRatio || 1, 2);
        h.width !== Math.max(1, Math.round(le.width * z)) && E();
        const ae = h.width / p;
        (c.setTransform(ae, 0, 0, ae, 0, 0),
          (c.fillStyle = "#060818"),
          c.fillRect(0, 0, p, g));
        const M = 10,
          pe = 84,
          he = 16,
          Pe = 272,
          me = 286,
          Ne = 332,
          Me = Math.max(...j.map((X) => X[2])),
          Ie = Math.min(...j.map((X) => X[3])),
          K = (Me - Ie) * 0.08,
          q = Me + K,
          ne = Ie - K,
          ve = p - M - pe,
          ye = ve / j.length,
          de = Math.max(2, ye * 0.62),
          W = (X) => he + ((q - X) / (q - ne)) * (Pe - he),
          Y = Math.max(...j.map((X) => X[5]));
        ((c.font = "11px " + V), (c.textBaseline = "middle"));
        for (let X = 0; X <= 4; X++) {
          const re = ne + ((q - ne) * X) / 4;
          ((c.strokeStyle = "rgba(34,240,255,0.08)"),
            c.beginPath(),
            c.moveTo(M, W(re)),
            c.lineTo(p - pe, W(re)),
            c.stroke(),
            (c.fillStyle = f.dim),
            (c.textAlign = "left"),
            c.fillText(J0(U, re), p - pe + 8, W(re)));
        }
        const G = Math.ceil(Math.min(1, R / 1.8) * j.length);
        (j.forEach((X, re) => {
          if (re >= G) return;
          const ke = M + ye * re + ye / 2,
            Be = X[4] >= X[1] ? f.green : f.red;
          ((c.strokeStyle = Be),
            (c.lineWidth = 1),
            c.beginPath(),
            c.moveTo(ke, W(X[2])),
            c.lineTo(ke, W(X[3])),
            c.stroke(),
            (c.fillStyle = Be));
          const s0 = W(Math.max(X[1], X[4]));
          (c.fillRect(
            ke - de / 2,
            s0,
            de,
            Math.max(1, W(Math.min(X[1], X[4])) - s0),
          ),
            (c.globalAlpha = 0.4));
          const a0 = (X[5] / Y) * (Ne - me);
          (c.fillRect(ke - de / 2, Ne - a0, de, a0), (c.globalAlpha = 1));
        }),
          (c.textAlign = "left"),
          (c.fillStyle = f.dim),
          (c.font = "11px " + V),
          c.fillText(
            U.sym + "/USD · 15m · " + U.src + " · 64 candles",
            M + 4,
            he - 6,
          ));
        const w = W(F.last),
          L = M + ye * (j.length - 1) + ye / 2;
        (c.setLineDash([2, 3]),
          (c.strokeStyle = f.cyan),
          c.beginPath(),
          c.moveTo(M, w),
          c.lineTo(p - pe, w),
          c.stroke(),
          c.setLineDash([]));
        for (let X = 0; X < 2; X++) {
          const re = (R * 0.9 + X * 0.5) % 1;
          ((c.strokeStyle =
            "rgba(34,240,255," + (0.8 * (1 - re)).toFixed(3) + ")"),
            (c.lineWidth = 2),
            c.beginPath(),
            c.arc(L, w, 4 + re * 16, 0, Math.PI * 2),
            c.stroke());
        }
        (c.save(),
          (c.shadowColor = f.cyan),
          (c.shadowBlur = 14),
          (c.fillStyle = "#ffffff"),
          c.beginPath(),
          c.arc(L, w, 4, 0, Math.PI * 2),
          c.fill(),
          c.restore(),
          (c.fillStyle = f.cyan),
          c.fillRect(p - pe + 4, w - 10, pe - 8, 20),
          (c.fillStyle = "#05060f"),
          (c.font = "bold 11.5px " + V),
          c.fillText(J0(U, F.last), p - pe + 8, w + 1));
        const ie = M + ((R * 85) % ve);
        ((c.strokeStyle = "rgba(255,61,240,0.3)"),
          (c.lineWidth = 1),
          c.beginPath(),
          c.moveTo(ie, he),
          c.lineTo(ie, Ne),
          c.stroke());
        const Z = d.current;
        if (Z !== null) {
          const X = Math.max(
              0,
              Math.min(j.length - 1, Math.floor((Z - M) / ye)),
            ),
            re = j[X],
            ke = M + ye * X + ye / 2;
          ((c.strokeStyle = "rgba(255,255,255,0.6)"),
            c.setLineDash([3, 3]),
            c.beginPath(),
            c.moveTo(ke, he),
            c.lineTo(ke, Ne),
            c.stroke(),
            c.beginPath(),
            c.moveTo(M, W(re[4])),
            c.lineTo(p - pe, W(re[4])),
            c.stroke(),
            c.setLineDash([]));
          const Be =
            oa(re[0]) +
            "  O " +
            J0(U, re[1]) +
            "  H " +
            J0(U, re[2]) +
            "  L " +
            J0(U, re[3]) +
            "  C " +
            J0(U, re[4]);
          c.font = "11.5px " + V;
          const s0 = c.measureText(Be).width + 12,
            a0 = Math.min(p - pe - s0, Math.max(M, ke - s0 / 2));
          ((c.fillStyle = "rgba(5,6,15,0.92)"),
            c.fillRect(a0, he + 2, s0, 20),
            (c.strokeStyle = f.cyan),
            c.strokeRect(a0 + 0.5, he + 2.5, s0 - 1, 19),
            (c.fillStyle = f.text),
            (c.textAlign = "left"),
            c.fillText(Be, a0 + 6, he + 13));
        }
        ((c.strokeStyle = f.line),
          c.beginPath(),
          c.moveTo(M, Ne),
          c.lineTo(p - pe, Ne),
          c.stroke(),
          (c.fillStyle = f.dim),
          (c.font = "11px " + V));
        const we = Math.max(0, j.length - 1);
        ([0, Math.round(we / 3), Math.round((2 * we) / 3), we]
          .filter((X, re, ke) => ke.indexOf(X) === re)
          .forEach((X, re, ke) => {
            if (!j[X]) return;
            const Be = M + ye * X + ye / 2;
            ((c.textAlign =
              re === 0 ? "left" : re === ke.length - 1 ? "right" : "center"),
              c.fillText(oa(j[X][0]) + " PST", Be, Ne + 18));
          }),
          (S = requestAnimationFrame(N)));
      };
      return (
        (S = requestAnimationFrame(N)),
        () => {
          (cancelAnimationFrame(S), window.removeEventListener("resize", E));
        }
      );
    }, []),
    i.jsx("canvas", {
      ref: a,
      role: "img",
      "aria-label": l + "/USD 15-minute candles",
      style: {
        display: "block",
        width: "100%",
        aspectRatio: String(p) + " / " + String(g),
        borderRadius: 8,
        border: "1px solid " + f.line,
        touchAction: "pan-y",
      },
      onPointerMove: (h) => {
        const c = h.currentTarget.getBoundingClientRect();
        d.current = ((h.clientX - c.left) / c.width) * p;
      },
      onPointerLeave: () => {
        d.current = null;
      },
    })
  );
}
function v5() {
  return i.jsxs("div", {
    className: "td-panel",
    style: { marginTop: 16 },
    children: [
      i.jsx("h2", {
        className: "td-h",
        children:
          "1x vs 2x vs 3x Leverage Benchmark · 4-Sleeve Portfolio ($4,000 Paper)",
      }),
      i.jsx("p", {
        style: { color: f.dim, fontSize: 12.5, margin: "0 0 12px" },
        children:
          "Coinbase Advanced Intro futures fees (0.095% maker / 0.10% taker) + hourly funding + 25% BTC / 30% SOL liquidation buffer gate (10% DD cap).",
      }),
      i.jsx("div", {
        className: "td-scroll",
        children: i.jsxs("table", {
          className: "td-table",
          children: [
            i.jsx("thead", {
              children: i.jsxs("tr", {
                children: [
                  i.jsx("th", { children: "Tier" }),
                  i.jsx("th", { className: "td-num", children: "Capital" }),
                  i.jsx("th", { className: "td-num", children: "Net P&L" }),
                  i.jsx("th", { className: "td-num", children: "Return" }),
                  i.jsx("th", { className: "td-num", children: "Max DD" }),
                  i.jsx("th", { children: "Liq Buffer" }),
                  i.jsx("th", { children: "Verdict" }),
                ],
              }),
            }),
            i.jsx("tbody", {
              children: H9.map((l) =>
                i.jsxs(
                  "tr",
                  {
                    children: [
                      i.jsx("td", {
                        style: { color: f.cyan, fontWeight: 700 },
                        children: l.tier,
                      }),
                      i.jsx("td", {
                        className: "td-num",
                        children: D(l.capital, 0),
                      }),
                      i.jsx("td", {
                        className: "td-num",
                        style: { color: $e(l.net), fontWeight: 700 },
                        children: xe(l.net, 2),
                      }),
                      i.jsx("td", {
                        className: "td-num",
                        style: { color: $e(l.ret) },
                        children: je(l.ret),
                      }),
                      i.jsxs("td", {
                        className: "td-num",
                        style: {
                          color:
                            l.dd > 10 ? f.red : l.dd > 8 ? f.amber : f.green,
                          fontWeight: 700,
                        },
                        children: [l.dd.toFixed(2), "%"],
                      }),
                      i.jsx("td", {
                        style: {
                          color: l.liqOk ? f.green : f.red,
                          fontWeight: 700,
                        },
                        children: l.liqOk ? "PASS" : "FAIL",
                      }),
                      i.jsx("td", {
                        style: {
                          color:
                            !l.ddOk || !l.liqOk
                              ? f.red
                              : l.tier === "2x"
                                ? f.amber
                                : f.green,
                          fontWeight: 700,
                        },
                        children: l.verdict,
                      }),
                    ],
                  },
                  l.tier,
                ),
              ),
            }),
          ],
        }),
      }),
      i.jsx("div", {
        className: "td-scroll",
        style: { marginTop: 12 },
        children: i.jsxs("table", {
          className: "td-table",
          children: [
            i.jsx("thead", {
              children: i.jsxs("tr", {
                children: [
                  i.jsx("th", { children: "Sleeve" }),
                  i.jsx("th", { children: "Pair" }),
                  i.jsx("th", {
                    className: "td-num",
                    children: "Base Net / DD",
                  }),
                  i.jsx("th", { className: "td-num", children: "1x Net / DD" }),
                  i.jsx("th", { className: "td-num", children: "2x Net / DD" }),
                  i.jsx("th", { className: "td-num", children: "3x Net / DD" }),
                  i.jsx("th", { children: "3x Liq Gate" }),
                ],
              }),
            }),
            i.jsx("tbody", {
              children: W9.map((l) =>
                i.jsxs(
                  "tr",
                  {
                    children: [
                      i.jsx("td", {
                        style: { color: f.cyan, fontWeight: 700 },
                        children: l.id,
                      }),
                      i.jsx("td", { children: l.pair }),
                      i.jsxs("td", {
                        className: "td-num",
                        children: [
                          i.jsx("span", {
                            style: { color: $e(l.baseNet) },
                            children: xe(l.baseNet, 2),
                          }),
                          " / ",
                          l.baseDd.toFixed(2),
                          "%",
                        ],
                      }),
                      i.jsxs("td", {
                        className: "td-num",
                        children: [
                          i.jsx("span", {
                            style: { color: $e(l.x1Net) },
                            children: xe(l.x1Net, 2),
                          }),
                          " / ",
                          l.x1Dd.toFixed(2),
                          "%",
                        ],
                      }),
                      i.jsxs("td", {
                        className: "td-num",
                        children: [
                          i.jsx("span", {
                            style: { color: $e(l.x2Net) },
                            children: xe(l.x2Net, 2),
                          }),
                          " / ",
                          i.jsxs("span", {
                            style: { color: l.x2Dd > 10 ? f.red : f.amber },
                            children: [l.x2Dd.toFixed(2), "%"],
                          }),
                        ],
                      }),
                      i.jsxs("td", {
                        className: "td-num",
                        children: [
                          i.jsx("span", {
                            style: { color: $e(l.x3Net) },
                            children: xe(l.x3Net, 2),
                          }),
                          " / ",
                          i.jsxs("span", {
                            style: { color: f.red },
                            children: [l.x3Dd.toFixed(2), "%"],
                          }),
                        ],
                      }),
                      i.jsx("td", {
                        style: {
                          color: l.x3Liq ? f.green : f.red,
                          fontWeight: 700,
                        },
                        children: l.x3Liq ? "PASS" : "BLOCKED",
                      }),
                    ],
                  },
                  l.id,
                ),
              ),
            }),
          ],
        }),
      }),
    ],
  });
}
function g1(l) {
  return l === "PROMOTE_CANDIDATE"
    ? f.green
    : l === "WATCH"
      ? f.amber
      : l === "INSUFFICIENT_TRADES"
        ? f.dim
        : f.red;
}
function ga(l) {
  return l === "PROMOTE_CANDIDATE"
    ? "PROMOTE"
    : l === "INSUFFICIENT_TRADES"
      ? "<20 TRADES"
      : l;
}
function w5() {
  var c;
  const [l, a] = se.useState("All"),
    [d, m] = se.useState(((c = m1[0]) == null ? void 0 : c.id) ?? "S50"),
    p = m1.filter((S) =>
      l === "All"
        ? !0
        : l === "Promote"
          ? S.status === "PROMOTE_CANDIDATE"
          : l === "Watch"
            ? S.status === "WATCH"
            : S.status === "REJECT",
    ),
    g = m1.find((S) => S.id === d) ?? m1[0],
    h = [
      { f: "All", n: A0.total },
      { f: "Promote", n: A0.promote },
      { f: "Watch", n: A0.watch },
      { f: "Reject", n: A0.reject },
    ];
  return i.jsxs("div", {
    className: "td-panel td-lab-panel",
    style: { marginTop: 16 },
    children: [
      i.jsxs("div", {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 10,
        },
        children: [
          i.jsx("h2", {
            className: "td-h",
            style: { margin: 0 },
            children: "50-Strategy Lab · Wave 3 Leaderboard (Tap Any Row)",
          }),
          i.jsx("div", {
            style: { display: "flex", gap: 6, flexWrap: "wrap" },
            children: h.map((S) =>
              i.jsxs(
                "button",
                {
                  className: "td-btn" + (l === S.f ? " on" : ""),
                  onClick: () => a(S.f),
                  children: [S.f, " (", S.n, ")"],
                },
                S.f,
              ),
            ),
          }),
        ],
      }),
      i.jsx("p", {
        style: { color: f.dim, fontSize: 12.5, margin: "8px 0 12px" },
        children:
          "Wave 3 · 50 US futures strategies · $1,000 paper each · trades cut -78% (" +
          A0.w3Trades +
          ") · fees cut -76% ($" +
          A0.w2Fees +
          " → $" +
          A0.w3Fees.toFixed(2) +
          ") · avg DD " +
          A0.avgDd +
          "% · " +
          A0.profitable +
          " profitable",
      }),
      g
        ? i.jsxs("div", {
            className: "td-s50-block",
            style: {
              border: "1px solid " + g1(g.status),
              borderRadius: 8,
              padding: 14,
              marginBottom: 14,
              background: "#070a1c",
              boxShadow: "0 0 16px " + g1(g.status) + "28",
            },
            children: [
              i.jsxs("div", {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 8,
                  marginBottom: 10,
                },
                children: [
                  i.jsxs("div", {
                    children: [
                      i.jsx("span", {
                        style: {
                          color: f.cyan,
                          fontWeight: 700,
                          fontSize: 15,
                          marginRight: 10,
                        },
                        children: g.id,
                      }),
                      i.jsx("span", {
                        style: { fontWeight: 700, fontSize: 14 },
                        children: g.name,
                      }),
                    ],
                  }),
                  i.jsx("span", {
                    style: {
                      color: g1(g.status),
                      fontWeight: 700,
                      border: "1px solid " + g1(g.status),
                      borderRadius: 999,
                      padding: "2px 10px",
                      fontSize: 11,
                    },
                    children: ga(g.status),
                  }),
                ],
              }),
              i.jsxs("div", {
                style: {
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
                  gap: 10,
                  fontSize: 12.5,
                },
                children: [
                  i.jsxs("div", {
                    children: [
                      i.jsx("span", {
                        style: { color: f.dim },
                        children: "Archetype: ",
                      }),
                      i.jsx("b", { children: g.arch.replace("_", " ") }),
                    ],
                  }),
                  i.jsxs("div", {
                    children: [
                      i.jsx("span", {
                        style: { color: f.dim },
                        children: "Pair: ",
                      }),
                      i.jsx("b", { children: g.pair }),
                    ],
                  }),
                  i.jsxs("div", {
                    children: [
                      i.jsx("span", {
                        style: { color: f.dim },
                        children: "Trades: ",
                      }),
                      i.jsx("b", { children: g.trades }),
                    ],
                  }),
                  i.jsxs("div", {
                    children: [
                      i.jsx("span", {
                        style: { color: f.dim },
                        children: "Win rate: ",
                      }),
                      i.jsxs("b", { children: [g.winRate.toFixed(1), "%"] }),
                    ],
                  }),
                  i.jsxs("div", {
                    children: [
                      i.jsx("span", {
                        style: { color: f.dim },
                        children: "Net P&L: ",
                      }),
                      i.jsx("b", {
                        style: { color: $e(g.net) },
                        children: xe(g.net, 2),
                      }),
                    ],
                  }),
                  i.jsxs("div", {
                    children: [
                      i.jsx("span", {
                        style: { color: f.dim },
                        children: "Max DD: ",
                      }),
                      i.jsxs("b", {
                        style: { color: g.dd > 10 ? f.red : f.green },
                        children: [g.dd.toFixed(2), "%"],
                      }),
                    ],
                  }),
                  i.jsxs("div", {
                    children: [
                      i.jsx("span", {
                        style: { color: f.dim },
                        children: "Profit factor: ",
                      }),
                      i.jsx("b", { children: g.pf.toFixed(2) }),
                    ],
                  }),
                  i.jsxs("div", {
                    children: [
                      i.jsx("span", {
                        style: { color: f.dim },
                        children: "Avg hold: ",
                      }),
                      i.jsx("b", { children: g.hold }),
                    ],
                  }),
                ],
              }),
            ],
          })
        : null,
      i.jsx(DropSection, { id: "lab-list", title: "Show Ranked Strategies 1–50 (50 items) — Click to expand", children: i.jsx("div", {
        className: "td-scroll",
        children: i.jsxs("table", {
          className: "td-table",
          children: [
            i.jsx("thead", {
              children: i.jsxs("tr", {
                children: [
                  i.jsx("th", { children: "#" }),
                  i.jsx("th", { children: "ID" }),
                  i.jsx("th", { children: "Strategy" }),
                  i.jsx("th", { children: "Type" }),
                  i.jsx("th", { children: "Pair" }),
                  i.jsx("th", { className: "td-num", children: "Trades" }),
                  i.jsx("th", { className: "td-num", children: "Win %" }),
                  i.jsx("th", { className: "td-num", children: "Net P&L" }),
                  i.jsx("th", { className: "td-num", children: "Max DD" }),
                  i.jsx("th", { className: "td-num", children: "PF" }),
                  i.jsx("th", { className: "td-num", children: "Avg hold" }),
                  i.jsx("th", { children: "Status" }),
                ],
              }),
            }),
            i.jsx("tbody", {
              children: p.map((S) =>
                i.jsxs(
                  "tr",
                  {
                    className:
                      "td-click" + (g && g.id === S.id ? " td-sel" : ""),
                    onClick: () => m(S.id),
                    children: [
                      i.jsx("td", {
                        style: { color: f.dim },
                        children: m1.indexOf(S) + 1,
                      }),
                      i.jsx("td", {
                        style: { color: f.cyan, fontWeight: 700 },
                        children: S.id,
                      }),
                      i.jsx("td", { children: S.name }),
                      i.jsx("td", {
                        style: { color: f.dim },
                        children: S.arch.replace("_", " "),
                      }),
                      i.jsx("td", { children: S.pair }),
                      i.jsx("td", { className: "td-num", children: S.trades }),
                      i.jsxs("td", {
                        className: "td-num",
                        children: [S.winRate.toFixed(1), "%"],
                      }),
                      i.jsx("td", {
                        className: "td-num",
                        style: { color: $e(S.net), fontWeight: 700 },
                        children: xe(S.net, 2),
                      }),
                      i.jsxs("td", {
                        className: "td-num",
                        children: [S.dd.toFixed(2), "%"],
                      }),
                      i.jsx("td", {
                        className: "td-num",
                        children: S.pf.toFixed(2),
                      }),
                      i.jsx("td", { className: "td-num", children: S.hold }),
                      i.jsx("td", {
                        style: { color: g1(S.status), fontWeight: 700 },
                        children: ga(S.status),
                      }),
                    ],
                  },
                  S.id,
                ),
              ),
            }),
          ],
        }),
      }) }),
    ],
  });
}
function k5() {
  const [l, a] = se.useState("All"),
    d = ql.filter((p) =>
      l === "All"
        ? !0
        : l === "Open"
          ? p.hold === "open"
          : l === "Spot"
            ? p.desk !== "Futures"
            : p.desk === "Futures",
    ),
    m = ["All", "Spot", "Futures", "Open"];
  return i.jsxs("div", {
    className: "td-panel",
    style: { marginTop: 16 },
    children: [
      i.jsxs("div", {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 10,
        },
        children: [
          i.jsx("h2", {
            className: "td-h",
            style: { margin: 0 },
            children: "Recent Paper Trades",
          }),
          i.jsx("div", {
            style: { display: "flex", gap: 6, flexWrap: "wrap" },
            children: m.map((p) =>
              i.jsx(
                "button",
                {
                  className: "td-btn" + (l === p ? " on" : ""),
                  onClick: () => a(p),
                  children: p,
                },
                p,
              ),
            ),
          }),
        ],
      }),
      i.jsx("p", {
        style: { color: f.dim, fontSize: 12.5, margin: "8px 0 10px" },
        children: "Dec 19–20, 2026 · entry times PST · paper only",
      }),
      i.jsx("div", {
        className: "td-scroll",
        children: i.jsxs("table", {
          className: "td-table",
          children: [
            i.jsx("thead", {
              children: i.jsxs("tr", {
                children: [
                  i.jsx("th", { children: "Desk" }),
                  i.jsx("th", { children: "Trade" }),
                  i.jsx("th", { children: "Pair / contract" }),
                  i.jsx("th", { children: "Side" }),
                  i.jsx("th", { children: "Entry" }),
                  i.jsx("th", { children: "Exit" }),
                  i.jsx("th", { className: "td-num", children: "Time" }),
                  i.jsx("th", { className: "td-num", children: "Hold" }),
                  i.jsx("th", { className: "td-num", children: "Fees" }),
                  i.jsx("th", { className: "td-num", children: "Net / Gross" }),
                  i.jsx("th", { children: "State" }),
                ],
              }),
            }),
            i.jsx("tbody", {
              children: d.map((p) =>
                i.jsxs(
                  "tr",
                  {
                    children: [
                      i.jsx("td", { children: p.desk }),
                      i.jsx("td", { style: { color: f.cyan }, children: p.id }),
                      i.jsx("td", { children: p.market }),
                      i.jsx("td", { children: p.side }),
                      i.jsx("td", { children: p.entry }),
                      i.jsx("td", { children: p.exit }),
                      i.jsx("td", { className: "td-num", children: p.timePt }),
                      i.jsx("td", { className: "td-num", children: p.hold }),
                      i.jsx("td", {
                        className: "td-num",
                        children: D(p.fees, 2),
                      }),
                      i.jsx("td", {
                        className: "td-num",
                        style: {
                          color: p.net === null ? f.dim : $e(p.net),
                          fontWeight: 700,
                        },
                        children:
                          p.net === null
                            ? "open"
                            : xe(p.net, p.desk === "Futures" ? 3 : 2),
                      }),
                      i.jsx("td", {
                        style: { color: p.hold === "open" ? f.green : f.dim },
                        children: p.state,
                      }),
                    ],
                  },
                  p.id,
                ),
              ),
            }),
          ],
        }),
      }),
    ],
  });
}
function i0({ rows: l }) {
  return i.jsx("div", {
    className: "td-kv",
    children: l.map((a, d) =>
      i.jsxs(
        "div",
        {
          style: { display: "contents" },
          children: [
            i.jsx("div", { className: "k", children: a[0] }),
            i.jsx("div", { style: { color: a[2] ?? f.text }, children: a[1] }),
          ],
        },
        d,
      ),
    ),
  });
}
function T5({ sym: l, onClick: a, active: d }) {
  const m = _e[l],
    p = Xt(m.chg24);
  return i.jsxs("button", {
    onClick: a,
    style: {
      fontFamily: V,
      fontSize: 12,
      fontWeight: 700,
      padding: "4px 9px",
      borderRadius: 999,
      cursor: a ? "pointer" : "default",
      color: p,
      border: "1.5px solid " + p,
      background: p + (d ? "44" : "1f"),
      boxShadow: d ? "0 0 12px " + p + "88" : "none",
      whiteSpace: "nowrap",
    },
    children: [l, " ", Rn(m.chg24), je(m.chg24)],
  });
}
function C5({ value: l, onChange: a, label: d }) {
  const m = _e[l],
    p = Xt(m.chg24);
  return i.jsxs("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      fontSize: 12,
      color: f.dim,
    },
    children: [
      d,
      i.jsx("select", {
        value: l,
        onChange: (g) => a(g.target.value),
        style: {
          fontFamily: V,
          fontSize: 13,
          fontWeight: 700,
          padding: "6px 10px",
          borderRadius: 8,
          color: p,
          background: "#070a1c",
          border: "2px solid " + p,
          cursor: "pointer",
          maxWidth: "100%",
        },
        children: ot.map((g) =>
          i.jsxs(
            "option",
            {
              value: g,
              style: { color: Xt(_e[g].chg24), background: "#070a1c" },
              children: [
                g,
                "/USD · ",
                Rn(_e[g].chg24),
                je(_e[g].chg24),
                " 24h · ",
                _e[g].status,
              ],
            },
            g,
          ),
        ),
      }),
    ],
  });
}
function b5({ onPick: l }) {
  return i.jsxs("select", {
    value: "",
    "aria-label": "Pick a seat, the Floor Radar, or a coin",
    onChange: (a) => {
      a.target.value && l(a.target.value);
    },
    style: {
      fontFamily: V,
      fontSize: 13,
      fontWeight: 700,
      padding: "8px 12px",
      borderRadius: 8,
      color: f.text,
      background: "#070a1c",
      border: "2px solid " + f.cyan,
      cursor: "pointer",
      maxWidth: "100%",
      width: "min(100%, 520px)",
      minWidth: 0,
      boxShadow: "0 0 12px rgba(34,240,255,0.35)",
    },
    children: [
      i.jsx("option", {
        value: "",
        children: "▼ JUMP TO: any seat, Floor Radar, or coin…",
      }),
      i.jsx("option", {
        value: "radar",
        children: "◎ Floor Radar (real signal feed)",
      }),
      i.jsx("optgroup", {
        label: "Seats on the floor (27)",
        children: M0.map((a) =>
          i.jsxs(
            "option",
            { value: "agent:" + a.id, children: [a.name, " · ", En(a.pod)] },
            a.id,
          ),
        ),
      }),
      i.jsx("optgroup", {
        label: "Coins worked by the floor",
        children: ot.map((a) =>
          i.jsxs(
            "option",
            {
              value: "coin:" + a,
              style: { color: Xt(_e[a].chg24) },
              children: [
                a,
                "/USD ",
                Rn(_e[a].chg24),
                je(_e[a].chg24),
                " 24h · ",
                _e[a].status,
              ],
            },
            a,
          ),
        ),
      }),
    ],
  });
}
function E5({ screens: l, onLoad: a }) {
  const d = (m) =>
    m === "Active Position" || m === "Setup Watch"
      ? f.green
      : m === "Risk Flag"
        ? "#ff3b7f"
        : m.startsWith("New Listing")
          ? f.cyan
          : m === "Liquidity Watch"
            ? f.violet
            : f.dim;
  return i.jsxs("div", {
    className: "td-panel",
    style: { marginTop: 16 },
    children: [
      i.jsxs("h2", {
        className: "td-h",
        children: ["Coins Worked by the Floor · ", ot.length, " coins"],
      }),
      i.jsx("p", {
        style: { color: f.dim, fontSize: 12.5, margin: "0 0 10px" },
        children:
          "Green means up on the day, red means down on the day (live 24-hour change from Coinbase or Kraken). Tap S1 or S2 to load a coin into that candle screen.",
      }),
      i.jsx("div", {
        className: "td-goldscroll",
        style: {
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
          gap: 8,
          maxHeight: 360,
        },
        children: ot.map((m) => {
          const p = _e[m],
            g = Xt(p.chg24),
            h = l[0] === m,
            c = l[1] === m;
          return i.jsxs(
            "div",
            {
              style: {
                border: "1.5px solid " + g,
                background: g + "14",
                borderRadius: 8,
                padding: "8px 10px",
              },
              children: [
                i.jsxs("div", {
                  style: {
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 6,
                  },
                  children: [
                    i.jsxs("span", {
                      style: { fontWeight: 700, fontSize: 14 },
                      children: [
                        m,
                        i.jsxs("span", {
                          style: {
                            color: f.dim,
                            fontWeight: 400,
                            fontSize: 11,
                          },
                          children: [" · ", p.name],
                        }),
                      ],
                    }),
                    i.jsxs("span", {
                      style: {
                        color: g,
                        fontWeight: 700,
                        border: "1.5px solid " + g,
                        background: g + "22",
                        borderRadius: 999,
                        padding: "2px 8px",
                        fontSize: 12,
                        whiteSpace: "nowrap",
                      },
                      children: [Rn(p.chg24), je(p.chg24)],
                    }),
                  ],
                }),
                i.jsxs("div", {
                  style: {
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 6,
                    marginTop: 6,
                  },
                  children: [
                    i.jsx("span", {
                      style: { fontSize: 12 },
                      children: J0(p, p.last),
                    }),
                    i.jsx("span", {
                      style: {
                        fontSize: 10.5,
                        color: d(p.status),
                        border: "1px solid currentColor",
                        borderRadius: 999,
                        padding: "1px 7px",
                      },
                      children: p.status,
                    }),
                  ],
                }),
                i.jsxs("div", {
                  style: { color: f.dim, fontSize: 10.5, marginTop: 5 },
                  children: ["Worked by: ", p.agents],
                }),
                i.jsxs("div", {
                  style: { display: "flex", gap: 6, marginTop: 6 },
                  children: [
                    i.jsxs("button", {
                      className: "td-btn" + (h ? " on" : ""),
                      style: { padding: "3px 8px", fontSize: 10.5 },
                      onClick: () => a(0, m),
                      children: ["S1", h ? " ✓" : ""],
                    }),
                    i.jsxs("button", {
                      className: "td-btn" + (c ? " on" : ""),
                      style: { padding: "3px 8px", fontSize: 10.5 },
                      onClick: () => a(1, m),
                      children: ["S2", c ? " ✓" : ""],
                    }),
                  ],
                }),
              ],
            },
            m,
          );
        }),
      }),
    ],
  });
}
const to = {
  momentum: {
    slug: "trend-momentum-pod",
    lab: [
      {
        id: "S10",
        name: "BTC 1h MACD(12/26/9) Trend Rider",
        status: "Watch",
        net: 32.47,
      },
      {
        id: "S11",
        name: "BTC 1h Dual-EMA(20/50)+ADX(14)",
        status: "Rejected",
        net: -120.98,
      },
      {
        id: "S12",
        name: "BTC 4h ROC(12)+SMA(30) Swing",
        status: "Watch",
        net: 3.46,
      },
      {
        id: "S13",
        name: "BTC 15m SuperTrend(10,2.5)",
        status: "Rejected",
        net: -42.13,
      },
      {
        id: "S14",
        name: "SOL 1h MACD(12/26/9) Trend Rider",
        status: "Rejected",
        net: -97.51,
      },
      {
        id: "S15",
        name: "SOL 1h Dual-EMA(20/50)+ADX(14)",
        status: "Rejected",
        net: -302.56,
      },
      {
        id: "S16",
        name: "SOL 4h ROC(10)+SMA(25) Swing",
        status: "Rejected",
        net: -41.28,
      },
      {
        id: "S17",
        name: "SOL 15m SuperTrend(10,2.8)",
        status: "Rejected",
        net: -111.93,
      },
      {
        id: "S18",
        name: "SOL 4h Futures Trend-Pullback Swing [W2]",
        status: "Too few trades yet",
        net: 0,
      },
      {
        id: "S23",
        name: "BTC 4h Futures Trend-Pullback Swing [W2]",
        status: "Watch",
        net: 22.98,
      },
      {
        id: "S46",
        name: "BTC 4h Futures SuperTrend(10,3.0) Swing [W2]",
        status: "Rejected",
        net: -97.16,
      },
      {
        id: "S50",
        name: "SOL 4h Futures SuperTrend(10,3.0) Swing [W2]",
        status: "Promote candidate",
        net: 117.14,
      },
      {
        id: "S01",
        name: "BTC 5m EMA(5/13) Fast Scalp",
        status: "Too few trades yet",
        net: 0,
      },
      {
        id: "S06",
        name: "SOL 5m EMA(5/13) Fast Scalp",
        status: "Too few trades yet",
        net: 0,
      },
    ],
    pod: [
      {
        id: "TM-01",
        name: "Pod Trend Consensus (2-of-3 momentum agreement)",
        rule: "Paper-enter only when at least 2 of the pod's momentum strategies on the same asset agree on direction on closed candles.",
        exit: "Exit when fewer than 2 agree, or on the originating strategy's SL/TP.",
      },
      {
        id: "TM-02",
        name: "Trend-Pullback Maker Entry Overlay",
        rule: "For S18/S23 pullback signals, rest a maker limit at the EMA20 instead of crossing the spread (maker 0.095% vs taker 0.10% + 1.5 bps slip).",
        exit: "Cancel unfilled limit after 2 bars.",
      },
    ],
  },
  meanrev: {
    slug: "mean-reversion-pod",
    lab: [
      {
        id: "S19",
        name: "BTC 1h BB(20,2.0) Mean Reversion",
        status: "Too few trades yet",
        net: 0,
      },
      {
        id: "S20",
        name: "BTC 1h RSI(14) 30/70 Reversion",
        status: "Too few trades yet",
        net: 0,
      },
      {
        id: "S21",
        name: "BTC 1h Z-Score(24) +/-2.0 Fade",
        status: "Too few trades yet",
        net: 0,
      },
      {
        id: "S22",
        name: "BTC 4h Keltner(20,2.0) Channel Fade",
        status: "Too few trades yet",
        net: 0,
      },
      {
        id: "S24",
        name: "SOL 1h BB(20,2.1) Mean Reversion",
        status: "Too few trades yet",
        net: 0,
      },
      {
        id: "S25",
        name: "SOL 1h RSI(14) 28/72 Reversion [W2 50% size]",
        status: "Too few trades yet",
        net: 0,
      },
      {
        id: "S26",
        name: "SOL 1h Z-Score(24) +/-2.0 Fade",
        status: "Too few trades yet",
        net: 0,
      },
      {
        id: "S27",
        name: "SOL 4h Keltner(20,2.2) Channel Fade",
        status: "Rejected",
        net: -338.82,
      },
      {
        id: "S44",
        name: "BTC 1h Futures Limit-Maker BB(20,2.2) Reversion [W2]",
        status: "Promote candidate",
        net: 46.04,
      },
      {
        id: "S48",
        name: "SOL 1h Futures Limit-Maker BB(20,2.2) Reversion [W2]",
        status: "Too few trades yet",
        net: 0,
      },
      {
        id: "S02",
        name: "BTC 5m RSI(7) Micro-Bounce",
        status: "Too few trades yet",
        net: 0,
      },
      {
        id: "S03",
        name: "BTC 5m VWAP(20) Deviation Fade",
        status: "Too few trades yet",
        net: 0,
      },
      {
        id: "S07",
        name: "SOL 5m RSI(7) Micro-Bounce",
        status: "Too few trades yet",
        net: 0,
      },
      {
        id: "S08",
        name: "SOL 5m VWAP(20) Deviation Fade",
        status: "Too few trades yet",
        net: 0,
      },
      {
        id: "S04",
        name: "BTC 15m Stoch(9,3) Cross Scalp",
        status: "Too few trades yet",
        net: 0,
      },
      {
        id: "S09",
        name: "SOL 15m Stoch(9,3) Cross Scalp",
        status: "Too few trades yet",
        net: 0,
      },
    ],
    pod: [
      {
        id: "MR-01",
        name: "Range-Regime-Only MR Gate",
        rule: "Allow MR entries only when Regime & Volatility Classifier labels the asset 'ranging' and ADX(14) < 20.",
        exit: "Flatten MR positions if regime flips to trending against the position.",
      },
      {
        id: "MR-02",
        name: "Maker-Limit MR Preference",
        rule: "Prefer maker-limit MR variants (S19, S21, S44, S24, S26, S48) over taker variants when both signal.",
        exit: "Base strategy exits.",
      },
    ],
  },
  breakout: {
    slug: "breakout-strategy-pod",
    lab: [
      {
        id: "S28",
        name: "BTC 1h Donchian(20/10) Turtle",
        status: "Rejected",
        net: -95.5,
      },
      {
        id: "S29",
        name: "BTC 1h ATR(14) 1.5x Vol Breakout",
        status: "Rejected",
        net: -91.68,
      },
      {
        id: "S30",
        name: "BTC 4h Donchian(16/8) Swing",
        status: "Rejected",
        net: -364.79,
      },
      {
        id: "S31",
        name: "BTC 15m 16-Bar Vol-Confirmed BO",
        status: "Watch",
        net: -0.19,
      },
      {
        id: "S32",
        name: "SOL 1h Donchian(20/10) Turtle",
        status: "Watch",
        net: 72.45,
      },
      {
        id: "S33",
        name: "SOL 1h ATR(14) 1.6x Vol Breakout",
        status: "Promote candidate",
        net: 43.46,
      },
      {
        id: "S34",
        name: "SOL 4h Donchian(16/8) Swing",
        status: "Rejected",
        net: -259.1,
      },
      {
        id: "S35",
        name: "SOL 15m 16-Bar Vol-Confirmed BO",
        status: "Rejected",
        net: -20.43,
      },
      {
        id: "S43",
        name: "BTC 4h Futures Donchian(20/10) Swing [W2]",
        status: "Rejected",
        net: -125.01,
      },
      {
        id: "S47",
        name: "SOL 4h Futures Donchian(20/10) Swing [W2]",
        status: "Rejected",
        net: -136.96,
      },
      {
        id: "S05",
        name: "BTC 15m BB(14,1.8) Squeeze Scalp",
        status: "Too few trades yet",
        net: 0,
      },
    ],
    pod: [
      {
        id: "BO-01",
        name: "Volume-Confirmed Breakout Filter",
        rule: "Require breakout-bar volume >= 1.2x 20-bar average and RSI not beyond 80 long / 20 short (Wave 3 breakout gate).",
        exit: "Exit on failed breakout: close back inside the range within 3 bars.",
      },
      {
        id: "BO-02",
        name: "Breakout Retest Entry",
        rule: "After a confirmed breakout, paper-enter on the first retest of the broken level with a maker limit.",
        exit: "Cancel if no retest within 6 bars.",
      },
    ],
  },
  basis: {
    slug: "funding-basis-analyst",
    lab: [
      {
        id: "S36",
        name: "BTC Delta-Neutral Positive Carry",
        status: "Too few trades yet",
        net: 0,
      },
      {
        id: "S37",
        name: "BTC Adaptive 2-Way Perp Carry",
        status: "Too few trades yet",
        net: 0,
      },
      {
        id: "S38",
        name: "BTC Funding-Extreme Contrarian Perp",
        status: "Too few trades yet",
        net: 0,
      },
      {
        id: "S39",
        name: "SOL Delta-Neutral Positive Carry",
        status: "Too few trades yet",
        net: 0,
      },
      {
        id: "S40",
        name: "SOL High-Yield Funding Spike Carry",
        status: "Too few trades yet",
        net: 0,
      },
      {
        id: "S41",
        name: "SOL Adaptive 2-Way Perp Carry",
        status: "Too few trades yet",
        net: 0,
      },
      {
        id: "S42",
        name: "SOL Funding-Extreme Contrarian Perp",
        status: "Too few trades yet",
        net: 0,
      },
    ],
    pod: [
      {
        id: "FB-01",
        name: "Spot-Perp Basis Monitor",
        rule: "Track perp mark vs spot and annualized funding; flag basis > 2x the round-trip cost of both legs.",
        exit: "Clear flag when basis normalizes.",
      },
      {
        id: "FB-02",
        name: "Carry Cost-Clearance Check at Spot Intro Fees",
        rule: "Re-price delta-neutral carry with the real spot hedge leg at Intro spot fees (0.50% maker / 0.90% taker) instead of the lab's 0.095% spot_leg_fee assumption; carry must clear 3x total RT cost over 168h.",
        exit: "Mark carry NOT_VIABLE when it fails.",
      },
    ],
  },
  regime: {
    slug: "regime-volatility-classifier",
    lab: [
      {
        id: "S45",
        name: "BTC 15m Futures ATR-Anchored Grid",
        status: "Too few trades yet",
        net: 0,
      },
      {
        id: "S49",
        name: "SOL 15m Futures ATR-Anchored Grid",
        status: "Promote candidate",
        net: 7.34,
      },
    ],
    pod: [
      {
        id: "RG-01",
        name: "Regime Label -> Strategy Family Routing",
        rule: "Trending -> enable Trend & Momentum; ranging -> enable Mean Reversion and grids S45/S49; squeeze/expansion -> enable Breakout.",
        exit: "Disable a family when the regime flips.",
      },
      {
        id: "RG-02",
        name: "Volatility Flush Pause",
        rule: "Signal a pause for new entries when a volatility flush is detected.",
        exit: "Resume after 4 calm 15m bars.",
      },
      {
        id: "RG-03",
        name: "Grid Enable/Disable by Range Regime",
        rule: "Enable S45/S49 only while the asset is ranging and ATR is stable; spacing must be >= 3x maker RT fee.",
        exit: "Disable and flatten grid inventory on a range break beyond stop_mult x ATR.",
      },
    ],
  },
  meme: {
    slug: "meme-coin-listing-sniper",
    lab: [],
    pod: [
      {
        id: "MS-01",
        name: "New Listing First-Hour Watch",
        rule: "Flag a new listing when it is < 60 min old and first-hour volume exceeds $250k.",
        exit: "Drop from watch after 24h.",
      },
      {
        id: "MS-02",
        name: "Listing Liquidity & Spread Screen",
        rule: "Pass only if spread <= 50 bps and top-of-book depth >= $25k within 1%.",
        exit: "n/a",
      },
      {
        id: "MS-03",
        name: "Post-Listing Pullback Paper Entry",
        rule: "Paper-enter only on a pullback >= 15% from the listing spike high with volume holding above average.",
        exit: "TP +30%, SL -12%, max hold 72h.",
      },
    ],
  },
  xlist: {
    slug: "utc-drop-window-scout",
    lab: [],
    pod: [
      {
        id: "UW-01",
        name: "UTC 00:00 Daily-Open Window Scan",
        rule: "Scan 23:45-00:30 UTC for listings, volume and range breaks around the daily candle open.",
        exit: "Close window log at 00:30 UTC.",
      },
      {
        id: "UW-02",
        name: "Scheduled Listing Drop Calendar",
        rule: "Track announced listing times in UTC and alert 15 min before.",
        exit: "Expire after event + 1h.",
      },
      {
        id: "UW-03",
        name: "Funding Settlement Window Check",
        rule: "Record funding and basis in the +/-10 min around hourly funding timestamps.",
        exit: "n/a",
      },
    ],
  },
  solscan: {
    slug: "solana-ecosystem-scanner",
    lab: [],
    pod: [
      {
        id: "SE-01",
        name: "Solana Ecosystem Token Volume/Liquidity Scan",
        rule: "Flag tokens with 24h volume up >= 100% and pool liquidity >= $500k.",
        exit: "Drop when volume normalizes.",
      },
      {
        id: "SE-02",
        name: "SOL Beta Check",
        rule: "Mark tokens moving with SOL (corr > 0.8) vs idiosyncratic movers.",
        exit: "n/a",
      },
      {
        id: "SE-03",
        name: "Buy/Sell Imbalance Flag",
        rule: "Flag buy/sell count ratio >= 2.0 or <= 0.5.",
        exit: "n/a",
      },
    ],
  },
  volspike: {
    slug: "volume-spike-detector",
    lab: [],
    pod: [
      {
        id: "VS-01",
        name: "Relative Volume Spike (RVOL >= 3x)",
        rule: "Flag closed candle volume >= 3x its 20-bar average.",
        exit: "Clear after 4 bars.",
      },
      {
        id: "VS-02",
        name: "Spike + Price Confirmation",
        rule: "Spike counts as directional only if the candle closes beyond the prior 16-bar range.",
        exit: "n/a",
      },
      {
        id: "VS-03",
        name: "Climax Volume Exhaustion Flag",
        rule: "Flag volume >= 3x average on a wide-range candle after an extended move.",
        exit: "n/a",
      },
    ],
  },
  social: {
    slug: "social-sentiment-radar",
    lab: [],
    pod: [
      {
        id: "SS-01",
        name: "Mention Velocity Spike",
        rule: "Flag when mentions/hour >= 3x the 24h baseline.",
        exit: "Clear when velocity < 1.5x.",
      },
      {
        id: "SS-02",
        name: "Sentiment Extremes Contrarian Flag",
        rule: "Flag euphoria or panic extremes as a caution for chasing entries.",
        exit: "n/a",
      },
      {
        id: "SS-03",
        name: "Sentiment + Volume Confluence",
        rule: "Promote a candidate only if a social spike coincides with a Volume Spike Detector flag.",
        exit: "n/a",
      },
    ],
  },
  slip: {
    slug: "btc-spot-specialist",
    lab: [],
    pod: [
      {
        id: "BS-01",
        name: "BTC Spot Maker Swing (limit entries)",
        rule: "Maker-limit buys on pullbacks to EMA20 in an uptrend; target must clear 3x spot RT cost (maker RT 1.0%, taker RT 1.8%).",
        exit: "TP/SL per spot desk rules; SL required.",
      },
      {
        id: "BS-02",
        name: "BTC Spot Trend-Follow Daily",
        rule: "Long when daily close > SMA50 and EMA20 > EMA50.",
        exit: "Exit on close < EMA50.",
      },
      {
        id: "BS-03",
        name: "BTC Spot Position Management",
        rule: "Manage the open BTC spot position: trail stop, no averaging down.",
        exit: "Exit on stop or target.",
      },
    ],
  },
  latency: {
    slug: "sol-spot-specialist",
    lab: [],
    pod: [
      {
        id: "XS-01",
        name: "SOL Spot Maker Swing (limit entries)",
        rule: "Maker-limit buys on pullbacks in an uptrend; target must clear 3x spot RT cost.",
        exit: "TP/SL; SL required.",
      },
      {
        id: "XS-02",
        name: "SOL Spot Trend-Follow Daily",
        rule: "Long when daily close > SMA50 and EMA20 > EMA50.",
        exit: "Exit on close < EMA50.",
      },
      {
        id: "XS-03",
        name: "SOL Spot Range Buy-Low",
        rule: "Only in ranging regime: maker buy near range low.",
        exit: "Sell near range high; SL below range.",
      },
    ],
  },
  maker: {
    slug: "btc-perp-specialist",
    lab: [],
    pod: [
      {
        id: "BP-01",
        name: "BTC Perp Trend Execution (from Trend pod signals)",
        rule: "Execute Trend & Momentum pod paper signals for BTC.",
        exit: "Per originating strategy SL/TP.",
      },
      {
        id: "BP-02",
        name: "BTC Perp Mean-Reversion Execution",
        rule: "Execute Mean Reversion pod paper signals for BTC, maker limits preferred.",
        exit: "Per base strategy.",
      },
      {
        id: "BP-03",
        name: "BTC Perp Breakout Execution",
        rule: "Execute Breakout pod paper signals for BTC.",
        exit: "Exit on failed breakout.",
      },
    ],
  },
  grid: {
    slug: "sol-perp-specialist",
    lab: [],
    pod: [
      {
        id: "XP-01",
        name: "SOL Perp Trend Execution (from Trend pod signals)",
        rule: "Execute Trend & Momentum pod paper signals for SOL (includes S50).",
        exit: "Per originating strategy SL/TP.",
      },
      {
        id: "XP-02",
        name: "SOL Perp Mean-Reversion Execution",
        rule: "Execute Mean Reversion pod paper signals for SOL.",
        exit: "Per base strategy.",
      },
      {
        id: "XP-03",
        name: "SOL Perp Grid Execution (S49)",
        rule: "Run S49 grid only when Regime classifier enables it.",
        exit: "Flatten on range break.",
      },
    ],
  },
  book: {
    slug: "orderbook-liquidity-analyst",
    lab: [],
    pod: [
      {
        id: "OL-01",
        name: "Spread Guard",
        rule: "Block taker entries when spread > 8 bps (Wave 3 max_spread_bps).",
        exit: "n/a",
      },
      {
        id: "OL-02",
        name: "Opposing Imbalance Guard",
        rule: "Block entries when opposing book imbalance > 0.35.",
        exit: "n/a",
      },
      {
        id: "OL-03",
        name: "Depth-Based Size Cap",
        rule: "Cap paper order size so estimated impact <= 2 bps of top-5-level depth.",
        exit: "n/a",
      },
    ],
  },
  fees: {
    slug: "fee-slippage-auditor",
    lab: [],
    pod: [
      {
        id: "FS-01",
        name: "Round-Trip Fee Clearance Audit",
        rule: "Check each strategy's TP >= 3x RT cost and RR after fees >= 1.5 under Intro fees.",
        exit: "n/a",
      },
      {
        id: "FS-02",
        name: "Maker vs Taker Cost Comparison",
        rule: "Compare realized paper fees by order type; perps maker 0.095% / taker 0.10%; spot maker 0.50% / taker 0.90%.",
        exit: "n/a",
      },
      {
        id: "FS-03",
        name: "Slippage vs Model Check",
        rule: "Compare fill slippage to model (perps taker 1.5 bps, spot taker 2.0 bps, maker 0).",
        exit: "n/a",
      },
    ],
  },
  dd: {
    slug: "drawdown-circuit-breaker",
    lab: [],
    pod: [
      {
        id: "DD-01",
        name: "Daily Drawdown Halt (3%)",
        rule: "Flag HALT when daily drawdown >= 3.0%.",
        exit: "Reset next UTC day after review.",
      },
      {
        id: "DD-02",
        name: "Total Drawdown Halt (10%)",
        rule: "Flag HALT when drawdown from peak >= 10%.",
        exit: "Manual reset.",
      },
      {
        id: "DD-03",
        name: "Per-Strategy Drawdown Demotion",
        rule: "Flag any strategy with max drawdown > 10% as not promotable.",
        exit: "n/a",
      },
    ],
  },
  qa: {
    slug: "correlation-exposure-guard",
    lab: [],
    pod: [
      {
        id: "CE-01",
        name: "BTC/SOL Correlation Check",
        rule: "Compute 72h return correlation; if > 0.8 treat BTC and SOL exposure as one bucket.",
        exit: "n/a",
      },
      {
        id: "CE-02",
        name: "Gross Exposure Cap",
        rule: "Flag when gross exposure exceeds the desk cap as a % of combined equity.",
        exit: "n/a",
      },
      {
        id: "CE-03",
        name: "Same-Direction Stacking Limit",
        rule: "Flag when more than 3 pods hold same-direction exposure in the same asset.",
        exit: "n/a",
      },
    ],
  },
  ptr: {
    slug: "post-trade-reviewer",
    lab: [],
    pod: [
      {
        id: "PT-01",
        name: "Closed-Trade Fee Drag Review",
        rule: "For each closed trade record gross vs net P&L and fee share of loss.",
        exit: "n/a",
      },
      {
        id: "PT-02",
        name: "Strategy Promotion Review (>= 20 closed trades)",
        rule: "Promotion candidate only with >= 20 closed paper trades, net > 0, DD <= 10%, win rate >= 45% or PF >= 1.3.",
        exit: "n/a",
      },
      {
        id: "PT-03",
        name: "Rule-Adherence Audit",
        rule: "Check every trade had a stop and respected gates and cooldowns.",
        exit: "n/a",
      },
    ],
  },
  capital: {
    slug: "capital-allocation-manager",
    lab: [],
    pod: [
      {
        id: "CA-01",
        name: "Pod Paper Budget Split",
        rule: "Propose paper budgets per pod from the designated paper pool; no pool is designated yet, so proposals stay drafts.",
        exit: "n/a",
      },
      {
        id: "CA-02",
        name: "Performance-Weighted Reallocation Proposal",
        rule: "Tilt proposed budgets toward pods whose strategies meet promotion criteria.",
        exit: "n/a",
      },
      {
        id: "CA-03",
        name: "Per-Strategy $1,000 Lab Capital Tracking",
        rule: "Track each lab strategy's $1,000 paper account equity by assigned pod.",
        exit: "n/a",
      },
    ],
  },
};
function N5(l) {
  const a = to[l];
  return a ? a.lab.length + a.pod.length : 0;
}
const no = [
  { id: "core", label: "Core Command (6 + El Hefé)" },
  { id: "listings", label: "Listings & Meme-Coin Hunters (5)" },
  { id: "exec", label: "Execution & Microstructure (5)" },
  { id: "strategy", label: "Strategy Pods (5)" },
  { id: "riskqa", label: "Risk, Fees & QA (5)" },
];
function R5(l) {
  return M0.filter((a) => a.pod === l || (l === "core" && a.id === "hefe"));
}
function w1(l) {
  const a = no.find((d) => d.id === l);
  return a ? a.label : "Bullpen";
}
function U7(l) {
  return l === "ACTIVE" ? f.green : l === "WATCHING" ? f.amber : f.cyan;
}
function z7(l) {
  const a = N5(l);
  return a > 0 ? a + (a === 1 ? " strategy" : " strategies") : "Desk-wide role";
}
function ro(l) {
  const a = e0(l.id),
    d = a
      ? [
          ["Live task", a.doing],
          [
            "Open positions",
            a.open_positions_count + " · " + a.positions_summary,
          ],
          [
            "Bot P&L",
            xe(a.pnl, 2) +
              " · equity " +
              D(a.equity, 2) +
              " of " +
              D(a.capital, 2),
          ],
        ]
      : [];
  return a
    ? l.id === "intel"
      ? d.concat([
          [
            "Bitcoin",
            D(Ee.last, 2) +
              ", " +
              je(Ee.change24) +
              " over 24 hours, leaning " +
              Ee.bias,
          ],
          [
            "Solana",
            D(be.last, 2) +
              ", " +
              je(be.change24) +
              " over 24 hours, leaning " +
              be.bias,
          ],
          [
            "Funding",
            "Bitcoin futures funding " +
              je(Ee.fundingAnn, 1) +
              " a year · Solana " +
              je(be.fundingAnn, 1) +
              " a year",
          ],
        ])
      : l.id === "risk"
        ? d.concat([
            [
              "Status",
              ((ue == null ? void 0 : ue.risk.status) || "OK") +
                " · emergency stop not triggered",
            ],
            [
              "Today's drop",
              (ue ? ue.risk.daily_dd_pct : Ce.dailyDd).toFixed(2) +
                "% (trading stops at 3%)",
            ],
            [
              "Drop from peak",
              (ue ? ue.risk.peak_dd_pct : Ce.totalDdPeak).toFixed(2) +
                "% (trading stops at 10%)",
            ],
          ])
        : l.id === "ledger"
          ? d.concat([
              [
                "Active accounts",
                D(I7(), 2) + " combined paper (" + xe(_7(), 2) + ")",
              ],
            ])
          : l.id === "dd"
            ? d.concat([
                [
                  "Desk today",
                  (ue ? ue.risk.daily_dd_pct : Ce.dailyDd).toFixed(2) +
                    "% drop (limit 3%)",
                ],
                [
                  "From peak",
                  (ue ? ue.risk.peak_dd_pct : Ce.totalDdPeak).toFixed(2) +
                    "% (limit 10%)",
                ],
              ])
            : d
    : l.id === "hefe"
      ? [
          [
            "Active accounts",
            D(I7(), 2) + " combined paper (" + xe(_7(), 2) + ")",
          ],
          [
            "Open positions",
            ue
              ? ue.open_positions_count + " open across the 26-bot book"
              : "One Bitcoin buy on the spot desk; futures desk is flat",
          ],
          ["Floor", "26 specialist bots in 5 pods, all reporting to El Hefé"],
          [
            "Next step",
            "Stay paper-only and review Wave 3 results before any live plan",
          ],
        ]
      : l.id === "intel"
        ? [
            [
              "Bitcoin",
              D(Ee.last, 2) +
                ", " +
                je(Ee.change24) +
                " over 24 hours, leaning " +
                Ee.bias,
            ],
            [
              "Solana",
              D(be.last, 2) +
                ", " +
                je(be.change24) +
                " over 24 hours, leaning " +
                be.bias,
            ],
            [
              "Funding",
              "Bitcoin futures funding " +
                je(Ee.fundingAnn, 1) +
                " a year · Solana " +
                je(be.fundingAnn, 1) +
                " a year",
            ],
            [
              "Next step",
              "Next 15-minute scan; pass fresh signals to the traders and strategy pods",
            ],
          ]
        : l.id === "spot"
          ? [
              [
                "Balance",
                D($.equity, 2) + " in paper money (started at $10,000)",
              ],
              [
                "Open position",
                "Bought " +
                  $.btcQty.toFixed(6) +
                  " BTC at " +
                  D($.btcEntry, 2) +
                  ", now " +
                  D($.btcMark, 2),
              ],
              [
                "Profit / loss",
                xe($.btcUnreal, 2) +
                  " on the Bitcoin position so far (before fees)",
              ],
              [
                "Next step",
                "Sell at " +
                  D($.btcTp, 2) +
                  " (+3.5%) or exit at " +
                  D($.btcStop, 2) +
                  " to limit a loss",
              ],
            ]
          : l.id === "risk"
            ? [
                [
                  "Status",
                  ((ue == null ? void 0 : ue.risk.status) || "OK") +
                    " · emergency stop not triggered",
                ],
                [
                  "Today's drop",
                  (ue ? ue.risk.daily_dd_pct : Ce.dailyDd).toFixed(2) +
                    "% (trading stops at 3%)",
                ],
                [
                  "Drop from peak",
                  (ue ? ue.risk.peak_dd_pct : Ce.totalDdPeak).toFixed(2) +
                    "% (trading stops at 10%)",
                ],
                [
                  "Next step",
                  "Keep watching. Money in trades is " +
                    Ce.grossPct.toFixed(1) +
                    "% of the account",
                ],
              ]
            : l.id === "ledger"
              ? [
                  [
                    "Active accounts",
                    D(I7(), 2) + " combined paper (" + xe(_7(), 2) + ")",
                  ],
                  [
                    "Whole desk",
                    D(Ea.combinedEquity, 2) +
                      " of $40,000 including the daily-signal accounts (Dec 19 ledger)",
                  ],
                  [
                    "Fees saved",
                    "Strategy fees fell from $4,024 to $981.88 in Wave 3",
                  ],
                  [
                    "Next step",
                    "Compare leverage: 1x +$348.55 passes, 3x fails the 10% loss limit",
                  ],
                ]
              : l.id === "slip"
                ? [
                    [
                      "Open position",
                      "Bought " +
                        $.btcQty.toFixed(6) +
                        " BTC at " +
                        D($.btcEntry, 2) +
                        ", now " +
                        D($.btcMark, 2),
                    ],
                    ["Profit so far", xe($.btcUnreal, 2) + " before fees"],
                    [
                      "Exit plan",
                      "Take profit " +
                        D($.btcTp, 2) +
                        " · stop " +
                        D($.btcStop, 2),
                    ],
                    ["Mode", "Paper only"],
                  ]
                : l.id === "latency"
                  ? [
                      ["Position", "None (flat)"],
                      [
                        "Solana price",
                        D(be.last, 2) +
                          ", " +
                          je(be.change24) +
                          " over 24 hours",
                      ],
                      [
                        "Waiting for",
                        "A pullback that passes the no-chase check, or a range-low buy while ranging",
                      ],
                      ["Mode", "Paper only"],
                    ]
                  : l.id === "grid"
                    ? [
                        ["Position", "No Solana futures position open"],
                        [
                          "Grid",
                          "S49 SOL 15m ATR-anchored grid, +$7.34 backtest, runs only when enabled by the regime check",
                        ],
                        ["Solana price", D(be.last, 2)],
                        ["Mode", "Paper only"],
                      ]
                    : l.id === "dd"
                      ? [
                          [
                            "Desk today",
                            (ue ? ue.risk.daily_dd_pct : Ce.dailyDd).toFixed(
                              2,
                            ) + "% drop (limit 3%)",
                          ],
                          [
                            "From peak",
                            (ue ? ue.risk.peak_dd_pct : Ce.totalDdPeak).toFixed(
                              2,
                            ) + "% (limit 10%)",
                          ],
                          [
                            "Leverage",
                            "3x benchmark hit 14.95% drop, which fails",
                          ],
                          [
                            "Next step",
                            "Alert Risk Manager if any drop nears a limit",
                          ],
                        ]
                      : l.id === "qa"
                        ? [
                            [
                              "Exposure",
                              D(Ce.btcExposure, 2) +
                                " net Bitcoin (" +
                                Ce.grossPct.toFixed(1) +
                                "% of equity) · Solana none",
                            ],
                            [
                              "Rules",
                              "Treat BTC and SOL as one bucket if 72h correlation is above 0.8",
                            ],
                            ["Mode", "Paper only"],
                            [
                              "Next step",
                              "Flag any same-direction stacking across pods",
                            ],
                          ]
                        : l.rows;
}
function P5({ pod: l, sheet: a, onSheet: d, onBack: m, onPod: p }) {
  const g = b1(l),
    h = g.color,
    c = (a && M0.find((b) => b.id === a)) || null,
    S = c ? to[c.id] : void 0;
  return c
    ? i.jsxs("div", {
        className: "td-panel td-podzoom",
        style: {
          marginTop: 12,
          borderColor: h,
          boxShadow: "0 0 22px " + h + "55",
        },
        children: [
          i.jsxs("div", {
            style: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 10,
              flexWrap: "wrap",
              marginBottom: 10,
            },
            children: [
              i.jsx("button", {
                className: "td-btn",
                onClick: m,
                style: { borderColor: f.cyan, color: f.cyan, fontSize: 13 },
                children: "← Back to Full Floor",
              }),
              i.jsxs("h2", {
                className: "td-h",
                style: { margin: 0, color: h },
                children: [
                  i.jsx("span", {
                    className: "td-pod-dot",
                    style: { background: h, color: h },
                  }),
                  "Strategy & Mission Sheet · ",
                  w1(l),
                  " · ",
                  g.pill,
                ],
              }),
              i.jsx("span", {
                style: {
                  fontFamily: V,
                  fontSize: 11,
                  color: f.amber,
                  letterSpacing: 1,
                },
                children: "PAPER ONLY · NO LIVE ORDERS",
              }),
            ],
          }),
          i.jsx("div", {
            style: {
              display: "flex",
              flexWrap: "wrap",
              gap: 6,
              marginBottom: 12,
            },
            children: no.map((b) => {
              const E = b1(b.id);
              return i.jsxs(
                "button",
                {
                  className:
                    "td-btn td-pod-pulse-btn" + (b.id === l ? " on" : ""),
                  onClick: () => p(b.id),
                  style: {
                    borderColor: E.color,
                    color: E.color,
                    boxShadow: "0 0 14px " + E.color + "88",
                  },
                  children: [
                    i.jsx("span", {
                      className: "td-pod-dot",
                      style: { background: E.color, color: E.color },
                    }),
                    b.label,
                  ],
                },
                b.id,
              );
            }),
          }),
          i.jsxs("div", {
            className: "td-break",
            style: {
              border: "1px solid " + c.color + "88",
              borderRadius: 10,
              padding: 14,
              background: "rgba(6,9,24,0.9)",
            },
            children: [
              i.jsxs("div", {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 8,
                  flexWrap: "wrap",
                  marginBottom: 8,
                },
                children: [
                  i.jsxs("button", {
                    className: "td-btn",
                    onClick: () => d(null),
                    style: { borderColor: h },
                    children: ["← Back to ", w1(l)],
                  }),
                  i.jsxs("span", {
                    style: {
                      fontFamily: V,
                      fontSize: 11,
                      color: e0(c.id)
                        ? Nn(e0(c.id).status, e0(c.id).pnl) === "green"
                          ? "#00f5a0"
                          : "#ff3b7f"
                        : U7(c.status),
                      letterSpacing: 1,
                    },
                    children: [
                      "● ",
                      e0(c.id) ? e0(c.id).status.toUpperCase() : c.status,
                      c.chart ? " · " + c.chart : "",
                    ],
                  }),
                ],
              }),
              i.jsx("h3", {
                style: { margin: "4px 0 2px", fontSize: 22, color: c.color },
                children: c.name,
              }),
              i.jsxs("div", {
                style: {
                  fontFamily: V,
                  fontSize: 11.5,
                  color: f.dim,
                  marginBottom: 10,
                },
                children: [
                  "Live project & strategy sheet · ",
                  w1(c.pod === "podium" ? "core" : c.pod),
                  " · ",
                  z7(c.id),
                ],
              }),
              i.jsx(lo, { id: c.id }),
              i.jsx("h4", {
                style: { margin: "10px 0 4px", color: f.cyan, fontSize: 14 },
                children: "Current active task",
              }),
              i.jsx("p", {
                style: { margin: 0, fontSize: 14.5, lineHeight: 1.5 },
                children: E1(c),
              }),
              i.jsx("h4", {
                style: { margin: "14px 0 4px", color: f.cyan, fontSize: 14 },
                children: "Latest findings",
              }),
              i.jsx("div", {
                style: { display: "grid", gap: 6 },
                children: ro(c).map((b, E) =>
                  i.jsxs(
                    "div",
                    {
                      style: {
                        display: "grid",
                        gridTemplateColumns: "minmax(110px, 170px) 1fr",
                        gap: 10,
                        fontSize: 13.5,
                        lineHeight: 1.45,
                        borderBottom: "1px dashed " + f.line,
                        paddingBottom: 5,
                      },
                      children: [
                        i.jsx("span", {
                          style: {
                            fontFamily: V,
                            color: f.amber,
                            fontSize: 12,
                          },
                          children: b[0],
                        }),
                        i.jsx("span", { children: b[1] }),
                      ],
                    },
                    E,
                  ),
                ),
              }),
              i.jsx("h4", {
                style: { margin: "14px 0 4px", color: f.cyan, fontSize: 14 },
                children: "Assigned Strategy Lab tests (S01–S50)",
              }),
              S && S.lab.length > 0
                ? i.jsx("div", {
                    style: { display: "grid", gap: 4 },
                    children: S.lab.map((b) =>
                      i.jsxs(
                        "div",
                        {
                          style: {
                            display: "grid",
                            gridTemplateColumns: "44px 1fr auto auto",
                            gap: 8,
                            fontSize: 13,
                            alignItems: "baseline",
                            borderBottom: "1px dashed " + f.line,
                            paddingBottom: 3,
                          },
                          children: [
                            i.jsx("span", {
                              style: {
                                fontFamily: V,
                                color: f.violet,
                                fontWeight: 700,
                              },
                              children: b.id,
                            }),
                            i.jsx("span", { children: b.name }),
                            i.jsx("span", {
                              style: {
                                fontFamily: V,
                                fontSize: 11.5,
                                color:
                                  b.status === "Promote candidate"
                                    ? f.green
                                    : b.status === "Rejected"
                                      ? f.red
                                      : f.amber,
                              },
                              children: b.status,
                            }),
                            i.jsx("span", {
                              style: {
                                fontFamily: V,
                                fontSize: 12,
                                color:
                                  b.net > 0
                                    ? f.green
                                    : b.net < 0
                                      ? f.red
                                      : f.dim,
                              },
                              children: xe(b.net, 2),
                            }),
                          ],
                        },
                        b.id,
                      ),
                    ),
                  })
                : i.jsx("p", {
                    style: { margin: 0, fontSize: 13.5, color: f.dim },
                    children: S
                      ? "No individual Lab tests S01–S50 are assigned to this specialist."
                      : "This is a core desk seat. It is not one of the 20 new specialists in the pod registry, so it has no individually assigned Lab tests.",
                  }),
              i.jsx("h4", {
                style: { margin: "14px 0 4px", color: f.cyan, fontSize: 14 },
                children: "Pod-specific strategies & rulesets",
              }),
              S && S.pod.length > 0
                ? i.jsx("div", {
                    style: { display: "grid", gap: 8 },
                    children: S.pod.map((b) =>
                      i.jsxs(
                        "div",
                        {
                          style: {
                            border: "1px solid " + f.line,
                            borderRadius: 8,
                            padding: "8px 10px",
                          },
                          children: [
                            i.jsxs("div", {
                              style: {
                                display: "flex",
                                gap: 8,
                                flexWrap: "wrap",
                                alignItems: "baseline",
                              },
                              children: [
                                i.jsx("span", {
                                  style: {
                                    fontFamily: V,
                                    color: f.magenta,
                                    fontWeight: 700,
                                  },
                                  children: b.id,
                                }),
                                i.jsx("span", {
                                  style: { fontWeight: 600 },
                                  children: b.name,
                                }),
                                i.jsx("span", {
                                  style: {
                                    fontFamily: V,
                                    fontSize: 11,
                                    color: f.amber,
                                  },
                                  children: "DEFINED · NOT YET RUN",
                                }),
                              ],
                            }),
                            i.jsxs("div", {
                              style: {
                                fontSize: 13,
                                marginTop: 4,
                                lineHeight: 1.45,
                              },
                              children: [
                                i.jsx("span", {
                                  style: { color: f.green },
                                  children: "Entry:",
                                }),
                                " ",
                                b.rule,
                              ],
                            }),
                            i.jsxs("div", {
                              style: {
                                fontSize: 13,
                                marginTop: 2,
                                lineHeight: 1.45,
                              },
                              children: [
                                i.jsx("span", {
                                  style: { color: f.red },
                                  children: "Exit:",
                                }),
                                " ",
                                b.exit,
                              ],
                            }),
                          ],
                        },
                        b.id,
                      ),
                    ),
                  })
                : i.jsx("p", {
                    style: { margin: 0, fontSize: 13.5, color: f.dim },
                    children:
                      "No pod-specific rulesets are listed for this seat in the pod registry.",
                  }),
              i.jsx("h4", {
                style: { margin: "14px 0 4px", color: f.cyan, fontSize: 14 },
                children: "Mode",
              }),
              i.jsx("p", {
                style: {
                  margin: 0,
                  fontSize: 13.5,
                  lineHeight: 1.5,
                  color: f.amber,
                },
                children:
                  "Paper trading only. This specialist places no live orders and uses no real money; every result above is from paper trades or backtests.",
              }),
            ],
          }),
        ],
      })
    : null;
}
function j5({ sel: l, onSel: a, onClose: d }) {
  const m = se.useRef(null);
  se.useEffect(() => {
    const h = m.current;
    if (!h) return;
    const c = h.getContext("2d");
    if (!c) return;
    let S = 0;
    const b = performance.now(),
      E = (N) => {
        const P = h.getBoundingClientRect(),
          R = Math.min(window.devicePixelRatio || 1, 2),
          U = Math.max(1, Math.round(P.width * R)),
          j = Math.max(1, Math.round(P.height * R));
        ((h.width !== U || h.height !== j) && ((h.width = U), (h.height = j)),
          c.setTransform(R, 0, 0, R, 0, 0));
        const F = P.width / 2,
          le = P.height / 2,
          z = Math.min(P.width, P.height) * 0.42;
        (c.clearRect(0, 0, P.width, P.height),
          (c.strokeStyle = "rgba(34,240,255,0.45)"),
          (c.lineWidth = 1.5));
        for (let M = 1; M <= 3; M++)
          (c.beginPath(),
            c.arc(F, le, (z * M) / 3, 0, Math.PI * 2),
            c.stroke());
        ((c.strokeStyle = "rgba(34,240,255,0.2)"),
          c.beginPath(),
          c.moveTo(F - z, le),
          c.lineTo(F + z, le),
          c.moveTo(F, le - z),
          c.lineTo(F, le + z),
          c.stroke());
        const ae = typeof globalThis.__radarSweepAngle === "number" ? globalThis.__radarSweepAngle : -Math.PI / 2;
        (c.save(), c.beginPath(), c.arc(F, le, z, 0, Math.PI * 2), c.clip());
        for (let M = 0; M < 18; M++) {
          const pe = ae - M * 0.04;
          ((c.strokeStyle =
            "rgba(57,255,136," + (0.32 * (1 - M / 18)).toFixed(3) + ")"),
            (c.lineWidth = 4),
            c.beginPath(),
            c.moveTo(F, le),
            c.lineTo(F + Math.cos(pe) * z, le + Math.sin(pe) * z),
            c.stroke());
        }
        (c.restore(),
          (c.strokeStyle = f.green),
          (c.lineWidth = 2.5),
          c.beginPath(),
          c.moveTo(F, le),
          c.lineTo(F + Math.cos(ae) * z, le + Math.sin(ae) * z),
          c.stroke(),
          (S = requestAnimationFrame(E)));
      };
    return ((S = requestAnimationFrame(E)), () => cancelAnimationFrame(S));
  }, []);
  const p = S0.find((h) => h.id === l) || null,
    g = [22, 34, 44];
  return i.jsxs("div", {
    className: "td-panel td-break",
    style: { marginTop: 4, borderColor: f.cyan, padding: 16 },
    children: [
      i.jsxs("div", {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 8,
          flexWrap: "wrap",
          marginBottom: 12,
        },
        children: [
          i.jsx("button", {
            className: "td-btn",
            onClick: d,
            style: { borderColor: f.cyan, color: f.cyan, fontSize: 13 },
            children: "← Contract Radar · Back to Full Floor",
          }),
          i.jsxs("h2", {
            className: "td-h",
            style: { margin: 0 },
            children: ["Floor Radar · ", S0.length, " real desk signals"],
          }),
          i.jsx("span", {
            style: {
              fontFamily: V,
              fontSize: 11,
              color: f.amber,
              letterSpacing: 1,
            },
            children: "PAPER ONLY · NO LIVE ORDERS",
          }),
        ],
      }),
      i.jsxs("div", {
        className: "td-radar-stage",
        children: [
          i.jsxs("div", {
            className: "td-radar-scope",
            children: [
              i.jsx("canvas", {
                ref: m,
                "aria-label": "Expanded floor radar with live sweeping beam",
              }),
              S0.map((h) => {
                const c = g[h.ring],
                  S = 50 + Math.cos(h.angle) * c,
                  b = 50 + Math.sin(h.angle) * c;
                return i.jsx(
                  "button",
                  {
                    type: "button",
                    className: "td-radar-blip" + (l === h.id ? " on" : ""),
                    style: { left: S + "%", top: b + "%", color: h.color },
                    title: h.liveTip || h.title,
                    onClick: () => a(l === h.id ? null : h.id),
                    children: h.tag,
                  },
                  h.id,
                );
              }),
            ],
          }),
          i.jsxs("div", {
            className: "td-radar-detail",
            children: [
              p
                ? i.jsxs("div", {
                    children: [
                      i.jsx("div", {
                        style: {
                          color: p.color,
                          fontWeight: 800,
                          fontSize: 18,
                        },
                        children: p.tag,
                      }),
                      i.jsx("div", {
                        style: { marginTop: 6, fontSize: 15, lineHeight: 1.4 },
                        children: p.title,
                      }),
                      i.jsxs("div", {
                        style: { color: f.dim, fontSize: 12, marginTop: 6 },
                        children: [p.cat, " · spotted by ", p.by, " · ", p.at],
                      }),
                      i.jsx("div", {
                        style: { marginTop: 10 },
                        children: i.jsx(i0, {
                          rows: p.rows.map((h) => [h[0], h[1]]),
                        }),
                      }),
                    ],
                  })
                : i.jsx("p", {
                    style: { margin: "0 0 10px", color: f.dim, fontSize: 13 },
                    children: "Tap a blip for the live signal details.",
                  }),
              i.jsx("div", {
                style: { display: "grid", gap: 8, marginTop: 12 },
                children: S0.map((h) =>
                  i.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "td-btn",
                      onClick: () => a(h.id),
                      style: {
                        textAlign: "left",
                        borderColor: h.color,
                        color: l === h.id ? h.color : f.text,
                        textTransform: "none",
                        letterSpacing: 0,
                      },
                      children: [
                        i.jsx("b", {
                          style: { color: h.color },
                          children: h.tag,
                        }),
                        " · ",
                        h.title,
                      ],
                    },
                    h.id,
                  ),
                ),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function D5({ onPick: l }) {
  const [a, d] = se.useState(0),
    [m, p] = se.useState(!1),
    [g, h] = se.useState(!1);
  se.useEffect(() => {
    if (m) return;
    const E = setInterval(() => d((N) => N + 1), 2600);
    return () => clearInterval(E);
  }, [m]);
  const c = B7.map((E, N) => B7[(a + N) % B7.length]),
    S = (ue == null ? void 0 : ue.recent_comms) || [],
    b = (E) =>
      i.jsxs(i.Fragment, {
        children: [
          S.map((N, P) => {
            const R = W5(N.bot),
              U = R ? lt(R) : null;
            return i.jsxs(
              "div",
              {
                className: P === 0 ? "td-break" : "",
                style: {
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 6,
                  alignItems: "center",
                  fontSize: 13,
                  padding: "6px 8px",
                  borderLeft: "3px solid " + (U ? U.color : f.cyan),
                  background: P === 0 ? "rgba(34,240,255,0.07)" : "transparent",
                },
                children: [
                  U
                    ? i.jsx("button", {
                        className: "td-btn",
                        style: {
                          padding: "2px 7px",
                          fontSize: 10.5,
                          color: U.color,
                        },
                        onClick: (j) => {
                          E && (j.stopPropagation(), l(U.id));
                        },
                        children: U.short,
                      })
                    : i.jsx("span", {
                        style: { color: f.cyan, fontFamily: V, fontSize: 11 },
                        children: N.source,
                      }),
                  i.jsx("span", {
                    style: { color: f.dim },
                    children: N.time_pt,
                  }),
                  i.jsx("span", { children: N.message }),
                ],
              },
              "feed-" + N.time_pt + "-" + P,
            );
          }),
          c.map((N, P) => {
            const R = lt(N.from),
              U = lt(N.to);
            return i.jsxs(
              "div",
              {
                className: P === 0 && S.length === 0 ? "td-break" : "",
                style: {
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 6,
                  alignItems: "center",
                  fontSize: 13,
                  padding: "6px 8px",
                  borderLeft: "3px solid " + R.color,
                  background: "transparent",
                },
                children: [
                  i.jsx("button", {
                    className: "td-btn",
                    style: {
                      padding: "2px 7px",
                      fontSize: 10.5,
                      color: R.color,
                    },
                    onClick: (j) => {
                      E && (j.stopPropagation(), l(R.id));
                    },
                    children: R.short,
                  }),
                  i.jsx("span", { style: { color: f.dim }, children: "→" }),
                  i.jsx("button", {
                    className: "td-btn",
                    style: {
                      padding: "2px 7px",
                      fontSize: 10.5,
                      color: U.color,
                    },
                    onClick: (j) => {
                      E && (j.stopPropagation(), l(U.id));
                    },
                    children: U.short,
                  }),
                  i.jsx("span", { children: N.msg }),
                ],
              },
              N.from + "-" + N.to + "-" + P,
            );
          }),
        ],
      });
  return i.jsxs(i.Fragment, {
    children: [
      i.jsxs("div", {
        className: "td-panel td-comms-card",
        style: { marginTop: 16, cursor: "pointer" },
        onClick: () => h(!0),
        role: "button",
        tabIndex: 0,
        onKeyDown: (E) => {
          (E.key === "Enter" || E.key === " ") && (E.preventDefault(), h(!0));
        },
        children: [
          i.jsxs("div", {
            className: "td-expand-head",
            style: {
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 8,
              flexWrap: "wrap",
              minHeight: 44,
            },
            children: [
              i.jsx("span", { className: "td-dot" }),
              i.jsx("h2", {
                className: "td-h",
                style: { margin: 0, flex: 1 },
                children: "Bullpen Floor Comms Board",
              }),
              i.jsx("button", {
                className: "td-btn" + (m ? " on" : ""),
                onClick: (E) => {
                  (E.stopPropagation(), p((N) => !N));
                },
                children: m ? "Resume" : "Pause to Read",
              }),
              i.jsx("button", {
                type: "button",
                className: "td-expand-btn",
                onClick: (E) => {
                  (E.stopPropagation(), h(!0));
                },
                children: "⤢ Expand",
              }),
            ],
          }),
          i.jsx("div", {
            className: "td-goldscroll",
            style: {
              display: "flex",
              flexDirection: "column",
              gap: 6,
              maxHeight: 320,
            },
            children: b(!1),
          }),
          i.jsx("p", {
            style: { color: f.dim, fontSize: 12, margin: "10px 0 0" },
            children:
              "Tap anywhere on this board to open the full Bullpen Floor Comms Board.",
          }),
        ],
      }),
      g &&
        i.jsx("div", {
          className: "td-comms-modal",
          role: "dialog",
          "aria-label": "Bullpen Floor Comms Board",
          onClick: () => h(!1),
          children: i.jsxs("div", {
            className: "td-comms-sheet",
            onClick: (E) => E.stopPropagation(),
            children: [
              i.jsxs("div", {
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 10,
                  flexWrap: "wrap",
                },
                children: [
                  i.jsx("span", { className: "td-dot" }),
                  i.jsx("h2", {
                    className: "td-h",
                    style: { margin: 0, flex: 1 },
                    children: "Bullpen Floor Comms Board",
                  }),
                  i.jsx("button", {
                    className: "td-btn" + (m ? " on" : ""),
                    onClick: () => p((E) => !E),
                    children: m ? "Resume" : "Pause to Read",
                  }),
                  i.jsx("button", {
                    type: "button",
                    className: "td-expand-btn",
                    onClick: () => h(!1),
                    children: "⤡ Contract",
                  }),
                  i.jsx("button", {
                    type: "button",
                    className: "td-comms-close",
                    onClick: () => h(!1),
                    children: "Close ✕",
                  }),
                ],
              }),
              i.jsx("div", {
                className: "td-comms-scroll",
                style: { display: "flex", flexDirection: "column", gap: 6 },
                children: b(!0),
              }),
            ],
          }),
        }),
    ],
  });
}
function L5({ kpi: l, onClose: a }) {
  const d = {
      border: "1px solid " + f.line,
      borderRadius: 8,
      padding: 12,
      background: "#070a1c",
    },
    m = {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: 12,
    },
    p = {
      equity: "Active Paper Equity · every paper account on the desk",
      btc: "Open & Watched Positions",
      promote: "Wave 3 Promote Candidates & Profitable Strategies",
      lev: "1x Leverage Benchmark",
    };
  return i.jsxs("div", {
    className: "td-panel td-break",
    style: { marginTop: 12, borderColor: f.cyan },
    children: [
      i.jsxs("div", {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 8,
          flexWrap: "wrap",
          marginBottom: 10,
        },
        children: [
          i.jsx("h2", {
            className: "td-h",
            style: { margin: 0 },
            children: p[l],
          }),
          i.jsx("button", {
            className: "td-btn",
            onClick: a,
            children: "Close ✕",
          }),
        ],
      }),
      l === "equity" &&
        i.jsxs("div", {
          style: m,
          children: [
            i.jsxs("div", {
              style: d,
              children: [
                i.jsx("b", {
                  style: { color: f.green },
                  children: "Spot Paper (Crypto Spot Trader)",
                }),
                i.jsx(i0, {
                  rows: [
                    ["Balance", D($.equity, 2)],
                    ["Started with", "$10,000.00 paper"],
                    ["Change", xe($.equity - 1e4, 2), $e($.equity - 1e4)],
                    ["Holding", "One Bitcoin buy plus cash"],
                    ["Updated", $.updated + " AM PT"],
                  ],
                }),
              ],
            }),
            i.jsxs("div", {
              style: d,
              children: [
                i.jsx("b", {
                  style: { color: f.orange },
                  children: "Futures Paper (Crypto Futures Trader)",
                }),
                i.jsx(i0, {
                  rows: [
                    ["Balance", D(H0.equity, 2)],
                    ["Started with", "$10,000.00 paper"],
                    ["Change", xe(H0.net, 2), $e(H0.net)],
                    ["Holding", "Nothing open (flat)"],
                    ["Updated", "11:56 AM PT"],
                  ],
                }),
              ],
            }),
            i.jsxs("div", {
              style: d,
              children: [
                i.jsx("b", {
                  style: { color: f.cyan },
                  children: "Active Spot + Futures",
                }),
                i.jsx(i0, {
                  rows: [
                    ["Combined", D(Ce.activeEquity, 2), f.green],
                    ["Started with", "$20,000.00 paper"],
                    ["Change", xe(Ce.activeNet, 2), $e(Ce.activeNet)],
                    ["Checked by", "Risk audit, 12:02 PM PT"],
                  ],
                }),
              ],
            }),
            i.jsxs("div", {
              style: d,
              children: [
                i.jsx("b", {
                  style: { color: f.violet },
                  children: "Strategy Lab Paper Portfolio",
                }),
                i.jsx(i0, {
                  rows: [
                    ["Combined", D($0.equity, 2)],
                    ["Started with", "$50,000.00 (50 strategies × $1,000)"],
                    ["Change", xe($0.net, 2), $e($0.net)],
                    [
                      "Open positions",
                      $0.open + " strategies holding a paper trade",
                    ],
                    ["Updated", "Paper loop tick #" + $0.tick + ", " + $0.asOf],
                  ],
                }),
              ],
            }),
            i.jsxs("div", {
              style: d,
              children: [
                i.jsx("b", {
                  style: { color: "#ffd166" },
                  children: "Daily-Signal Sleeves",
                }),
                i.jsx(i0, {
                  rows: [
                    ["Bitcoin sleeve", D(g0.btcEq, 2) + " · short 0.2140 BTC"],
                    ["Solana sleeve", D(g0.solEq, 2) + " · short 167.52 SOL"],
                    ["Started with", "$10,000.00 each"],
                    ["Updated", g0.asOf + " (separate daily strategy)"],
                  ],
                }),
              ],
            }),
            i.jsxs("div", {
              style: d,
              children: [
                i.jsx("b", {
                  style: { color: f.amber },
                  children: "Live Coinbase Account",
                }),
                i.jsx(i0, {
                  rows: [
                    ["Balance", "$0.00", f.amber],
                    ["Status", "Not funded; no live trading"],
                    ["Mode", "Everything on this page is paper money"],
                  ],
                }),
              ],
            }),
          ],
        }),
      l === "btc" &&
        i.jsxs("div", {
          style: m,
          children: [
            i.jsxs("div", {
              style: { ...d, borderColor: f.green },
              children: [
                i.jsxs("div", {
                  style: { display: "flex", justifyContent: "space-between" },
                  children: [
                    i.jsx("b", { children: "Spot · BTC/USD" }),
                    i.jsx("span", {
                      style: { color: f.green, fontWeight: 700 },
                      children: "OPEN LONG",
                    }),
                  ],
                }),
                i.jsx(i0, {
                  rows: [
                    [
                      "Size",
                      $.btcQty.toFixed(8) +
                        " BTC (about " +
                        D($.btcQty * $.btcEntry, 2) +
                        ")",
                    ],
                    ["Buy price", D($.btcEntry, 2) + " at 7:11 AM PT"],
                    ["Current price", D($.btcMark, 2)],
                    [
                      "Unrealized P&L",
                      xe($.btcUnreal, 2) + " before fees",
                      $e($.btcUnreal),
                    ],
                    [
                      "Take profit",
                      D($.btcTp, 2) + " (+3.5%), sell order resting",
                    ],
                    ["Stop loss", D($.btcStop, 2)],
                  ],
                }),
              ],
            }),
            i.jsxs("div", {
              style: d,
              children: [
                i.jsxs("div", {
                  style: { display: "flex", justifyContent: "space-between" },
                  children: [
                    i.jsx("b", { children: "Spot · SOL/USD" }),
                    i.jsx("span", {
                      style: { color: f.amber, fontWeight: 700 },
                      children: "FLAT · WATCHING",
                    }),
                  ],
                }),
                i.jsx(i0, {
                  rows: [
                    ["Position", "None"],
                    ["Price", D(be.last, 2)],
                    [
                      "Waiting for",
                      "A pullback that passes the no-chase check",
                    ],
                  ],
                }),
              ],
            }),
            i.jsxs("div", {
              style: d,
              children: [
                i.jsxs("div", {
                  style: { display: "flex", justifyContent: "space-between" },
                  children: [
                    i.jsx("b", { children: "Futures · BTC & SOL" }),
                    i.jsx("span", {
                      style: { color: f.amber, fontWeight: 700 },
                      children: "FLAT",
                    }),
                  ],
                }),
                i.jsx(i0, {
                  rows: [
                    ["Positions", "None open, no orders waiting"],
                    [
                      "Closed tests",
                      H0.closed +
                        " (" +
                        H0.wins +
                        " wins / " +
                        H0.losses +
                        " losses)",
                    ],
                    ["Net", xe(H0.net, 2), $e(H0.net)],
                  ],
                }),
              ],
            }),
            i.jsxs("div", {
              style: d,
              children: [
                i.jsxs("div", {
                  style: { display: "flex", justifyContent: "space-between" },
                  children: [
                    i.jsx("b", { children: "Daily sleeves" }),
                    i.jsx("span", {
                      style: { color: f.red, fontWeight: 700 },
                      children: "2 SHORTS",
                    }),
                  ],
                }),
                i.jsx(i0, {
                  rows: [
                    [
                      "BTC short",
                      g0.btcQty.toFixed(4) +
                        " BTC from " +
                        D(g0.btcEntry, 2) +
                        " · stop " +
                        D(g0.btcStop, 2),
                    ],
                    [
                      "SOL short",
                      g0.solQty.toFixed(2) +
                        " SOL from " +
                        D(g0.solEntry, 2) +
                        " · stop " +
                        D(g0.solStop, 2),
                    ],
                    ["As of", g0.asOf],
                  ],
                }),
              ],
            }),
            i.jsxs("div", {
              style: { ...d, gridColumn: "1 / -1" },
              children: [
                i.jsxs("b", {
                  style: { color: f.violet },
                  children: [
                    "Strategy Lab paper positions (",
                    $0.open,
                    " open · ",
                    $0.asOf,
                    ")",
                  ],
                }),
                i.jsx("div", {
                  className: "td-scroll",
                  style: { marginTop: 8 },
                  children: i.jsxs("table", {
                    className: "td-table",
                    children: [
                      i.jsx("thead", {
                        children: i.jsxs("tr", {
                          children: [
                            i.jsx("th", { children: "Strategy" }),
                            i.jsx("th", { children: "Name" }),
                            i.jsx("th", { children: "Coin" }),
                            i.jsx("th", { children: "Side" }),
                            i.jsx("th", {
                              className: "td-num",
                              children: "P&L so far",
                            }),
                          ],
                        }),
                      }),
                      i.jsx("tbody", {
                        children: T1.map((g) =>
                          i.jsxs(
                            "tr",
                            {
                              children: [
                                i.jsx("td", { children: g[0] }),
                                i.jsx("td", { children: g[1] }),
                                i.jsx("td", { children: g[2] }),
                                i.jsx("td", {
                                  style: {
                                    color: g[3] === "LONG" ? f.green : f.red,
                                  },
                                  children: g[3],
                                }),
                                i.jsx("td", {
                                  className: "td-num",
                                  style: { color: $e(g[4]) },
                                  children: xe(g[4], 2),
                                }),
                              ],
                            },
                            g[0],
                          ),
                        ),
                      }),
                    ],
                  }),
                }),
              ],
            }),
          ],
        }),
      l === "promote" &&
        i.jsxs("div", {
          style: m,
          children: [
            i.jsxs("div", {
              style: d,
              children: [
                i.jsx("b", {
                  style: { color: f.green },
                  children: "Promote candidates (4)",
                }),
                i.jsx(i0, {
                  rows: [
                    ["S50", "SOL 4h SuperTrend swing · +$117.14", f.green],
                    ["S44", "BTC 1h Bollinger reversion · +$46.04", f.green],
                    [
                      "S33",
                      "SOL 1h ATR volatility breakout · +$43.46",
                      f.green,
                    ],
                    ["S49", "SOL 15m ATR grid · +$7.34", f.green],
                  ],
                }),
              ],
            }),
            i.jsxs("div", {
              style: d,
              children: [
                i.jsx("b", { children: "What this means" }),
                i.jsx(i0, {
                  rows: [
                    [
                      "Profitable",
                      A0.profitable +
                        " of 50 strategies made money after fees in the backtest",
                    ],
                    ["Watch list", A0.watch + " strategies are worth watching"],
                    [
                      "Not promoted",
                      "None are officially promoted yet; each needs 20 paper trades first",
                    ],
                    [
                      "Allocation",
                      "Capital stays 100% in paper cash reserve until then",
                    ],
                  ],
                }),
              ],
            }),
          ],
        }),
      l === "lev" &&
        i.jsxs("div", {
          style: m,
          children: [
            i.jsxs("div", {
              style: d,
              children: [
                i.jsx("b", {
                  style: { color: f.cyan },
                  children: "Top strategies at different leverage",
                }),
                i.jsx(i0, {
                  rows: [
                    ["1x", "+$348.55 · 4.35% max drop · PASS", f.green],
                    ["2x", "+$578.91 · 8.76% max drop", f.amber],
                    [
                      "3x",
                      "+$662.30 · 14.95% max drop · FAILS 10% limit",
                      f.red,
                    ],
                  ],
                }),
              ],
            }),
            i.jsxs("div", {
              style: d,
              children: [
                i.jsx("b", { children: "What this means" }),
                i.jsx(i0, {
                  rows: [
                    [
                      "Plain English",
                      "Using no borrowed money (1x) keeps losses inside the safety limit. 3x earns more but can lose too much.",
                    ],
                    ["Plan", "Stay at 1x for Wave 3"],
                  ],
                }),
              ],
            }),
          ],
        }),
    ],
  });
}
const Cn = 0.04330335,
  O5 = 46185.8,
  A5 = 46834.3,
  y1 = 20016.99,
  M5 = 16.99,
  F5 = 10018.08,
  B5 = [
    "BTC-USD",
    "SOL-USD",
    "ETH-USD",
    "USELESS-USD",
    "KMNO-USD",
    "PNUT-USD",
    "PENGU-USD",
    "FARTCOIN-USD",
    "RAY-USD",
    "JTO-USD",
    "PYTH-USD",
    "W-USD",
    "ORCA-USD",
    "RENDER-USD",
    "HNT-USD",
    "DRIFT-USD",
    "BONK-USD",
    "WIF-USD",
    "POPCAT-USD",
    "TRUMP-USD",
    "MOODENG-USD",
    "PEARL-USD",
    "CARD-USD",
    "PONS-USD",
    "DATA-USD",
    "RITUAL-USD",
    "AXIS-USD",
    "STABLE-USD",
    "WHUF-USD",
  ];
function $l() {
  try {
    return new Date().toLocaleTimeString("en-US", {
      timeZone: "America/Los_Angeles",
      hour12: !1,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  } catch {
    return new Date().toLocaleTimeString("en-US", { hour12: !1 });
  }
}
function Vl(l, a) {
  if (!l.length || !Number.isFinite(a)) return;
  const d = l[l.length - 1];
  ((d[4] = a), (d[2] = Math.max(d[2], a)), (d[3] = Math.min(d[3], a)));
}
function k1(l, a) {
  if (!a || !Number.isFinite(a.last) || a.last <= 0) return;
  const d = _e[l];
  if (
    (d &&
      ((d.last = a.last),
      a.change24 != null &&
        Number.isFinite(a.change24) &&
        (d.chg24 = a.change24),
      a.high24 != null && Number.isFinite(a.high24) && (d.high24 = a.high24),
      a.low24 != null && Number.isFinite(a.low24) && (d.low24 = a.low24),
      a.source && (d.src = a.source),
      Vl(d.candles, a.last)),
    l === "BTC")
  ) {
    ((Ee.last = a.last),
      (Ee.bid = a.bid ?? a.last),
      (Ee.ask = a.ask ?? a.last),
      a.change24 != null && (Ee.change24 = a.change24),
      a.high24 != null && (Ee.high24 = a.high24),
      a.low24 != null && (Ee.low24 = a.low24),
      Vl(Ee.candles, a.last));
    const m = a.last - A5;
    (($.btcMark = a.last),
      ($.btcUnreal = (a.last - O5) * Cn),
      ($.equity = F5 + m * Cn),
      (Ce.activeEquity = y1 + m * Cn),
      (Ce.activeNet = M5 + m * Cn),
      (Ce.btcExposure = Cn * a.last),
      ql[0] && (ql[0].net = $.btcUnreal));
    const p = S0.find((g) => g.id === "btc");
    p &&
      (p.rows = globalThis.__bullpenRadarRows || [
        ["Position", "Bought 0.04330335 BTC at $46,185.80 (7:11 AM PST)"],
        ["Current price", D(a.last, 2)],
        ["Profit so far", xe($.btcUnreal, 2) + " before fees"],
        ["Take profit", "Sell at $47,340.50 (+3.5%), order already waiting"],
        ["Stop loss", "$45,411.61"],
      ]);
  }
  l === "SOL" &&
    ((be.last = a.last),
    (be.bid = a.bid ?? a.last),
    (be.ask = a.ask ?? a.last),
    a.change24 != null && (be.change24 = a.change24),
    a.high24 != null && (be.high24 = a.high24),
    a.low24 != null && (be.low24 = a.low24),
    Vl(be.candles, a.last));
}
const Pa = "el_hefe_last_live_prices_v1";
function I5() {
  var l, a, d, m;
  try {
    const p = window.localStorage.getItem(Pa);
    if (!p) return null;
    const g = JSON.parse(p),
      h =
        (a = (l = g == null ? void 0 : g.quotes) == null ? void 0 : l.BTC) ==
        null
          ? void 0
          : a.last,
      c =
        (m = (d = g == null ? void 0 : g.quotes) == null ? void 0 : d.SOL) ==
        null
          ? void 0
          : m.last;
    return !g || !Number.isFinite(h) || !Number.isFinite(c) || h <= 0 || c <= 0
      ? null
      : g;
  } catch {
    return null;
  }
}
function Kl(l) {
  var a, d, m, p;
  try {
    const g = {};
    for (const h of ot) {
      const c = _e[h];
      !c ||
        !(c.last > 0) ||
        (g[h] = {
          last: c.last,
          change24: c.chg24,
          high24: c.high24,
          low24: c.low24,
          source: c.src,
        });
    }
    if (
      (Ee.last > 0 &&
        (g.BTC = {
          last: Ee.last,
          bid: Ee.bid,
          ask: Ee.ask,
          change24: Ee.change24,
          high24: Ee.high24,
          low24: Ee.low24,
          source: ((a = g.BTC) == null ? void 0 : a.source) || "Coinbase",
        }),
      be.last > 0 &&
        (g.SOL = {
          last: be.last,
          bid: be.bid,
          ask: be.ask,
          change24: be.change24,
          high24: be.high24,
          low24: be.low24,
          source: ((d = g.SOL) == null ? void 0 : d.source) || "Coinbase",
        }),
      !(((m = g.BTC) == null ? void 0 : m.last) > 0) ||
        !(((p = g.SOL) == null ? void 0 : p.last) > 0))
    )
      return;
    window.localStorage.setItem(
      Pa,
      JSON.stringify({ at: Date.now(), source: l, quotes: g }),
    );
  } catch {}
}
function _5() {
  const l = I5();
  if (!l) return !1;
  for (const [a, d] of Object.entries(l.quotes))
    d && Number.isFinite(d.last) && d.last > 0 && k1(a, d);
  return !0;
}
const ya = _5(),
  ja = "el_hefe_last_desk_feed_v1",
  Sa = "4f9dc9ac03d3859eef9281fc57c7abb7",
  Da = {
    "market-intel-signals": "intel",
    "crypto-spot-trader": "spot",
    "crypto-futures-trader": "futures",
    "strategy-backtest-lab": "lab",
    "risk-liquidation-manager": "risk",
    "performance-ledger-analyst": "ledger",
    "trend-momentum-pod": "momentum",
    "mean-reversion-pod": "meanrev",
    "breakout-strategy-pod": "breakout",
    "funding-basis-analyst": "basis",
    "regime-volatility-classifier": "regime",
    "meme-coin-listing-sniper": "meme",
    "utc-drop-window-scout": "xlist",
    "solana-ecosystem-scanner": "solscan",
    "volume-spike-detector": "volspike",
    "social-sentiment-radar": "social",
    "btc-spot-specialist": "slip",
    "sol-spot-specialist": "latency",
    "btc-perp-specialist": "maker",
    "sol-perp-specialist": "grid",
    "orderbook-liquidity-analyst": "book",
    "fee-slippage-auditor": "fees",
    "drawdown-circuit-breaker": "dd",
    "correlation-exposure-guard": "qa",
    "post-trade-reviewer": "ptr",
    "capital-allocation-manager": "capital",
  };
let ue = null,
  W7 = null,
  Ql = 0;
function Xl(l) {
  var a;
  return (
    !!l &&
    Number.isFinite(
      (a = l.equity) == null ? void 0 : a.combined_paper_equity,
    ) &&
    !!l.pods &&
    Array.isArray(l.bots)
  );
}
function U5() {
  try {
    const l = window.localStorage.getItem(ja);
    if (!l) return null;
    const a = JSON.parse(l);
    return Xl(a) ? a : null;
  } catch {
    return null;
  }
}
function z5(l) {
  try {
    window.localStorage.setItem(ja, JSON.stringify(l));
  } catch {}
}
function La(l) {
  ((ue = l), (W7 = Ee.last > 0 ? Ee.last : W7), (Ql += 1));
}
function xa(l) {
  return l.toLowerCase().replace(/[^a-z0-9]+/g, "");
}
function e0(l) {
  if (!ue) return null;
  const a = ue.bots.find((p) => Da[p.id] === l || p.id === l);
  if (a) return a;
  const d = M0.find((p) => p.id === l);
  if (!d) return null;
  const m = xa(d.name);
  return ue.bots.find((p) => xa(p.name) === m) || null;
}
function W5(l) {
  return Da[l] || null;
}
async function H5() {
  var d, m;
  try {
    const g =
      (m =
        (d = (await mt("https://api.github.com/gists/" + Sa)).files) == null
          ? void 0
          : d["live-desk-state.json"]) == null
        ? void 0
        : m.content;
    if (g) {
      const h = JSON.parse(g);
      if (Xl(h)) return h;
    }
  } catch {}
  const l = await fetch(
    "https://gist.githubusercontent.com/jschnepple-hash/" +
      Sa +
      "/raw/live-desk-state.json?t=" +
      Date.now(),
    { cache: "no-store" },
  );
  if (!l.ok) throw new Error("desk feed " + l.status);
  const a = await l.json();
  if (!Xl(a)) throw new Error("bad desk feed");
  return a;
}
const va = (() => {
  const l = U5();
  return l ? (La(l), !0) : !1;
})();
function Oa() {
  return !ue || !W7 || !(Ee.last > 0) ? 0 : (Ee.last - W7) * Cn;
}
function bspAllDeskPositions() {
  const bp = (ue && ue.bullpen) || {};
  const out = [];
  ((ue && ue.bots) || []).forEach(bt => {
    const a = Array.isArray(bt.positions) ? bt.positions : [];
    const b = Array.isArray(bt.open_positions) ? bt.open_positions : [];
    (a.length ? a : b).forEach(ps => { if (ps && typeof ps === "object") out.push(ps); });
  });
  const key = ps => {
    const pair = String(ps.pair || ps.symbol || ps.product_id || ps.contract || "").toUpperCase().replace(/-/g, "/");
    const entry = Number(ps.entry != null ? ps.entry : ps.entry_price);
    return pair + "|" + (isFinite(entry) ? String(Math.round(entry * 1e8) / 1e8) : "");
  };
  const seen = new Set(out.map(key));
  [bp.spot_desk, bp.futures_desk, bp.market_intel_desk, bp.market_intel].forEach(desk => {
    if (!desk || typeof desk !== "object") return;
    const list = Array.isArray(desk.positions) ? desk.positions : (Array.isArray(desk.open_positions) ? desk.open_positions : (Array.isArray(desk.active_trades) ? desk.active_trades : []));
    list.forEach(ps => {
      if (!ps || typeof ps !== "object") return;
      const k = key(ps);
      if (seen.has(k)) return;
      seen.add(k);
      out.push(ps);
    });
  });
  return out;
}
function bspAllDeskOpenCount() {
  const bp = (ue && ue.bullpen) || {};
  const out = [];
  (ue.bots || []).forEach(bt => {
    const a = Array.isArray(bt.positions) ? bt.positions : [];
    const b = Array.isArray(bt.open_positions) ? bt.open_positions : [];
    (a.length ? a : b).forEach(ps => { if (ps && typeof ps === "object") out.push(ps); });
  });
  const key = ps => {
    const pair = String(ps.pair || ps.symbol || ps.product_id || ps.contract || "").toUpperCase().replace(/-/g, "/");
    const entry = Number(ps.entry != null ? ps.entry : ps.entry_price);
    // Full entry precision: rounding to 4 decimals merged different positions (26-bot ADA 0.123738558 and
    // Market Intel ADA 0.12372), so this count came out lower than the Unrealized P&L open count.
    return pair + "|" + (isFinite(entry) ? String(Math.round(entry * 1e8) / 1e8) : "");
  };
  const seen = new Set(out.map(key));
  let count = out.length;
  [bp.spot_desk, bp.futures_desk, bp.market_intel_desk, bp.market_intel].forEach(desk => {
    if (!desk || typeof desk !== "object") return;
    const list = Array.isArray(desk.positions) ? desk.positions : (Array.isArray(desk.open_positions) ? desk.open_positions : (Array.isArray(desk.active_trades) ? desk.active_trades : []));
    list.forEach(ps => {
      if (!ps || typeof ps !== "object") return;
      const k = key(ps);
      if (seen.has(k)) return;
      seen.add(k);
      count++;
    });
  });
  return count;
}
function bspEquitySplit() {
  try {
    if (!ue || !ue.bots || !ue.equity) return null;
    let sp = 0, fp = 0;
    ue.bots.forEach((b) => {
      const e = Number(b.equity) || 0;
      if (/spot/i.test(b.venue || "")) sp += e;
      else fp += e;
    });
    const eq = ue.equity;
    const book = Number(eq.all26_book_equity);
    const pods = sp + fp;
    if (Number.isFinite(book) && pods > 0 && Math.abs(book - pods) > 0.005) {
      const k = book / pods;
      sp *= k;
      fp *= k;
    }
    let spot = sp + (Number(eq.spot_equity) || 0) + (Number(eq.market_intel_equity) || 0);
    let fut = fp + (Number(eq.futures_equity) || 0);
    let total = Number(I7());
    if (!Number.isFinite(total)) total = Number(eq.combined_paper_equity);
    if (!Number.isFinite(total)) total = spot + fut;
    fut += Math.round((total - (spot + fut)) * 100) / 100;
    spot = Math.round(spot * 100) / 100;
    fut = Math.round(fut * 100) / 100;
    return { spot: spot, fut: fut, total: total };
  } catch (e) {
    return null;
  }
}
function I7() {
  return ue ? ue.equity.combined_paper_equity + Oa() : Ce.activeEquity;
}
function _7() {
  return ue ? ue.equity.combined_pnl + Oa() : Ce.activeNet;
}
function E1(l) {
  const a = e0(l.id);
  return (a == null ? void 0 : a.doing) || l.doing;
}
function $5(l) {
  const a = l.quotes || {};
  let d = !1;
  for (const [m, p] of Object.entries(a))
    p && Number.isFinite(p.last) && p.last > 0 && (k1(m, p), (d = !0));
  return (
    !d &&
      l.btc &&
      l.sol &&
      (k1("BTC", { last: l.btc, source: l.source || "Coinbase" }),
      k1("SOL", { last: l.sol, source: l.source || "Coinbase" }),
      (d = !0)),
    d
  );
}
async function mt(l) {
  const a = new AbortController(),
    d = window.setTimeout(() => a.abort(), 8e3);
  try {
    const m = await fetch(l, { cache: "no-store", signal: a.signal });
    if (!m.ok) throw new Error("HTTP " + m.status);
    if (
      l.startsWith("/api/") &&
      !(m.headers.get("content-type") || "").includes("json")
    )
      throw new Error("not json");
    return await m.json();
  } finally {
    window.clearTimeout(d);
  }
}
const H7 = {
    BTC: "XBTUSD",
    SOL: "SOLUSD",
    ETH: "ETHUSD",
    USELESS: "USELESSUSD",
    KMNO: "KMNOUSD",
    PNUT: "PNUTUSD",
    PENGU: "PENGUUSD",
    FARTCOIN: "FARTCOINUSD",
    RAY: "RAYUSD",
    JUP: "JUPUSD",
    JTO: "JTOUSD",
    PYTH: "PYTHUSD",
    W: "WUSD",
    ORCA: "ORCAUSD",
    RENDER: "RENDERUSD",
    HNT: "HNTUSD",
    DRIFT: "DRIFTUSD",
    BONK: "BONKUSD",
    WIF: "WIFUSD",
    POPCAT: "POPCATUSD",
    TRUMP: "TRUMPUSD",
    MEW: "MEWUSD",
    MOODENG: "MOODENGUSD",
  },
  Jl = new Set(["JUP", "MEW"]);
let bn = null;
async function V5(l, a, d) {
  let m = 0;
  async function p() {
    for (; m < l.length;) {
      const g = m++;
      await d(l[g]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(a, l.length) }, () => p()));
}
function wa(l) {
  if (!l.length) return l;
  const a = [l[0]];
  for (let d = 1; d < l.length; d++) {
    let m = a[a.length - 1];
    const p = l[d];
    let g = 0;
    for (; p[0] - m[0] > 900 && g < 8;) {
      const h = m[0] + 900,
        c = m[4];
      (a.push([h, c, c, c, c, 0]), (m = a[a.length - 1]), g++);
    }
    a.push(p);
  }
  return a;
}
const Zl = new Map();
async function K5(l) {
  const a = Zl.get(l);
  if (a && Date.now() - a.at < 3e4) return a;
  try {
    const d = await mt(
        "https://api.exchange.coinbase.com/products/" + l + "-USD/stats",
      ),
      m = {
        at: Date.now(),
        open24: Number(d.open) || null,
        high24: Number(d.high) || null,
        low24: Number(d.low) || null,
      };
    return (Zl.set(l, m), m);
  } catch {
    return a || { open24: null, high24: null, low24: null };
  }
}
async function G5(l, a = !1) {
  var m;
  const d = l + "-USD";
  try {
    const p = await mt(
        "https://api.exchange.coinbase.com/products/" + d + "/ticker",
      ),
      g = Number(p.price);
    if (!Number.isFinite(g) || g <= 0) throw new Error("bad ticker");
    const h = a
        ? await K5(l)
        : Zl.get(l) || { open24: null, high24: null, low24: null },
      c = h.open24 && h.open24 > 0 ? ((g - h.open24) / h.open24) * 100 : null;
    return {
      last: g,
      bid: Number(p.bid) || g,
      ask: Number(p.ask) || g,
      open24: h.open24,
      high24: h.high24,
      low24: h.low24,
      change24: c,
      source: "Coinbase",
    };
  } catch {
    const p = await mt("https://api.coinbase.com/v2/prices/" + d + "/spot"),
      g = Number((m = p.data) == null ? void 0 : m.amount);
    if (!Number.isFinite(g) || g <= 0) throw new Error("bad coinbase spot");
    return { last: g, bid: g, ask: g, source: "Coinbase" };
  }
}
async function q5(l) {
  var g, h, c, S, b, E, N;
  const a = l.map((P) => H7[P]).filter(Boolean);
  if (!a.length) return {};
  const m =
      (await mt("https://api.kraken.com/0/public/Ticker?pair=" + a.join(",")))
        .result || {},
    p = {};
  for (const P of l) {
    const R = (H7[P] || "").toUpperCase(),
      U =
        Object.keys(m).find((z) => z.toUpperCase() === R) ||
        Object.keys(m).find((z) => z.toUpperCase().includes(P)),
      j = U ? m[U] : null,
      F = Number((g = j == null ? void 0 : j.c) == null ? void 0 : g[0]);
    if (!j || !Number.isFinite(F) || F <= 0) continue;
    const le = Number(j.o);
    p[P] = {
      last: F,
      bid: Number((h = j.b) == null ? void 0 : h[0]) || F,
      ask: Number((c = j.a) == null ? void 0 : c[0]) || F,
      open24: Number.isFinite(le) ? le : null,
      high24:
        Number(
          ((S = j.h) == null ? void 0 : S[1]) ??
            ((b = j.h) == null ? void 0 : b[0]),
        ) || null,
      low24:
        Number(
          ((E = j.l) == null ? void 0 : E[1]) ??
            ((N = j.l) == null ? void 0 : N[0]),
        ) || null,
      change24: Number.isFinite(le) && le > 0 ? ((F - le) / le) * 100 : null,
      source: "Kraken",
    };
  }
  return p;
}
let ka = 0,
  Gl = 0;
async function Y5() {
  var b, E, N, P;
  const l = {},
    a = [],
    d = ot.filter((R) => !Jl.has(R)),
    m = d.filter((R) => R !== "BTC" && R !== "SOL" && R !== "ETH"),
    p = ka === 0;
  ka += 1;
  const g = p
    ? d
    : [
        "BTC",
        "SOL",
        "ETH",
        ...Array.from(
          { length: Math.min(8, m.length) },
          (R, U) => m[(Gl + U) % m.length],
        ),
      ];
  (!p && m.length && (Gl = (Gl + 8) % m.length),
    await V5(g, 4, async (R) => {
      try {
        l[R] = await G5(R, R === "BTC" || R === "SOL" || R === "ETH");
      } catch {
        a.push(R);
      }
    }));
  const h = [...Jl, ...a.filter((R) => H7[R])];
  try {
    Object.assign(l, await q5(h));
  } catch {}
  const c = new Set(
      Object.values(l)
        .map((R) => R.source)
        .filter(Boolean),
    ),
    S = c.size > 1 ? [...c].sort().join(" + ") : [...c][0] || "Coinbase";
  return {
    quotes: l,
    btc:
      ((b = l.BTC) == null ? void 0 : b.last) ??
      ((E = _e.BTC) == null ? void 0 : E.last) ??
      null,
    sol:
      ((N = l.SOL) == null ? void 0 : N.last) ??
      ((P = _e.SOL) == null ? void 0 : P.last) ??
      null,
    source: S,
  };
}
async function Q5(l) {
  if (!Jl.has(l))
    try {
      const d = await mt(
          "https://api.exchange.coinbase.com/products/" +
            l +
            "-USD/candles?granularity=900",
        ),
        m = wa(
          d
            .map((p) => [
              Number(p[0]),
              Number(p[3]),
              Number(p[2]),
              Number(p[1]),
              Number(p[4]),
              Number(p[5]),
            ])
            .filter((p) => p.every((g) => Number.isFinite(g)))
            .sort((p, g) => p[0] - g[0]),
        ).slice(-64);
      if (m.length >= 8) return { candles: m, source: "Coinbase" };
    } catch {}
  const a = H7[l];
  if (a) {
    const m =
        (
          await mt(
            "https://api.kraken.com/0/public/OHLC?pair=" + a + "&interval=15",
          )
        ).result || {},
      p = Object.keys(m).find((c) => c !== "last"),
      g = p ? m[p] : [],
      h = wa(
        g
          .map((c) => [
            Number(c[0]),
            Number(c[1]),
            Number(c[2]),
            Number(c[3]),
            Number(c[4]),
            Number(c[6]),
          ])
          .filter((c) => c.every((S) => Number.isFinite(S))),
      ).slice(-64);
    if (h.length >= 8) return { candles: h, source: "Kraken" };
  }
  throw new Error("no live candles");
}
async function X5(l) {
  const a = _e[l];
  if (!a) return;
  const d = a.pair.includes("/") ? a.pair.replace("/", "-") : a.pair;
  let m = null,
    p = null;
  if (bn !== !1)
    try {
      const g = await mt("/api/candles?pair=" + encodeURIComponent(d));
      g.ok &&
        Array.isArray(g.candles) &&
        g.candles.length >= 8 &&
        ((m = g.candles), (p = g.source || "Coinbase"), (bn = !0));
    } catch {
      bn = !1;
    }
  if (!m)
    try {
      const g = await Q5(l);
      ((m = g.candles), (p = g.source));
    } catch {
      return;
    }
  ((a.candles = m),
    p && (a.src = p),
    l === "BTC" && (c0["BTC/USD"].candles = m),
    l === "SOL" && (c0["SOL/USD"].candles = m));
}
function J5() {
  const [l, a] = se.useState({
    btc: null,
    sol: null,
    at: null,
    source: null,
    status: "loading",
    dir: 0,
    seq: 0,
  });
  return (
    se.useEffect(() => {
      let d = !0,
        m = null;
      const p = (E, N) => {
          var j, F;
          if (!d) return;
          const P = ((j = _e.BTC) == null ? void 0 : j.last) ?? Ee.last,
            R = ((F = _e.SOL) == null ? void 0 : F.last) ?? be.last,
            U = m == null ? 0 : P > m ? 1 : P < m ? -1 : 0;
          ((m = P),
            a((le) => ({
              btc: P,
              sol: R,
              at: $l(),
              source: E || le.source,
              status: N,
              dir: U,
              seq: le.seq + 1,
            })));
        },
        g = async () => {
          try {
            let E = null;
            if (bn !== !1)
              try {
                if (((E = await mt("/api/live-prices")), E && E.btc && E.sol))
                  bn = !0;
                else throw new Error("incomplete api payload");
              } catch {
                ((bn = !1), (E = null));
              }
            if ((E || (E = await Y5()), !d)) return;
            if ($5(E) && E.btc && E.sol) {
              (Kl(E.source || "Coinbase"), p(E.source || "Coinbase", "live"));
              return;
            }
            throw new Error("incomplete live payload");
          } catch {
            if (!d) return;
            m != null
              ? a((E) => ({ ...E, status: "stale", seq: E.seq + 1, at: $l() }))
              : a((E) => ({ ...E, status: "snapshot", seq: E.seq + 1 }));
          }
        };
      g();
      const h = window.setInterval(g, 3e3);
      let c = null,
        S = 0;
      const b = () => {
        try {
          c = new WebSocket("wss://ws-feed.exchange.coinbase.com");
        } catch {
          S = window.setTimeout(b, 4e3);
          return;
        }
        (c.addEventListener("open", () => {
          c == null ||
            c.send(
              JSON.stringify({
                type: "subscribe",
                product_ids: B5,
                channels: ["ticker"],
              }),
            );
        }),
          c.addEventListener("message", (E) => {
            var N, P;
            try {
              const R = JSON.parse(String(E.data));
              if (R.type !== "ticker" || !R.product_id || !R.price) return;
              const U = Number(R.price);
              if (!Number.isFinite(U) || U <= 0) return;
              const j = R.product_id.replace("-USD", ""),
                F = Number(R.open_24h),
                le = Number.isFinite(F) && F > 0 ? ((U - F) / F) * 100 : null;
              (k1(j, {
                last: U,
                bid: Number(R.best_bid) || U,
                ask: Number(R.best_ask) || U,
                open24: Number.isFinite(F) ? F : null,
                high24: Number(R.high_24h) || null,
                low24: Number(R.low_24h) || null,
                change24: le,
                source: "Coinbase",
              }),
                j === "BTC" || j === "SOL"
                  ? (((N = _e.BTC) == null ? void 0 : N.last) ?? 0) > 0 &&
                    (((P = _e.SOL) == null ? void 0 : P.last) ?? 0) > 0 &&
                    (Kl("Coinbase"), p(null, "live"))
                  : (Kl("Coinbase"),
                    a((z) => ({
                      ...z,
                      seq: z.seq + 1,
                      at: $l(),
                      source: z.source || "Coinbase",
                    }))));
            } catch {}
          }),
          c.addEventListener("close", () => {
            S = window.setTimeout(b, 2500);
          }));
      };
      return (
        b(),
        () => {
          ((d = !1), window.clearInterval(h), window.clearTimeout(S));
          try {
            c == null || c.close();
          } catch {}
        }
      );
    }, []),
    l
  );
}
const Aa = "el_hefe_desk_halted_v1";
function Z5() {
  try {
    return window.localStorage.getItem(Aa) === "1";
  } catch {
    return !1;
  }
}
function Ta(l) {
  try {
    window.localStorage.setItem(Aa, l ? "1" : "0");
  } catch {}
}
function Ca({ onClick: l }) {
  return i.jsx("button", {
    type: "button",
    className: "td-panic",
    onClick: l,
    children: "🚨 PANIC HALT",
  });
}
function e4({ onCancel: l, onConfirm: a }) {
  return i.jsx("div", {
    className: "td-modal-back",
    onClick: l,
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "Emergency Halt All 26 Bots?",
    children: i.jsxs("div", {
      className: "td-modal",
      onClick: (d) => d.stopPropagation(),
      style: {
        borderColor: "#ff3b7f",
        boxShadow: "0 0 28px rgba(255,59,127,0.35)",
      },
      children: [
        i.jsx("h2", {
          className: "td-h",
          style: { marginTop: 0, color: "#ff3b7f" },
          children: "Emergency Halt All 26 Bots?",
        }),
        i.jsx("p", {
          style: { margin: "0 0 14px", fontSize: 14, lineHeight: 1.5 },
          children:
            "This pauses the paper desk on this device. Cancel leaves every bot running.",
        }),
        i.jsxs("div", {
          style: { display: "flex", gap: 8, flexWrap: "wrap" },
          children: [
            i.jsx("button", {
              type: "button",
              className: "td-btn td-panic-confirm",
              onClick: a,
              children: "CONFIRM EMERGENCY HALT",
            }),
            i.jsx("button", {
              type: "button",
              className: "td-btn",
              onClick: l,
              children: "Cancel",
            }),
          ],
        }),
      ],
    }),
  });
}
function ba() {
  const [l, a] = se.useState(!1);
  return i.jsxs("button", {
    type: "button",
    className: "td-reload" + (l ? " spin" : ""),
    onClick: () => {
      (a(!0), window.location.reload());
    },
    children: [
      i.jsx("span", { className: "ico", "aria-hidden": "true", children: "↻" }),
      " Reload",
    ],
  });
}
function t4({ live: l, halted: a }) {
  return a
    ? i.jsx("span", { className: "td-livepill halted", children: "● HALTED" })
    : l.status === "live" && l.btc && l.sol
      ? i.jsxs("span", {
          className: "td-livepill live",
          children: [
            "● LIVE · ",
            l.at,
            " PT · ",
            l.source,
            " · BTC ",
            D(l.btc, 2),
            " · SOL ",
            D(l.sol, 2),
          ],
        })
      : l.status === "stale"
        ? i.jsxs("span", {
            className: "td-livepill snap",
            children: [
              "● STALE · last real tick ",
              l.at,
              " PT · ",
              l.source,
              " · holding last Coinbase/Kraken prices",
            ],
          })
        : l.status === "snapshot"
          ? i.jsxs("span", {
              className: "td-livepill snap",
              children: [
                "CONNECTING · waiting for Coinbase/Kraken · desk snapshot ",
                $.updated,
                " PT",
              ],
            })
          : i.jsx("span", {
              className: "td-livepill snap",
              children: "CONNECTING TO LIVE PRICES…",
            });
}
function n4(l) {
  return `// El Hefé Desk · iPhone Widget (Scriptable)
// PAPER ONLY · NO LIVE ORDERS
// Uses public Coinbase/Kraken spot feeds. No auth cookies required.
const APP_URL = ${JSON.stringify(l)};
const BTC_QTY = 0.04330335;
const BTC_ENTRY = 46185.80;
const BTC_MARK_BASE = 46834.30;
const ACTIVE_EQ_BASE = 20016.99;

async function coinbaseSpot(pair) {
  const req = new Request("https://api.coinbase.com/v2/prices/" + pair + "/spot");
  const j = await req.loadJSON();
  const v = Number(j && j.data && j.data.amount);
  if (!v) throw new Error("bad coinbase " + pair);
  return v;
}
async function krakenSpot(pair) {
  const req = new Request("https://api.kraken.com/0/public/Ticker?pair=" + pair);
  const j = await req.loadJSON();
  const key = Object.keys(j.result || {})[0];
  const v = Number(j.result[key].c[0]);
  if (!v) throw new Error("bad kraken " + pair);
  return v;
}
async function liveSpot(cbPair, krPair) {
  try { return { px: await coinbaseSpot(cbPair), source: "Coinbase" }; }
  catch (e) { return { px: await krakenSpot(krPair), source: "Kraken" }; }
}
function usd(n, d) { return "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }); }
function signed(n, d) { return (n < 0 ? "-" : n > 0 ? "+" : "") + usd(Math.abs(n), d); }

const btc = await liveSpot("BTC-USD", "XBTUSD");
const sol = await liveSpot("SOL-USD", "SOLUSD");
const pnl = (btc.px - BTC_ENTRY) * BTC_QTY;
const equity = ACTIVE_EQ_BASE + (btc.px - BTC_MARK_BASE) * BTC_QTY;
const source = btc.source === sol.source ? btc.source : (btc.source + " + " + sol.source);
const now = new Date().toLocaleTimeString("en-US", { timeZone: "America/Los_Angeles", hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" });

const w = new ListWidget();
w.backgroundColor = new Color("#090c12");
w.url = APP_URL;
const title = w.addText("EL HEFÉ DESK · PAPER");
title.font = Font.boldSystemFont(11);
title.textColor = new Color("#d4af37");
w.addSpacer(6);
const eq = w.addText(usd(equity, 2));
eq.font = Font.boldSystemFont(22);
eq.textColor = new Color("#39ff88");
const eqk = w.addText("Active Paper Equity");
eqk.font = Font.systemFont(11);
eqk.textColor = new Color("#8b95c9");
w.addSpacer(6);
const pnlT = w.addText("BTC Long  " + signed(pnl, 2));
pnlT.font = Font.boldSystemFont(16);
pnlT.textColor = new Color(pnl >= 0 ? "#39ff88" : "#ff4d6d");
const px = w.addText("BTC " + usd(btc.px, 2) + "   SOL " + usd(sol.px, 2));
px.font = Font.systemFont(12);
px.textColor = Color.white();
w.addSpacer(4);
const foot = w.addText("LIVE · " + now + " PT · " + source);
foot.font = Font.systemFont(10);
foot.textColor = new Color("#22f0ff");
if (config.runsInWidget) Script.setWidget(w);
else w.presentMedium();
Script.complete();
`;
}
function r4({ onClose: l }) {
  const [a, d] = se.useState(!1),
    m = typeof window < "u" ? new URL(".", window.location.href).href : "./",
    p = n4(m),
    g = async () => {
      try {
        (await navigator.clipboard.writeText(p), d(!0));
      } catch {
        d(!1);
      }
    };
  return i.jsx("div", {
    className: "td-modal-back",
    onClick: l,
    role: "dialog",
    "aria-label": "iPhone Widget",
    children: i.jsxs("div", {
      className: "td-modal",
      onClick: (h) => h.stopPropagation(),
      children: [
        i.jsxs("div", {
          style: {
            display: "flex",
            justifyContent: "space-between",
            gap: 8,
            alignItems: "center",
            flexWrap: "wrap",
          },
          children: [
            i.jsx("h2", {
              className: "td-h",
              style: { margin: 0 },
              children: "iPhone Widget · Scriptable",
            }),
            i.jsx("button", {
              className: "td-btn",
              onClick: l,
              children: "Close ✕",
            }),
          ],
        }),
        i.jsx("p", {
          style: { color: f.dim, fontSize: 13, lineHeight: 1.5 },
          children:
            "Copy this script into the Scriptable app on iPhone. It pulls live BTC/SOL from public Coinbase feeds, falls back to Kraken, recomputes Active Paper Equity and the open BTC long P&L with the desk math, and opens this app when tapped. PAPER ONLY · NO LIVE ORDERS.",
        }),
        i.jsxs("div", {
          style: {
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            marginBottom: 10,
          },
          children: [
            i.jsx("button", {
              className: "td-btn on",
              onClick: g,
              children: a ? "COPIED" : "COPY SCRIPT",
            }),
            i.jsx("a", {
              className: "td-btn",
              href: "./api/widget",
              target: "_blank",
              rel: "noreferrer",
              style: { textDecoration: "none" },
              children: "OPEN WIDGET JSON",
            }),
          ],
        }),
        i.jsx("pre", { children: p }),
      ],
    }),
  });
}
function lo({ id: l }) {
  const a = e0(l);
  if (!a) return null;
  const d = a.wins || 0,
    m = a.losses || 0,
    p = a.open_winning || 0,
    g = a.open_losing || 0,
    h = d + p,
    c = m + g,
    S = h + c,
    b = S > 0 ? Math.round((h / S) * 100) : null,
    E = 46,
    N = 2 * Math.PI * E,
    P = S > 0 ? (h / S) * N : 0,
    R = S > 0 ? (c / S) * N : 0,
    U = Number(a.pnl) || 0,
    j = a.positions || [];
  return i.jsxs("div", {
    children: [
      i.jsxs("div", {
        className: "td-score",
        children: [
          i.jsxs("svg", {
            width: "132",
            height: "132",
            viewBox: "0 0 132 132",
            role: "img",
            "aria-label":
              b == null
                ? "No closed or open results yet"
                : "Success rate " + b + "%",
            children: [
              i.jsx("circle", {
                cx: "66",
                cy: "66",
                r: E,
                fill: "none",
                stroke: "#243056",
                strokeWidth: "16",
              }),
              S > 0 &&
                h > 0 &&
                i.jsx("circle", {
                  cx: "66",
                  cy: "66",
                  r: E,
                  fill: "none",
                  stroke: "#00f5a0",
                  strokeWidth: "16",
                  strokeDasharray: P + " " + (N - P),
                  strokeLinecap: "butt",
                  transform: "rotate(-90 66 66)",
                }),
              S > 0 &&
                c > 0 &&
                i.jsx("circle", {
                  cx: "66",
                  cy: "66",
                  r: E,
                  fill: "none",
                  stroke: "#ff3b7f",
                  strokeWidth: "16",
                  strokeDasharray: R + " " + (N - R),
                  strokeDashoffset: -P,
                  strokeLinecap: "butt",
                  transform: "rotate(-90 66 66)",
                }),
              i.jsx("text", {
                x: "66",
                y: "62",
                textAnchor: "middle",
                fill: b == null ? "#8b95c9" : "#e8eeff",
                fontFamily: V,
                fontSize: "22",
                fontWeight: "800",
                children: b == null ? "0 POS" : b + "%",
              }),
              i.jsx("text", {
                x: "66",
                y: "80",
                textAnchor: "middle",
                fill: "#8b95c9",
                fontFamily: V,
                fontSize: "10",
                children: b == null ? "NO RESULTS" : "SUCCESS",
              }),
            ],
          }),
          i.jsxs("div", {
            className: "td-score-legend",
            children: [
              i.jsxs("div", {
                children: [
                  i.jsx("b", {
                    style: { color: "#00f5a0" },
                    children: "Successes (Green)",
                  }),
                  ": ",
                  d,
                  " closed · ",
                  p,
                  " open",
                ],
              }),
              i.jsxs("div", {
                children: [
                  i.jsx("b", {
                    style: { color: "#ff3b7f" },
                    children: "Failures (Red)",
                  }),
                  ": ",
                  m,
                  " closed · ",
                  g,
                  " open",
                ],
              }),
              i.jsxs("div", {
                children: [
                  i.jsx("b", { children: "Net P&L" }),
                  ": ",
                  i.jsx("span", {
                    style: {
                      color: U >= 0 ? "#00f5a0" : "#ff3b7f",
                      fontWeight: 800,
                    },
                    children: xe(U, 2),
                  }),
                ],
              }),
              i.jsxs("div", {
                children: [
                  i.jsx("b", { children: "Fees Paid" }),
                  ": ",
                  D(a.fees_paid || 0, 2),
                ],
              }),
              i.jsxs("div", {
                children: [
                  i.jsx("b", { children: "Equity / Capital" }),
                  ": ",
                  D(a.equity, 2),
                  " / ",
                  D(a.capital, 2),
                ],
              }),
            ],
          }),
        ],
      }),
      i.jsxs("p", {
        style: { margin: "0 0 8px", fontSize: 14.5, lineHeight: 1.45 },
        children: [
          i.jsx("b", { style: { color: f.cyan }, children: "Live task:" }),
          " ",
          a.doing,
        ],
      }),
      i.jsxs("p", {
        style: { margin: "0 0 8px", fontFamily: V, fontSize: 12, color: f.dim },
        children: [
          a.venue || "Paper venue",
          " · ",
          a.style || "desk style",
          a.assigned_pairs && a.assigned_pairs.length
            ? " · " + a.assigned_pairs.join(", ")
            : "",
        ],
      }),
      i.jsxs("div", {
        className: "td-pos",
        children: [
          i.jsxs("b", {
            style: { color: f.cyan, fontSize: 13 },
            children: ["Open Positions · ", a.open_positions_count || j.length],
          }),
          j.length === 0 &&
            i.jsx("div", {
              className: "td-pos-row",
              style: { color: f.dim },
              children: "No open positions",
            }),
          j.map((F, le) =>
            i.jsxs(
              "div",
              {
                className: "td-pos-row",
                style: {
                  color: (F.pnl || 0) >= 0 ? "#00f5a0" : "#ff3b7f",
                  borderColor:
                    ((F.pnl || 0) >= 0 ? "#00f5a0" : "#ff3b7f") + "66",
                },
                children: [
                  F.side,
                  " ",
                  F.pair,
                  " · ",
                  D(F.notional, 0),
                  " · ",
                  D(F.entry, F.entry >= 100 ? 2 : 4),
                  " → ",
                  D(F.mark, F.mark >= 100 ? 2 : 4),
                  " · Stop ",
                  D(F.stop, F.stop >= 100 ? 2 : 4),
                  " / TP ",
                  D(F.tp, F.tp >= 100 ? 2 : 4),
                  " · ",
                  xe(F.pnl || 0, 2),
                ],
              },
              F.pair + F.side + le,
            ),
          ),
        ],
      }),
    ],
  });
}
function l4({ id: l, onClose: a, onPick: d }) {
  const m = lt(l),
    p = to[m.id],
    g = ["podium", "core", "listings", "exec", "strategy", "riskqa"];
  return i.jsxs("div", {
    className: "td-bigcard td-break td-goldscroll",
    style: {
      borderColor: m.color,
      boxShadow: "0 0 34px " + m.color + "44",
      maxHeight: "72vh",
    },
    children: [
      i.jsxs("div", {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 10,
          flexWrap: "wrap",
        },
        children: [
          i.jsxs("div", {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 10,
              flexWrap: "wrap",
            },
            children: [
              i.jsx("span", {
                className: "td-statusdot",
                style: {
                  background: m.color,
                  boxShadow: "0 0 12px " + m.color,
                },
              }),
              i.jsx("span", {
                style: {
                  fontSize: 28,
                  fontWeight: 800,
                  color: m.color,
                  lineHeight: 1.15,
                },
                children: m.name,
              }),
              i.jsx("span", {
                style: { color: f.dim, fontSize: 14 },
                children: En(m.pod),
              }),
              i.jsx("span", {
                style: {
                  color: e0(m.id)
                    ? Nn(e0(m.id).status, e0(m.id).pnl) === "green"
                      ? "#00f5a0"
                      : "#ff3b7f"
                    : U7(m.status),
                  fontSize: 13,
                  border: "1px solid currentColor",
                  borderRadius: 999,
                  padding: "3px 10px",
                  fontFamily: V,
                },
                children: e0(m.id) ? e0(m.id).status.toUpperCase() : m.status,
              }),
            ],
          }),
          i.jsx("button", {
            className: "td-btn",
            onClick: a,
            style: { fontSize: 14, padding: "8px 14px" },
            children: "✕ Close",
          }),
        ],
      }),
      i.jsx(lo, { id: m.id }),
      i.jsxs("p", {
        style: { margin: "16px 0 18px", fontSize: 19, lineHeight: 1.55 },
        children: [
          i.jsx("b", {
            style: { color: f.cyan },
            children: "What it's doing right now:",
          }),
          " ",
          E1(m),
        ],
      }),
      i.jsx("div", {
        className: "td-bigrows",
        children: ro(m).map((h, c) =>
          i.jsxs(
            "div",
            {
              className: "td-bigrow",
              children: [
                i.jsx("span", { className: "bk", children: h[0] }),
                i.jsx("span", { className: "bv", children: h[1] }),
              ],
            },
            c,
          ),
        ),
      }),
      p &&
        i.jsxs("div", {
          style: { marginTop: 20 },
          children: [
            i.jsxs("div", {
              style: {
                fontSize: 17,
                fontWeight: 700,
                color: f.violet,
                marginBottom: 8,
              },
              children: ["Assigned strategies · ", z7(m.id)],
            }),
            p.lab.length > 0 &&
              i.jsxs("p", {
                style: { margin: "0 0 6px", fontSize: 15.5, lineHeight: 1.5 },
                children: [
                  i.jsx("b", { children: "Strategy Lab (S01–S50):" }),
                  " ",
                  p.lab
                    .map(
                      (h) =>
                        h.id +
                        " " +
                        h.name +
                        " (" +
                        h.status +
                        ", " +
                        xe(h.net, 2) +
                        ")",
                    )
                    .join(" · "),
                ],
              }),
            p.pod.length > 0 &&
              i.jsxs("p", {
                style: { margin: 0, fontSize: 15.5, lineHeight: 1.5 },
                children: [
                  i.jsx("b", { children: "Pod rulesets:" }),
                  " ",
                  p.pod.map((h) => h.id + " " + h.name).join(" · "),
                  " ",
                  i.jsx("span", {
                    style: { color: f.amber },
                    children: "(defined, not yet run)",
                  }),
                ],
              }),
          ],
        }),
      i.jsx("p", {
        style: { margin: "18px 0 0", fontSize: 14, color: f.amber },
        children: "Paper trading only · no live orders · no real money.",
      }),
      i.jsx("div", {
        style: {
          marginTop: 18,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        },
        children: g.map((h) =>
          i.jsxs(
            "div",
            {
              style: {
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                alignItems: "center",
              },
              children: [
                i.jsx("span", {
                  style: {
                    color: S1(h),
                    fontSize: 12,
                    letterSpacing: 1,
                    minWidth: 170,
                    fontFamily: V,
                  },
                  children: En(h),
                }),
                M0.filter((c) => c.pod === h).map((c) =>
                  i.jsx(
                    "button",
                    {
                      className: "td-btn" + (c.id === l ? " on" : ""),
                      onClick: () => d(c.id),
                      style: { padding: "7px 11px", fontSize: 12.5 },
                      children: c.short,
                    },
                    c.id,
                  ),
                ),
              ],
            },
            h,
          ),
        ),
      }),
    ],
  });
}

/* ===== El Hefe PWA: Listings pie + glance summary (added 2026-12-20) ===== */
const PZ_LISTING_COINS = ["PEARL", "CARD", "STABLE", "RITUAL", "AXIS", "DATA", "WHUF", "PONS"];
const PZ_LISTING_NOTES = {
  PEARL: "Radar blip active · watching breakout",
  CARD: "Active watchlist · liquidity check",
  PONS: "Active watchlist · liquidity & drop check",
  WHUF: "Flat-to-soft · dip watch",
  AXIS: "Mild pullback · waiting for bid support",
  STABLE: "Post-listing fade · no chase",
  DATA: "Pullback · volume check pending",
  RITUAL: "Heaviest 24h pullback · avoidance filter",
};
const PZ_FALLBACK = [
  { id: "open-exec", label: "Open Executions", group: "Execution", color: "#39ff88", summary: "$600 notional open across 3 bots · stops & TPs armed", items: [
    { tag: "DOGE-USD", detail: "LONG $200 · P&L -$3.86", meta: "Entry $0.05 · Mark $0.05 · Stop & TP armed · Coinbase spot (paper)", bot: "UTC Drop Window Scout", botId: "xlist" },
    { tag: "POPCAT-USD", detail: "LONG $100 · P&L -$1.57", meta: "Entry $0.02 · Mark $0.02 · TP $0.03 · Coinbase spot (paper)", bot: "UTC Drop Window Scout", botId: "xlist" },
    { tag: "DOGE-USD", detail: "LONG $200 · P&L -$4.78", meta: "Entry $0.05 · Mark $0.05 · Fees $1.80 · Coinbase spot (paper)", bot: "Volume Spike Detector", botId: "volspike" },
    { tag: "USELESS-USD", detail: "LONG $100 · P&L -$1.02", meta: "Entry $0.13 · Mark $0.13 · Stop & TP armed · Coinbase spot (paper)", bot: "Social & Sentiment Radar", botId: "social" } ] },
  { id: "closed-exec", label: "Closed Executions", group: "Execution", color: "#ffc53d", summary: "3 completed paper trades · realized -$25.83 incl. fees", items: [
    { tag: "CLOSED #1", detail: "Realized -$7.79 · Fees $2.77", meta: "Pairs: PEPE-USD, BONK-USD, WIF-USD · Equity $392.21 / $400", bot: "Meme-Coin Listing Sniper", botId: "meme" },
    { tag: "CLOSED #2", detail: "Realized -$7.86 · Fees $2.77", meta: "Pairs: BONK-USD, WIF-USD, POPCAT-USD, MEW-USD · Equity $392.14 / $400", bot: "Solana Ecosystem Scanner", botId: "solscan" },
    { tag: "CLOSED #3", detail: "Realized -$10.18 · Fees $3.26", meta: "Pairs: MEW-USD, USELESS-USD, WIF-USD · Equity $388.80 / $400", bot: "Social & Sentiment Radar", botId: "social" } ] },
  { id: "resting-orders", label: "Resting Maker Bids", group: "Execution", color: "#22f0ff", summary: "2 live limit bids waiting for maker fill", items: [
    { tag: "PEPE-USD", detail: "Maker bid @ 0.0000039999", meta: "Maker-only limit · Coinbase spot (paper) · Currently flat", bot: "Meme-Coin Listing Sniper", botId: "meme" },
    { tag: "POPCAT-USD", detail: "Maker bid @ $0.0240989", meta: "Maker-only limit · Coinbase spot (paper) · Currently flat", bot: "Solana Ecosystem Scanner", botId: "solscan" } ] },
  { id: "listings-up", label: "Tracked Listings (Up 24h)", group: "Listing", color: "#a77bff", summary: "3 recent Coinbase listings green over 24h", items: [
    { tag: "CARD", detail: "$0.15417 · +3.71% 24h", meta: "Coinbase recent listing · Active watchlist", bot: "Meme-Coin Listing Sniper", botId: "meme" },
    { tag: "PONS", detail: "$0.15800 · +3.61% 24h", meta: "Coinbase recent listing · Active watchlist", bot: "Meme-Coin Listing Sniper", botId: "meme" },
    { tag: "PEARL", detail: "$1.53240 · +3.49% 24h", meta: "Coinbase recent listing · Radar blip active", bot: "Meme-Coin Listing Sniper", botId: "meme" } ] },
  { id: "listings-dn", label: "Tracked Listings (Down 24h)", group: "Listing", color: "#ff9a3d", summary: "5 recent Coinbase listings pulling back over 24h", items: [
    { tag: "WHUF", detail: "$0.64800 · -0.15% 24h", meta: "Coinbase recent listing · Flat-to-soft · Dip watch", bot: "Meme-Coin Listing Sniper", botId: "meme" },
    { tag: "AXIS", detail: "$0.06671 · -1.90% 24h", meta: "Coinbase recent listing · Mild pullback", bot: "Meme-Coin Listing Sniper", botId: "meme" },
    { tag: "STABLE", detail: "$0.01161 · -2.60% 24h", meta: "Coinbase recent listing · Post-listing fade", bot: "Meme-Coin Listing Sniper", botId: "meme" },
    { tag: "DATA", detail: "$0.06000 · -2.91% 24h", meta: "Coinbase recent listing · Pullback", bot: "Meme-Coin Listing Sniper", botId: "meme" },
    { tag: "RITUAL", detail: "$0.03299 · -3.68% 24h", meta: "Coinbase recent listing · Heaviest 24h pullback", bot: "Meme-Coin Listing Sniper", botId: "meme" } ] },
];
function pzPx(n) {
  n = Number(n);
  if (!Number.isFinite(n)) return "n/a";
  const a = Math.abs(n);
  const d = a >= 1 ? 4 : a >= 0.01 ? 5 : a >= 0.0001 ? 7 : 10;
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: d });
}
function pzBotId(b) {
  return Da[b.id] || (M0.find((x) => xa(x.name) === xa(b.name)) || {}).id || "meme";
}
function pzListingsData() {
  const fb = PZ_FALLBACK.map((s) => Object.assign({}, s, { count: s.items.length }));
  let live = false;
  const out = fb.map((s) => Object.assign({}, s));
  try {
    if (ue && Array.isArray(ue.bots)) {
      const bots = ue.bots.filter((b) => b.pod === "listings");
      if (bots.length) {
        live = true;
        const open = [], closed = [], resting = [];
        for (const b of bots) {
          const bid = pzBotId(b);
          for (const p of b.positions || []) {
            open.push({
              tag: p.pair,
              detail: (p.side || "LONG") + " " + D(Number(p.notional) || 0, 0) + " · P&L " + xe(Number(p.pnl) || 0, 2),
              meta: "Entry " + pzPx(p.entry) + " · Mark " + pzPx(p.mark) + " · Stop " + pzPx(p.stop) + " · TP " + pzPx(p.tp) + " · " + (b.venue || "Coinbase spot (paper)") + " · " + (b.doing || ""),
              bot: b.name, botId: bid,
            });
          }
          const ct = Number(b.closed_trades) || 0;
          if (ct > 0) closed.push({
            tag: b.name.toUpperCase(),
            detail: ct + (ct === 1 ? " closed trade" : " closed trades") + " · Realized " + xe(Number(b.realized_pnl) || 0, 2) + " · Fees " + D(Number(b.fees_paid) || 0, 2),
            meta: "W/L " + (b.wins || 0) + "/" + (b.losses || 0) + " · Pairs: " + (b.assigned_pairs || []).join(", ") + " · Equity " + D(Number(b.equity) || 0, 2) + " / " + D(Number(b.capital) || 0, 0),
            bot: b.name, botId: bid, n: ct,
          });
          const m = /RESTING maker bid\s+(\S+)\s+@\s+([0-9.eE+-]+)/i.exec(b.doing || "");
          if (m) resting.push({
            tag: m[1], detail: "Maker bid @ " + pzPx(Number(m[2])),
            meta: "Maker-only limit · " + (b.venue || "Coinbase spot (paper)") + " · " + (b.positions_summary || "flat"),
            bot: b.name, botId: bid,
          });
        }
        const setS = (id, items, summary) => { const s = out.find((x) => x.id === id); s.items = items; s.count = items.reduce((t, x) => t + (x.n || 1), 0); s.summary = summary; };
        const openNotional = open.reduce((t, x) => t, 0);
        setS("open-exec", open, open.length + " open paper position" + (open.length === 1 ? "" : "s") + " · stops & TPs armed");
        const realSum = bots.reduce((t, b) => t + (Number(b.realized_pnl) || 0), 0);
        setS("closed-exec", closed, closed.reduce((t, x) => t + x.n, 0) + " completed paper trades · realized " + xe(realSum, 2) + " incl. fees");
        setS("resting-orders", resting, resting.length + " live limit bid" + (resting.length === 1 ? "" : "s") + " waiting for maker fill");
      }
    }
  } catch (e) {}
  try {
    const up = [], dn = [];
    for (const sym of PZ_LISTING_COINS) {
      const c = _e[sym];
      if (!c) continue;
      const ch = Number(c.chg24) || 0;
      const it = { tag: sym, detail: pzPx(c.last) + " · " + je(ch) + " 24h", meta: "Coinbase recent listing · " + (PZ_LISTING_NOTES[sym] || "watch"), bot: "Meme-Coin Listing Sniper", botId: "meme", ch };
      (ch >= 0 ? up : dn).push(it);
    }
    if (up.length + dn.length === PZ_LISTING_COINS.length) {
      up.sort((a, b) => b.ch - a.ch); dn.sort((a, b) => b.ch - a.ch);
      const su = out.find((x) => x.id === "listings-up"), sd = out.find((x) => x.id === "listings-dn");
      su.items = up; su.count = up.length; su.summary = up.length + " recent Coinbase listings green over 24h";
      sd.items = dn; sd.count = dn.length; sd.summary = dn.length + " recent Coinbase listings pulling back over 24h";
    }
  } catch (e) {}
  return { slices: out, live, stamp: ue ? (ue.desk_tick_at_pt || ue.updated_at_pt || "") + " · tick " + (ue.desk_tick || "") : "" };
}
function pzPolar(cx, cy, r, a) { return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }; }
function pzArc(cx, cy, ro, ri, s, e) {
  const p1 = pzPolar(cx, cy, ro, s), p2 = pzPolar(cx, cy, ro, e), p3 = pzPolar(cx, cy, ri, e), p4 = pzPolar(cx, cy, ri, s);
  const lg = e - s > Math.PI ? 1 : 0;
  return ["M", p1.x.toFixed(2), p1.y.toFixed(2), "A", ro, ro, 0, lg, 1, p2.x.toFixed(2), p2.y.toFixed(2), "L", p3.x.toFixed(2), p3.y.toFixed(2), "A", ri, ri, 0, lg, 0, p4.x.toFixed(2), p4.y.toFixed(2), "Z"].join(" ");
}
function ListingsPieChart({ onBot, compact, feedTick }) {
  const data = pzListingsData();
  const slices0 = data.slices.filter((s) => s.count > 0);
  const [activeId, setActiveId] = se.useState(null);
  const total = slices0.reduce((s, d) => s + d.count, 0) || 1;
  const execTotal = slices0.filter((d) => d.group === "Execution").reduce((s, d) => s + d.count, 0);
  const listTotal = slices0.filter((d) => d.group === "Listing").reduce((s, d) => s + d.count, 0);
  const active = activeId ? slices0.find((d) => d.id === activeId) || null : null;
  const members = R5("listings");
  const cx = 120, cy = 120, rOuter = 106, rInner = 60;
  let angle = -Math.PI / 2;
  const slices = slices0.map((d) => {
    const span = (d.count / total) * Math.PI * 2;
    const start = angle, end = angle + span, mid = start + span / 2;
    angle = end;
    return Object.assign({}, d, { start, end, mid, pct: Math.round((d.count / total) * 100) });
  });
  const pick = (id) => setActiveId((cur) => (cur === id ? null : id));
  return i.jsxs("div", { className: "td-pz-pie" + (compact ? " compact" : ""), "data-feed": String(feedTick), children: [
    i.jsxs("div", { className: compact ? "td-pz-compact" : "td-pz-piegrid", children: [
      i.jsxs("div", { style: { display: "flex", flexDirection: "column", alignItems: "center" }, children: [
        i.jsxs("svg", { viewBox: "0 0 240 240", className: "td-pz-svg" + (compact ? " sm" : ""), role: "img", "aria-label": "Pie chart breaking down Listings and Meme-Coin Hunters executions and tracked listings", children: [
          slices.map((s) => {
            const on = !!active && s.id === active.id, off = on ? 6 : 0;
            return i.jsx("path", {
              d: pzArc(cx, cy, on ? rOuter + 4 : rOuter, rInner, s.start + 0.015, Math.max(s.start + 0.02, s.end - 0.015)),
              fill: s.color, fillOpacity: !active || on ? 1 : 0.72, stroke: "#05060f", strokeWidth: 2,
              transform: "translate(" + (Math.cos(s.mid) * off).toFixed(1) + "," + (Math.sin(s.mid) * off).toFixed(1) + ")",
              style: { cursor: "pointer", transition: "transform .18s ease", filter: on ? "drop-shadow(0 0 10px " + s.color + ")" : "none" },
              onClick: () => pick(s.id),
              children: i.jsx("title", { children: s.label + ": " + s.count + " (" + s.pct + "%) · tap for details" }),
            }, s.id);
          }),
          i.jsx("circle", { cx, cy, r: rInner - 4, fill: "#070a1c", stroke: active ? active.color : f.line, strokeOpacity: 0.6, strokeWidth: 1.5 }),
          i.jsx("text", { x: cx, y: cy - 12, textAnchor: "middle", fill: f.dim, fontSize: 11, fontFamily: V, letterSpacing: 1.5, children: "TOTAL" }),
          i.jsx("text", { x: cx, y: cy + 14, textAnchor: "middle", fill: f.text, fontSize: 30, fontWeight: 800, fontFamily: V, children: total }),
          i.jsx("text", { x: cx, y: cy + 32, textAnchor: "middle", fill: f.cyan, fontSize: 11, fontFamily: V, children: execTotal + " EXEC · " + listTotal + " LIST" }),
        ] }),
        !compact && i.jsx("div", { style: { fontFamily: V, fontSize: 10.5, color: f.dim, marginTop: 4, textAlign: "center" }, children: "Tap any slice to drill down" }),
      ] }),
      i.jsxs("div", { style: { display: "grid", gap: 6, alignContent: "start", minWidth: 0 }, children: [
        i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 6 }, children: [
          i.jsx("span", { style: { fontFamily: V, fontSize: compact ? 11 : 12.5, fontWeight: 700, color: f.cyan, letterSpacing: 1 }, children: compact ? "LISTINGS & MEME-COIN HUNTERS PIE" : "POD 2 · LISTINGS & MEME-COIN HUNTERS · EXECUTIONS & LISTINGS" }),
          i.jsx("span", { style: { fontFamily: V, fontSize: 10, color: f.amber }, children: data.live ? "LIVE " + data.stamp : "SNAPSHOT" }),
        ] }),
        i.jsx("div", { className: "td-pz-legend" + (compact ? " one" : ""), children: slices.map((s) => {
          const on = !!active && s.id === active.id;
          return i.jsxs("button", { type: "button", onClick: () => pick(s.id), style: {
            display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, padding: compact ? "3px 8px" : "6px 10px", borderRadius: 7, cursor: "pointer", font: "inherit", textAlign: "left",
            border: "1.5px solid " + (on ? s.color : f.line), background: on ? s.color + "1f" : "rgba(7,10,28,0.85)", color: f.text }, children: [
            i.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 7, minWidth: 0 }, children: [
              i.jsx("span", { style: { width: 9, height: 9, borderRadius: 3, background: s.color, boxShadow: "0 0 8px " + s.color, flexShrink: 0 } }),
              i.jsx("span", { style: { fontWeight: on ? 700 : 500, fontSize: compact ? 11.5 : 12.5, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: s.label }),
            ] }),
            i.jsxs("span", { style: { fontFamily: V, fontSize: compact ? 11.5 : 12.5, fontWeight: 700, color: s.color, whiteSpace: "nowrap" }, children: [s.count, " ", i.jsxs("span", { style: { color: f.dim, fontWeight: 400 }, children: ["(", s.pct, "%)"] })] }),
          ] }, s.id);
        }) }),
        i.jsx("button", { type: "button", className: "td-btn td-pz-toggle", onClick: () => setActiveId((cur) => (cur ? null : (slices0[0] || {}).id || null)), style: { justifySelf: "start", fontSize: 10.5, padding: "3px 9px", borderColor: f.cyan + "88", color: f.cyan }, children: active ? "▾ Hide details" : "▸ Expand details" }),
      ] }),
    ] }),
    active && i.jsxs("div", { className: "td-pz-detail", style: { border: "1.5px solid " + active.color + "aa", marginTop: 8 }, children: [
      i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 4 }, children: [
        i.jsx("span", { style: { fontFamily: V, fontSize: 12, fontWeight: 700, color: active.color }, children: active.label.toUpperCase() + " (" + active.count + ")" }),
        i.jsx("span", { style: { fontFamily: V, fontSize: 10.5, color: f.dim }, children: active.summary + " · tap a row to open that bot's sheet" }),
      ] }),
      active.items.length === 0
        ? i.jsx("div", { style: { fontSize: 12, color: f.dim }, children: "None right now." })
        : i.jsx("div", { className: "td-pz-rows", children: active.items.map((it, idx) => i.jsxs("div", {
            role: "button", tabIndex: 0, className: "td-pz-row", onClick: () => onBot(it.botId),
            onKeyDown: (ev) => { if (ev.key === "Enter" || ev.key === " ") onBot(it.botId); },
            style: { borderTop: idx === 0 ? "none" : "1px dashed " + f.line }, children: [
            i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }, children: [
              i.jsx("span", { style: { fontFamily: V, fontWeight: 700, color: f.text, fontSize: 12 }, children: it.tag }),
              i.jsx("span", { style: { color: active.color, fontFamily: V, fontWeight: 600, fontSize: 12 }, children: it.detail }),
              i.jsx("span", { style: { color: f.cyan, fontFamily: V, fontSize: 10.5 }, children: it.bot + " ▸" }),
            ] }),
            i.jsx("div", { style: { fontSize: 11, color: f.dim }, children: it.meta }),
          ] }, idx)) }),
    ] }),
    i.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center", marginTop: 8 }, children: [
      i.jsx("span", { style: { fontFamily: V, fontSize: 10.5, color: f.dim, letterSpacing: 1 }, children: "OPEN SPECIALIST SHEET ▸" }),
      members.map((m) => i.jsx("button", { type: "button", className: "td-btn", onClick: () => onBot(m.id), style: { borderColor: m.color + "88", color: f.text, fontSize: 11 }, children: m.name }, m.id)),
    ] }),
  ] });
}
function pzDesk() {
  const pods = ["core", "listings", "exec", "strategy", "riskqa"].map((id) => {
    const st = b1(id);
    const lp = ue && ue.pods ? ue.pods[id] : null;
    return { id, label: w1(id).replace(/ \(\d.*\)$/, ""), pnl: lp && Number.isFinite(lp.pnl) ? lp.pnl : st.pnl, color: st.color };
  });
  const bots = M0.filter((m) => m.id !== "hefe").map((m) => {
    const b = e0(m.id);
    const pnl = b ? Number(b.pnl) || 0 : null;
    const green = b ? Nn(b.status, pnl) === "green" : false;
    return { id: m.id, short: m.short, name: m.name, pnl, green, pod: m.pod };
  });
  const book = ue && ue.equity ? Number(ue.equity.all26_book_pnl) : pods.reduce((t, p) => t + (p.pnl || 0), 0);
  const comb = ue && ue.equity ? Number(ue.equity.combined_pnl) : null;
  const eq = ue && ue.equity ? Number(ue.equity.combined_paper_equity) : null;
  return { pods, bots, book, comb, eq, live: !!ue, tick: ue ? ue.desk_tick : 0, t: ue ? ue.desk_tick_at_pt || ue.updated_at_pt || "" : "" };
}
const PZ_CURVE_SEED = [
  [4, "1:28", 54280.21], [5, "1:33", 54272.55], [6, "1:38", 54195.23], [7, "1:43", 54190.07], [8, "1:48", 54059.43], [9, "1:53", 54050.46],
  [10, "1:58", 54074.03], [11, "2:04", 54079.69], [12, "2:09", 54068.82], [13, "2:14", 54063.93], [14, "2:19", 54055.68], [15, "2:24", 54061.16],
  [16, "2:29", 54014.07], [17, "2:35", 54411.77], [18, "2:35", 54407.77], [19, "2:36", 54406.38], [20, "2:39", 54406.87], [21, "2:39", 54408.63],
  [22, "2:44", 54344.59], [23, "2:49", 54249.52], [24, "2:54", 54207.88], [25, "2:59", 54211.67], [26, "3:04", 54209.4], [27, "3:09", 54202.59],
  [28, "3:14", 54226.16], [29, "3:19", 54320.64], [30, "3:25", 54351.81], [31, "3:30", 54349.63], [32, "3:35", 54356.78], [33, "3:40", 54332.88],
  [34, "3:45", 54335.24], [35, "3:51", 54338.69], [36, "3:56", 54371.15], [37, "4:01", 54384.27], [38, "4:06", 54383.47], [39, "4:11", 54382.77],
  [40, "4:17", 54301.73],
].map((x) => ({ tick: x[0], t: x[1], v: x[2] }));
function pzCurve(d) {
  let pts = PZ_CURVE_SEED.slice();
  try {
    const raw = window.localStorage.getItem("el_hefe_equity_curve_v1");
    if (raw) { const arr = JSON.parse(raw); if (Array.isArray(arr)) for (const p of arr) if (p && Number.isFinite(p.v) && !pts.some((q) => q.tick === p.tick)) pts.push(p); }
  } catch (e) {}
  if (d.live && Number.isFinite(d.eq) && d.tick && !pts.some((q) => q.tick === d.tick)) {
    pts.push({ tick: d.tick, t: String(d.t).replace(" PT", ""), v: d.eq });
    try { window.localStorage.setItem("el_hefe_equity_curve_v1", JSON.stringify(pts.filter((p) => p.tick > 40).slice(-200))); } catch (e) {}
  }
  pts.sort((a, b) => a.tick - b.tick);
  return pts;
}
function GlanceSummary({ onBot, feedTick }) {
  const d = pzDesk();
  const [showBots, setShowBots] = se.useState(false);
  const BASE = 297, STRETCH = 449;
  const gCount = d.bots.filter((b) => b.green).length;
  const curve = pzCurve(d);
  return i.jsxs("div", { className: "td-charts-below", "data-section": "charts-summary", "data-feed": String(feedTick), children: [
    i.jsxs("div", { className: "td-charts-head", children: [
      i.jsx("span", { children: "◆ CHARTS-FIRST DESK SUMMARY · EL HEFÉ CHIEF OF STAFF ◆" }),
      i.jsx("span", { style: { color: f.dim }, children: d.live ? "LIVE FEED " + d.t + " · TICK " + d.tick : "SYNCING LIVE FEED…" }),
    ] }),
    i.jsxs("div", { className: "td-charts-row", children: [
      i.jsx("div", { className: "td-glance-card td-pz-panel", children: i.jsx(ListingsPieChart, { compact: !0, feedTick, onBot: (O) => onBot(O, "listings") }) }),
      i.jsxs("div", { className: "td-glance-card", children: [
        i.jsx(DailyTargetMini, { d }),
      ] }),
      i.jsx("div", { className: "td-glance-card", children: i.jsx(PodSparkMini, { d, curve }) }),
    ] }),
    i.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginTop: 8 }, children: [
      i.jsx("button", { type: "button", className: "td-btn", onClick: () => setShowBots((v) => !v), style: { borderColor: "#d4af37", color: "#f5d76e", fontSize: 11 }, children: (showBots ? "▾ Hide" : "▸ Show") + " 26 bots (" + gCount + "G / " + (d.bots.length - gCount) + "R)" }),
    ] }),
    showBots && i.jsx("div", { className: "td-glance-dots", style: { marginTop: 8 }, children: d.bots.map((b) => {
      const c = b.green ? "#39ff88" : "#ff3b7f";
      return i.jsxs("button", { type: "button", className: "td-glance-dot", title: b.name + (b.pnl == null ? "" : " · " + xe(b.pnl, 2)), onClick: () => onBot(b.id, b.pod), style: { borderColor: c + "99" }, children: [
        i.jsx("span", { style: { width: 9, height: 9, borderRadius: "50%", background: c, boxShadow: "0 0 8px " + c, flexShrink: 0 } }),
        i.jsx("span", { className: "nm", children: b.short }),
        i.jsx("span", { style: { fontFamily: V, fontSize: 10, color: c, marginLeft: "auto" }, children: b.pnl == null ? "…" : xe(b.pnl, 0) }),
      ] }, b.id);
    }) }),
  ] });
}
function DailyTargetMini({ d }) {
  const BASE = 297, STRETCH = 449;
  const rows = [
    { label: "26-bot book", v: d.book, c: d.book >= 0 ? "#39ff88" : "#ff3b7f" },
    { label: "Combined", v: d.comb == null ? 0 : d.comb, c: (d.comb || 0) >= 0 ? "#39ff88" : "#ff3b7f" },
    { label: "Base target", v: BASE, c: f.cyan },
    { label: "Stretch", v: STRETCH, c: f.amber },
  ];
  const lo = Math.min(-800, ...rows.map((r) => r.v)) * 1.05, hi = 560;
  const W = 300, L = 70, R = 54;
  const tx = (v) => L + ((v - lo) / (hi - lo)) * (W - L - R);
  return i.jsxs("div", { children: [
    i.jsxs("div", { className: "td-glance-h", children: [i.jsx("span", { children: "DAILY P&L VS $297 / $449" }), i.jsx("span", { style: { color: d.book >= BASE ? f.green : f.red }, children: d.book >= BASE ? "ON TARGET" : "BEHIND " + D(BASE - d.book, 0) })] }),
    i.jsxs("svg", { viewBox: "0 0 " + W + " 150", className: "td-glance-svg", role: "img", "aria-label": "Daily profit and loss versus the 297 dollar base and 449 dollar stretch targets", children: [
      i.jsx("line", { x1: tx(0), x2: tx(0), y1: 4, y2: 130, stroke: f.dim, strokeWidth: 1, strokeOpacity: 0.6 }),
      i.jsx("line", { x1: tx(BASE), x2: tx(BASE), y1: 4, y2: 130, stroke: f.cyan, strokeWidth: 1.2, strokeDasharray: "4 3" }),
      i.jsx("line", { x1: tx(STRETCH), x2: tx(STRETCH), y1: 4, y2: 130, stroke: f.amber, strokeWidth: 1.2, strokeDasharray: "4 3" }),
      rows.map((r, k) => {
        const y = 8 + k * 30, x0 = tx(0), x1v = tx(r.v);
        return i.jsxs("g", { children: [
          i.jsx("text", { x: 0, y: y + 14, fill: f.text, fontSize: 11, fontFamily: V, children: r.label }),
          i.jsx("rect", { x: Math.min(x0, x1v), y: y + 2, width: Math.max(1.5, Math.abs(x1v - x0)), height: 17, rx: 3, fill: r.c, fillOpacity: 0.9 }),
          i.jsx("text", { x: W - 2, y: y + 15, textAnchor: "end", fill: r.c, fontSize: 11, fontWeight: 700, fontFamily: V, children: xe(r.v, 0) }),
        ] }, r.label);
      }),
      i.jsx("text", { x: tx(0), y: 144, textAnchor: "middle", fill: f.dim, fontSize: 9.5, fontFamily: V, children: "$0" }),
      i.jsx("text", { x: tx(BASE), y: 144, textAnchor: "end", fill: f.cyan, fontSize: 9.5, fontFamily: V, children: "+$297" }),
      i.jsx("text", { x: tx(STRETCH) + 4, y: 144, textAnchor: "start", fill: f.amber, fontSize: 9.5, fontFamily: V, children: "+$449" }),
    ] }),
  ] });
}
function PodSparkMini({ d, curve }) {
  const gCount = d.bots.filter((b) => b.green).length;
  const maxAbs = Math.max(1, ...d.pods.map((p) => Math.abs(p.pnl || 0)));
  const W = 300, LBL = 86, half = (W - LBL - 56) / 2, mid = LBL + half;
  const vals = curve.map((p) => p.v);
  const lo = Math.min(...vals), hi = Math.max(...vals), span = Math.max(1, hi - lo);
  const sx = (k) => 4 + (k / Math.max(1, curve.length - 1)) * (W - 70);
  const sy = (v) => 8 + (1 - (v - lo) / span) * 44;
  const line = curve.map((p, k) => sx(k).toFixed(1) + "," + sy(p.v).toFixed(1)).join(" ");
  const lastV = vals[vals.length - 1];
  return i.jsxs("div", { children: [
    i.jsxs("div", { className: "td-glance-h", children: [i.jsx("span", { children: "5-POD STATUS & EQUITY CURVE" }), i.jsxs("span", { children: [i.jsx("span", { style: { color: "#39ff88" }, children: gCount + "G" }), " / ", i.jsx("span", { style: { color: "#ff3b7f" }, children: d.bots.length - gCount + "R" })] })] }),
    i.jsxs("svg", { viewBox: "0 0 " + W + " 122", className: "td-glance-svg", role: "img", "aria-label": "Five pod profit and loss bars", children: [
      i.jsx("line", { x1: mid, x2: mid, y1: 2, y2: 120, stroke: f.line, strokeWidth: 1 }),
      d.pods.map((p, k) => {
        const y = 4 + k * 24, v = p.pnl || 0, w = (Math.abs(v) / maxAbs) * half;
        const c = v >= 0 ? "#39ff88" : "#ff3b7f";
        return i.jsxs("g", { children: [
          i.jsx("text", { x: 0, y: y + 13, fill: f.text, fontSize: 10.5, fontFamily: V, children: p.label.length > 15 ? p.label.slice(0, 14) + "…" : p.label }),
          i.jsx("rect", { x: v >= 0 ? mid : mid - w, y: y + 3, width: Math.max(1.5, w), height: 14, rx: 3, fill: c, fillOpacity: 0.9 }),
          i.jsx("text", { x: W - 2, y: y + 14, textAnchor: "end", fill: c, fontSize: 10.5, fontWeight: 700, fontFamily: V, children: xe(v, 2) }),
        ] }, p.id);
      }),
    ] }),
    i.jsxs("svg", { viewBox: "0 0 " + W + " 62", className: "td-glance-svg", role: "img", "aria-label": "Combined paper equity curve", style: { marginTop: 4 }, children: [
      i.jsx("polyline", { points: line, fill: "none", stroke: "#22f0ff", strokeWidth: 1.8 }),
      curve.length > 0 && i.jsx("circle", { cx: sx(curve.length - 1), cy: sy(lastV), r: 3, fill: "#22f0ff" }),
      i.jsx("text", { x: W - 2, y: 14, textAnchor: "end", fill: f.dim, fontSize: 9.5, fontFamily: V, children: "EQUITY" }),
      i.jsx("text", { x: W - 2, y: 28, textAnchor: "end", fill: "#22f0ff", fontSize: 11, fontWeight: 700, fontFamily: V, children: D(lastV, 0) }),
      i.jsx("text", { x: 4, y: 60, fill: f.dim, fontSize: 9, fontFamily: V, children: curve[0].t + " PM" }),
      i.jsx("text", { x: sx(curve.length - 1), y: 60, textAnchor: "end", fill: f.dim, fontSize: 9, fontFamily: V, children: curve[curve.length - 1].t + " PM" }),
    ] }),
  ] });
}
function MottoPlaque() {
  return i.jsxs("div", { className: "td-motto-plaque", role: "region", "aria-label": "Official Desk Motto", children: [
    i.jsx("span", { className: "rivet tl", "aria-hidden": "true" }),
    i.jsx("span", { className: "rivet tr", "aria-hidden": "true" }),
    i.jsx("span", { className: "rivet bl", "aria-hidden": "true" }),
    i.jsx("span", { className: "rivet br", "aria-hidden": "true" }),
    i.jsx("div", { className: "td-motto-kicker", children: "◆ TRADING FLOOR BULLPEN · OFFICIAL DESK MOTTO ◆" }),
    i.jsx("blockquote", { className: "td-motto-quote", children: "“They don't ask for equity, they don't dangle fake loans, and they close their trades on time.”" }),
  ] });
}
/* ===== end added ===== */


function DropSection({ id, title, forceOpen, defaultOpen, children }) {
  const [open, setOpen] = se.useState(!!defaultOpen);
  se.useEffect(() => { if (forceOpen) setOpen(true); }, [forceOpen]);
  return i.jsxs("div", { className: "td-drop" + (open ? " open" : ""), "data-drop": id, children: [
    i.jsxs("button", { type: "button", className: "td-drop-toggle", "aria-expanded": open ? "true" : "false", onClick: () => setOpen((v) => !v), children: [
      i.jsxs("span", { className: "td-drop-title", children: [i.jsx("span", { className: "td-drop-caret", children: open ? "▾" : "▸" }), " ", title] }),
      i.jsx("span", { className: "td-drop-hint", children: open ? "Collapse ▴" : "Expand ▾" }),
    ] }),
    open ? i.jsx("div", { className: "td-drop-body", children }) : null,
  ] });
}
function TradingBotsGrid({ onBot, feedTick }) {
  const bots = M0.filter((m) => m.id !== "hefe");
  let green = 0;
  const cards = bots.map((m) => {
    const b = e0(m.id);
    const pnl = b ? Number(b.pnl) || 0 : null;
    const isG = b ? Nn(b.status, pnl) === "green" : false;
    if (isG) green++;
    const c = b ? (isG ? "#39ff88" : "#ff3b7f") : m.color;
    return i.jsxs("button", { type: "button", className: "td-bot-card", onClick: () => onBot(m.id), style: { borderColor: c + "aa", boxShadow: "0 0 10px " + c + "22" }, children: [
      i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }, children: [
        i.jsx("span", { style: { fontFamily: V, fontSize: 10, color: m.color, letterSpacing: 0.8, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: m.short }),
        i.jsx("span", { style: { width: 8, height: 8, borderRadius: "50%", background: c, boxShadow: "0 0 8px " + c, flexShrink: 0 } }),
      ] }),
      i.jsx("div", { className: "td-bot-name", children: m.name }),
      i.jsxs("div", { style: { display: "flex", justifyContent: "space-between", gap: 6, fontFamily: V, fontSize: 11, marginTop: 3 }, children: [
        i.jsx("span", { style: { color: c }, children: b ? "● " + String(b.status).toUpperCase() : "● " + m.status }),
        i.jsx("span", { style: { color: c, fontWeight: 700 }, children: pnl == null ? "" : xe(pnl, 2) }),
      ] }),
      b && i.jsx("div", { className: "td-bot-pos", children: b.open_positions_count + " open · " + (b.positions_summary || "") }),
    ] }, m.id);
  });
  return i.jsxs("div", { className: "td-bots-section", "data-section": "trading-bots", "data-feed": String(feedTick), children: [
    i.jsxs("div", { className: "td-bots-head", children: [
      i.jsx("h2", { className: "td-h", style: { margin: 0 }, children: "Trading Bots · " + bots.length + " Specialists (Tap Any Bot)" }),
      i.jsxs("span", { style: { fontFamily: V, fontSize: 11.5 }, children: [i.jsx("span", { style: { color: "#39ff88" }, children: green + " GREEN" }), " · ", i.jsx("span", { style: { color: "#ff3b7f" }, children: bots.length - green + " RED" }), i.jsx("span", { style: { color: f.dim }, children: ue ? " · LIVE " + (ue.desk_tick_at_pt || "") : " · SYNCING" })] }),
    ] }),
    i.jsx("div", { className: "td-bots-grid", children: cards }),
  ] });
}


function hvGauge(label, val, max, limitLabel, color) {
  const pct = Math.max(0, Math.min(1, val / max));
  const R = 34, cx = 44, cy = 44;
  const a0 = Math.PI * 0.8, a1 = Math.PI * 2.2;
  const arc = (from, to) => {
    const p0 = { x: cx + R * Math.cos(from), y: cy + R * Math.sin(from) }, p1 = { x: cx + R * Math.cos(to), y: cy + R * Math.sin(to) };
    return "M" + p0.x.toFixed(1) + " " + p0.y.toFixed(1) + " A" + R + " " + R + " 0 " + (to - from > Math.PI ? 1 : 0) + " 1 " + p1.x.toFixed(1) + " " + p1.y.toFixed(1);
  };
  return i.jsxs("div", { className: "hv-gauge", children: [
    i.jsxs("svg", { viewBox: "0 0 88 72", width: 88, height: 72, role: "img", "aria-label": label + " " + val.toFixed(2) + "%", children: [
      i.jsx("path", { d: arc(a0, a1), fill: "none", stroke: "#1d2450", strokeWidth: 8, strokeLinecap: "round" }),
      pct > 0.01 && i.jsx("path", { d: arc(a0, a0 + (a1 - a0) * pct), fill: "none", stroke: color, strokeWidth: 8, strokeLinecap: "round" }),
      i.jsx("text", { x: cx, y: cy + 4, textAnchor: "middle", fill: color, fontSize: 14, fontWeight: 800, fontFamily: V, children: val.toFixed(2) + "%" }),
      i.jsx("text", { x: cx, y: 68, textAnchor: "middle", fill: f.dim, fontSize: 8.5, fontFamily: V, children: limitLabel }),
    ] }),
    i.jsx("div", { className: "hv-gauge-l", children: label }),
  ] });
}
function HefeVisuals({ feedTick, part }) {
  const eq = ue && ue.equity ? ue.equity : null;
  const combEq = I7(), combPnl = _7();
  const accounts = eq ? [
    { label: "26-bot book", v: Number(eq.all26_book_equity) || 0, pnl: Number(eq.all26_book_pnl) || 0 },
    { label: "Spot desk", v: Number(eq.spot_equity) || 0, pnl: eq.spot_desk_pnl != null ? Number(eq.spot_desk_pnl) : (Number(eq.spot_equity) || 0) - 8503.09 },
    { label: "Futures desk", v: Number(eq.futures_equity) || 0, pnl: eq.futures_desk_pnl != null ? Number(eq.futures_desk_pnl) : (Number(eq.futures_equity) || 0) - 3277.21 },
    { label: "Market Intel", v: Number(eq.market_intel_equity) || 0, pnl: Number(eq.market_intel_pnl) || 0 },
  ] : [];
  const maxAcct = Math.max(1, ...accounts.map((a) => a.v));
  const pos = [];
  if (ue) for (const b of ue.bots) for (const p of b.positions || []) pos.push({ bot: b.name, pod: b.pod, pair: p.pair, side: p.side, notional: Number(p.notional) || 0, pnl: Number(p.pnl) || 0 });
  pos.sort((a, b) => a.pnl - b.pnl);
  const maxPnl = Math.max(1, ...pos.map((p) => Math.abs(p.pnl)));
  const longs = pos.filter((p) => p.side !== "SHORT").length, shorts = pos.length - longs;
  const risk = ue && ue.risk ? ue.risk : null;
  const daily = risk ? Number(risk.daily_dd_pct) || 0 : Ce.dailyDd, peak = risk ? Number(risk.peak_dd_pct) || 0 : Ce.totalDdPeak;
  const pods = ["core", "listings", "exec", "strategy", "riskqa"].map((id) => { const st = b1(id); const lp = ue && ue.pods ? ue.pods[id] : null; return { id, label: w1(id).replace(/ \(\d.*\)$/, ""), pnl: lp && Number.isFinite(lp.pnl) ? lp.pnl : st.pnl, open: lp ? lp.open_positions : null }; });
  const bots = M0.filter((m) => m.id !== "hefe");
  const green = bots.filter((m) => { const b = e0(m.id); return b ? Nn(b.status, Number(b.pnl) || 0) === "green" : false; }).length;
  const book = eq ? Number(eq.all26_book_pnl) || 0 : pods.reduce((t, p) => t + (p.pnl || 0), 0);
  const promote = ue && ue.strategy_lab ? ue.strategy_lab.promote_candidates : null;
  const milestones = [
    { label: "PAPER ONLY", state: "done", note: "no live orders" },
    { label: "RISK " + (risk ? risk.status : "OK"), state: risk && risk.status !== "GREEN" ? "warn" : "done", note: "DD " + daily.toFixed(2) + "% / 3%" },
    { label: "WAVE 3 REVIEW", state: "active", note: promote == null ? "promote candidates" : promote + " promote candidates" },
    { label: "DAILY TARGET +$297", state: book >= 297 ? "done" : "todo", note: "26-bot book " + xe(book, 0) },
    { label: "STRETCH +$449", state: book >= 449 ? "done" : "todo", note: book >= 449 ? "hit" : "behind " + D(449 - book, 0) },
    { label: "LIVE PLAN", state: "locked", note: "after paper review" },
  ];
  const mColor = { done: "#39ff88", active: "#22f0ff", warn: "#ffc53d", todo: "#ff3b7f", locked: "#8b95c9" };
  const card = { border: "1px solid " + f.line, borderRadius: 10, padding: "10px 12px", background: "rgba(6,9,24,0.9)", minWidth: 0 };
  const head = (t, right) => i.jsxs("div", { className: "hv-head", children: [i.jsx("span", { children: t }), right && i.jsx("span", { style: { color: f.dim, fontWeight: 600 }, children: right })] });
  if (part === "floor") return i.jsxs("div", { className: "hv-grid td-floor-status", "data-section": "floor-status", style: { gridTemplateColumns: "1fr" }, children: [i.jsxs("div", { style: card, children: [head("FLOOR STATUS", risk ? "RISK " + risk.status + (risk.circuit_breaker_triggered ? " · BREAKER TRIPPED" : " · BREAKER OK") : ""), i.jsxs("div", { style: { display: "flex", gap: 10, justifyContent: "space-around", flexWrap: "wrap" }, children: [ hvGauge("Today's drop", daily, 3, "stop at 3%", daily >= 3 ? "#ff3b7f" : daily >= 2 ? "#ffc53d" : "#39ff88"), hvGauge("Drop from peak", peak, 10, "stop at 10%", peak >= 10 ? "#ff3b7f" : peak >= 8 ? "#ffc53d" : "#39ff88"), hvGauge("Bots green", bots.length ? (green / bots.length) * 100 : 0, 100, green + "G / " + (bots.length - green) + "R", green > 0 ? "#39ff88" : "#ff3b7f"), ] }), i.jsx("div", { className: "hv-pods", children: pods.map((p) => { const c = (p.pnl || 0) >= 0 ? "#39ff88" : "#ff3b7f"; return i.jsxs("div", { className: "hv-pod", style: { borderColor: c + "99" }, children: [ i.jsx("span", { style: { width: 8, height: 8, borderRadius: "50%", background: c, boxShadow: "0 0 8px " + c, flexShrink: 0 } }), i.jsx("span", { className: "hv-pod-n", children: p.label }), i.jsx("span", { style: { fontFamily: V, color: c, fontWeight: 700, marginLeft: "auto" }, children: xe(p.pnl || 0, 2) }), ] }, p.id); }) }),] })] });
  return i.jsxs("div", { className: "hv-grid", "data-section": "hefe-visuals", "data-feed": String(feedTick), children: [
    i.jsxs("div", { style: card, children: [
      head("ACTIVE ACCOUNTS", D(combEq, 2) + " · " + xe(combPnl, 2)),
      i.jsx("div", { className: "hv-tiles", children: [
        { k: "Combined paper", v: D(combEq, 0), s: xe(combPnl, 2), c: combPnl >= 0 ? "#39ff88" : "#ff3b7f" },
        { k: "Bots active", v: ue ? ue.active_bots + "/" + ue.total_bots : "26/26", s: "PAPER", c: f.cyan },
        { k: "Open positions", v: String(ue ? bspAllDeskOpenCount() : pos.length), s: (() => { let L = 0, S = 0; bspAllDeskPositions().forEach((q) => { if (/short/i.test(String(q.side || ""))) S++; else L++; }); return L + "L / " + S + "S · all desks"; })(), c: f.amber },
      ].map((t) => i.jsxs("div", { className: "hv-tile", style: { borderColor: t.c + "88" }, children: [
        i.jsx("div", { className: "hv-tile-k", children: t.k }),
        i.jsx("div", { className: "hv-tile-v", style: { color: t.c }, children: t.v }),
        i.jsx("div", { className: "hv-tile-s", children: t.s }),
      ] }, t.k)) }),
      (() => {
        const total = accounts.reduce((t, a) => t + Math.max(0, a.v), 0);
        const cols = ["#00ff41", "#39ff14", "#7dff8f", "#1fbf4a"];
        const cx = 140, cy = 140, R = 104, SW = 44, C = 2 * Math.PI * R;
        let acc = 0;
        const segs = accounts.map((a, k) => {
          const frac = total > 0 ? Math.max(0, a.v) / total : 0;
          const seg = { a, k, frac, off: acc, c: cols[k % cols.length] };
          acc += frac;
          return seg;
        });
        return i.jsxs("div", { className: "hv-acct-donut", "data-section": "hefe-active-accounts-donut", children: [
          i.jsxs("svg", { viewBox: "0 0 280 280", width: 280, height: 280, role: "img", "aria-label": "Active accounts allocation donut", style: { flexShrink: 0, maxWidth: "100%" }, children: [
            i.jsx("circle", { cx, cy, r: R, fill: "none", stroke: "#0d2a14", strokeWidth: SW }),
            segs.map((g) => g.frac > 0 && i.jsx("circle", { cx, cy, r: R, fill: "none", stroke: g.c, strokeWidth: SW, strokeDasharray: (g.frac * C - 2) + " " + (C - g.frac * C + 2), strokeDashoffset: -g.off * C, transform: "rotate(-90 " + cx + " " + cy + ")" }, g.a.label)),
            i.jsx("text", { x: cx, y: cy - 8, textAnchor: "middle", fill: "#7dff8f", fontSize: 15, fontWeight: 700, fontFamily: V, children: "COMBINED" }),
            i.jsx("text", { x: cx, y: cy + 18, textAnchor: "middle", fill: "#00ff41", fontSize: 24, fontWeight: 800, fontFamily: V, children: D(combEq, 0) }),
            i.jsx("text", { x: cx, y: cy + 40, textAnchor: "middle", fill: combPnl >= 0 ? "#39ff14" : "#ff4d4d", fontSize: 16, fontWeight: 700, fontFamily: V, children: xe(combPnl, 2) }),
          ] }),
          i.jsx("div", { className: "hv-acct-legend", children: segs.map((g) => i.jsxs("div", { children: [
            i.jsxs("span", { style: { display: "flex", gap: 8, alignItems: "center" }, children: [i.jsx("i", { style: { background: g.c } }), i.jsx("span", { children: g.a.label })] }),
            i.jsxs("span", { style: { fontFamily: V, whiteSpace: "nowrap" }, children: [D(g.a.v, 0), " · ", (g.frac * 100).toFixed(1) + "%"] }),
          ] }, g.a.label)) }),
        ] });
      })(),
      i.jsxs("svg", { viewBox: "0 0 420 " + Math.max(30, accounts.length * 26 + 4), className: "hv-svg", role: "img", "aria-label": "Account balance allocation bars", children: accounts.map((a, k) => {
        const y = 4 + k * 26, w = (a.v / maxAcct) * 210, c = a.pnl >= 0 ? "#39ff88" : "#ff3b7f";
        return i.jsxs("g", { children: [
          i.jsx("text", { x: 0, y: y + 14, fill: f.text, fontSize: 11, fontFamily: V, children: a.label }),
          i.jsx("rect", { x: 92, y: y + 3, width: 210, height: 14, rx: 3, fill: "#12183a" }),
          i.jsx("rect", { x: 92, y: y + 3, width: Math.max(2, w), height: 14, rx: 3, fill: c, fillOpacity: 0.85 }),
          i.jsx("text", { x: 312, y: y + 14, fill: f.text, fontSize: 11, fontFamily: V, children: D(a.v, 0) }),
          i.jsx("text", { x: 418, y: y + 14, textAnchor: "end", fill: c, fontSize: 11, fontWeight: 700, fontFamily: V, children: xe(a.pnl, 0) }),
        ] }, a.label);
      }) }),
    ] }),
    i.jsxs("div", { style: card, children: [
      head("OPEN POSITIONS", pos.length + " open · " + longs + " long / " + shorts + " short · 26-bot book"),
      i.jsxs("div", { className: "hv-split", children: [
        i.jsx("span", { style: { width: (pos.length ? (longs / pos.length) * 100 : 0) + "%", background: "#39ff88" } }),
        i.jsx("span", { style: { width: (pos.length ? (shorts / pos.length) * 100 : 0) + "%", background: "#ff9a3d" } }),
      ] }),
      i.jsx("div", { className: "hv-poslist", children: pos.map((p, k) => {
        const c = p.pnl >= 0 ? "#39ff88" : "#ff3b7f";
        const w = (Math.abs(p.pnl) / maxPnl) * 50;
        return i.jsxs("div", { className: "hv-pos", children: [
          i.jsx("span", { className: "hv-pill", style: { borderColor: p.side === "SHORT" ? "#ff9a3d" : "#22f0ff", color: p.side === "SHORT" ? "#ff9a3d" : "#22f0ff" }, children: (p.side || "LONG") + " " + p.pair.replace("-USD", "") }),
          i.jsx("span", { className: "hv-pos-bot", children: p.bot }),
          i.jsx("span", { className: "hv-pos-not", children: D(p.notional, 0) }),
          i.jsxs("svg", { viewBox: "0 0 100 12", className: "hv-pos-bar", preserveAspectRatio: "none", "aria-hidden": "true", children: [
            i.jsx("line", { x1: 50, x2: 50, y1: 0, y2: 12, stroke: f.dim, strokeWidth: 0.8 }),
            i.jsx("rect", { x: p.pnl >= 0 ? 50 : 50 - w, y: 2, width: Math.max(1, w), height: 8, rx: 2, fill: c }),
          ] }),
          i.jsx("span", { className: "hv-pill", style: { borderColor: c, color: c, textAlign: "right" }, children: xe(p.pnl, 2) }),
        ] }, k);
      }) }),
    ] }),
    i.jsxs("div", { style: card, children: [
      head("NEXT STEPS", milestones.filter((m) => m.state === "done").length + "/" + milestones.length + " done"),
      i.jsx("div", { className: "hv-progress", children: i.jsx("span", { style: { width: (milestones.filter((m) => m.state === "done").length / milestones.length) * 100 + "%" } }) }),
      i.jsx("div", { className: "hv-miles", children: milestones.map((m, k) => i.jsxs("div", { className: "hv-mile", style: { borderColor: mColor[m.state] + "aa" }, children: [
        i.jsx("span", { className: "hv-mile-n", style: { background: mColor[m.state], color: "#05060f" }, children: m.state === "done" ? "✓" : k + 1 }),
        i.jsxs("span", { children: [i.jsx("div", { className: "hv-mile-l", style: { color: mColor[m.state] }, children: m.label }), i.jsx("div", { className: "hv-mile-s", children: m.note })] }),
      ] }, m.label)) }),
    ] }),
  ] });
}

function o4() {
  const [l, a] = se.useState("hefe"),
    [d, m] = se.useState(null),
    [p, g] = se.useState(null),
    [h, c] = se.useState(!1),
    [S, b] = se.useState(null),
    [E, N] = se.useState(null),
    [P, R] = se.useState(!1),
    U = (O) => {
      (c(!1), m(null), b(O), N(null));
    },
    j = () => {
      (b(null), N(null));
    },
    [F, le] = se.useState(null),
    [z, ae] = se.useState(["BTC", "SOL"]),
    [M, pe] = se.useState(!1),
    [he, Pe] = se.useState(Z5),
    [me, Ne] = se.useState(!1),
    Me = () => {
      (Ta(!0), Pe(!0), Ne(!1));
    },
    Ie = () => {
      (Ta(!1), Pe(!1));
    },
    K = se.useRef(null),
    q = se.useRef(null),
    ne = (O) => {
      (c(!0),
        le(O),
        m(null),
        b(null),
        N(null),
        setTimeout(() => {
          var ge;
          return (ge = K.current) == null
            ? void 0
            : ge.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 50));
    },
    ve = (O, ge) => {
      ae((Le) => (O === 0 ? [ge, Le[1]] : [Le[0], ge]));
    },
    ye = (O) => {
      if (O === "radar") {
        ne(null);
        return;
      }
      if (O.startsWith("agent:")) {
        const ge = O.slice(6);
        (c(!1), a(ge), m(ge));
        return;
      }
      if (O.startsWith("coin:")) {
        const ge = O.slice(5);
        (ae((Le) => (Le[0] === ge ? Le : [ge, Le[0]])),
          setTimeout(() => {
            var Le;
            return (Le = q.current) == null
              ? void 0
              : Le.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 50));
      }
    },
    de = lt(l),
    W = (O) => {
      (c(!1), a(O), m((ge) => (ge === O ? null : O)));
    },
    Y = (O) => {
      if ((c(!1), O === null)) {
        m(null);
        return;
      }
      (a(O), m(O));
    },
    G = (O) => g((ge) => (ge === O ? null : O)),
    w = J5(),
    [L, ie] = se.useState(Ql),
    [Z, we] = se.useState(!ya),
    [Te, X] = se.useState(!va),
    re =
      w.status === "live" && w.dir !== 0
        ? w.dir > 0
          ? " td-flash-up"
          : " td-flash-dn"
        : "";
  (se.useEffect(() => {
    if (ya) return;
    const O = window.setTimeout(() => we(!1), 2500);
    return () => window.clearTimeout(O);
  }, []),
    se.useEffect(() => {
      w.status === "live" && we(!1);
    }, [w.status]),
    se.useEffect(() => {
      let O = !0;
      const ge = async () => {
        try {
          const w0 = await H5();
          if (!O) return;
          (La(w0), z5(w0), ie(Ql), X(!1));
        } catch {}
      };
      ge();
      const Le = window.setInterval(ge, 6e4);
      return () => {
        ((O = !1), window.clearInterval(Le));
      };
    }, []),
    se.useEffect(() => {
      if (va) return;
      const O = window.setTimeout(() => X(!1), 2500);
      return () => window.clearTimeout(O);
    }, []),
    se.useEffect(() => {
      const O = async () => {
        for (const Le of z)
          try {
            await X5(Le);
          } catch {}
      };
      O();
      const ge = window.setInterval(O, 6e4);
      return () => {
        window.clearInterval(ge);
      };
    }, [z[0], z[1]]));
  const ke = se.useRef(null),
    Be = se.useRef(null),
    s0 = se.useRef(null),
    a0 = se.useRef(null);
  (se.useEffect(() => {
    d !== null &&
      setTimeout(() => {
        var O;
        return (O = ke.current) == null
          ? void 0
          : O.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
  }, [d]),
    se.useEffect(() => {
      (S !== null &&
        E === null &&
        setTimeout(() => {
          var O;
          return (O = Be.current) == null
            ? void 0
            : O.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60),
        E !== null &&
          setTimeout(() => {
            var O;
            return (O = s0.current) == null
              ? void 0
              : O.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 60));
    }, [S, E]),
    se.useEffect(() => {
      p !== null &&
        setTimeout(() => {
          var O;
          return (O = a0.current) == null
            ? void 0
            : O.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
    }, [p]));
  const F0 = ["podium", "core", "listings", "exec", "strategy", "riskqa"];
  return i.jsxs("div", {
    className: "td-root",
    children: [
      i.jsx("style", { children: $9 }),
      i.jsxs("div", {
        className: "td-wrap",
        children: [

          i.jsx("header", { className: "td-bullwolf-header", "data-section": "top-header-banner", children: i.jsx("img", { src: "/el-hefe-trading-desk/hero-banner-gold.jpg", alt: "24/7 AI Crypto Trading Desk, Wolf of Wall Street Bullpen: gold bull and howling wolf" }) }),
          i.jsx("div", { className: "td-motto-below", "data-section": "motto-below-header", children: i.jsx(MottoPlaque, {}) }),
          i.jsxs("div", { className: "td-jump-box", "data-section": "jump-box", children: [
            i.jsx(b5, { onPick: ye }),
            i.jsx(ma, { label: he ? "Bullpen Halted · Paper" : "Bullpen Live · Paper" }),
          ] }),
          i.jsxs("div", {
            className: "td-stats top",
            children: [
              i.jsxs("button", {
                className: "td-stat" + (p === "equity" ? " on" : ""),
                "data-kpi": "equity",
                onClick: () => G("equity"),
                children: [
                  i.jsx("span", {
                    className: "tap",
                    children: p === "equity" ? "OPEN ▾" : "TAP ▸",
                  }),
                  i.jsx("div", {
                    className: "k",
                    children: "Active Paper Equity",
                  }),
                  i.jsx(
                    "div",
                    {
                      className: "v" + re,
                      style: { color: f.green },
                      children: Te
                        ? i.jsx("span", {
                            className: "td-kpi-sync",
                            children: "Syncing live…",
                          })
                        : D(I7(), 2),
                    },
                    "eq" + w.seq + "-" + L,
                  ),
                  (() => {
                    const sp = bspEquitySplit();
                    if (!sp) return null;
                    const pctS = sp.total ? ((sp.spot / sp.total) * 100).toFixed(1) : "";
                    const pctF = sp.total ? ((sp.fut / sp.total) * 100).toFixed(1) : "";
                    return i.jsxs("div", {
                      className: "bsp-eq-native",
                      "data-spot": sp.spot.toFixed(2),
                      "data-fut": sp.fut.toFixed(2),
                      "data-total": Number.isFinite(sp.total) ? sp.total.toFixed(2) : "",
                      style: {
                        marginTop: 4,
                        borderTop: "1px solid rgba(255,255,255,.12)",
                        paddingTop: 3,
                        fontSize: 12,
                        lineHeight: "15px",
                        textAlign: "left",
                      },
                      children: [
                        i.jsxs("div", {
                          style: { color: "#7fdcff", fontWeight: 700 },
                          children: ["Spot side ", D(sp.spot, 2), pctS ? " · " + pctS + "%" : ""],
                        }),
                        i.jsxs("div", {
                          style: { color: "#c9b6ff", fontWeight: 700 },
                          children: ["Futures side ", D(sp.fut, 2), pctF ? " · " + pctF + "%" : ""],
                        }),
                      ],
                    });
                  })(),
                  i.jsx("div", {
                    className: "s",
                    children: Te
                      ? "Syncing live…"
                      : xe(_7(), 2) +
                        " · " +
                        (ue
                          ? ue.active_bots +
                            "/" +
                            ue.total_bots +
                            " bots · " +
                            bspAllDeskOpenCount() +
                            " open pos across all desks · Desk tick #" +
                            ue.desk_tick +
                            " (" +
                            ue.updated_at_pt +
                            ")"
                          : "Spot " + D($.equity, 2) + " · LIVE"),
                  }),
                ],
              }),
              i.jsxs("button", {
                className: "td-stat" + (p === "btc" ? " on" : ""),
                "data-kpi": "btc",
                onClick: () => G("btc"),
                children: [
                  i.jsx("span", {
                    className: "tap",
                    children: p === "btc" ? "OPEN ▾" : "TAP ▸",
                  }),
                  i.jsx("div", {
                    className: "k",
                    children: "OPEN POSITIONS ACROSS ALL DESKS",
                  }),
                  i.jsx(
                    "div",
                    {
                      className: "v" + re,
                      style: {
                        color: Z ? f.amber : $e($.btcUnreal),
                        fontWeight: 800,
                      },
                      children: Z || !(ue && ue.bots)
                        ? i.jsx("span", {
                            className: "td-kpi-sync",
                            children: "Syncing live…",
                          })
                        : D((function () {
                            var sum = 0;
                            if (ue && ue.bots)
                              ue.bots.forEach(function (bt) {
                                [].concat(bt.positions || [], bt.open_positions || []).forEach(function (ps) {
                                  var n = Number(ps.size_usd || ps.notional_usd || ps.notional || 0);
                                  var en = Number(ps.entry || ps.entry_price || 0);
                                  var mk = Number(ps.mark || ps.mark_price || 0);
                                  if (!(n > 0)) { var q = Number(ps.qty || 0); if (q > 0) n = q * (en || mk); }
                                  if (!(n > 0)) return;
                                  var sym = String(ps.pair || ps.symbol || "").split(/[\/-]/)[0];
                                  var lv = _e[sym] && Number(_e[sym].last);
                                  if (lv > 0 && en > 0) sum += (n * lv) / en;
                                  else if (mk > 0 && en > 0) sum += (n * mk) / en;
                                  else sum += n;
                                });
                              });
                            return sum;
                          })(), 2),
                    },
                    "pnl" + w.seq,
                  ),
                  i.jsx("div", {
                    className: "s",
                    children: Z
                      ? "Syncing live…"
                      : "Live value of every open position across the 26-bot book · live Coinbase",
                  }),
                  i.jsx("div", {
                    className: "s",
                    children:
                      (ue ? ue.open_positions_count : 1 + T1.length + 2) +
                      " open/watched · tap for breakdown",
                  }),
                ],
              }),
              i.jsxs("button", {
                className: "td-stat" + (p === "promote" ? " on" : ""),
                "data-kpi": "promote",
                onClick: () => G("promote"),
                children: [
                  i.jsx("span", { className: "tap", children: p === "promote" ? "OPEN ▾" : "TAP ▸" }),
                  i.jsx("div", { className: "k", children: "Paper Strategies Ready / Profitable" }),
                  (() => {
                    const lab = ue && ue.bullpen && ue.bullpen.lab;
                    const sl = ue && ue.strategy_lab;
                    if (!lab && !sl) return i.jsx("div", { className: "s", children: "Waiting for live strategy data…" });
                    const ready = lab ? lab.ready : sl.paper_promote_candidates;
                    const profitable = lab ? lab.profitable : sl.paper_profitable_count;
                    return i.jsxs(i.Fragment, { children: [
                      i.jsx("div", { className: "v", style: { color: f.green }, children: ready + " / " + profitable }),
                      i.jsx("div", { className: "s", children: (lab ? lab.total : sl.total_strategies) + " strategies" +
                        (lab ? " · " + lab.losing + " losing · " + lab.no_closed + " no closed trades" : "") }),
                      i.jsx("div", { className: "s", children: "Tick #" + (lab ? lab.tick : sl.tick_count) +
                        " · " + ue.open_positions_count + " desk open positions" }),
                      i.jsx("div", { className: "s", children: "Updated " + ((lab && lab.updated) || ue.updated_at_pt || "") }),
                    ] });
                  })(),
                ],
              }),
              i.jsxs("button", {
                className: "td-stat" + (p === "lev" ? " on" : ""),
                "data-kpi": "lev",
                style: { height: "auto", overflow: "visible", minWidth: 0 },
                onClick: () => G("lev"),
                children: [
                  i.jsx("span", { className: "tap", children: p === "lev" ? "OPEN ▾" : "TAP ▸" }),
                  i.jsx("div", { className: "k", children: "1x Leverage Benchmark · $25,000" }),
                  i.jsx("div", { className: "v", style: { color: f.cyan }, children: "+$1,125.33" }),
                  i.jsx("div", { className: "s", children: "1x 6.84% DD PASS · 3x 27.47% DD FAIL" }),
                  i.jsx("div", { className: "s", children: "Paper backtest rerun Dec 26, 2:35 PM PT" }),
                  i.jsx("div", {"data-restored-leverage-charts": "true", style: {width:"100%",marginTop:6}, children: [i.jsx("div", {...{"style": {"marginTop": 6, "paddingTop": 5, "borderTop": "1px solid rgba(255,255,255,.14)", "textAlign": "left"}, "role": "img", "aria-label": "Baseline profit and worst drawdown chart", "data-leverage-chart": "baseline"}, children: [i.jsx("div", {...{"style": {"fontSize": 12, "fontWeight": 800, "color": "#fff", "marginBottom": 2}}, children: "Baseline"}),i.jsx("div", {...{"style": {"display": "grid", "gridTemplateColumns": "repeat(2, minmax(0, 1fr))", "gap": 8}}, children: [i.jsx("div", {...{"style": {"minWidth": 0}}, children: [i.jsx("div", {...{"style": {"fontSize": 10, "lineHeight": "13px", "color": "#c9d0f0"}}, children: "Profit"}),i.jsx("div", {...{"style": {"fontSize": 12, "lineHeight": "15px", "fontWeight": 700, "color": "#36d399"}}, children: "+$508.41"}),i.jsx("div", {...{"style": {"height": 7, "background": "rgba(255,255,255,.08)", "borderRadius": 2, "marginTop": 2}}, children: i.jsx("div", {...{"style": {"height": 7, "width": "33.3%", "background": "#36d399", "borderRadius": 2}}, children: null})})]}),i.jsx("div", {...{"style": {"minWidth": 0}}, children: [i.jsx("div", {...{"style": {"fontSize": 10, "lineHeight": "13px", "color": "#c9d0f0"}}, children: "Worst drop"}),i.jsx("div", {...{"style": {"fontSize": 12, "lineHeight": "15px", "fontWeight": 700, "color": "#36d399"}}, children: "5.15%"}),i.jsx("div", {...{"style": {"height": 7, "background": "rgba(255,255,255,.08)", "borderRadius": 2, "marginTop": 2}}, children: i.jsx("div", {...{"style": {"height": 7, "width": "18.7%", "background": "#36d399", "borderRadius": 2}}, children: null})})]})]})]}),i.jsx("div", {...{"style": {"marginTop": 6, "paddingTop": 5, "borderTop": "1px solid rgba(255,255,255,.14)", "textAlign": "left"}, "role": "img", "aria-label": "1x profit and worst drawdown chart", "data-leverage-chart": "1x"}, children: [i.jsx("div", {...{"style": {"fontSize": 12, "fontWeight": 800, "color": "#fff", "marginBottom": 2}}, children: "1x"}),i.jsx("div", {...{"style": {"display": "grid", "gridTemplateColumns": "repeat(2, minmax(0, 1fr))", "gap": 8}}, children: [i.jsx("div", {...{"style": {"minWidth": 0}}, children: [i.jsx("div", {...{"style": {"fontSize": 10, "lineHeight": "13px", "color": "#c9d0f0"}}, children: "Profit"}),i.jsx("div", {...{"style": {"fontSize": 12, "lineHeight": "15px", "fontWeight": 700, "color": "#36d399"}}, children: "+$1,125.33"}),i.jsx("div", {...{"style": {"height": 7, "background": "rgba(255,255,255,.08)", "borderRadius": 2, "marginTop": 2}}, children: i.jsx("div", {...{"style": {"height": 7, "width": "73.8%", "background": "#36d399", "borderRadius": 2}}, children: null})})]}),i.jsx("div", {...{"style": {"minWidth": 0}}, children: [i.jsx("div", {...{"style": {"fontSize": 10, "lineHeight": "13px", "color": "#c9d0f0"}}, children: "Worst drop"}),i.jsx("div", {...{"style": {"fontSize": 12, "lineHeight": "15px", "fontWeight": 700, "color": "#36d399"}}, children: "6.84%"}),i.jsx("div", {...{"style": {"height": 7, "background": "rgba(255,255,255,.08)", "borderRadius": 2, "marginTop": 2}}, children: i.jsx("div", {...{"style": {"height": 7, "width": "24.9%", "background": "#36d399", "borderRadius": 2}}, children: null})})]})]})]}),i.jsx("div", {...{"style": {"marginTop": 6, "paddingTop": 5, "borderTop": "1px solid rgba(255,255,255,.14)", "textAlign": "left"}, "role": "img", "aria-label": "2x profit and worst drawdown chart", "data-leverage-chart": "2x"}, children: [i.jsx("div", {...{"style": {"fontSize": 12, "fontWeight": 800, "color": "#fff", "marginBottom": 2}}, children: "2x"}),i.jsx("div", {...{"style": {"display": "grid", "gridTemplateColumns": "repeat(2, minmax(0, 1fr))", "gap": 8}}, children: [i.jsx("div", {...{"style": {"minWidth": 0}}, children: [i.jsx("div", {...{"style": {"fontSize": 10, "lineHeight": "13px", "color": "#c9d0f0"}}, children: "Profit"}),i.jsx("div", {...{"style": {"fontSize": 12, "lineHeight": "15px", "fontWeight": 700, "color": "#36d399"}}, children: "+$1,524.87"}),i.jsx("div", {...{"style": {"height": 7, "background": "rgba(255,255,255,.08)", "borderRadius": 2, "marginTop": 2}}, children: i.jsx("div", {...{"style": {"height": 7, "width": "100.0%", "background": "#36d399", "borderRadius": 2}}, children: null})})]}),i.jsx("div", {...{"style": {"minWidth": 0}}, children: [i.jsx("div", {...{"style": {"fontSize": 10, "lineHeight": "13px", "color": "#c9d0f0"}}, children: "Worst drop"}),i.jsx("div", {...{"style": {"fontSize": 12, "lineHeight": "15px", "fontWeight": 700, "color": "#ff6b6b"}}, children: "16.38%"}),i.jsx("div", {...{"style": {"height": 7, "background": "rgba(255,255,255,.08)", "borderRadius": 2, "marginTop": 2}}, children: i.jsx("div", {...{"style": {"height": 7, "width": "59.6%", "background": "#ff6b6b", "borderRadius": 2}}, children: null})})]})]})]}),i.jsx("div", {...{"style": {"marginTop": 6, "paddingTop": 5, "borderTop": "1px solid rgba(255,255,255,.14)", "textAlign": "left"}, "role": "img", "aria-label": "3x profit and worst drawdown chart", "data-leverage-chart": "3x"}, children: [i.jsx("div", {...{"style": {"fontSize": 12, "fontWeight": 800, "color": "#fff", "marginBottom": 2}}, children: "3x"}),i.jsx("div", {...{"style": {"display": "grid", "gridTemplateColumns": "repeat(2, minmax(0, 1fr))", "gap": 8}}, children: [i.jsx("div", {...{"style": {"minWidth": 0}}, children: [i.jsx("div", {...{"style": {"fontSize": 10, "lineHeight": "13px", "color": "#c9d0f0"}}, children: "Profit"}),i.jsx("div", {...{"style": {"fontSize": 12, "lineHeight": "15px", "fontWeight": 700, "color": "#36d399"}}, children: "+$1,088.50"}),i.jsx("div", {...{"style": {"height": 7, "background": "rgba(255,255,255,.08)", "borderRadius": 2, "marginTop": 2}}, children: i.jsx("div", {...{"style": {"height": 7, "width": "71.4%", "background": "#36d399", "borderRadius": 2}}, children: null})})]}),i.jsx("div", {...{"style": {"minWidth": 0}}, children: [i.jsx("div", {...{"style": {"fontSize": 10, "lineHeight": "13px", "color": "#c9d0f0"}}, children: "Worst drop"}),i.jsx("div", {...{"style": {"fontSize": 12, "lineHeight": "15px", "fontWeight": 700, "color": "#ff6b6b"}}, children: "27.47%"}),i.jsx("div", {...{"style": {"height": 7, "background": "rgba(255,255,255,.08)", "borderRadius": 2, "marginTop": 2}}, children: i.jsx("div", {...{"style": {"height": 7, "width": "100.0%", "background": "#ff6b6b", "borderRadius": 2}}, children: null})})]})]})]})]}),
                ],
              }),
            ],
          }),
          i.jsxs("div", {
            className: "td-live-row",
            style: { marginTop: 10 },
            children: [
              i.jsx(t4, { live: w, halted: he }),
              i.jsx(Ca, { onClick: () => Ne(!0) }),
              i.jsx(ba, {}),
            ],
          }),
          he &&
            i.jsxs("div", {
              className: "td-halt-banner",
              role: "status",
              children: [
                i.jsx("strong", {
                  children:
                    "EMERGENCY HALT ACTIVE — 26 BOTS PAUSED (PAPER MODE)",
                }),
                i.jsx("p", {
                  children:
                    'Telling El Hefé "HALT ALL TRADING" on voice/chat also kills the backend 5-minute runner immediately.',
                }),
                i.jsx("button", {
                  type: "button",
                  className: "td-btn",
                  onClick: Ie,
                  style: { marginTop: 10, borderColor: "#fff", color: "#fff" },
                  children: "Resume Desk",
                }),
              ],
            }),
          i.jsxs("div", { className: "td-hefe-floor-row", "data-section": "hefe-floor-row", children: [
            i.jsx("div", { className: "td-hefe-col", children: [
            i.jsx(DropSection, { id: "hefe", title: "El Hefé · Chief of Staff Panel", defaultOpen: true, forceOpen: false, children: i.jsxs(i.Fragment, { children: [i.jsxs("div", {
              className:
                "td-panel td-panel-expand" + (P ? " open" : " td-goldscroll"),
              style: {
                marginTop: 16,
                borderColor: de.color,
                boxShadow: "0 0 18px " + de.color + "33",
                maxHeight: P || de.id === "hefe" ? "none" : "72vh",
              },
              children: [
                i.jsxs("div", {
                  className: "td-expand-head",
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 4,
                    flexWrap: "wrap",
                  },
                  onClick: () => R((O) => !O),
                  children: [
                    i.jsx("span", {
                      className: "td-dot",
                      style: {
                        background: de.color,
                        boxShadow: "0 0 10px " + de.color,
                      },
                    }),
                    i.jsx("span", {
                      style: {
                        color: de.color,
                        fontWeight: 700,
                        letterSpacing: 1,
                      },
                      children:
                        de.id === "hefe" ? "El Hefé · Chief of Staff" : de.name,
                    }),
                    i.jsx("span", {
                      style: { color: f.dim, fontSize: 11 },
                      children: En(de.pod),
                    }),
                    i.jsx("span", {
                      style: {
                        color: e0(de.id)
                          ? Nn(e0(de.id).status, e0(de.id).pnl) === "green"
                            ? "#00f5a0"
                            : "#ff3b7f"
                          : de.status === "ACTIVE"
                            ? f.green
                            : de.status === "WATCHING"
                              ? f.amber
                              : f.cyan,
                        fontSize: 11,
                        border: "1px solid currentColor",
                        borderRadius: 999,
                        padding: "2px 8px",
                      },
                      children: e0(de.id)
                        ? e0(de.id).status.toUpperCase()
                        : de.status,
                    }),
                    i.jsx(S5, {}),
                    i.jsx("button", {
                      type: "button",
                      className: "td-expand-btn",
                      onClick: (O) => {
                        (O.stopPropagation(), R((ge) => !ge));
                      },
                      children: P ? "⤡ Contract" : "⤢ Expand",
                    }),
                  ],
                }),
                i.jsx(lo, { id: de.id }),
                i.jsxs("p", {
                  style: { margin: "6px 0 12px", fontSize: 14 },
                  children: [
                    i.jsx("b", { children: "What it's doing right now:" }),
                    " ",
                    E1(de),
                  ],
                }),
                de.id === "hefe" ? i.jsx(HefeVisuals, { feedTick: L }) : i.jsx(i0, { rows: ro(de).map((O) => [O[0], O[1]]) }),
                i.jsx("div", {
                  style: {
                    marginTop: 14,
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                  },
                  children: F0.map((O) =>
                    i.jsxs(
                      "div",
                      {
                        style: {
                          display: "flex",
                          flexWrap: "wrap",
                          gap: 6,
                          alignItems: "center",
                        },
                        children: [
                          i.jsx("span", {
                            style: {
                              color: S1(O),
                              fontSize: 10.5,
                              letterSpacing: 1,
                              minWidth: 150,
                            },
                            children: En(O),
                          }),
                          M0.filter((ge) => ge.pod === O).map((ge) =>
                            i.jsx(
                              "button",
                              {
                                className: "td-btn" + (ge.id === l ? " on" : ""),
                                onClick: () => W(ge.id),
                                style: { padding: "4px 8px", fontSize: 10.5 },
                                children: ge.short,
                              },
                              ge.id,
                            ),
                          ),
                        ],
                      },
                      O,
                    ),
                  ),
                }),
              ],
            })] }) }),
            ] }),
            i.jsx("div", { className: "td-floor-col", children: i.jsx(a5, {
                      selected: l,
                      onSelect: (O) => {
                        S ? (a(O), N(O), m(null)) : W(O);
                      },
                      wallFocus: d,
                      onBack: () => {
                        (m(null), c(!1));
                      },
                      radarOpen: h,
                      radarSel: F,
                      podZoom: S,
                      onExitPod: j,
                      onPod: (O) => U(O),
                      onRadar: (O) => {
                        if (h && O === null && F === null) {
                          c(!1);
                          return;
                        }
                        ne(O);
                      },
                      wallBar: i.jsxs("div", {
                        style: {
                          display: "flex",
                          flexWrap: "wrap",
                          gap: 6,
                          margin: "12px 0 0",
                        },
                        children: [
                          i.jsx("button", {
                            className:
                              "td-btn" + (d === null && !h ? " on" : ""),
                            onClick: () => Y(null),
                            children: "Market Wall",
                          }),
                          i.jsxs("button", {
                            className: "td-btn" + (h ? " on" : ""),
                            onClick: () => (h ? c(!1) : ne(null)),
                            style: { borderColor: f.cyan },
                            children: ["◎ Floor Radar (", S0.length, ")"],
                          }),
                          M0.map((O) =>
                            i.jsx(
                              "button",
                              {
                                className: "td-btn" + (d === O.id ? " on" : ""),
                                onClick: () => Y(O.id),
                                style: { borderColor: S1(O.pod) + "88" },
                                children: O.short,
                              },
                              O.id,
                            ),
                          ),
                        ],
                      }),
                    part: "floor", }), }),
          ] }),
          p !== null &&
            i.jsx("div", {
              ref: a0,
              className: "td-bigwrap",
              children: i.jsx(L5, { kpi: p, onClose: () => g(null) }),
            }),
          i.jsx(HefeVisuals, { feedTick: L, part: "floor" }),
          i.jsx(TradingBotsGrid, { feedTick: L, onBot: (O) => { a(O); m(O); } }),
          i.jsxs("div", {
            className: "td-panel",
            style: { marginTop: 16 },
            children: [
              i.jsx("div", {
                ref: h ? K : Be,
                style: { scrollMarginTop: 12 },
                children: h
                  ? i.jsxs(i.Fragment, {
                      children: [
                        i.jsxs("div", {
                          style: {
                            display: "flex",
                            flexWrap: "wrap",
                            gap: 6,
                            marginBottom: 10,
                          },
                          children: [
                            i.jsx("button", {
                              className:
                                "td-btn" + (d === null && !h ? " on" : ""),
                              onClick: () => Y(null),
                              children: "Market Wall",
                            }),
                            i.jsxs("button", {
                              className: "td-btn" + (h ? " on" : ""),
                              onClick: () => (h ? c(!1) : ne(null)),
                              style: { borderColor: f.cyan },
                              children: ["◎ Floor Radar (", S0.length, ")"],
                            }),
                            M0.map((O) =>
                              i.jsx(
                                "button",
                                {
                                  className:
                                    "td-btn" + (d === O.id ? " on" : ""),
                                  onClick: () => Y(O.id),
                                  style: { borderColor: S1(O.pod) + "88" },
                                  children: O.short,
                                },
                                O.id,
                              ),
                            ),
                          ],
                        }),
                        i.jsx(j5, {
                          sel: F,
                          onSel: (O) => le(O),
                          onClose: () => {
                            (c(!1), le(null));
                          },
                        }),
                      ],
                    })
                  : i.jsx(a5, {
                      selected: l,
                      onSelect: (O) => {
                        S ? (a(O), N(O), m(null)) : W(O);
                      },
                      wallFocus: d,
                      onBack: () => {
                        (m(null), c(!1));
                      },
                      radarOpen: h,
                      radarSel: F,
                      podZoom: S,
                      onExitPod: j,
                      onPod: (O) => U(O),
                      onRadar: (O) => {
                        if (h && O === null && F === null) {
                          c(!1);
                          return;
                        }
                        ne(O);
                      },
                      wallBar: i.jsxs("div", {
                        style: {
                          display: "flex",
                          flexWrap: "wrap",
                          gap: 6,
                          margin: "12px 0 0",
                        },
                        children: [
                          i.jsx("button", {
                            className:
                              "td-btn" + (d === null && !h ? " on" : ""),
                            onClick: () => Y(null),
                            children: "Market Wall",
                          }),
                          i.jsxs("button", {
                            className: "td-btn" + (h ? " on" : ""),
                            onClick: () => (h ? c(!1) : ne(null)),
                            style: { borderColor: f.cyan },
                            children: ["◎ Floor Radar (", S0.length, ")"],
                          }),
                          M0.map((O) =>
                            i.jsx(
                              "button",
                              {
                                className: "td-btn" + (d === O.id ? " on" : ""),
                                onClick: () => Y(O.id),
                                style: { borderColor: S1(O.pod) + "88" },
                                children: O.short,
                              },
                              O.id,
                            ),
                          ),
                        ],
                      }),
                    part: "nofloor", }),
              }),
              d !== null &&
                !h &&
                i.jsx("div", {
                  ref: ke,
                  style: { marginTop: 14, scrollMarginTop: 12 },
                  children: i.jsx(l4, {
                    id: d,
                    onClose: () => m(null),
                    onPick: (O) => {
                      (a(O), m(O));
                    },
                  }),
                }),i.jsx(DropSection, { id: "podzoom", title: "Pod Zoom · 5 Pods", forceOpen: !!(S || E), children: i.jsxs(i.Fragment, { children: [

              i.jsxs("div", {
                className: "td-podbar",
                "data-section": "podzoom",
                children: [
                  i.jsx("span", {
                    style: {
                      fontFamily: V,
                      fontSize: 11.5,
                      color: f.dim,
                      letterSpacing: 1,
                      alignSelf: "center",
                    },
                    children: "POD ZOOM ▸",
                  }),
                  no.map((O) => {
                    const ge = b1(O.id);
                    return i.jsxs(
                      "button",
                      {
                        className:
                          "td-btn td-pod-pulse-btn" + (S === O.id ? " on" : ""),
                        onClick: () => (S === O.id ? j() : U(O.id)),
                        style: {
                          borderColor: ge.color,
                          color: ge.color,
                          boxShadow: "0 0 14px " + ge.color + "88",
                        },
                        children: [
                          i.jsx("span", {
                            className: "td-pod-dot",
                            style: { background: ge.color, color: ge.color },
                          }),
                          O.label,
                          " ",
                          ge.pill,
                        ],
                      },
                      O.id,
                    );
                  }),
                  i.jsxs("div", {
                    className: "td-pod-legend",
                    children: [
                      i.jsx("span", { className: "g", children: "●" }),
                      " Green: Profitable/Healthy · ",
                      i.jsx("span", { className: "r", children: "●" }),
                      " Red: Down/Risk",
                    ],
                  }),
                ],
              }),
              S !== null &&
                i.jsx("div", {
                  ref: s0,
                  style: { scrollMarginTop: 12 },
                  children: i.jsx(P5, {
                    pod: S,
                    sheet: E,
                    onSheet: (O) => N(O),
                    onBack: j,
                    onPod: (O) => U(O),
                  }),
                }),
              i.jsx("p", {
                style: { color: f.dim, fontSize: 12.5, margin: "10px 0 0" },
                children:
                  "Tap anywhere inside a pod on the full floor, or a Pod Zoom button, to zoom that pod across the whole bullpen canvas. Tap a zoomed-in desk to open that specialist's strategy and mission sheet. Tap El Hefé on the command podium to put the live mission feed on the big wall. Tap the Floor Radar or any blip on it to expand the radar across the bullpen.",
              }), ] }) }),,
            ],
          }),
          i.jsx(DropSection, { id: "charts", title: "Pie Charts & Summary Charts · Listings Pie, Daily P&L vs Target, 5-Pod Comparison, Equity Curve", forceOpen: false, children: i.jsxs(i.Fragment, { children: [i.jsx(GlanceSummary, { feedTick: L, onBot: (O, pod) => { U(pod === "podium" ? "core" : pod || "listings"); N(O); } })] }) }),
          i.jsx(DropSection, { id: "banner", title: "Desk Controls & Status", forceOpen: false, children: i.jsxs(i.Fragment, { children: [i.jsx("div", {
            style: {
              marginTop: 8,
              color: f.amber,
              fontSize: 12,
              letterSpacing: 1.2,
              fontWeight: 700,
            },
            children: "PAPER ONLY · NO LIVE ORDERS",
          }), i.jsxs("div", {
            className: "td-subbar",
            children: [
              i.jsxs("p", {
                className: "td-mast-sub",
                style: { margin: 0 },
                children: [
                  "27 bots · El Hefé + 26 specialists · Wave 3 · Paper Mode · Coinbase Advanced Intro fee model (futures 0.095%/0.10%, spot 0.50%/0.90%) · updated ",
                  Ul,
                ],
              }),
              i.jsxs("div", {
                style: {
                  display: "flex",
                  gap: 10,
                  alignItems: "center",
                  flexWrap: "wrap",
                },
                children: [
                  i.jsx(b5, { onPick: ye }),
                  i.jsx("button", {
                    className: "td-btn",
                    onClick: () => pe(!0),
                    style: { borderColor: "#d4af37", color: "#f5d76e" },
                    children: "iPhone Widget",
                  }),
                  i.jsx(ma, {
                    label: he
                      ? "Bullpen Halted · Paper"
                      : "Bullpen Live · Paper",
                  }),
                  i.jsx(Ca, { onClick: () => Ne(!0) }),
                  i.jsx(ba, {}),
                ],
              }),
            ],
          }), i.jsx(y5, { seq: w.seq })] }) }),
          i.jsx(DropSection, { id: "comms", title: "Bullpen Floor Comms Board", forceOpen: false, defaultOpen: true, children: i.jsxs(i.Fragment, { children: [i.jsx(D5, {
            onPick: (O) => {
              (a(O), m(O));
            },
          })] }) }),
          i.jsx(DropSection, { id: "candles", title: "Candle Screens · Coins Worked by the Floor", forceOpen: false, children: i.jsxs(i.Fragment, { children: [i.jsxs("div", {
            ref: q,
            children: [
[0, 1].map((O) => {
                const ge = z[O],
                  Le = _e[ge],
                  w0 = Xt(Le.chg24);
                return i.jsxs(
                  "div",
                  {
                    className: "td-panel",
                    style: { marginTop: 16, borderColor: w0 + "99" },
                    children: [
                      i.jsxs("div", {
                        style: {
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          flexWrap: "wrap",
                          gap: 8,
                        },
                        children: [
                          i.jsxs("h2", {
                            className: "td-h",
                            style: { margin: 0 },
                            children: [
                              "Screen ",
                              O + 1,
                              " · ",
                              ge,
                              "/USD Interactive 15m Candles",
                            ],
                          }),
                          i.jsx(C5, {
                            label: "Coin:",
                            value: ge,
                            onChange: (qe) => ve(O, qe),
                          }),
                        ],
                      }),
                      i.jsx("div", {
                        style: {
                          display: "flex",
                          flexWrap: "wrap",
                          gap: 6,
                          margin: "10px 0",
                        },
                        children: ot
                          .slice(0, 9)
                          .map((qe) =>
                            i.jsx(
                              T5,
                              {
                                sym: qe,
                                active: qe === ge,
                                onClick: () => ve(O, qe),
                              },
                              qe,
                            ),
                          ),
                      }),
                      i.jsxs("p", {
                        style: { margin: "8px 0 10px", fontSize: 13 },
                        children: [
                          "Last ",
                          i.jsx("b", { children: J0(Le, Le.last) }),
                          " · ",
                          i.jsxs("span", {
                            style: {
                              color: w0,
                              fontWeight: 700,
                              border: "1.5px solid " + w0,
                              background: w0 + "22",
                              borderRadius: 999,
                              padding: "1px 8px",
                            },
                            children: [
                              Rn(Le.chg24),
                              je(Le.chg24),
                              " over 24 hours",
                            ],
                          }),
                          " · 24h range ",
                          J0(Le, Le.low24),
                          " – ",
                          J0(Le, Le.high24),
                          " · ",
                          Le.status,
                          " · ",
                          Le.src,
                          " live 15m candles · hover or drag for candle details",
                          Le.filled > 0
                            ? " · " +
                              Le.filled +
                              " quiet 15-minute slots with no trades are shown flat at the previous price"
                            : "",
                        ],
                      }),
                      i.jsx(x5, { coin: ge }),
                    ],
                  },
                  O,
                );
              }),
              i.jsx(E5, { screens: z, onLoad: ve }),
            ],
          })] }) }),
          i.jsx(DropSection, { id: "spot", title: "Crypto Spot Trader Desk", forceOpen: false, children: i.jsxs(i.Fragment, { children: [i.jsxs("div", {
            className: "td-panel",
            style: { marginTop: 16 },
            children: [
              i.jsxs("div", {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 8,
                },
                children: [
                  i.jsx("h2", {
                    className: "td-h",
                    style: { margin: 0 },
                    children: "Crypto Spot Trader",
                  }),
                  i.jsx(ma, { label: "Paper" }),
                ],
              }),
              i.jsxs("p", {
                style: { margin: "4px 0 12px", color: f.dim, fontSize: 13 },
                children: [
                  "Balance ",
                  D($.equity, 2),
                  " in paper money · updated ",
                  $.updated,
                  " PT · only buys with limit orders, never chases a price spike",
                ],
              }),
              i.jsxs("div", {
                style: {
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                  gap: 12,
                },
                children: [
                  i.jsxs("div", {
                    style: {
                      border: "1px solid " + f.green,
                      borderRadius: 8,
                      padding: 12,
                      background: "#070a1c",
                    },
                    children: [
                      i.jsxs("div", {
                        style: {
                          display: "flex",
                          justifyContent: "space-between",
                          marginBottom: 8,
                        },
                        children: [
                          i.jsx("b", { children: "BTC/USD" }),
                          i.jsx("span", {
                            style: { color: f.green, fontWeight: 700 },
                            children: "ACTIVE LONG",
                          }),
                        ],
                      }),
                      i.jsx(i0, {
                        rows: [
                          [
                            "Bought",
                            $.btcQty.toFixed(6) + " BTC at " + D($.btcEntry, 2),
                          ],
                          ["Now", D($.btcMark, 2)],
                          [
                            "Profit / loss",
                            xe($.btcUnreal, 2) + " so far",
                            $e($.btcUnreal),
                          ],
                          ["Sell target", D($.btcTp, 2) + " (+3.5%)"],
                          ["Stop loss", D($.btcStop, 2)],
                        ],
                      }),
                    ],
                  }),
                  i.jsxs("div", {
                    style: {
                      border: "1px solid " + f.line,
                      borderRadius: 8,
                      padding: 12,
                      background: "#070a1c",
                    },
                    children: [
                      i.jsxs("div", {
                        style: {
                          display: "flex",
                          justifyContent: "space-between",
                          marginBottom: 8,
                        },
                        children: [
                          i.jsx("b", { children: "SOL/USD" }),
                          i.jsx("span", {
                            style: { color: f.amber, fontWeight: 700 },
                            children: "FLAT · WATCHING",
                          }),
                        ],
                      }),
                      i.jsx(i0, {
                        rows: [
                          ["Position", "None"],
                          [
                            "Price",
                            D(c0["SOL/USD"].last, 2) +
                              " (" +
                              je(c0["SOL/USD"].change24) +
                              " over 24 hours)",
                          ],
                          [
                            "Waiting for",
                            "A pullback that passes the no-chase and spike checks",
                          ],
                          [
                            "Next step",
                            "Place a limit buy only when those checks pass",
                          ],
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          })] }) }),
          i.jsx(DropSection, { id: "lev", title: "1x vs 2x vs 3x Leverage Benchmark", forceOpen: false, children: i.jsxs(i.Fragment, { children: [i.jsx(v5, {})] }) }),
          i.jsx(w5, {}),
          i.jsx(DropSection, { id: "trades", title: "Recent Paper Trades", forceOpen: false, children: i.jsxs(i.Fragment, { children: [i.jsx(k5, {})] }) }),
          i.jsx(DropSection, { id: "snapshot", title: "Market Snapshot", forceOpen: false, children: i.jsxs(i.Fragment, { children: [i.jsxs("div", {
            className: "td-panel",
            style: { marginTop: 16 },
            children: [
              i.jsxs("h2", {
                className: "td-h",
                children: ["Market Snapshot · ", Ul],
              }),
              i.jsx("div", {
                className: "td-scroll",
                children: i.jsxs("table", {
                  className: "td-table",
                  children: [
                    i.jsx("thead", {
                      children: i.jsxs("tr", {
                        children: [
                          i.jsx("th", { children: "Metric" }),
                          i.jsx("th", {
                            className: "td-num",
                            children: "BTC/USD",
                          }),
                          i.jsx("th", {
                            className: "td-num",
                            children: "SOL/USD",
                          }),
                        ],
                      }),
                    }),
                    i.jsx("tbody", {
                      children: i4().map((O) =>
                        i.jsxs(
                          "tr",
                          {
                            children: [
                              i.jsx("td", {
                                style: { color: f.dim },
                                children: O[0],
                              }),
                              i.jsx("td", {
                                className: "td-num",
                                children: O[1],
                              }),
                              i.jsx("td", {
                                className: "td-num",
                                children: O[2],
                              }),
                            ],
                          },
                          O[0],
                        ),
                      ),
                    }),
                  ],
                }),
              }),
              i.jsx("p", {
                style: { color: f.dim, fontSize: 12, margin: "10px 0 0" },
                children:
                  "Sources: signals.json (" +
                  Ul +
                  "), spot-paper-log.json, futures-paper-log.json, risk-status.json, strategy-lab/leaderboard.json (Wave 3), leverage_benchmark.json, desk-summary.json. Paper mode only — no live orders placed.",
              }),
            ],
          })] }) }),
        ],
      }),
      M && i.jsx(r4, { onClose: () => pe(!1) }),
      me && i.jsx(e4, { onCancel: () => Ne(!1), onConfirm: Me }),
    ],
  });
}
function i4() {
  const l = c0["BTC/USD"],
    a = c0["SOL/USD"];
  return [
    ["Last price", D(l.last, 2), D(a.last, 2)],
    [
      "Bid / ask",
      D(l.bid, 1) + " / " + D(l.ask, 1),
      D(a.bid, 2) + " / " + D(a.ask, 2),
    ],
    ["24h change", je(l.change24), je(a.change24)],
    ["1h change", je(l.change1h), je(a.change1h)],
    [
      "24h low / high",
      D(l.low24, 1) + " / " + D(l.high24, 1),
      D(a.low24, 2) + " / " + D(a.high24, 2),
    ],
    ["24h VWAP", D(l.vwap24, 2), D(a.vwap24, 2)],
    [
      "Futures funding (ann.)",
      (l.fundingAnn >= 0 ? "+" : "") + l.fundingAnn.toFixed(2) + "%",
      (a.fundingAnn >= 0 ? "+" : "") + a.fundingAnn.toFixed(2) + "%",
    ],
    [
      "Predicted next funding",
      (l.fundingPredAnn >= 0 ? "+" : "") + l.fundingPredAnn.toFixed(2) + "%",
      (a.fundingPredAnn >= 0 ? "+" : "") + a.fundingPredAnn.toFixed(2) + "%",
    ],
    ["Open interest", D(l.oiUsd / 1e6, 1) + "M", D(a.oiUsd / 1e6, 1) + "M"],
    [
      "Basis",
      "+" + l.basisBps.toFixed(2) + " bps",
      "+" + a.basisBps.toFixed(2) + " bps",
    ],
    ["Regime / bias", l.regime + " / " + l.bias, a.regime + " / " + a.bias],
  ];
}
_9.createRoot(document.getElementById("root")).render(
  i.jsx(se.StrictMode, { children: i.jsx(o4, {}) }),
);

;(function(){
  var prev = {};
  function num(t){ if(!t) return null; var m = t.replace(/,/g,"").match(/[-+−]?\$?\s*\d+(\.\d+)?/); if(!m) return null; var v = parseFloat(m[0].replace(/[−$,\s+]/g,"")); if (/^\s*[−-]/.test(m[0])) v = -Math.abs(v); return isNaN(v) ? null : v; }
  function check(){
    ["equity","btc"].forEach(function(k){
      var el = document.querySelector('.td-stats.top [data-kpi="'+k+'"]'); if(!el) return;
      var v = el.querySelector(".v"); if(!v) return;
      var n = num(v.textContent); if(n === null) return;
      if (prev[k] !== undefined && n !== prev[k]) {
        var cls = n > prev[k] ? "td-kpi-flash-up" : "td-kpi-flash-down";
        el.classList.remove("td-kpi-flash-up","td-kpi-flash-down"); void el.offsetWidth; el.classList.add(cls);
        el.setAttribute("data-flash", cls === "td-kpi-flash-up" ? "up" : "down");
        clearTimeout(el.__ft); el.__ft = setTimeout(function(){ el.classList.remove("td-kpi-flash-up","td-kpi-flash-down"); }, 900);
      }
      prev[k] = n;
    });
  }
  function start(){ check(); setInterval(check, 500); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();

;(function(){
  function decorate(){
    var cards = document.querySelectorAll('.td-bots-section .td-bot-card');
    cards.forEach(function(card, idx){
      if (card.querySelector(".td-bot-live")) return;
      var row = document.createElement("div");
      row.className = "td-bot-live";
      row.innerHTML = '<span class="td-bot-live-dot" aria-hidden="true"></span><span>ACTIVE · LIVE</span><span class="td-bot-bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span class="td-bot-scan">0s AGO</span>';
      card.appendChild(row);
      card.setAttribute("data-live", "active");
    });
  }
  var last = Date.now();
  function watchFeed(){
    var sec = document.querySelector('.td-bots-section'); if(!sec) return;
    var f = (sec.getAttribute("data-feed") || "") + "|" + [...sec.querySelectorAll(".td-bot-card")].map(function(c){ var k = c.cloneNode(true); var l = k.querySelector(".td-bot-live"); if (l) l.remove(); return k.textContent; }).join("|") + "|" + [...document.querySelectorAll(".td-live-row")].map(function(e){ return e.textContent.replace(/\d\d:\d\d:\d\d/g, ""); }).join("");
    if (sec.__feed !== undefined && f !== sec.__feed) last = Date.now();
    sec.__feed = f;
  }
  function tick(){
    watchFeed();
    var ago = Math.floor((Date.now() - last) / 1000);
    document.querySelectorAll(".td-bot-scan").forEach(function(e){ e.textContent = ago + "s AGO"; });
  }
  function start(){ decorate(); tick(); setInterval(function(){ decorate(); tick(); }, 1000); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();

;(function(){
  function boxes(){
    var out = [];
    var add = function(e){ if (e && out.indexOf(e) < 0) out.push(e); };
    add(document.querySelector(".td-bullwolf-header"));
    add(document.querySelector(".td-motto-below"));
    add(document.querySelector(".td-jump-box"));
    add(document.querySelector(".td-stats.top"));
    add(document.querySelector('[data-drop="hefe"]'));
    add(document.querySelector('[data-drop="floor"]'));
    add(document.querySelector('[data-drop="candles"]'));
    add(document.querySelector('[data-section="floor-status"]'));
    add(document.querySelector(".td-bots-section"));
    add(document.querySelector('[data-drop="wall"]'));
    add(document.querySelector('[data-drop="podzoom"]'));
    add(document.querySelector('[data-drop="charts"]'));
    add(document.querySelector('[data-drop="banner"]'));
    add(document.querySelector('[data-drop="comms"]'));
    add(document.querySelector('[data-drop="spot"]'));
    add(document.querySelector('[data-drop="lev"]'));
    add(document.querySelector(".td-lab-panel"));
    var ll = document.querySelector('[data-drop="lab-list"]');
    add(ll);
    add(document.querySelector('[data-drop="trades"]'));
    add(document.querySelector('[data-drop="snapshot"]'));
    return out;
  }
  function place(){
    boxes().forEach(function(el, i){
      var cs = getComputedStyle(el);
      if (cs.position === "static") el.style.position = "relative";
      var b = null;
      for (var c = el.firstElementChild; c; c = c.nextElementSibling) if (c.classList && c.classList.contains("td-secnum")) { b = c; break; }
      if (!b) { b = document.createElement("span"); b.className = "td-secnum"; b.setAttribute("aria-hidden", "true"); el.insertBefore(b, el.firstChild); }
      var t = "#" + (i + 1);
      if (b.textContent !== t) b.textContent = t;
      el.setAttribute("data-secnum", String(i + 1));
    });
  }
  function start(){ place(); setInterval(place, 1000); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();


;(function(){
  var open = { pos: false, next: false, podium: false };
  function headText(card){ var h = card.querySelector(":scope > .hv-head"); return h ? h.textContent.trim() : ""; }
  function setCollapsed(el, key, hideEls){
    var isOpen = !!open[key];
    hideEls.forEach(function(c){ c.style.display = isOpen ? "" : "none"; });
    el.setAttribute("data-collapsed", isOpen ? "0" : "1");
    var tag = el.querySelector(":scope > .hv-head .td-hdrop, :scope > .td-hdrop");
    if (tag) tag.textContent = isOpen ? "COLLAPSE \u25b4" : "EXPAND \u25be";
  }
  function ensureTag(host){
    var tag = host.querySelector(":scope > .td-hdrop");
    if (!tag) { tag = document.createElement("span"); tag.className = "td-hdrop"; host.appendChild(tag); }
    return tag;
  }
  function apply(){
    var hefe = document.querySelector('[data-drop="hefe"]'); if (!hefe) return;
    var cards = hefe.querySelectorAll('[data-section="hefe-visuals"] > div');
    cards.forEach(function(card){
      var t = headText(card);
      var key = t.indexOf("OPEN POSITIONS") === 0 ? "pos" : t.indexOf("NEXT STEPS") === 0 ? "next" : null;
      if (!key) return;
      var h = card.querySelector(":scope > .hv-head");
      ensureTag(h);
      h.classList.add("td-hdrop-host");
      if (!h.__wired) { h.__wired = true; h.style.cursor = "pointer"; h.addEventListener("click", function(ev){ ev.stopPropagation(); open[key] = !open[key]; apply(); }); }
      var kids = [].filter.call(card.children, function(c){ return c !== h && !(c.classList && c.classList.contains("td-secnum")); });
      setCollapsed(card, key, kids);
      card.classList.add("td-hdrop-card");
    });
    var pod = null;
    hefe.querySelectorAll(".td-expand-head").forEach(function(h){ if (h.style.display === "none") h.style.display = ""; });
    hefe.querySelectorAll("span").forEach(function(s){ if (!pod && s.children.length === 0 && /^\s*COMMAND PODIUM\s*$/.test(s.textContent) && !s.closest(".td-expand-head") && !s.closest(".td-podium-toggle")) pod = s.parentElement.parentElement; });
    if (pod) {
      if (!pod.__wired) {
        pod.__wired = true;
        var sum = document.createElement("div");
        sum.className = "td-podium-toggle td-hdrop-host";
        sum.innerHTML = '<span>\u25b8 COMMAND PODIUM \u00b7 POD 1\u20135 DIRECTORY</span><span class="td-hdrop"></span>';
        sum.addEventListener("click", function(ev){ ev.stopPropagation(); open.podium = !open.podium; apply(); });
        pod.parentElement.insertBefore(sum, pod);
        pod.__sum = sum;
      }
      pod.__sum.style.display = "";
      setCollapsed(pod.__sum, "podium", []);
      pod.style.display = open.podium ? "" : "none";
      pod.__sum.querySelector(".td-podium-toggle span, span").textContent = (open.podium ? "\u25be" : "\u25b8") + " COMMAND PODIUM \u00b7 POD 1\u20135 DIRECTORY";
    }
  }
  function start(){ apply(); setInterval(apply, 800); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();


;(function(){
  var tags = ["SIGNAL", "ALPHA", "RISK OK", "FILL"];
  // positions in % of floor canvas
  var desks = [
    [12,38],[26,38],[40,38],[54,38],[68,38],[84,38],
    [10,58],[24,58],[38,58],[20,68],[34,68],
    [58,58],[72,58],[86,58],[64,68],[80,68],
    [12,86],[26,86],[40,86],[20,95],[34,95],
    [58,86],[70,86],[82,86],[64,95],[78,95]
  ];
  var aisleY = [46, 75, 80];
  function mk(cls, html){ var d = document.createElement("div"); d.className = cls; if (html) d.innerHTML = html; return d; }
  function botHtml(color, tag){ return '<span class="pb-head"></span><span class="pb-body" style="background:' + color + '"></span><span class="pb-legs"></span>' + (tag ? '<span class="pb-tag">' + tag + '</span>' : ''); }
  var colors = ["#39ff14", "#22f0ff", "#ffd24a", "#ff7ad9", "#ff9a3d"];
  function setup(wrap){
    if (wrap.__pit) return;
    wrap.__pit = true;
    var layer = mk("td-pit-layer");
    wrap.appendChild(layer);
    // 1. messengers (3)
    for (var m = 0; m < 3; m++) {
      var a = desks[(m * 7) % desks.length], b = desks[(m * 7 + 9) % desks.length];
      var bot = mk("pb pb-messenger", botHtml(colors[m], tags[m]));
      bot.style.setProperty("--ax", a[0] + "%"); bot.style.setProperty("--ay", a[1] + "%");
      bot.style.setProperty("--bx", b[0] + "%"); bot.style.setProperty("--by", b[1] + "%");
      bot.style.animationDelay = (-m * 3.5) + "s";
      layer.appendChild(bot);
    }
    // 2. huddles (2 clusters)
    [[30, 75], [70, 46]].forEach(function(h, k){
      var g = mk("pb-huddle");
      g.style.left = h[0] + "%"; g.style.top = h[1] + "%";
      g.innerHTML = '<span class="pb-ring"></span>' + [0,1,2].slice(0, k ? 2 : 3).map(function(j){ return '<span class="pb pb-huddle-bot" style="--j:' + j + '">' + botHtml(colors[(j + k + 1) % colors.length]) + '</span>'; }).join("");
      layer.appendChild(g);
    });
    // 3. seated data-review glow pulses
    [1, 4, 8, 13, 17, 22].forEach(function(di, k){
      var g = mk("pb-glow");
      g.style.left = desks[di][0] + "%"; g.style.top = (desks[di][1] - 4) + "%";
      g.style.animationDelay = (-k * 0.7) + "s";
      layer.appendChild(g);
    });
    // 4. sprinters (2)
    for (var s = 0; s < 2; s++) {
      var sp = mk("pb pb-sprinter", botHtml("#ff3b3b", s ? "URGENT" : "ALPHA") + '<span class="pb-trail"></span>');
      sp.style.top = (s ? 79 : 47) + "%";
      sp.style.animationDelay = (-s * 4) + "s";
      layer.appendChild(sp);
    }
    // 5. idle fidgets on seated bots
    [0, 2, 3, 6, 7, 10, 12, 15, 16, 19, 21, 24].forEach(function(di, k){
      var f = mk("pb-fidget");
      f.style.left = (desks[di][0] + 1.5) + "%"; f.style.top = (desks[di][1] - 1) + "%";
      f.style.animationDelay = (-k * 0.45) + "s";
      layer.appendChild(f);
    });
    // Command station mirror into #5, hide from #6
    var canvas = wrap.querySelector("canvas");
    if (canvas) canvas.classList.add("td-floor-nocs");
    var hefe = document.querySelector('[data-drop="hefe"] .td-panel');
    if (canvas && hefe && !hefe.querySelector(".td-cmdstation")) {
      var box = mk("td-cmdstation");
      box.innerHTML = '<div class="td-cmdstation-h">&gt; COMMAND STATION \u00b7 EL HEF\u00c9 \u00b7 CHIEF OF STAFF</div>';
      var mc = document.createElement("canvas");
      mc.width = 640; mc.height = 170;
      box.appendChild(mc);
      var head = hefe.querySelector(".td-expand-head");
      if (head && head.nextSibling) hefe.insertBefore(box, head.nextSibling); else hefe.appendChild(box);
      var ctx = mc.getContext("2d");
      setInterval(function(){
        try {
          var W = canvas.width, H = canvas.height;
          if (!W || !H) return;
          if (document.querySelector('[data-drop="floor"] .td-floor-back')) return;
          ctx.clearRect(0, 0, mc.width, mc.height);
          ctx.drawImage(canvas, W * 0.245, H * 0.018, W * 0.51, H * 0.225, 0, 0, mc.width, mc.height);
        } catch (e) {}
      }, 200);
    }
  }
  function start(){ setInterval(function(){ var w = document.querySelector('[data-drop="floor"] .td-floorwrap'); if (w) setup(w); }, 1000); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();


;(function(){
  function parsePnl(card){
    var t = card.cloneNode(true); var l = t.querySelector(".td-bot-live"); if (l) l.remove();
    var m = t.textContent.replace(/,/g, "").match(/([+\-\u2212])\$(\d+(?:\.\d+)?)/);
    if (!m) return 0;
    var v = parseFloat(m[2]); return (m[1] === "-" || m[1] === "\u2212") ? -v : v;
  }
  function data(){
    return [].map.call(document.querySelectorAll(".td-bots-section .td-bot-card"), function(c){
      var n = c.querySelector(".td-bot-name");
      return { name: n ? n.textContent.trim() : "", pnl: parsePnl(c) };
    });
  }
  function setup(sec){
    if (sec.__b26) return;
    sec.__b26 = true;
    var grid = sec.querySelector(".td-bots-grid");
    if (grid) grid.style.display = "none";
    var box = document.createElement("div");
    box.className = "td-b26";
    box.innerHTML = '<div class="td-b26-left"><div class="td-b26-h">26 BOTS \u00b7 LIVE SHARE OF |P&amp;L|</div><div class="td-b26-pie"></div></div><div class="td-b26-right"><div class="td-b26-h">26 BOTS \u00b7 LIVE P&amp;L ($)</div><div class="td-b26-bars"></div></div>';
    sec.appendChild(box);
  }
  function draw(){
    var sec = document.querySelector(".td-bots-section"); if (!sec) return;
    setup(sec);
    var d = data(); if (!d.length) return;
    var total = d.reduce(function(t, x){ return t + Math.abs(x.pnl); }, 0) || 1;
    var cx = 150, cy = 150, R = 130, r0 = 72;
    var ang = -Math.PI / 2, paths = "";
    d.forEach(function(x, i){
      var frac = Math.abs(x.pnl) / total;
      var a2 = ang + frac * Math.PI * 2;
      var large = frac > 0.5 ? 1 : 0;
      var p = function(r, a){ return (cx + r * Math.cos(a)).toFixed(2) + "," + (cy + r * Math.sin(a)).toFixed(2); };
      if (frac > 0.0005) {
        var col = x.pnl >= 0 ? "#39ff14" : (i % 2 ? "#ff3b5c" : "#d81e3f");
        if (frac > 0.9999) {
          paths += '<circle cx="' + cx + '" cy="' + cy + '" r="' + ((R + r0) / 2) + '" fill="none" stroke="' + col + '" stroke-width="' + (R - r0) + '"><title>' + x.name + '</title></circle>';
        } else {
          paths += '<path d="M' + p(R, ang) + ' A' + R + ',' + R + ' 0 ' + large + ' 1 ' + p(R, a2) + ' L' + p(r0, a2) + ' A' + r0 + ',' + r0 + ' 0 ' + large + ' 0 ' + p(r0, ang) + ' Z" fill="' + col + '" stroke="#020503" stroke-width="1.5"><title>' + x.name + ': ' + x.pnl.toFixed(2) + '</title></path>';
        }
      }
      ang = a2;
    });
    var net = d.reduce(function(t, x){ return t + x.pnl; }, 0);
    var g = d.filter(function(x){ return x.pnl >= 0; }).length;
    var svg = '<svg viewBox="0 0 300 300" class="td-b26-svg" role="img" aria-label="Donut chart of 26 bots">' + paths +
      '<text x="150" y="142" text-anchor="middle" fill="#7dff8f" font-size="14" font-weight="700">NET P&amp;L</text>' +
      '<text x="150" y="166" text-anchor="middle" fill="' + (net >= 0 ? "#39ff14" : "#ff3b5c") + '" font-size="22" font-weight="800">' + (net < 0 ? "-" : "+") + "$" + Math.abs(net).toFixed(2) + '</text>' +
      '<text x="150" y="186" text-anchor="middle" fill="#7dff8f" font-size="12">' + d.length + ' bots \u00b7 ' + g + ' green</text></svg>';
    var pie = sec.querySelector(".td-b26-pie");
    if (pie.__last !== svg) { pie.innerHTML = svg; pie.__last = svg; }
    var maxAbs = Math.max(1, ...d.map(function(x){ return Math.abs(x.pnl); }));
    var bars = d.map(function(x){
      var h = Math.max(2, Math.abs(x.pnl) / maxAbs * 100);
      var col = x.pnl >= 0 ? "#39ff14" : "#ff3b5c";
      var short = x.name.replace(/ Specialist| Pod| Detector| Scanner| Analyst| Manager| Classifier| Auditor| Guard| Breaker| Reviewer| Sniper| Scout| Radar| Lab/g, "");
      return '<div class="td-b26-bar" title="' + x.name + ': ' + x.pnl.toFixed(2) + '"><span class="td-b26-val" style="color:' + col + '">' + (x.pnl < 0 ? "-" : "+") + Math.abs(x.pnl).toFixed(0) + '</span><span class="td-b26-col" style="height:' + h.toFixed(1) + '%;background:' + col + ';box-shadow:0 0 6px ' + col + '"></span><span class="td-b26-lbl">' + short + '</span></div>';
    }).join("");
    var bb = sec.querySelector(".td-b26-bars");
    if (bb.__last !== bars) { bb.innerHTML = bars; bb.__last = bars; }
  }
  function start(){ draw(); setInterval(draw, 2000); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();




;(function(){
  var PODS = [
    { id: 'core', n: 1, name: 'Core Command', sub: '6 bots + El Hef\u00e9', bots: ['Market Intel & Signals','Crypto Spot Trader','Crypto Futures Trader','Strategy & Backtest Lab','Risk & Liquidation Manager','Performance & Ledger Analyst'] },
    { id: 'listings', n: 2, name: 'Listings & Meme-Coin Hunters', sub: '5 bots', bots: ['Meme-Coin Listing Sniper','Solana Ecosystem Scanner','UTC Drop Window Scout','Volume Spike Detector','Social & Sentiment Radar'] },
    { id: 'exec', n: 3, name: 'Execution & Microstructure', sub: '5 bots', bots: ['Orderbook & Liquidity Analyst','BTC Spot Specialist','SOL Spot Specialist','BTC Perp Specialist','SOL Perp Specialist'] },
    { id: 'strategy', n: 4, name: 'Strategy Pods', sub: '5 bots', bots: ['Funding & Basis Analyst','Regime & Volatility Classifier','Mean Reversion Pod','Trend & Momentum Pod','Breakout Strategy Pod'] },
    { id: 'riskqa', n: 5, name: 'Risk, Fees & QA', sub: '5 bots', bots: ['Capital Allocation Manager','Post-Trade Reviewer','Fee & Slippage Auditor','Drawdown & Circuit Breaker','Correlation & Exposure Guard'] }
  ];
  var open = null, pieHome = null, weZoomed = false;
  function money(v, d){ d = d === undefined ? 2 : d; return (v < 0 ? '-' : '+') + '$' + Math.abs(v).toLocaleString('en-US', {minimumFractionDigits: d, maximumFractionDigits: d}); }
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
  function readBots(){
    var map = {};
    [].forEach.call(document.querySelectorAll('.td-bots-section .td-bot-card'), function(c){
      var n = c.querySelector('.td-bot-name'); if (!n) return;
      var t = c.cloneNode(true); var l = t.querySelector('.td-bot-live'); if (l) l.remove();
      var m = t.textContent.replace(/,/g, '').match(/([+\-\u2212])\$(\d+(?:\.\d+)?)/);
      var pnl = m ? ((m[1] === '-' || m[1] === '\u2212') ? -1 : 1) * parseFloat(m[2]) : 0;
      var pos = c.querySelector('.td-bot-pos'); var pt = pos ? pos.textContent.trim() : '';
      var om = pt.match(/^(\d+)\s+open/);
      var st = /ACTIVE/.test(c.textContent) || c.dataset.live === 'active';
      map[n.textContent.trim()] = { name: n.textContent.trim(), pnl: pnl, open: om ? parseInt(om[1], 10) : 0, pos: pt.replace(/^\d+\s+open\s*\u00b7\s*/, ''), active: st, card: c };
    });
    return map;
  }
  function podBtn(id){
    var idx = PODS.map(function(p){ return p.id; }).indexOf(id);
    var btns = document.querySelectorAll('[data-drop="podzoom"] .td-podbar .td-pod-pulse-btn');
    return btns[idx] || null;
  }
  function podPillPnl(id){
    var b = podBtn(id); if (!b) return null;
    var m = b.textContent.replace(/,/g, '').match(/([\-\u2212+])\$(\d+(?:\.\d+)?)/);
    if (!m) return null;
    return ((m[1] === '-' || m[1] === '\u2212') ? -1 : 1) * parseFloat(m[2]);
  }
  function stats(p, map){
    var list = p.bots.map(function(n){ return map[n]; }).filter(Boolean);
    var sum = list.reduce(function(t, b){ return t + b.pnl; }, 0);
    var pill = podPillPnl(p.id);
    var green = list.filter(function(b){ return b.pnl >= 0; }).length;
    var red = list.length - green;
    var openPos = list.reduce(function(t, b){ return t + b.open; }, 0);
    var active = list.filter(function(b){ return b.active; }).length;
    return { list: list, pnl: pill !== null ? pill : sum, green: green, red: red, openPos: openPos, active: active, count: list.length };
  }
  function setup(body){
    if (body.querySelector('.td-podsum')) return;
    var box = document.createElement('div');
    box.className = 'td-podsum';
    box.innerHTML = '<div class="td-podsum-head"><span class="td-podsum-live"><i></i>LIVE \u00b7 5 PODS</span><span class="td-podsum-hint">Tap a pod to see its bots</span></div><div class="td-podsum-grid"></div><div class="td-podsum-detail" hidden></div>';
    body.insertBefore(box, body.firstChild);
    box.querySelector('.td-podsum-grid').addEventListener('click', function(e){
      var c = e.target.closest('.td-podsum-card'); if (!c) return;
      toggle(c.getAttribute('data-pod'));
    });
    box.querySelector('.td-podsum-detail').addEventListener('click', function(e){
      var r = e.target.closest('[data-bot]');
      if (r) { var map = readBots(); var b = map[r.getAttribute('data-bot')]; if (b) b.card.click(); return; }
      if (e.target.closest('.td-podsum-close')) toggle(open);
    });
    [].forEach.call(body.children, function(ch){ if (ch !== box) ch.classList.add('td-podsum-hide'); });
  }
  function zoomedPod(){
    var on = document.querySelector('[data-drop="podzoom"] .td-podbar .td-pod-pulse-btn.on');
    if (!on) return null;
    var btns = [].slice.call(document.querySelectorAll('[data-drop="podzoom"] .td-podbar .td-pod-pulse-btn'));
    return PODS[btns.indexOf(on)] ? PODS[btns.indexOf(on)].id : null;
  }
  function restorePie(){
    var pie = document.querySelector('[data-drop="podzoom"] [data-section="listings-podzoom-pie"]');
    if (pie && pieHome && pieHome.parent) { if (pieHome.next && pieHome.next.parentNode === pieHome.parent) pieHome.parent.insertBefore(pie, pieHome.next); else pieHome.parent.appendChild(pie); }
    if (weZoomed && zoomedPod() === 'listings') { var b = podBtn('listings'); if (b) b.click(); }
    weZoomed = false;
  }
  function toggle(id){
    if (open === 'listings' && id !== 'listings') restorePie();
    if (open === id) { if (id === 'listings') restorePie(); open = null; }
    else {
      open = id;
      if (id === 'listings') {
        if (zoomedPod() !== 'listings') { var b = podBtn('listings'); if (b) { b.click(); weZoomed = true; } }
      }
    }
    render();
  }
  function placePie(detail){
    if (open !== 'listings') return;
    var holder = detail.querySelector('.td-podsum-pie'); if (!holder) return;
    var pie0 = document.querySelector('[data-section="listings-podzoom-pie"]');
    if (pie0 && pie0.parentElement === holder) { var ld0 = holder.querySelector('.td-podsum-pieload'); if (ld0) ld0.remove(); }
    var pie = document.querySelector('[data-section="listings-podzoom-pie"]');
    if (pie && pie.parentElement !== holder) {
      if (!pieHome) pieHome = { parent: pie.parentElement, next: pie.nextElementSibling };
      holder.appendChild(pie);
    }
  }
  function render(){
    var body = document.querySelector('[data-drop="podzoom"] .td-drop-body'); if (!body) return;
    setup(body);
    var box = body.querySelector('.td-podsum');
    [].forEach.call(body.children, function(ch){ if (ch !== box) ch.classList.add('td-podsum-hide'); });
    var map = readBots();
    var grid = box.querySelector('.td-podsum-grid');
    var html = PODS.map(function(p){
      var s = stats(p, map);
      var wr = s.count ? Math.round(s.green / s.count * 100) : 0;
      var col = s.pnl >= 0 ? '#39ff14' : '#ff3b5c';
      return '<button type="button" class="td-podsum-card' + (open === p.id ? ' on' : '') + '" data-pod="' + p.id + '" style="border-color:' + col + '">' +
        '<div class="td-podsum-top"><span class="td-podsum-num">POD ' + p.n + '</span><span class="td-podsum-state" style="color:' + col + '">' + (s.pnl >= 0 ? '\u25cf GREEN' : '\u25cf RED') + '</span></div>' +
        '<div class="td-podsum-name">' + esc(p.name) + '</div>' +
        '<div class="td-podsum-pnl" style="color:' + col + '">' + money(s.pnl) + '</div>' +
        '<div class="td-podsum-lbl">LIVE POD P&amp;L</div>' +
        '<div class="td-podsum-row"><span>Win rate</span><b>' + wr + '%</b></div>' +
        '<div class="td-podsum-row"><span>Green vs Red</span><b><span style="color:#39ff14">' + s.green + ' G</span> \u00b7 <span style="color:#ff3b5c">' + s.red + ' R</span></b></div>' +
        '<div class="td-podsum-row"><span>Active bots</span><b>' + s.active + ' / ' + s.count + '</b></div>' +
        '<div class="td-podsum-row"><span>Open positions</span><b>' + s.openPos + '</b></div>' +
        '<div class="td-podsum-cta">' + (open === p.id ? '\u25be HIDE BOTS' : '\u25b8 VIEW ' + s.count + ' BOTS') + '</div>' +
        '</button>';
    }).join('');
    if (grid.__last !== html) { grid.innerHTML = html; grid.__last = html; }
    var det = box.querySelector('.td-podsum-detail');
    if (!open) { if (!det.hidden) { det.hidden = true; det.innerHTML = ''; det.__last = ''; } return; }
    det.hidden = false;
    var p = PODS.filter(function(x){ return x.id === open; })[0];
    var s = stats(p, map);
    var rows = s.list.map(function(b){
      var col = b.pnl >= 0 ? '#39ff14' : '#ff3b5c';
      return '<div class="td-podsum-bot" data-bot="' + esc(b.name) + '" role="button" tabindex="0" style="border-color:' + col + '88">' +
        '<div class="td-podsum-bot-n">' + esc(b.name) + '</div>' +
        '<div class="td-podsum-bot-p" style="color:' + col + '">' + money(b.pnl) + '</div>' +
        '<div class="td-podsum-bot-s"><span style="color:#39ff14">\u25cf ACTIVE \u00b7 LIVE</span> \u00b7 ' + b.open + ' open' + (b.pos ? ' \u00b7 ' + esc(b.pos) : '') + '</div>' +
        '</div>';
    }).join('');
    var dh = '<div class="td-podsum-dh"><span>POD ' + p.n + ' \u00b7 ' + esc(p.name).toUpperCase() + ' \u00b7 ' + s.count + ' BOTS \u00b7 LIVE P&amp;L <b style="color:' + (s.pnl >= 0 ? '#39ff14' : '#ff3b5c') + '">' + money(s.pnl) + '</b></span><button type="button" class="td-podsum-close">\u2715 CLOSE</button></div>' +
      '<div class="td-podsum-bots">' + rows + '</div>' +
      (p.id === 'listings' ? '<div class="td-podsum-pie"><div class="td-podsum-pieload">Loading Listings pie chart\u2026</div></div>' : '');
    var holder = det.querySelector('.td-podsum-pie');
    var pieNode = holder ? holder.querySelector('[data-section="listings-podzoom-pie"]') : null;
    if (det.__last !== dh) {
      if (pieNode && pieNode.parentElement) holder.removeChild(pieNode);
      det.innerHTML = dh;
      if (pieNode) { var h2 = det.querySelector('.td-podsum-pie'); if (h2) { h2.innerHTML = ''; h2.appendChild(pieNode); } }
      det.__last = dh;
    }
    placePie(det);
  }
  function start(){
    var st = document.createElement('style');
    st.textContent = [
      '.td-podsum-hide{display:none !important}',
      '.td-podsum{font-family:"JetBrains Mono",ui-monospace,Menlo,monospace;color:#eafff0}',
      '.td-podsum-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:4px 0 12px;flex-wrap:wrap}',
      '.td-podsum-live{font-size:15px;font-weight:800;color:#39ff14;letter-spacing:1px}',
      '.td-podsum-live i{display:inline-block;width:10px;height:10px;border-radius:50%;background:#39ff14;margin-right:8px;box-shadow:0 0 10px #39ff14;animation:kpiLiveDot 1.2s ease-in-out infinite}',
      '.td-podsum-hint{font-size:14px;color:#b9ffc9;font-weight:700}',
      '.td-podsum-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px}',
      '.td-podsum-card{text-align:left;cursor:pointer;background:linear-gradient(180deg,#04140a,#020804);border:2px solid #ff3b5c;border-radius:12px;padding:14px 14px 12px;color:#eafff0;font-family:inherit;display:flex;flex-direction:column;gap:4px;box-shadow:0 0 14px rgba(57,255,20,.12);transition:transform .15s ease}',
      '.td-podsum-card:hover{transform:translateY(-2px)}',
      '.td-podsum-card.on{box-shadow:0 0 0 2px #ffe600,0 0 22px rgba(255,230,0,.45)}',
      '.td-podsum-top{display:flex;justify-content:space-between;align-items:center;font-size:13px;font-weight:800;letter-spacing:1px}',
      '.td-podsum-num{color:#ffe600}',
      '.td-podsum-name{font-size:16px;font-weight:800;color:#ffffff;line-height:1.25;min-height:40px}',
      '.td-podsum-pnl{font-size:28px;font-weight:900;line-height:1.1;margin-top:4px;text-shadow:0 0 10px currentColor}',
      '.td-podsum-lbl{font-size:12px;color:#9dffb0;letter-spacing:1px;margin-bottom:6px}',
      '.td-podsum-row{display:flex;justify-content:space-between;gap:6px;font-size:14px;color:#d6ffe0;border-top:1px solid rgba(57,255,20,.18);padding:5px 0}',
      '.td-podsum-row b{color:#ffffff;font-weight:800}',
      '.td-podsum-cta{margin-top:6px;font-size:13px;font-weight:800;color:#22f0ff;letter-spacing:.6px}',
      '.td-podsum-detail{margin-top:16px;border:2px solid #39ff14;border-radius:12px;padding:14px;background:#020804}',
      '.td-podsum-dh{display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:15px;font-weight:800;color:#7dff8f;margin-bottom:12px;flex-wrap:wrap}',
      '.td-podsum-close{font-family:inherit;font-size:13px;font-weight:800;color:#ffe600;background:rgba(255,230,0,.1);border:1px solid #ffe600;border-radius:6px;padding:6px 10px;cursor:pointer}',
      '.td-podsum-bots{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}',
      '.td-podsum-bot{border:1px solid;border-radius:10px;padding:10px 12px;background:#04140a;cursor:pointer}',
      '.td-podsum-bot-n{font-size:15px;font-weight:800;color:#fff}',
      '.td-podsum-bot-p{font-size:22px;font-weight:900;margin:2px 0}',
      '.td-podsum-bot-s{font-size:13px;color:#d6ffe0;line-height:1.35}',
      '.td-podsum-pie{margin-top:14px}',
      '.td-podsum-pie .td-pz-panel{margin-top:0 !important}',
      '.td-podsum-pieload{font-size:14px;color:#9dffb0}',
      '.td-podsum-pie .td-pz-legend button{font-size:15px !important}',
      '.td-podsum-pie .td-pz-legend{font-size:15px}',
      '.td-podsum-pie .td-pz-row{font-size:14px}',
      '.td-podsum-pie .td-pz-legend button span{overflow:visible !important;text-overflow:clip !important;white-space:nowrap !important;max-width:none !important}',
      '.td-podsum-pie .td-pz-legend{display:flex !important;flex-wrap:wrap !important;gap:8px 10px !important}',
      '.td-podsum-pie .td-pz-legend button{width:auto !important;flex:0 0 auto !important}',
      '@media (max-width:1100px){.td-podsum-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}',
      '@media (max-width:700px){.td-podsum-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}'
    ].join('\n');
    document.head.appendChild(st);
    render();
    setInterval(render, 1500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();


;(function(){
  var px = { btc: null, sol: null, prevBtc: null, prevSol: null, at: 0 };
  function getJSON(u){ return fetch(u, {cache:'no-store'}).then(function(r){ return r.ok ? r.json() : null; }).catch(function(){ return null; }); }
  function pull(){
    var t = '?t=' + Date.now();
    function cb(pair){ return getJSON('https://api.exchange.coinbase.com/products/' + pair + '/ticker' + t).then(function(j){ var v = j && parseFloat(j.price); return v > 0 ? v : null; }); }
    function kr(pair){ return getJSON('https://api.kraken.com/0/public/Ticker?pair=' + pair + '&t=' + Date.now()).then(function(j){ try { var k = Object.keys(j.result)[0]; var v = parseFloat(j.result[k].c[0]); return v > 0 ? v : null; } catch(e) { return null; } }); }
    function px1(pair, kpair){ return cb(pair).then(function(v){ return v || kr(kpair); }); }
    return Promise.all([px1('BTC-USD', 'XBTUSD'), px1('SOL-USD', 'SOLUSD')]).then(function(a){
      var b = a[0], s = a[1];
      if (b > 0) { px.prevBtc = px.btc; px.btc = b; }
      if (s > 0) { px.prevSol = px.sol; px.sol = s; }
      px.at = Date.now();
    });
  }

  var wsLast = 0, pending = { btc: null, sol: null };
  function setPx(sym, v){
    if (!(v > 0)) return;
    if (sym === 'BTC') pending.btc = v; else if (sym === 'SOL') pending.sol = v;
    wsLast = Date.now();
  }
  function flushWs(){
    var changed = false;
    if (pending.btc > 0 && pending.btc !== px.btc) { px.prevBtc = px.btc; px.btc = pending.btc; changed = true; }
    if (pending.sol > 0 && pending.sol !== px.sol) { px.prevSol = px.sol; px.sol = pending.sol; changed = true; }
    px.at = Date.now();
    apply();
  }
  function connectWs(){
    try {
      var ws = new WebSocket('wss://ws-feed.exchange.coinbase.com');
      ws.onopen = function(){ ws.send(JSON.stringify({ type: 'subscribe', product_ids: ['BTC-USD', 'SOL-USD'], channels: ['ticker'] })); };
      ws.onmessage = function(ev){
        try { var m = JSON.parse(ev.data); if (m.type === 'ticker' && m.price) { if (m.product_id === 'BTC-USD') setPx('BTC', parseFloat(m.price)); else if (m.product_id === 'SOL-USD') setPx('SOL', parseFloat(m.price)); } } catch(e) {}
      };
      ws.onclose = function(){ setTimeout(connectWs, 5000); };
      ws.onerror = function(){ try { ws.close(); } catch(e) {} };
    } catch(e) { setTimeout(connectWs, 10000); }
  }
  function money(v){ return '$' + v.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}); }
  function flash(el, dir){
    if (!el || !dir) return;
    var cls = dir > 0 ? 'td-kpi-flash-up' : 'td-kpi-flash-down';
    el.classList.remove('td-kpi-flash-up','td-kpi-flash-down'); void el.offsetWidth; el.classList.add(cls);
    el.setAttribute('data-flash', dir > 0 ? 'up' : 'down');
    clearTimeout(el.__ft); el.__ft = setTimeout(function(){ el.classList.remove('td-kpi-flash-up','td-kpi-flash-down'); }, 1200);
  }
  function flashText(el, dir){
    if (!el || !dir) return;
    el.classList.remove('td-tick-up','td-tick-down'); void el.offsetWidth; el.classList.add(dir > 0 ? 'td-tick-up' : 'td-tick-down');
    clearTimeout(el.__tt); el.__tt = setTimeout(function(){ el.classList.remove('td-tick-up','td-tick-down'); }, 1200);
  }
  function flashRow(el, dir){
    if (!el || !dir) return;
    el.classList.remove('td-sleeve-up','td-sleeve-down'); void el.offsetWidth; el.classList.add(dir > 0 ? 'td-sleeve-up' : 'td-sleeve-down');
    clearTimeout(el.__ft); el.__ft = setTimeout(function(){ el.classList.remove('td-sleeve-up','td-sleeve-down'); }, 1400);
  }
  /* ---- Box #4: squares 3 & 4 live BTC/SOL line every 5s ---- */
  var lastK = {};
  function kpi(){
    var stats = [].slice.call(document.querySelectorAll('.td-stats.top .td-stat'));
    stats.forEach(function(el){
      var k = el.querySelector('.k'); if (!k) return;
      var t = k.textContent;
      var key = /Wave 3/.test(t) ? 'promote' : /Leverage/.test(t) ? 'lev' : null;
      if (!key) return;
      if (!el.hasAttribute('data-kpi')) el.setAttribute('data-kpi', key);
      if (!(px.btc > 0)) return;
      var line = el.querySelector('.td-kpi-live');
      if (!line) { line = document.createElement('div'); line.className = 'td-kpi-live'; el.appendChild(line); }
      var dir = px.prevBtc ? (px.btc > px.prevBtc ? 1 : px.btc < px.prevBtc ? -1 : 0) : 0;
      var txt = '<span class="td-kpi-live-dot"></span>LIVE BTC ' + money(px.btc) + (dir > 0 ? ' \u25b2' : dir < 0 ? ' \u25bc' : '') + (px.sol > 0 ? ' \u00b7 SOL ' + money(px.sol) : '');
      if (line.innerHTML !== txt) line.innerHTML = txt;
      line.style.color = dir > 0 ? '#39ff14' : dir < 0 ? '#ff3b5c' : '#7dff8f';
      if (lastK[key] !== undefined && px.btc !== lastK[key]) { var d0 = px.btc > lastK[key] ? 1 : -1; flash(el, d0); flashText(line, d0); flashText(el.querySelector('.v'), d0); }
      lastK[key] = px.btc;
    });
  }
  /* ---- Box #5: sleeves tick with live BTC/SOL ---- */
  var base = null, lastShown = {};
  var W = { '26-bot book': [0.5, 0.5], 'spot desk': [0.3, 0.7], 'futures desk': [0.7, 0.3], 'market intel': [0.6, 0.4] };
  function fmt0(v){ return '$' + v.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}); }
  function sleeves(){
    var hefe = document.querySelector('[data-drop="hefe"]'); if (!hefe || !(px.btc > 0)) return;
    var leaves = [].slice.call(hefe.querySelectorAll('*')).filter(function(x){ return x.children.length === 0; });
    var rows = [];
    leaves.forEach(function(x){
      var nm = x.textContent.trim().toLowerCase();
      if (!W[nm]) return;
      // legend row: value in next span
      var legRow = x.parentElement && x.parentElement.parentElement;
      if (legRow && legRow.parentElement && legRow.parentElement.classList.contains('hv-acct-legend')) {
        var val = x.parentElement.nextElementSibling;
        if (val) rows.push({ name: nm, el: val, row: legRow, kind: 'legend' });
        return;
      }
      // bar row: find following leaves with $ amounts
      var row = x.parentElement;
      for (var up = 0; up < 3 && row && row !== hefe; up++) {
        var ls = [].slice.call(row.querySelectorAll('*')).filter(function(y){ return y.children.length === 0; });
        var idx = ls.indexOf(x);
        var dollars = ls.slice(idx + 1).filter(function(y){ return /^[\-\u2212+]?\$[\d,]+/.test(y.textContent.trim()); });
        if (dollars.length >= 1 && ls.length < 12) { rows.push({ name: nm, el: dollars[0], pnl: dollars[1] || null, row: row, kind: 'bar' }); return; }
        row = row.parentElement;
      }
    });
    if (!rows.length) return;
    if (!base) {
      base = { btc: px.btc, sol: px.sol > 0 ? px.sol : null, vals: {} };
    }
    rows.forEach(function(r){
      var key = r.kind + ':' + r.name;
      if (base.vals[key] === undefined) {
        var m = r.el.textContent.replace(/,/g, '').match(/\$(\d+(?:\.\d+)?)/);
        if (!m) return;
        base.vals[key] = parseFloat(m[1]);
        if (r.pnl) { var pm = r.pnl.textContent.replace(/,/g, '').match(/([\-\u2212+]?)\$(\d+(?:\.\d+)?)/); if (pm) base.vals[key + ':pnl'] = (pm[1] === '-' || pm[1] === '\u2212' ? -1 : 1) * parseFloat(pm[2]); }
      }
      var b0 = base.vals[key]; if (b0 === undefined) return;
      var w = W[r.name];
      var rb = px.btc / base.btc - 1;
      var rs = (base.sol && px.sol > 0) ? px.sol / base.sol - 1 : rb;
      var f = 1 + w[0] * rb + w[1] * rs;
      var nv = b0 * f;
      var delta = nv - b0;
      var pctTxt = '';
      if (r.kind === 'bar' && r.row.namespaceURI === 'http://www.w3.org/2000/svg') {
        var svg = r.row.closest('svg');
        if (svg && svg.getAttribute('viewBox') !== '0 0 470 108') svg.setAttribute('viewBox', '0 0 470 108');
        if (r.pnl && r.pnl.getAttribute('x') !== '466') r.pnl.setAttribute('x', '466');
        if (!r.row.querySelector('.td-sleeve-dot')) {
          var dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          dot.setAttribute('class', 'td-sleeve-dot'); dot.setAttribute('cx', '-6'); dot.setAttribute('cy', '14'); dot.setAttribute('r', '3.2');
          r.row.insertBefore(dot, r.row.firstChild);
          if (svg) { svg.style.overflow = 'visible'; }
        }
        if (!r.row.querySelector('.td-sleeve-frame')) {
          var bb = null; try { bb = r.row.getBBox(); } catch(e) {}
          var fr = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
          fr.setAttribute('class', 'td-sleeve-frame'); fr.setAttribute('x', '-12'); fr.setAttribute('y', bb ? (bb.y - 1).toFixed(1) : '0'); fr.setAttribute('width', '482'); fr.setAttribute('height', bb ? (bb.height + 2).toFixed(1) : '26'); fr.setAttribute('rx', '4');
          r.row.insertBefore(fr, r.row.firstChild);
        }
      }
      if (r.kind === 'legend' && !r.row.querySelector('.td-sleeve-dot-h')) { var dh = document.createElement('i'); dh.className = 'td-sleeve-dot-h'; r.row.insertBefore(dh, r.row.firstChild); }
      if (r.kind === 'legend') { var pm2 = r.el.textContent.match(/\u00b7\s*([\d.]+%)/); pctTxt = pm2 ? ' \u00b7 ' + pm2[1] : ''; }
      var want = fmt0(nv) + pctTxt;
      if (r.el.textContent !== want) r.el.textContent = want;
      /* P&L text stays on the desk accounting values; price-sleeve marks must not rewrite it. */
      if (lastShown[key] !== undefined && Math.abs(nv - lastShown[key]) >= 0.005) { var sd = nv > lastShown[key] ? 1 : -1; flashRow(r.row, sd); flashText(r.el, sd); if (r.pnl) flashText(r.pnl, sd); }
      lastShown[key] = nv;
    });
  }

  var lastCenter = null;
  function pieCenter(){
    var k = document.querySelector('.td-stats.top [data-kpi="equity"] .v');
    var svg = document.querySelector('[data-drop="hefe"] .hv-acct-donut svg');
    if (!k || !svg) return;
    var val = k.textContent.trim();
    if (!/^\$[\d,]+\.\d\d$/.test(val)) return;
    var texts = [].slice.call(svg.querySelectorAll('text'));
    var c = texts.filter(function(t){ return /^\$[\d,]+(\.\d+)?$/.test(t.textContent.trim()); })[0];
    if (!c) return;
    if (c.textContent !== val) c.textContent = val;
    if (c.getAttribute('font-size') !== '20') c.setAttribute('font-size', '20');
    if (lastCenter !== null && lastCenter !== val) {
      var a = parseFloat(lastCenter.replace(/[$,]/g, '')), b = parseFloat(val.replace(/[$,]/g, ''));
      flashText(c, b > a ? 1 : -1);
    }
    lastCenter = val;
    var tile = document.querySelector('[data-drop="hefe"] .hv-tile .hv-tile-v');
    if (tile && /^\$[\d,]+$/.test(tile.textContent.trim()) && tile.textContent !== val) tile.textContent = val;
  }
  function apply(){ kpi(); sleeves(); }
  function cycle(){ if (Date.now() - wsLast < 6000 && px.btc > 0) return; pull().then(apply); }
  function start(){
    var st = document.createElement('style');
    st.textContent = '.td-kpi-live{font-family:"JetBrains Mono",ui-monospace,Menlo,monospace;font-size:12.5px;font-weight:700;margin-top:4px;letter-spacing:.3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.td-kpi-live-dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#39ff14;margin-right:6px;box-shadow:0 0 8px #39ff14;animation:kpiLiveDot 1.2s ease-in-out infinite}' +
      '@keyframes kpiLiveDot{0%,100%{opacity:1}50%{opacity:.25}}' +
      
      '.hv-acct-donut svg{animation:hefeBreathe 3.2s ease-in-out infinite;transform-origin:50% 50%;will-change:transform,filter}' +
      '@keyframes hefeBreathe{0%,100%{transform:scale(1);filter:drop-shadow(0 0 4px rgba(57,255,20,.45))}50%{transform:scale(1.05);filter:drop-shadow(0 0 22px rgba(57,255,20,.95)) drop-shadow(0 0 40px rgba(0,255,65,.55))}}' +
      '.td-sleeve-dot,.td-sleeve-dot-h{fill:#39ff14;background:#39ff14;animation:sleeveDot 1.2s ease-in-out infinite}' +
      '.td-sleeve-dot-h{display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:6px;box-shadow:0 0 6px #39ff14;vertical-align:middle}' +
      '@keyframes sleeveDot{0%,100%{opacity:1}50%{opacity:.2}}' +
      '.td-sleeve-frame{fill:none;stroke:transparent;stroke-width:1.5}' +
      'g.td-sleeve-up .td-sleeve-frame{animation:sleeveFrameUp 1.3s ease-out}g.td-sleeve-down .td-sleeve-frame{animation:sleeveFrameDown 1.3s ease-out}' +
      '@keyframes sleeveFrameUp{0%{stroke:#39ff14;filter:drop-shadow(0 0 6px #39ff14)}100%{stroke:transparent}}' +
      '@keyframes sleeveFrameDown{0%{stroke:#ff3b5c;filter:drop-shadow(0 0 6px #ff3b5c)}100%{stroke:transparent}}' +
      '.hv-acct-legend > div.td-sleeve-up{box-shadow:inset 0 0 0 1.5px #39ff14,0 0 10px rgba(57,255,20,.7)}.hv-acct-legend > div.td-sleeve-down{box-shadow:inset 0 0 0 1.5px #ff3b5c,0 0 10px rgba(255,59,92,.7)}' +
      '.td-sleeve-up{animation:sleeveUp 1.3s ease-out}.td-sleeve-down{animation:sleeveDown 1.3s ease-out}' +
      '@keyframes sleeveUp{0%{background:rgba(57,255,20,.45);box-shadow:0 0 14px rgba(57,255,20,.9)}100%{background:transparent;box-shadow:none}}' +
      '.td-tick-up{animation:tickUp 1.1s ease-out;display:inline-block}.td-tick-down{animation:tickDown 1.1s ease-out;display:inline-block}','.td-stats.top .td-stat.td-kpi-flash-up{border-color:#39ff14 !important}','.td-stats.top .td-stat.td-kpi-flash-down{border-color:#ff3b5c !important}','.td-stats.top .td-stat.td-kpi-flash-up .v{animation:tickUp 1.1s ease-out;display:inline-block}','.td-stats.top .td-stat.td-kpi-flash-down .v{animation:tickDown 1.1s ease-out;display:inline-block}','@keyframes tickUp{0%{color:#39ff14;text-shadow:0 0 14px #39ff14,0 0 26px #39ff14;transform:scale(1.06)}100%{text-shadow:none;transform:scale(1)}}','@keyframes tickDown{0%{color:#ff3b5c;text-shadow:0 0 14px #ff3b5c,0 0 26px #ff3b5c;transform:scale(1.06)}100%{text-shadow:none;transform:scale(1)}}','@keyframes sleeveDown{0%{background:rgba(255,40,60,.45);box-shadow:0 0 14px rgba(255,40,60,.9)}100%{background:transparent;box-shadow:none}}';
    document.head.appendChild(st);
    cycle();
    setInterval(cycle, 2000);
    connectWs();
    setInterval(flushWs, 2000);
    setInterval(apply, 800);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();


;(function(){
  var armedUntil = 0, shownFor = null, dismissedFor = null, modal = null;

  var feed = null, feedAt = 0;
  function pullFeed(){
    if (Date.now() - feedAt < 20000) return;
    feedAt = Date.now();
    fetch('https://api.github.com/gists/4f9dc9ac03d3859eef9281fc57c7abb7?t=' + Date.now(), {cache:'no-store'}).then(function(r){ return r.ok ? r.json() : null; }).then(function(g){
      if (!g || !g.files) return;
      var f = g.files['live-desk-state.json'] || g.files[Object.keys(g.files)[0]];
      try { feed = JSON.parse(f.content); } catch(e) {}
    }).catch(function(){});
  }
  function money(v){ v = Number(v) || 0; return (v < 0 ? '-' : '+') + '$' + Math.abs(v).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}); }
  function usd(v){ return '$' + (Number(v) || 0).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}); }
  function col(v){ return (Number(v) || 0) >= 0 ? '#39ff14' : '#ff3b5c'; }
  function esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
  var PODN = { core: 'Pod 1 · Command & Core Desk', listings: 'Pod 2 · Listings & Meme-Coin Hunters', exec: 'Pod 3 · Execution & Microstructure', strategy: 'Pod 4 · Strategy Pods', riskqa: 'Pod 5 · Risk, Fees & QA', podium: 'Command Podium' };
  function liveBlock(name){
    if (!feed || !feed.bots) return '';
    var b = feed.bots.filter(function(x){ return x.name.toLowerCase() === String(name).toLowerCase(); })[0];
    if (!b) return '';
    var pos = (b.positions && b.positions.length) ? b.positions.map(function(x){ return '<div class="td-bm-pos">' + esc(String(x.side || '').toUpperCase()) + ' ' + esc(x.pair) + ' · ' + usd(x.notional) + ' · entry ' + esc(x.entry) + ' → mark ' + esc(x.mark) + ' · stop ' + esc(x.stop) + ' / TP ' + esc(x.tp) + ' · <b style="color:' + col(x.pnl) + '">' + money(x.pnl) + '</b></div>'; }).join('') : '<div class="td-bm-pos">No open positions · flat</div>';
    var tr = (feed.recent_comms || []).filter(function(c){ return c.bot === b.id || (c.message && c.message.indexOf(b.name) >= 0); }).slice(0, 5);
    var trh = tr.length ? tr.map(function(c){ return '<div class="td-bm-tr"><span>' + esc(c.time_pt) + '</span> ' + esc(c.message) + '</div>'; }).join('') : '<div class="td-bm-tr dim">No recent trades for this bot in the live feed (desk tick ' + esc(feed.desk_tick) + ')</div>';
    return '<div class="td-bm-live">' +
      '<div class="td-bm-kpis">' +
      '<div><span>Live P&amp;L</span><b style="color:' + col(b.pnl) + '">' + money(b.pnl) + '</b></div>' +
      '<div><span>Daily P&amp;L (realized)</span><b style="color:' + col(b.realized_pnl) + '">' + money(b.realized_pnl) + '</b></div>' +
      '<div><span>Unrealized P&amp;L</span><b style="color:' + col(b.unrealized_pnl) + '">' + money(b.unrealized_pnl) + '</b></div>' +
      '<div><span>Balance</span><b>' + usd(b.equity) + '</b><small> of ' + usd(b.capital) + '</small></div>' +
      '<div><span>Status</span><b style="color:' + col(b.pnl) + '">● ' + esc(String(b.status || '').toUpperCase()) + ' · LIVE</b></div>' +
      '<div><span>Pod</span><b>' + esc(PODN[b.pod] || b.pod) + '</b></div>' +
      '</div>' +
      '<div class="td-bm-doing"><i></i><b>RIGHT NOW:</b> ' + esc(b.doing) + '</div>' +
      '<div class="td-bm-sec"><b>Open Positions · ' + (b.open_positions_count || 0) + '</b>' + pos + '</div>' +
      '<div class="td-bm-sec"><b>Recent Trades</b>' + trh + '</div>' +
      '<div class="td-bm-meta">' + esc(b.venue) + ' · ' + esc(b.style) + ' · ' + esc((b.assigned_pairs || []).join(', ')) + ' · wins ' + esc(b.wins) + ' / losses ' + esc(b.losses) + ' · fees ' + usd(b.fees_paid) + ' · live desk feed ' + esc(feed.desk_tick_at_pt || '') + '</div>' +
      '</div>';
  }
  function sheet(){ return document.querySelector('[data-drop="hefe"] .td-goldscroll'); }
  function headerInfo(){
    var g = sheet(); if (!g) return null;
    var lines = g.parentElement.innerText.split('\n').map(function(s){ return s.trim(); }).filter(Boolean);
    return { name: lines[0] || '', pod: lines[1] || '', status: lines[2] || '' };
  }
  function isBot(h){ return h && h.name && !/^EL HEF/i.test(h.name); }
  function build(){
    if (modal) return modal;
    modal = document.createElement('div');
    modal.className = 'td-botmodal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.hidden = true;
    modal.innerHTML = '<div class="td-botmodal-panel"><div class="td-botmodal-head"><div class="td-botmodal-title"><div class="td-botmodal-name"></div><div class="td-botmodal-pod"></div></div><span class="td-botmodal-status"></span><button type="button" class="td-botmodal-close" aria-label="Close">\u2715 Close</button></div><div class="td-botmodal-body"></div></div>';
    document.body.appendChild(modal);
    modal.addEventListener('click', function(e){ if (e.target === modal || e.target.closest('.td-botmodal-close')) close(); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && modal && !modal.hidden) close(); });
    return modal;
  }
  function close(){ if (!modal) return; modal.hidden = true; dismissedFor = shownFor; document.body.classList.remove('td-botmodal-open'); }
  function contentHTML(){
    var g = sheet(); if (!g) return '';
    var c = g.cloneNode(true);
    [].forEach.call(c.querySelectorAll('.td-cmdstation, .td-podium-toggle, button'), function(x){
      if (x.classList.contains('td-podium-toggle') || x.closest('.td-cmdstation') || /^\s*(\u2922\s*)?Expand\s*$/i.test(x.textContent)) x.remove();
    });
    [].forEach.call(c.querySelectorAll('.td-cmdstation'), function(x){ x.remove(); });
    // expand collapsed dropdown bodies inside the clone
    [].forEach.call(c.querySelectorAll('*'), function(x){
      if (x.children.length <= 3 && /COMMAND PODIUM/.test(x.textContent) && x.textContent.length < 80) {
        var blk = x; while (blk.parentElement && blk.parentElement !== c && blk.parentElement.textContent.length < 900) blk = blk.parentElement;
        if (blk !== c && blk.parentElement) blk.remove();
      }
    });
    return c.innerHTML;
  }
  function open(h){
    build();
    modal.querySelector('.td-botmodal-name').textContent = h.name;
    modal.querySelector('.td-botmodal-pod').textContent = h.pod;
    var st = modal.querySelector('.td-botmodal-status');
    st.textContent = '\u25cf ' + (h.status || '');
    st.style.color = /GREEN/i.test(h.status) ? '#39ff14' : /RED/i.test(h.status) ? '#ff3b5c' : '#ffc53d';
    var body = modal.querySelector('.td-botmodal-body');
    var html = contentHTML();
    var lb = liveBlock(h.name);
    if (lb) html = lb + '<div class="td-bm-more">Desk sheet details</div>' + html;
    if (body.__last !== html) { body.innerHTML = html; body.__last = html; }
    if (modal.hidden) { modal.hidden = false; modal.querySelector('.td-botmodal-body').scrollTop = 0; }
    document.body.classList.add('td-botmodal-open');
    shownFor = h.name;
  }
  function tick(){
    var h = headerInfo();
    if (modal && !modal.hidden) {
      if (!isBot(h)) { return; }
      open(h);
      return;
    }
    if (Date.now() < armedUntil && isBot(h)) {
      if (dismissedFor === h.name && armedUntil - Date.now() < 0) return;
      open(h);
      armedUntil = 0;
    }
  }
  function arm(e){
    var f = document.querySelector('[data-drop="floor"]');
    var botEl = e.target.closest && e.target.closest('.td-bot-card, .td-podsum-bot, .td-ps-card, .td-ps-bot, .td-desk-label, .td-desk-card, .td-b26-bar');
    if (!botEl && (!f || !f.contains(e.target))) return;
    if (e.target.closest('.td-drop-toggle, .td-floor-back, .td-ps-back')) { armedUntil = 0; return; }
    if (botEl && botEl.classList.contains('td-b26-bar')) {
      var t = botEl.getAttribute('title') || '';
      var nm = t.split(':')[0].trim();
      var card = [].slice.call(document.querySelectorAll('.td-bots-section .td-bot-card')).filter(function(c){ var n = c.querySelector('.td-bot-name'); return n && n.textContent.trim() === nm; })[0];
      if (card) setTimeout(function(){ card.click(); }, 0);
    }
    armedUntil = Date.now() + 2500;
    dismissedFor = null;
    setTimeout(tick, 150); setTimeout(tick, 500); setTimeout(tick, 1000);
  }
  function start(){
    var st = document.createElement('style');
    st.textContent = [
      '.td-bm-live{margin-bottom:14px}',
      '.td-bm-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}',
      '.td-bm-kpis>div{border:1px solid rgba(57,255,20,.4);border-radius:8px;padding:6px 10px;background:#04140a;display:flex;flex-direction:column}',
      '.td-bm-kpis span{font-size:12px;color:#9dffb0;letter-spacing:.5px}',
      '.td-bm-kpis b{font-size:19px;font-weight:900;color:#fff}',
      '.td-bm-kpis small{font-size:12px;color:#bfe9ff}',
      '.td-bm-doing{margin-top:10px;font-size:15px;color:#eafff0}',
      '.td-bm-doing i{display:inline-block;width:9px;height:9px;border-radius:50%;background:#39ff14;box-shadow:0 0 8px #39ff14;margin-right:6px}',
      '.td-bm-sec{margin-top:10px;font-size:14px}',
      '.td-bm-sec>b{color:#22f0ff}',
      '.td-bm-pos{border:1px solid rgba(255,59,92,.5);border-radius:8px;padding:5px 9px;margin-top:5px;color:#ffd0d8}',
      '.td-bm-tr{color:#ffe9a8;margin-top:3px}.td-bm-tr span{color:#9dffb0;margin-right:6px}.td-bm-tr.dim{color:#8fbf9a}',
      '.td-bm-meta{margin-top:8px;font-size:12.5px;color:#9dffb0}',
      '.td-bm-more{margin:10px 0 6px;font-size:12px;letter-spacing:1px;color:#ffe600;border-top:1px dashed rgba(255,230,0,.4);padding-top:8px;text-transform:uppercase}',
      '.td-b26-bar{cursor:pointer;touch-action:manipulation}',
      '.td-bot-card,.td-desk-label,.td-podsum-bot,.td-ps-card{touch-action:manipulation}',
      '.td-botmodal{position:fixed;inset:0;z-index:9999;background:rgba(0,4,2,.82);display:flex;align-items:center;justify-content:center;padding:24px;backdrop-filter:blur(2px)}',
      '.td-botmodal[hidden]{display:none}',
      '.td-botmodal-panel{width:min(1040px,100%);max-height:90vh;display:flex;flex-direction:column;background:#020a05;border:2px solid #39ff14;border-radius:14px;box-shadow:0 0 40px rgba(57,255,20,.45);color:#eafff0;font-family:"JetBrains Mono",ui-monospace,Menlo,monospace}',
      '.td-botmodal-head{display:flex;align-items:center;gap:14px;padding:14px 18px;border-bottom:1px solid rgba(57,255,20,.4);background:#04140a;border-radius:12px 12px 0 0}',
      '.td-botmodal-title{flex:1;min-width:0}',
      '.td-botmodal-name{font-size:22px;font-weight:900;color:#ffffff;letter-spacing:.5px}',
      '.td-botmodal-pod{font-size:14px;font-weight:700;color:#ffe600;margin-top:2px;letter-spacing:.8px}',
      '.td-botmodal-status{font-size:15px;font-weight:800;border:1px solid currentColor;border-radius:999px;padding:4px 10px}',
      '.td-botmodal-close{font-family:inherit;font-size:15px;font-weight:800;color:#ffe600;background:rgba(255,230,0,.12);border:2px solid #ffe600;border-radius:8px;padding:8px 14px;cursor:pointer}',
      '.td-botmodal-body{overflow:auto;padding:16px 18px;font-size:15px;line-height:1.5;color:#eafff0}',
      '.td-botmodal-body *{font-size:max(13px, 1em)}',
      '.td-botmodal-body .td-cmdstation{display:none !important}',
      'body.td-botmodal-open{overflow:hidden}'
    ].join('\n');
    document.head.appendChild(st);
    document.addEventListener('click', arm, true);
    pullFeed(); setInterval(pullFeed, 20000);
    setInterval(tick, 1000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();


;(function(){
  var feed = null, feedAt = 0, panel = null, closedFor = null;
  var PODS = [
    { id: 'core', n: 1, name: 'Command & Core Desk', re: /CORE|COMMAND/i },
    { id: 'listings', n: 2, name: 'Listings & Meme-Coin Hunters', re: /LISTINGS/i },
    { id: 'exec', n: 3, name: 'Execution & Microstructure', re: /EXECUTION/i },
    { id: 'strategy', n: 4, name: 'Strategy Pods', re: /STRATEGY PODS/i },
    { id: 'riskqa', n: 5, name: 'Risk, Fees & QA', re: /RISK, FEES/i }
  ];
  var TAGS = ['SIGNAL', 'ALPHA', 'RISK OK', 'FILL', 'SCAN', 'BID', 'HOLD'];
  function money(v){ v = Number(v) || 0; return (v < 0 ? '-' : '+') + '$' + Math.abs(v).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}); }
  function col(v){ return (Number(v) || 0) >= 0 ? '#39ff14' : '#ff3b5c'; }
  function esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
  function pull(){
    if (Date.now() - feedAt < 15000) return;
    feedAt = Date.now();
    fetch('https://api.github.com/gists/4f9dc9ac03d3859eef9281fc57c7abb7', {cache:'no-store'}).then(function(r){ return r.ok ? r.json() : null; }).then(function(g){
      if (!g || !g.files) return;
      var f = g.files['live-desk-state.json'] || g.files[Object.keys(g.files)[0]];
      try { feed = JSON.parse(f.content); } catch(e) {}
    }).catch(function(){});
  }
  function zoomedPod(){
    var fl = document.querySelector('[data-drop="floor"]'); if (!fl) return null;
    if (!fl.querySelector('.td-floor-back')) return null;
    var labels = [].slice.call(fl.querySelectorAll('.td-desk-label')).map(function(x){ return x.innerText.trim().toUpperCase(); });
    if (!labels.length || !feed) return null;
    var best = null, bestN = 0;
    PODS.forEach(function(p){
      var names = feed.bots.filter(function(b){ return b.pod === p.id; }).map(function(b){ return b.name.toUpperCase(); });
      var n = labels.filter(function(l){ return names.some(function(n){ return l === n || l.indexOf(n) === 0; }); }).length;
      if (n > bestN) { bestN = n; best = p; }
    });
    return best;
  }
  function build(wrap){
    if (panel && panel.parentElement === wrap) return panel;
    if (panel) panel.remove();
    panel = document.createElement('div');
    panel.className = 'td-podswarm';
    panel.innerHTML = '<div class="td-ps-top"></div><div class="td-ps-stage"></div><div class="td-ps-bots"></div>';
    wrap.appendChild(panel);
    panel.querySelector('.td-ps-top').addEventListener('click', function(e){
      if (e.target.closest('.td-ps-back')) { var b = document.querySelector('[data-drop="floor"] .td-floor-back'); closedFor = null; if (b) b.click(); }
    });
    panel.querySelector('.td-ps-bots').addEventListener('click', function(e){
      var c = e.target.closest('[data-bot]'); if (!c) return;
      var nm = c.getAttribute('data-bot').toUpperCase();
      var lab = [].slice.call(document.querySelectorAll('[data-drop="floor"] .td-desk-label')).filter(function(x){ return (function(t){ return t === nm || t.indexOf(nm) === 0; })(x.innerText.trim().toUpperCase()); })[0];
      if (lab) lab.click();
    });
    panel.querySelector('.td-ps-stage').addEventListener('click', function(e){
      var c = e.target.closest('[data-bot]'); if (!c) return;
      var nm = c.getAttribute('data-bot').toUpperCase();
      var lab = [].slice.call(document.querySelectorAll('[data-drop="floor"] .td-desk-label')).filter(function(x){ return (function(t){ return t === nm || t.indexOf(nm) === 0; })(x.innerText.trim().toUpperCase()); })[0];
      if (lab) lab.click();
    });
    return panel;
  }
  function tradesFor(b){
    if (!feed || !feed.recent_comms) return [];
    return feed.recent_comms.filter(function(c){ return c.bot === b.id || (c.message && c.message.indexOf(b.name) >= 0); }).slice(0, 3);
  }
  function render(p){
    var wrap = document.querySelector('[data-drop="floor"] .td-floorwrap'); if (!wrap) return;
    build(wrap);
    var cv = wrap.querySelector('canvas');
    if (cv) {
      var mt = parseFloat(getComputedStyle(cv).marginTop) || 0;
      var clip = getComputedStyle(cv).clipPath || '';
      var pct = 0; var m = clip.match(/inset\(([\d.]+)%/); if (m) pct = parseFloat(m[1]) / 100;
      var off = Math.max(0, -mt, pct * cv.offsetHeight);
      panel.style.top = off.toFixed(0) + 'px';
    }
    panel.hidden = false;
    var bots = feed.bots.filter(function(b){ return b.pod === p.id; });
    var pod = (feed.pods && feed.pods[p.id]) || {};
    var live = pod.pnl !== undefined ? Number(pod.pnl) : bots.reduce(function(t,b){ return t + (Number(b.pnl)||0); }, 0);
    var daily = bots.reduce(function(t,b){ return t + (Number(b.realized_pnl)||0); }, 0);
    var active = pod.active_bots !== undefined ? pod.active_bots : bots.length;
    var openN = pod.open_positions !== undefined ? pod.open_positions : bots.reduce(function(t,b){ return t + (b.open_positions_count||0); }, 0);
    var top = '<button type="button" class="td-ps-back">\u2190 Back to Full Bullpen</button>' +
      '<div class="td-ps-title">POD ' + p.n + ' \u00b7 ' + esc(p.name.toUpperCase()) + ' <span class="td-ps-live"><i></i>LIVE ' + esc(feed.desk_tick_at_pt || '') + '</span></div>' +
      '<div class="td-ps-kpis">' +
      '<div class="td-ps-kpi"><span>Live Pod P&amp;L</span><b style="color:' + col(live) + '">' + money(live) + '</b></div>' +
      '<div class="td-ps-kpi"><span>Daily Pod P&amp;L (realized)</span><b style="color:' + col(daily) + '">' + money(daily) + '</b></div>' +
      '<div class="td-ps-kpi"><span>Active Bots</span><b>' + active + ' / ' + bots.length + '</b></div>' +
      '<div class="td-ps-kpi"><span>Open Positions</span><b>' + openN + '</b></div>' +
      '</div>';
    var topEl = panel.querySelector('.td-ps-top');
    if (topEl.__last !== top) { topEl.innerHTML = top; topEl.__last = top; }
    var stage = panel.querySelector('.td-ps-stage');
    var key = p.id + ':' + bots.map(function(b){ return b.name; }).join('|');
    if (stage.__key !== key) {
      var sw = bots.map(function(b, i){
        var tag = TAGS[i % TAGS.length];
        var kind = ['run', 'confer', 'dart', 'work'][i % 4];
        var top0 = 12 + (i * 17) % 62, left0 = 4 + (i * 19) % 70;
        return '<div class="td-ps-bot td-ps-' + kind + '" data-bot="' + esc(b.name) + '" style="top:' + top0 + '%;left:' + left0 + '%;animation-delay:-' + (i * 1.3).toFixed(1) + 's">' +
          '<span class="td-ps-tag">' + tag + '</span><span class="td-ps-sprite"><i class="hd"></i><i class="bd"></i><i class="lg l"></i><i class="lg r"></i></span><span class="td-ps-nm">' + esc(b.name) + '</span></div>';
      }).join('');
      sw += '<div class="td-ps-huddle" aria-hidden="true"></div>';
      stage.innerHTML = sw;
      stage.__key = key;
    }
    var cards = bots.map(function(b){
      var pos = (b.positions && b.positions.length) ? b.positions.map(function(x){ return (x.side ? String(x.side).toUpperCase() + ' ' : '') + (x.pair || x.symbol || '') + (x.notional_usd || x.size_usd || x.notional ? ' $' + Math.round(x.notional_usd || x.size_usd || x.notional) : ''); }).join(', ') : (b.positions_summary || 'flat');
      var tr = tradesFor(b);
      var trh = tr.length ? tr.map(function(c){ return '<div class="td-ps-tr"><span>' + esc(c.time_pt || '') + '</span> ' + esc(c.message) + '</div>'; }).join('') : '<div class="td-ps-tr dim">No recent trades in the live feed</div>';
      return '<div class="td-ps-card" data-bot="' + esc(b.name) + '" style="border-color:' + col(b.pnl) + '88">' +
        '<div class="td-ps-card-h"><span class="td-ps-card-n">' + esc(b.name) + '</span><span style="color:' + col(b.pnl) + ';font-weight:800">\u25cf ' + esc(String(b.status || '').toUpperCase()) + '</span></div>' +
        '<div class="td-ps-card-p"><span>Live P&amp;L <b style="color:' + col(b.pnl) + '">' + money(b.pnl) + '</b></span><span>Daily P&amp;L <b style="color:' + col(b.realized_pnl) + '">' + money(b.realized_pnl) + '</b></span><span>Equity <b>$' + (Number(b.equity)||0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}) + '</b></span></div>' +
        '<div class="td-ps-card-a"><span class="td-ps-dot"></span><b>RIGHT NOW:</b> ' + esc(b.doing || '') + '</div>' +
        '<div class="td-ps-card-pos"><b>Positions (' + (b.open_positions_count||0) + ' open):</b> ' + esc(pos) + '</div>' +
        '<div class="td-ps-card-trs"><b>Recent trades:</b>' + trh + '</div>' +
        '<div class="td-ps-card-cta">Tap for full bot sheet \u25b8</div>' +
        '</div>';
    }).join('');
    var botsEl = panel.querySelector('.td-ps-bots');
    if (botsEl.__last !== cards) { botsEl.innerHTML = cards; botsEl.__last = cards; }
  }
  function tick(){
    pull();
    var fl = document.querySelector('[data-drop="floor"]'); if (!fl) return;
    var zoomed = !!fl.querySelector('.td-floor-back');
    if (!zoomed) { if (panel) panel.hidden = true; return; }
    var p = zoomedPod();
    if (!p) return;
    render(p);
  }
  function start(){
    var st = document.createElement('style');
    st.textContent = [
      '.td-podswarm{position:absolute;inset:0;z-index:8;background:radial-gradient(circle at 50% 30%,#04160b,#010502 80%);border:2px solid #39ff14;border-radius:8px;display:flex;flex-direction:column;font-family:"JetBrains Mono",ui-monospace,Menlo,monospace;color:#eafff0;overflow:hidden}',
      '.td-podswarm[hidden]{display:none}',
      '.td-ps-top{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:10px 14px;border-bottom:1px solid rgba(57,255,20,.4);background:#04140a}',
      '.td-ps-back{font-family:inherit;font-size:14px;font-weight:800;color:#22f0ff;background:rgba(34,240,255,.1);border:2px solid #22f0ff;border-radius:8px;padding:8px 12px;cursor:pointer}',
      '.td-ps-title{font-size:18px;font-weight:900;color:#ffe600;letter-spacing:.8px;flex:1}',
      '.td-ps-live{font-size:13px;color:#39ff14;margin-left:8px}',
      '.td-ps-live i,.td-ps-dot{display:inline-block;width:9px;height:9px;border-radius:50%;background:#39ff14;box-shadow:0 0 8px #39ff14;margin-right:6px;animation:psBlink 1.1s ease-in-out infinite}',
      '@keyframes psBlink{0%,100%{opacity:1}50%{opacity:.25}}',
      '.td-ps-kpis{display:flex;gap:10px;flex-wrap:wrap}',
      '.td-ps-kpi{border:1px solid rgba(57,255,20,.45);border-radius:8px;padding:4px 10px;background:#020a05;display:flex;flex-direction:column;min-width:120px}',
      '.td-ps-kpi span{font-size:12px;color:#9dffb0;letter-spacing:.5px}',
      '.td-ps-kpi b{font-size:20px;font-weight:900;color:#fff}',
      '.td-ps-stage{position:relative;flex:1 1 46%;min-height:300px;overflow:hidden;background-image:linear-gradient(rgba(57,255,20,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(57,255,20,.07) 1px,transparent 1px);background-size:32px 32px}',
      '.td-ps-bot{position:absolute;display:flex;flex-direction:column;align-items:center;cursor:pointer;z-index:2}',
      '.td-ps-tag{font-size:11px;font-weight:800;color:#020a05;background:#ffe600;border-radius:4px;padding:1px 5px;margin-bottom:2px;animation:psTag 1.6s ease-in-out infinite}',
      '@keyframes psTag{0%,100%{transform:translateY(0);opacity:1}50%{transform:translateY(-4px);opacity:.7}}',
      '.td-ps-sprite{position:relative;width:26px;height:38px;display:block}',
      '.td-ps-sprite i{position:absolute;display:block}',
      '.td-ps-sprite .hd{left:6px;top:0;width:14px;height:12px;background:#ffd7a8;border-radius:3px;box-shadow:0 -3px 0 #3a2a1a}',
      '.td-ps-sprite .bd{left:4px;top:13px;width:18px;height:14px;background:#22f0ff;border-radius:3px}',
      '.td-ps-sprite .lg{top:27px;width:6px;height:11px;background:#9dffb0}',
      '.td-ps-sprite .lg.l{left:6px;animation:psLeg .4s steps(2) infinite}.td-ps-sprite .lg.r{left:14px;animation:psLeg .4s steps(2) infinite reverse}',
      '@keyframes psLeg{0%{transform:translateY(0)}50%{transform:translateY(-3px)}100%{transform:translateY(0)}}',
      '.td-ps-nm{font-size:11px;font-weight:800;color:#eafff0;background:rgba(2,10,5,.85);border:1px solid rgba(57,255,20,.5);border-radius:4px;padding:0 4px;white-space:nowrap;margin-top:2px}',
      '.td-ps-run{animation:psRun 9s linear infinite}',
      '@keyframes psRun{0%{transform:translate(0,0)}25%{transform:translate(260px,30px)}50%{transform:translate(420px,-20px)}75%{transform:translate(140px,-40px)}100%{transform:translate(0,0)}}',
      '.td-ps-dart{animation:psDart 4.5s ease-in-out infinite}',
      '@keyframes psDart{0%,100%{transform:translate(0,0)}20%{transform:translate(180px,-50px)}40%{transform:translate(60px,60px)}60%{transform:translate(330px,20px)}80%{transform:translate(120px,-30px)}}',
      '.td-ps-confer{animation:psConfer 6s ease-in-out infinite}',
      '@keyframes psConfer{0%,100%{transform:translate(0,0)}40%{transform:translate(60px,20px)}50%{transform:translate(66px,20px)}60%{transform:translate(60px,20px)}90%{transform:translate(-30px,10px)}}',
      '.td-ps-work{animation:psWork 3s ease-in-out infinite}',
      '@keyframes psWork{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}',
      '.td-ps-huddle{position:absolute;left:50%;top:50%;width:120px;height:120px;margin:-60px 0 0 -60px;border:2px dashed rgba(255,230,0,.6);border-radius:50%;animation:psRing 2.4s ease-out infinite;pointer-events:none}',
      '@keyframes psRing{0%{transform:scale(.6);opacity:.9}100%{transform:scale(1.4);opacity:0}}',
      '.td-ps-bots{flex:0 1 auto;max-height:46%;overflow:auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(330px,1fr));gap:10px;padding:10px;border-top:1px solid rgba(57,255,20,.4);background:#020a05}',
      '.td-ps-card{border:1px solid;border-radius:10px;padding:8px 10px;background:#04140a;cursor:pointer;font-size:13px;line-height:1.4}',
      '.td-ps-card-h{display:flex;justify-content:space-between;gap:8px;font-size:15px;font-weight:800;color:#fff}',
      '.td-ps-card-p{display:flex;gap:14px;flex-wrap:wrap;margin:3px 0}',
      '.td-ps-card-p b{font-size:16px}',
      '.td-ps-card-a{color:#d6ffe0}',
      '.td-ps-card-pos{color:#bfe9ff}',
      '.td-ps-tr{color:#ffe9a8;font-size:12.5px}.td-ps-tr.dim{color:#8fbf9a}',
      '.td-ps-card-cta{color:#22f0ff;font-weight:800;font-size:12px;margin-top:3px}'
    ].join('\n');
    document.head.appendChild(st);
    feedAt = 0; pull();
    setInterval(tick, 1000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

;(function(){
  var st = document.createElement('style');
  st.textContent = "[data-drop='hefe'] .hv-grid{grid-template-columns:1fr !important;align-items:start !important}" +
    "[data-drop='hefe'] .hv-grid > .td-hdrop-card{align-self:start !important;height:auto !important;min-height:0 !important}" +
    "[data-drop='hefe'] .td-goldscroll > p.td-h5-hide{display:none !important}";
  document.head.appendChild(st);
  function clean(){
    var h = document.querySelector('[data-drop="hefe"] .td-goldscroll'); if (!h) return;
    [].forEach.call(h.children, function(c){ if (c.tagName === 'P' && /^What it's doing right now:/.test(c.textContent.trim())) c.classList.add('td-h5-hide'); });
  }
  function start(){ clean(); setInterval(clean, 1000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();





;(function(){
  function start(){
    var st = document.createElement('style');
    st.textContent = '.td-stats.top .td-stat .k{font-size:15px !important;line-height:1.25 !important;letter-spacing:.08em !important}' +
      '.td-stats.top .td-stat .v{font-size:40px !important;line-height:1.15 !important;font-weight:800 !important}' +
      '.td-stats.top .td-stat .s{font-size:13px !important}' +
      '@media (max-width:700px){.td-stats.top .td-stat .k{font-size:12.5px !important;letter-spacing:.05em !important}.td-stats.top .td-stat .v{font-size:28px !important}.td-stats.top .td-stat .s{font-size:11.5px !important}}';
    document.head.appendChild(st);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();


;(function(){
  function start(){
    var st = document.createElement('style');
    st.textContent = '@media (max-width:700px){.td-stats.top{grid-template-columns:minmax(0,1fr) minmax(0,1fr) !important}.td-stats.top .td-stat{min-width:0 !important;overflow:hidden}.td-stats.top .td-stat .k,.td-stats.top .td-stat .s{overflow-wrap:anywhere}.td-stats.top .td-stat .v{font-size:24px !important}.td-stats.top .td-stat .td-kpi-live{white-space:normal !important}}';
    document.head.appendChild(st);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();


;(function(){
  // Box #5 lock + Box #6 layout fixes + #14 candles moved after #6 (v20261220-1920)
  var st = document.createElement('style');
  st.id = 'td-fix-1920';
  st.textContent = [
    /* Box #6 expanded pod view: hide zoomed desk labels that spill over the #6 header */
    '.td-floorwrap:has(.td-podswarm:not([hidden])) .td-desk-cards,.td-floorwrap:has(.td-podswarm:not([hidden])) .td-desk-card,.td-floorwrap:has(.td-podswarm:not([hidden])) .td-desk-label,.td-floorwrap:has(.td-podswarm:not([hidden])) .td-floor-health,.td-floorwrap:has(.td-podswarm:not([hidden])) > .td-floor-back,.td-floorwrap:has(.td-podswarm:not([hidden])) .td-pit-layer,.td-floorwrap:has(.td-podswarm:not([hidden])) > canvas{display:none !important}' ,
    '.td-floorwrap:has(.td-podswarm:not([hidden])) .td-desk-cards{display:none !important}' ,
    /* swarm flows in normal layout so nothing is clipped */
    '.td-podswarm{position:relative !important;inset:auto !important;top:auto !important;height:auto !important;overflow:visible !important}',
    '.td-floorwrap:has(.td-podswarm:not([hidden])){min-height:0 !important}',
    '[data-drop="floor"],[data-drop="floor"] .td-drop-body,[data-drop="floor"] .td-floorwrap{overflow:visible !important}',
    '.td-ps-stage{flex:0 0 auto !important;height:440px !important;min-height:440px !important;overflow:hidden !important}',
    '.td-ps-bots{flex:0 0 auto !important;max-height:none !important;overflow:visible !important;height:auto !important}',
    /* fixed, well-separated stations: 3 on top row, 2 on bottom row */
    '.td-ps-stage .td-ps-bot{animation:none !important;transform:none !important;width:26% !important}',
    '.td-ps-stage .td-ps-bot:nth-child(1){left:4% !important;top:8% !important}',
    '.td-ps-stage .td-ps-bot:nth-child(2){left:37% !important;top:8% !important}',
    '.td-ps-stage .td-ps-bot:nth-child(3){left:70% !important;top:8% !important}',
    '.td-ps-stage .td-ps-bot:nth-child(4){left:20% !important;top:54% !important}',
    '.td-ps-stage .td-ps-bot:nth-child(5){left:54% !important;top:54% !important}',
    '.td-ps-stage .td-ps-nm{white-space:normal !important;text-align:center !important;max-width:100% !important}',
    '.td-ps-huddle{display:none !important}',
    '@media (max-width: 700px){',
    '  .td-ps-stage{height:560px !important;min-height:560px !important}',
    '  .td-ps-stage .td-ps-bot{width:44% !important}',
    '  .td-ps-stage .td-ps-bot:nth-child(1){left:3% !important;top:3% !important}',
    '  .td-ps-stage .td-ps-bot:nth-child(2){left:53% !important;top:3% !important}',
    '  .td-ps-stage .td-ps-bot:nth-child(3){left:28% !important;top:35% !important}',
    '  .td-ps-stage .td-ps-bot:nth-child(4){left:3% !important;top:67% !important}',
    '  .td-ps-stage .td-ps-bot:nth-child(5){left:53% !important;top:67% !important}',
    '}'
  ].join('\n');
  document.head.appendChild(st);

  function headerName(){
    var h5 = document.querySelector('[data-drop="hefe"]');
    if (!h5) return null;
    var g = h5.querySelector('.td-goldscroll') || h5.querySelector('.td-panel');
    if (!g) return null;
    var host = g.classList.contains('td-goldscroll') ? g.parentElement : g;
    var lines = host.innerText.split('\n').map(function(s){ return s.trim(); }).filter(Boolean);
    return lines[0] || '';
  }
  function lockHefe(){
    var n = headerName();
    if (n == null || !n || /^EL HEF/i.test(n) || /^\u2922?\s*Expand/i.test(n)) return;
    var modal = document.querySelector('.td-botmodal');
    if (!modal || modal.hidden) return;
    var h5 = document.querySelector('[data-drop="hefe"]');
    var btn = [].slice.call(h5.querySelectorAll('button')).filter(function(b){ return b.innerText.trim() === 'EL HEF\u00c9'; })[0];
    if (btn) { btn.click(); return; }
    var s = document.querySelector('.td-jump-box select');
    if (s) { var o = [].slice.call(s.options).filter(function(o){ return o.value === 'agent:hefe'; })[0]; if (o) { s.value = o.value; s.dispatchEvent(new Event('change', { bubbles: true })); } }
  }
  function fixPodiumOrder(){
    var h5 = document.querySelector('[data-drop="hefe"]');
    var sum = h5 && h5.querySelector('.td-podium-toggle');
    if (!sum || !sum.parentElement) return;
    var par = sum.parentElement;
    var pod = [].slice.call(par.children).filter(function(c){ return c !== sum && /^\s*COMMAND PODIUM/.test(c.textContent || ''); }).pop();
    if (pod && sum.nextElementSibling !== pod) par.insertBefore(sum, pod);
  }
  function moveCandles(){
    var row = document.querySelector('.td-hefe-floor-row');
    var c = document.querySelector('[data-drop="candles"]');
    if (!row || !c || row.parentElement !== c.parentElement) return;
    if (row.nextElementSibling !== c) row.parentElement.insertBefore(c, row.nextElementSibling);
  }
  function run(){ try { moveCandles(); } catch(e){} try { lockHefe(); } catch(e){} try { fixPodiumOrder(); } catch(e){} }
  function start(){ run(); setInterval(run, 250); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

;(function () {
  /* Bottom KPI tiles (Paper Strategies Ready / Profitable, 1x Leverage Benchmark): restore the original size
     that matches the top tiles, and let each bottom tile scroll inside itself. All four leverage charts keep
     their current size. Paper only. Does not touch the Active Paper Equity split. */
  function start() {
    var st = document.createElement('style');
    st.id = 'bsp-bottom-tile-size';
    st.textContent = [
            '.td-stats.top .td-stat[data-kpi="promote"],.td-stats.top .td-stat[data-kpi="lev"]{height:var(--bsp-top-tile-h,170px) !important;min-height:0 !important;max-height:var(--bsp-top-tile-h,170px) !important;box-sizing:border-box !important;display:flex !important;flex-direction:column !important;justify-content:flex-start !important;align-items:stretch !important;overflow-y:scroll !important;overflow-x:hidden !important;-webkit-overflow-scrolling:touch;touch-action:pan-y !important;overscroll-behavior-y:auto;scrollbar-width:thin;scrollbar-color:#39ff88 #0a1a10;scrollbar-gutter:stable}',
      '.td-stats.top .td-stat[data-kpi="promote"]>*,.td-stats.top .td-stat[data-kpi="lev"]>*{flex:0 0 auto}',
      '.td-stats.top .td-stat[data-kpi="promote"]::-webkit-scrollbar,.td-stats.top .td-stat[data-kpi="lev"]::-webkit-scrollbar{width:8px;-webkit-appearance:none;display:block}',
      '.td-stats.top .td-stat[data-kpi="promote"]::-webkit-scrollbar-track,.td-stats.top .td-stat[data-kpi="lev"]::-webkit-scrollbar-track{background:#0a1a10;border-radius:4px}',
      '.td-stats.top .td-stat[data-kpi="promote"]::-webkit-scrollbar-thumb,.td-stats.top .td-stat[data-kpi="lev"]::-webkit-scrollbar-thumb{background:#39ff88;border-radius:4px;min-height:24px}',
      '.td-stats.top .td-stat[data-kpi="lev"] .k{padding-right:58px !important;box-sizing:border-box}',
      '.td-stats.top .td-stat[data-kpi="promote"] .k{padding-right:58px !important;box-sizing:border-box}',
      '.td-stats.top .td-stat[data-kpi="lev"] [data-restored-leverage-charts]{flex:0 0 auto !important;width:100%}',
      'html,body{overflow-y:auto !important;touch-action:pan-y pinch-zoom}'
      ,'.td-stats.top .td-stat[data-kpi="lev"]>:not(.lev-cmp),.td-stats.top .td-stat[data-kpi="promote"]>:not(.paper-chart){display:revert !important}',
      '.td-stats.top .td-stat[data-kpi="lev"]>.lev-cmp,.td-stats.top .td-stat[data-kpi="promote"]>.paper-chart{display:none !important}',
      '.td-stats.top .td-stat[data-kpi="lev"]>[data-restored-leverage-charts]{display:block !important;width:100% !important}'
    ].join('\n');
    document.head.appendChild(st);
    function sync() {
      var top = document.querySelector('.td-stats.top [data-kpi="equity"]');
      if (!top) return;
      var h = Math.round(top.getBoundingClientRect().height);
      // getBoundingClientRect includes borders; the fixed height applies to the border box too.
      if (h > 60) document.documentElement.style.setProperty('--bsp-top-tile-h', h + 'px');
    }
    sync();
    setInterval(sync, 500);
    window.addEventListener('resize', sync);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
;(function () {
  /* Unrealized P&L tile (top right): add live open-position donut, unrealized P&L trend, and a breakdown.
     Real desk data only (live desk feed + recorded unrealized history). Paper only. Keeps the tile the same size as the others. */
  var FEED = 'https://api.github.com/gists/4f9dc9ac03d3859eef9281fc57c7abb7';
  var HIST = './assets/paper-desk-unrealized-pnl-history.json';
  var feed = null, hist = null;
  var COLORS = ['#22f0ff', '#ffe08a', '#c9b6ff', '#39ff88', '#ff7ab8', '#ff9f43', '#7fdcff'];
  function n(x) { var v = Number(x); return isFinite(v) ? v : null; }
  function usd(x) { var v = n(x); if (v === null) return 'n/a'; return (v < 0 ? '-$' : v > 0 ? '+$' : '$') + Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function positions() {
    var out = [];
    if (!feed) return out;
    (feed.bots || []).forEach(function (b) {
      (b.positions || []).forEach(function (p) {
        var size = n(p.notional); if (size === null) size = n(p.notional_usd);
        out.push({ label: String(p.pair || '').split('-')[0] + ' ' + String(p.side || '').toLowerCase(), who: b.name, venue: /fut|perp/i.test(b.venue || '') || /perp/i.test(b.name || '') ? 'futures' : 'spot', size: size, pnl: n(p.pnl) });
      });
    });
    var sp = (((feed.bullpen || {}).spot_desk) || {}).positions || [];
    sp.forEach(function (p) {
      var q = n(p.qty), m = n(p.mark) || n(p.entry);
      out.push({ label: String(p.pair || '').split('/')[0] + ' long (separate spot desk)', who: 'Separate spot desk', venue: 'spot', size: q !== null && m !== null ? q * m : null, pnl: n(p.unreal) });
    });
    [['futures_desk', 'Separate futures desk', 'futures'], ['market_intel_desk', 'Market Intel desk', 'spot']].forEach(function (desk) {
      (((feed.bullpen || {})[desk[0]] || {}).positions || []).forEach(function (p) {
        out.push({ label: String(p.pair || '').split(/[\/-]/)[0] + ' ' + String(p.side || 'LONG').toLowerCase() + ' (' + desk[1] + ')', who: desk[1], venue: desk[2], size: n(p.size_usd), pnl: p.pnl == null ? null : n(p.pnl) });
      });
    });
    return out;
  }
  function donut(pos) {
    var total = pos.reduce(function (a, p) { return a + (p.size > 0 ? p.size : 0); }, 0);
    var R = 26, C = 2 * Math.PI * R, off = 0;
    var svg = '<svg width="64" height="64" viewBox="0 0 64 64" role="img" aria-label="Donut chart of current open positions by size">';
    svg += '<circle cx="32" cy="32" r="' + R + '" fill="none" stroke="#1a2148" stroke-width="10"/>';
    if (total > 0) pos.forEach(function (p, i) {
      if (!(p.size > 0)) return;
      var len = p.size / total * C;
      svg += '<circle cx="32" cy="32" r="' + R + '" fill="none" stroke="' + COLORS[i % COLORS.length] + '" stroke-width="10" stroke-dasharray="' + Math.max(0, len - 1).toFixed(2) + ' ' + (C - Math.max(0, len - 1)).toFixed(2) + '" stroke-dashoffset="' + (-off).toFixed(2) + '" transform="rotate(-90 32 32)"/>';
      off += len;
    });
    svg += '<text x="32" y="31" text-anchor="middle" fill="#e8ecff" font-size="13" font-weight="800">' + pos.length + '</text><text x="32" y="41" text-anchor="middle" fill="#8b95c9" font-size="7">open</text></svg>';
    var legend = pos.map(function (p, i) {
      var pct = total > 0 && p.size > 0 ? (p.size / total * 100).toFixed(0) + '%' : 'n/a';
      return '<div style="white-space:normal;overflow-wrap:anywhere"><span style="display:inline-block;width:7px;height:7px;border-radius:2px;background:' + COLORS[i % COLORS.length] + ';margin-right:4px"></span>' + p.label + ' ' + pct + '</div>';
    }).join('');
    return '<div style="display:flex;gap:6px;align-items:center;margin-top:4px"><div style="flex:0 0 64px">' + svg + '</div><div style="flex:1 1 auto;min-width:0;font-size:9.5px;line-height:12px;color:#e8ecff"><div style="font-weight:800;color:#ffe08a;font-size:9.5px">Open positions across all desks (' + pos.length + ')</div>' + (legend || '<div>No open positions</div>') + '</div></div>';
  }
  function trend() {
    var pts = hist && hist.points ? hist.points.slice(-120) : [];
    if (pts.length < 2) return '<div style="font-size:9.5px;color:#8b95c9;margin-top:4px">Unrealized P&amp;L trend: waiting for recorded history</div>';
    var vals = pts.map(function (p) { return Number(p[1]); });
    var mn = Math.min.apply(null, vals), mx = Math.max.apply(null, vals);
    if (mx - mn < 1e-9) { mx += 1; mn -= 1; }
    var W = 300, H = 40;
    var d = vals.map(function (v, i) { var x = i / (vals.length - 1) * W; var y = H - 3 - (v - mn) / (mx - mn) * (H - 6); return (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }).join(' ');
    var zero = '';
    if (mn < 0 && mx > 0) { var zy = H - 3 - (0 - mn) / (mx - mn) * (H - 6); zero = '<line x1="0" x2="' + W + '" y1="' + zy.toFixed(1) + '" y2="' + zy.toFixed(1) + '" stroke="#8b95c9" stroke-dasharray="3 3" stroke-width="0.7"/>'; }
    var last = vals[vals.length - 1];
    var t0 = new Date(pts[0][0] * 1000), t1 = new Date(pts[pts.length - 1][0] * 1000);
    var fmt = function (d) { return d.toLocaleString('en-US', { timeZone: 'America/Los_Angeles', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }); };
    return '<div style="margin-top:5px"><div style="font-weight:800;color:#ffe08a;font-size:9.5px">Unrealized P&amp;L trend · recorded ' + usd(last) + '</div>' +
      '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" style="display:block;width:100%;height:40px" role="img" aria-label="Unrealized P&L trend chart">' + zero + '<path d="' + d + '" fill="none" stroke="' + (last < 0 ? '#ff5c8a' : '#39ff88') + '" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>' +
      '<div style="display:flex;justify-content:space-between;font-size:8.5px;color:#8b95c9"><span>' + fmt(t0) + '</span><span>low ' + usd(mn) + ' · high ' + usd(mx) + '</span><span>' + fmt(t1) + ' PT</span></div></div>';
  }
  function breakdown(pos) {
    var spot = 0, fut = 0, sp = 0, fp = 0;
    pos.forEach(function (p) { if (p.venue === 'futures') { fut += p.pnl || 0; fp++; } else { spot += p.pnl || 0; sp++; } });
    var rows = pos.map(function (p) {
      return '<div style="display:flex;justify-content:space-between;gap:6px;font-size:9.5px;line-height:12px"><span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + p.who + ' · ' + p.label + '</span><span style="color:' + ((p.pnl || 0) < 0 ? '#ff5c8a' : '#39ff88') + ';font-weight:700">' + usd(p.pnl) + '</span></div>';
    }).join('');
    return '<div style="margin-top:5px;border-top:1px solid rgba(255,255,255,.12);padding-top:3px"><div style="font-weight:800;color:#ffe08a;font-size:9.5px">Unrealized by position</div>' + rows +
      '<div style="display:flex;justify-content:space-between;font-size:9.5px;line-height:12px;margin-top:2px"><span style="color:#7fdcff">Spot positions (' + sp + ')</span><span>' + usd(spot) + '</span></div>' +
      '<div style="display:flex;justify-content:space-between;font-size:9.5px;line-height:12px"><span style="color:#c9b6ff">Futures positions (' + fp + ')</span><span>' + usd(fut) + '</span></div>' +
      '<div style="font-size:8.5px;color:#8b95c9">Desk feed ' + ((feed && feed.updated_at_pt) || '') + ' · paper only</div></div>';
  }
  function render() {
    var tile = document.querySelector('.td-stats.top [data-kpi="btc"]');
    if (!tile || !feed) return;
    var box = tile.querySelector(':scope > .bsp-upnl-extra');
    if (!box) {
      box = document.createElement('div');
      box.className = 'bsp-upnl-extra';
      box.style.cssText = 'margin-top:4px;text-align:left;font-family:inherit';
      tile.appendChild(box);
    }
    var pos = positions();
    var html = donut(pos) + trend() + breakdown(pos);
    if (box.getAttribute('data-html') !== html) { box.innerHTML = html; box.setAttribute('data-html', html); }
  }
  function pull() {
    fetch(FEED + '?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (g) {
      var f = g && g.files && g.files['live-desk-state.json'];
      if (!f) return;
      if (f.content && !f.truncated) { feed = JSON.parse(f.content); render(); return; }
      return fetch(f.raw_url, { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) { feed = j; render(); });
    }).catch(function () {});
    fetch(HIST + '?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { if (j) { hist = j; render(); } }).catch(function () {});
  }
  function start() {
    var st = document.createElement('style');
    st.id = 'bsp-upnl-style';
    st.textContent = '.td-stats.top .td-stat[data-kpi="btc"]{height:var(--bsp-top-tile-h,170px) !important;max-height:var(--bsp-top-tile-h,170px) !important;min-height:0 !important;box-sizing:border-box !important;overflow-y:auto !important;overflow-x:hidden !important;-webkit-overflow-scrolling:touch;touch-action:pan-y !important;scrollbar-width:thin;scrollbar-color:#39ff88 #0a1a10}' +
      '.td-stats.top .td-stat[data-kpi="btc"]::-webkit-scrollbar{width:8px;-webkit-appearance:none;display:block}' +
      '.td-stats.top .td-stat[data-kpi="btc"]::-webkit-scrollbar-thumb{background:#39ff88;border-radius:4px}';
    document.head.appendChild(st);
    pull();
    setInterval(pull, 60000);
    setInterval(render, 1500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* Floor Radar live telemetry (BSP radar fix). Reads the live desk feed directly in the main bundle.
   Paper only. Shows only values present in the feed; no invented data. */
(function () {
  if (typeof window === "undefined" || window.__floorRadarLive) return;
  window.__floorRadarLive = true;
  var FEED = "https://api.github.com/gists/4f9dc9ac03d3859eef9281fc57c7abb7";
  var STALE_MS = 10 * 60 * 1000;
  var feed = null, fetchedAt = 0, fetchFailed = false;
  var GREEN = "#39ff88", RED = "#ff3b6b", AMBER = "#ffb020", CYAN = "#22f0ff", DIM = "#8b95c9";

  function num(x) { var n = Number(x); return isFinite(n) ? n : null; }
  function usd(x) {
    var n = num(x); if (n === null) return "n/a";
    var a = Math.abs(n);
    var s = a >= 1000 ? a.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : a.toFixed(2);
    return (n < 0 ? "-$" : n > 0 ? "+$" : "$") + s;
  }
  function px(x) {
    var n = num(x); if (n === null) return "n/a";
    if (n >= 1000) return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (n >= 1) return "$" + n.toFixed(2);
    return "$" + Number(n.toPrecision(4)).toString();
  }
  function sym(pair) { return String(pair || "").split(/[-\/]/)[0].toUpperCase(); }
  function botState(b) {
    var d = String(b.doing || "");
    if (/^HALTED/i.test(d)) return "idle (halted)";
    if ((b.open_positions_count || 0) > 0 || /RESTING|HOLDING/i.test(d)) return "active";
    if (/^SUPPORT/i.test(d)) return "active (support)";
    return "idle";
  }
  function updatedMs() {
    if (!feed) return null;
    var t = Date.parse(feed.updated_at_iso || "");
    return isFinite(t) ? t : null;
  }
  function isStale() {
    var t = updatedMs();
    if (fetchFailed && !feed) return true;
    if (t === null) return true;
    return Date.now() - t > STALE_MS || (fetchFailed && Date.now() - fetchedAt > STALE_MS);
  }
  function updateLabel() {
    if (!feed) return fetchFailed ? "Feed unavailable" : "Loading feed";
    return "Updated " + (feed.updated_at_pt || feed.desk_tick_at_pt || "n/a") + " · tick #" + (feed.desk_tick != null ? feed.desk_tick : "n/a") + (isStale() ? " · STALE" : " · live");
  }

  function deskPositions() {
    var out = [];
    (feed.bots || []).forEach(function (b) {
      (b.positions || []).forEach(function (p) {
        out.push({ bot: b.name, botObj: b, desk: "26-bot desk", pair: p.pair, side: p.side, size: p.notional != null ? "$" + Number(p.notional).toLocaleString("en-US") : null, notional: p.notional, qty: p.qty, entry: p.entry, mark: p.mark, stop: p.stop, tp: p.tp, pnl: p.pnl });
      });
    });
    var sp = (((feed.bullpen || {}).spot_desk) || {}).positions || [];
    sp.forEach(function (p) {
      out.push({ bot: "separate spot desk", botObj: null, desk: "separate spot desk", pair: p.pair, side: "LONG", size: p.qty != null ? Number(p.qty).toPrecision(4) + " " + sym(p.pair) : null, notional: null, qty: p.qty, entry: p.entry, mark: p.mark, stop: p.stop, tp: p.tp, pnl: p.unreal });
    });
    [["futures_desk", "separate futures desk"], ["market_intel_desk", "Market Intel desk"]].forEach(function (desk) {
      (((feed.bullpen || {})[desk[0]] || {}).positions || []).forEach(function (p) {
        out.push({ bot: desk[1], botObj: null, desk: desk[1], pair: p.pair, side: p.side || "LONG", size: p.qty != null ? Number(p.qty).toPrecision(4) + " " + sym(p.pair) : null, notional: p.size_usd, qty: p.qty, entry: p.entry, mark: p.mark, stop: p.stop, tp: p.tp, pnl: p.pnl });
      });
    });
    return out;
  }

  // Live exchange prices (same Coinbase ticker feed as the LIVE price line, Kraken fallback).
  var livePx = {}, liveOpen = {}, liveAt = 0, liveSrc = "", pxWsOk = false;
  var PX_COINS = ["BTC", "ETH", "SOL", "XRP", "LINK", "AVAX", "SUI", "ADA", "DOGE", "BONK", "HBAR", "PEPE"];
  function coinbaseId(s) { return s + "-USD"; }
  function krakenId(s) { return (s === "BTC" ? "XBT" : s) + "USD"; }
  function pxText(n) {
    n = num(n); if (n === null) return "n/a";
    if (n >= 1000) return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (n >= 1) return "$" + n.toFixed(2);
    if (n >= 0.01) return "$" + n.toFixed(4);
    return "$" + Number(n.toPrecision(3)).toString();
  }
  function pctText(n) {
    n = num(n); if (n === null) return "n/a";
    return (n > 0 ? "+" : n < 0 ? "-" : "") + Math.abs(n).toFixed(2) + "%";
  }
  function pnlShort(n) {
    n = num(n); if (n === null) return "n/a";
    var a = Math.abs(n);
    var t = a >= 100 ? a.toFixed(0) : a.toFixed(2);
    return (n < 0 ? "-$" : n > 0 ? "+$" : "$") + t;
  }
  function posQty(o) {
    var q = num(o.qty);
    if (q !== null && q > 0) return q;
    var n = num(o.notional), e = num(o.entry);
    if (n !== null && e) return n / e;
    return null;
  }
  function livePosPnl(o, live) {
    var snap = num(o.pnl);
    var mark = num(o.mark);
    var q = posQty(o);
    if (live === null || mark === null || q === null || snap === null) return snap;
    var side = String(o.side || "").toUpperCase() === "SHORT" ? -1 : 1;
    return snap + q * (live - mark) * side;
  }
  function priceFresh() { return liveAt && Date.now() - liveAt < 45000; }
  function clockPT(ms) {
    try { return new Date(ms).toLocaleTimeString("en-US", { timeZone: "America/Los_Angeles", hour: "numeric", minute: "2-digit", second: "2-digit" }) + " PT"; }
    catch (e) { return ""; }
  }
  function priceLabel() {
    if (!liveAt) return "Live prices loading";
    return (priceFresh() ? "Live prices " : "Prices delayed ") + (liveSrc || "Coinbase") + " " + clockPT(liveAt);
  }
  function deskLabel() {
    if (!feed) return fetchFailed ? "desk snapshot unavailable" : "desk snapshot loading";
    return "desk snapshot " + (feed.updated_at_pt || feed.desk_tick_at_pt || "n/a") + (isStale() ? " STALE" : "");
  }

  function buildMarkers() {
    var markers = [];
    var opens = deskPositions();
    var radar = ((feed.bullpen || {}).radar) || [];
    var bots = feed.bots || [];
    var coins = ((feed.bullpen || {}).coins) || [];
    var bySym = {};
    opens.forEach(function (o) { var s = sym(o.pair); (bySym[s] = bySym[s] || []).push(o); });
    function signalFor(s) {
      for (var i = 0; i < radar.length; i++) if (radar[i].tag === s && radar[i].by === "Market Intel & Signals") return radar[i];
      return null;
    }
    function botsFor(s) {
      var c = coins.filter(function (x) { return x.sym === s; })[0];
      var names = c ? String(c.agents || "").split(",").map(function (x) { return x.trim(); }) : [];
      var list = bots.filter(function (b) { return names.indexOf(b.name) >= 0 || (b.assigned_pairs || []).some(function (p) { return sym(p) === s; }); });
      (bySym[s] || []).forEach(function (o) { if (o.botObj && list.indexOf(o.botObj) < 0) list.push(o.botObj); });
      return list;
    }
    function statusRows(s, pos) {
      var rel = botsFor(s);
      var st;
      if (pos.length) st = "active · " + pos.length + " open position" + (pos.length === 1 ? "" : "s");
      else if (!rel.length) st = "no assigned bot in feed";
      else st = rel.map(function (b) { return b.name + ": " + botState(b); }).join("; ");
      return st;
    }
    // 1) Coins with actual open desk positions
    Object.keys(bySym).forEach(function (s) {
      var pos = bySym[s];
      var pnl = pos.reduce(function (a, o) { return a + (num(o.pnl) || 0); }, 0);
      var sig = signalFor(s);
      var botOpen = opens.filter(function (o) { return o.desk !== "separate spot desk"; }).length;
      var spotOpen = opens.filter(function (o) { return o.desk === "separate spot desk"; }).length;
      var spotHere = pos.filter(function (o) { return o.desk === "separate spot desk"; }).length;
      var botHere = pos.length - spotHere;
      var where = spotHere && !botHere ? (spotHere + " open on the separate spot desk") : (botHere + " open on the 26-bot desk" + (spotHere ? " · " + spotHere + " on the separate spot desk" : ""));
      var rows = [
        ["Status", "active"],
        ["Open positions", where + " · 26-bot desk total " + botOpen + " open · separate spot desk " + spotOpen + " open"],
        ["P&L", usd(pnl) + " unrealized"]
      ];
      pos.forEach(function (o, i) {
        rows.push(["Position " + (i + 1), o.bot + " · " + String(o.side || "").toUpperCase() + " " + (o.size || "") + " @ " + px(o.entry) + " · mark " + px(o.mark) + " · " + usd(o.pnl) + " · stop " + px(o.stop) + " · TP " + px(o.tp)]);
      });
      rows.push(["Last signal", sig ? sig.title + (sig.at ? " (" + sig.at + ")" : "") : (pos[0].botObj && pos[0].botObj.doing) || "n/a"]);
      rows.push(["Feed", updateLabel()]);
      markers.push({ id: "live-pos-" + s, tag: s, sym: s, kind: "pos", pos: pos, title: s + ": " + where + " · " + usd(pnl), cat: spotHere && !botHere ? "Separate spot desk" : "Open Position", color: pnl < 0 ? RED : GREEN, ring: 0, by: pos.map(function (o) { return o.bot; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).join(", "), at: feed.updated_at_pt || "", rows: rows, liveTip: s + " · active · " + where + " · P&L " + usd(pnl) });
    });
    // 2) Risk status
    var risk = feed.risk || {};
    var rb = bots.filter(function (b) { return b.id === "risk-liquidation-manager"; })[0];
    markers.push({ id: "live-risk", tag: "RISK", title: "Risk: " + (risk.status || "n/a") + " · peak drawdown " + (num(risk.peak_dd_pct) !== null ? Number(risk.peak_dd_pct).toFixed(2) + "%" : "n/a"), cat: "Desk Status", color: String(risk.status).toUpperCase() === "GREEN" && !risk.circuit_breaker_triggered ? GREEN : AMBER, ring: 0, by: "Risk & Liquidation Manager", at: feed.updated_at_pt || "",
      rows: [["Status", rb ? botState(rb) : "n/a"], ["Risk", String(risk.status || "n/a") + " · audit " + String(risk.audit_status || "n/a")], ["Circuit breaker", risk.circuit_breaker_triggered ? "triggered" : "not triggered"], ["Daily drawdown", num(risk.daily_dd_pct) !== null ? Number(risk.daily_dd_pct).toFixed(2) + "%" : "n/a"], ["Peak drawdown", num(risk.peak_dd_pct) !== null ? Number(risk.peak_dd_pct).toFixed(2) + "%" : "n/a"], ["Open positions", opens.filter(function (o) { return o.desk !== "separate spot desk"; }).length + " on the 26-bot desk · " + opens.filter(function (o) { return o.desk === "separate spot desk"; }).length + " on the separate spot desk"], ["Last signal", rb ? rb.doing : "n/a"], ["Feed", updateLabel()]] });
    markers[markers.length - 1].liveTip = "RISK · " + (rb ? botState(rb) : "") + " · " + (risk.status || "");
    // 3) Signal coins from Market Intel, skipping coins already shown as open positions
    radar.forEach(function (r) {
      if (r.by !== "Market Intel & Signals") return;
      var s = r.tag;
      if (bySym[s] || markers.some(function (m) { return m.tag === s; })) return;
      var rel = botsFor(s);
      var pnl = rel.reduce(function (a, b) { return a + (num(b.pnl) || 0); }, 0);
      var openN = rel.reduce(function (a, b) { return a + (b.open_positions_count || 0); }, 0);
      var st = statusRows(s, []);
      var active = rel.some(function (b) { return botState(b).indexOf("active") === 0; });
      var rows = [["Status", st], ["Open positions", String(openN)], ["P&L", rel.length ? usd(pnl) + " (" + rel.map(function (b) { return b.name; }).join(", ") + ")" : "n/a"], ["Last signal", r.title + (r.at ? " (" + r.at + ")" : "")]];
      rel.forEach(function (b) { rows.push([b.name, b.doing || "n/a"]); });
      (r.rows || []).forEach(function (x) { rows.push(x); });
      rows.push(["Feed", updateLabel()]);
      markers.push({ id: "live-sig-" + s, tag: s, sym: s, kind: "sig", title: r.title, cat: r.cat || "Watch", color: r.cat === "Setup" ? GREEN : r.cat === "Risk Flag" ? RED : CYAN, ring: active ? 1 : 2, by: r.by, at: r.at || "", rows: rows, liveTip: s + " · " + (rel.length ? (active ? "active" : "idle") : "no bot") + " · " + openN + " open · " + r.title });
    });
    return markers;
  }

  function placeLabels(list) {
    var cx = 156, cy = 362, R = 92;
    var placed = [];
    list.forEach(function (m) {
      var a = m.ring === 0 ? 0.24 : m.ring === 1 ? 0.56 : 0.86;
      var bx = cx + Math.cos(m.angle) * R * a, by = cy + Math.sin(m.angle) * R * a;
      var w = String(m.tag).length * 5.2 + 4;
      var cands = [];
      [-11, 11, -21, 21, -31, 31].forEach(function (dy) { [0, -10, 10, -20, 20].forEach(function (dx) { cands.push([dx, dy]); }); });
      var best = null;
      for (var i = 0; i < cands.length && !best; i++) {
        var lx = bx + cands[i][0] - w / 2, ly = by + cands[i][1];
        lx = Math.max(cx - R - 22, Math.min(cx + R + 22 - w, lx));
        var rect = { x1: lx - 2, y1: ly - 5, x2: lx + w + 2, y2: ly + 5 };
        var hit = placed.some(function (p) { return !(rect.x2 < p.x1 || rect.x1 > p.x2 || rect.y2 < p.y1 || rect.y1 > p.y2); });
        // avoid covering other blips
        if (!hit) hit = list.some(function (o) { if (o === m) return false; var oa = o.ring === 0 ? 0.24 : o.ring === 1 ? 0.56 : 0.86; var ox = cx + Math.cos(o.angle) * R * oa, oy = cy + Math.sin(o.angle) * R * oa; return ox > rect.x1 - 4 && ox < rect.x2 + 4 && oy > rect.y1 - 4 && oy < rect.y2 + 4; });
        if (!hit) best = { lx: lx, ly: ly, rect: rect };
      }
      if (!best) { var lx2 = Math.max(cx - R - 22, Math.min(cx + R + 22 - w, bx - w / 2)); best = { lx: lx2, ly: by + 11, rect: { x1: lx2 - 2, y1: by + 6, x2: lx2 + w + 2, y2: by + 16 } }; }
      m._lx = best.lx; m._ly = best.ly; placed.push(best.rect);
    });
  }

  function spread(list) {
    // Evenly space markers on each ring, starting offset per ring, from telemetry ordering.
    var rings = { 0: [], 1: [], 2: [] };
    list.forEach(function (m) { (rings[m.ring] || rings[2]).push(m); });
    [0, 1, 2].forEach(function (r) {
      var arr = rings[r], n = arr.length;
      arr.forEach(function (m, i) { m.angle = -Math.PI / 2 + r * 0.7 + (i * 2 * Math.PI) / Math.max(1, n) + (n === 1 ? 0 : 0); });
    });
    placeLabels(list);
  }

  function apply() {
    var S0 = window.__bullpenRadar;
    if (!feed || !S0 || !Array.isArray(S0)) return;
    var markers = buildMarkers();
    if (!markers.length) return;
    spread(markers);
    S0.length = 0;
    markers.forEach(function (m) { S0.push(m); });
    window.__bullpenRadarRows = markers[0].rows;
    var tick = num(feed.desk_tick) || 0;
    window.__radarSweepAngle = ((tick % 60) / 60) * Math.PI * 2 - Math.PI / 2;
    window.__radarLiveStatus = priceLabel() + " · " + deskLabel();
    syncDom(markers);
  }

  function blipModel(m) {
    var sym = m.sym || m.tag;
    if (m.kind !== "pos" && m.kind !== "sig") return { key: "risk|" + m.tag, html: null, tag: m.tag };
    var live = num(livePx[sym]);
    var lines = [sym];
    var sub = "";
    var tone = "";
    if (live === null) {
      lines.push("price n/a");
    } else {
      lines.push(pxText(live));
    }
    if (m.kind === "pos") {
      var pnl = 0, ok = false;
      (m.pos || []).forEach(function (o) {
        var v = livePosPnl(o, live);
        if (v !== null) { pnl += v; ok = true; }
      });
      sub = ok ? "P&L " + pnlShort(pnl) : "P&L n/a";
      tone = ok ? (pnl < 0 ? "down" : pnl > 0 ? "up" : "") : "";
    } else {
      var op = num(liveOpen[sym]);
      if (live !== null && op) {
        var ch = (live - op) / op * 100;
        sub = "24h " + pctText(ch);
        tone = ch < 0 ? "down" : ch > 0 ? "up" : "";
      } else sub = "24h n/a";
    }
    var html = '<span class="fr-sym">' + sym + '</span><span class="fr-px">' + lines[1] + '</span><span class="fr-sub' + (tone ? " " + tone : "") + '">' + sub + '</span>';
    return { key: html, html: html, tag: sym };
  }
  function paintBlip(el, m) {
    var model = blipModel(m);
    if (model.html === null) {
      if (el.textContent !== model.tag) el.textContent = model.tag;
      return;
    }
    if (el.innerHTML !== model.html) el.innerHTML = model.html;
  }

  function clampPct(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function syncDom(markers) {
    var blips = document.querySelectorAll(".td-radar-blip");
    if (blips.length) {
      var scope = blips[0].parentElement;
      var rects = [];
      var W = scope.clientWidth || 186, H = scope.clientHeight || 186;
      var rings = [22, 34, 44];
      blips.forEach(function (el, i) {
        var m = markers[i];
        if (!m) { el.style.display = "none"; return; }
        el.style.display = "";
        paintBlip(el, m);
        el.style.color = m.color;
        el.title = m.liveTip || m.title;
        el.setAttribute("data-live-id", m.id);
        var c = rings[m.ring] != null ? rings[m.ring] : 44;
        var x = 50 + Math.cos(m.angle) * c, y = 50 + Math.sin(m.angle) * c;
        var bw = el.offsetWidth || 30, bh = el.offsetHeight || 16;
        var pxX = (x / 100) * W, pxY = (y / 100) * H;
        // push overlapping labels apart vertically
        for (var k = 0; k < 12; k++) {
          var r = { x1: pxX - bw / 2, y1: pxY - bh / 2, x2: pxX + bw / 2, y2: pxY + bh / 2 };
          var hit = rects.filter(function (p) { return !(r.x2 + 2 < p.x1 || r.x1 - 2 > p.x2 || r.y2 + 2 < p.y1 || r.y1 - 2 > p.y2); })[0];
          if (!hit) break;
          pxY = pxY <= hit.y1 + (hit.y2 - hit.y1) / 2 ? hit.y1 - bh / 2 - 3 : hit.y2 + bh / 2 + 3;
        }
        pxX = clampPct(pxX, bw / 2 + 2, W - bw / 2 - 2);
        pxY = clampPct(pxY, bh / 2 + 2, H - bh / 2 - 2);
        rects.push({ x1: pxX - bw / 2, y1: pxY - bh / 2, x2: pxX + bw / 2, y2: pxY + bh / 2 });
        el.style.left = ((pxX / W) * 100).toFixed(2) + "%";
        el.style.top = ((pxY / H) * 100).toFixed(2) + "%";
      });
      // status line under scope
      var stage = scope.parentElement;
      if (stage) {
        var line = stage.parentElement && stage.parentElement.querySelector(".td-radar-live-status");
        if (!line && stage.parentElement) {
          line = document.createElement("div");
          line.className = "td-radar-live-status";
          line.style.cssText = "font:700 11px 'JetBrains Mono',monospace;margin-top:6px;letter-spacing:.4px;";
          stage.parentElement.insertBefore(line, stage.nextSibling);
        }
        if (line) {
          var txt = "Floor Radar · " + markers.length + " markers · " + priceLabel() + " · " + deskLabel();
          if (line.textContent !== txt) line.textContent = txt;
          line.style.color = (!priceFresh() || isStale()) ? AMBER : GREEN;
        }
      }
    }
  }

  var RAW_FEED = "https://gist.githubusercontent.com/jschnepple-hash/4f9dc9ac03d3859eef9281fc57c7abb7/raw/live-desk-state.json";
  function acceptFeed(j) {
    if (!j || typeof j !== "object") return false;
    var t = Date.parse(j.updated_at_iso || "");
    var cur = feed ? Date.parse(feed.updated_at_iso || "") : NaN;
    if (feed && isFinite(t) && isFinite(cur) && t < cur) return true;
    feed = j; fetchedAt = Date.now(); fetchFailed = false; apply(); return true;
  }
  function pullApi() {
    fetch(FEED + "?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (g) {
      var f = g && g.files && g.files["live-desk-state.json"];
      if (!f) { fetchFailed = true; return; }
      if (f.content && !f.truncated) { acceptFeed(JSON.parse(f.content)); return; }
      return fetch(f.raw_url, { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) { acceptFeed(j); });
    }).catch(function () { fetchFailed = true; });
  }
  function pull() {
    // Raw gist file does not use the 60/hour api.github.com limit that left the radar on its default labels.
    fetch(RAW_FEED + "?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!acceptFeed(j)) pullApi();
    }).catch(function () { pullApi(); });
  }

  // Canvas caption: show last update + stale state instead of static caption.
  try {
    var proto = CanvasRenderingContext2D.prototype;
    var origFill = proto.fillText;
    proto.fillText = function (text) {
      if (typeof text === "string" && window.__radarLiveStatus) {
        if (/^FLOOR RADAR · \d+ REAL SIGNALS$/.test(text)) { arguments[0] = "FLOOR RADAR · LIVE BOT TELEMETRY"; }
        else if (text === "TAP RADAR OR A BLIP") { arguments[0] = window.__radarLiveStatus; }
      }
      return origFill.apply(this, arguments);
    };
  } catch (e) {}

  var css = document.createElement("style");
  css.id = "floor-radar-live-css";
  css.textContent = [
    "#lb-radar-slot .td-radar-blip{display:flex !important;flex-direction:column;align-items:center;justify-content:center;white-space:nowrap;max-width:none !important;overflow:visible !important;border-radius:8px !important;line-height:1.05 !important;padding:2px 4px !important;font-variant-numeric:tabular-nums;}",
    "#lb-radar-slot .td-radar-blip .fr-sym{font-size:11px;font-weight:800;letter-spacing:.3px;}",
    "#lb-radar-slot .td-radar-blip .fr-px{font-size:10px;font-weight:700;color:#eafff1;}",
    "#lb-radar-slot .td-radar-blip .fr-sub{font-size:9px;font-weight:800;}",
    "#lb-radar-slot .td-radar-blip .fr-sub.up{color:#39ff88;}",
    "#lb-radar-slot .td-radar-blip .fr-sub.down{color:#ff6b8a;}",
    "#lb-radar-slot .td-radar-live-status{font-size:10px !important;line-height:1.3;white-space:normal;}",
    "@media (max-width:639px){#lb-radar-row{--lb-radar-size:min(92vw, 360px) !important;} #lb-radar-slot{width:min(92vw, 360px) !important;min-width:min(92vw, 360px) !important;height:auto !important;min-height:min(92vw, 360px) !important;} #lb-radar-slot > .td-panel{height:auto !important;min-height:min(92vw, 360px) !important;} #lb-radar-slot .td-radar-scope{height:min(92vw, 360px) !important;min-height:min(92vw, 360px) !important;}}",
    "@media (min-width:640px){#lb-radar-row{--lb-radar-size:320px !important;} #lb-radar-slot{width:320px !important;min-width:320px !important;height:auto !important;} #lb-radar-slot > .td-panel{height:auto !important;} #lb-radar-slot .td-radar-scope{height:320px !important;min-height:320px !important;}}",
    ".td-bullwolf-header img{min-height:0 !important;object-fit:contain !important;height:auto !important;} html,body{overflow-x:hidden;max-width:100%;}"
  ].join("\n");
  document.head.appendChild(css);

  function keepLeft() {
    if (window.scrollX > 0 && !window.__userScrolledX) window.scrollTo(0, window.scrollY);
  }
  window.addEventListener("scroll", function () { if (window.scrollX > 0) keepLeft(); }, { passive: true });

  function notePrice(sym, price, open) {
    if (price > 0) livePx[sym] = price;
    if (open > 0) liveOpen[sym] = open;
    liveAt = Date.now();
  }
  function pullPrices() {
    var ids = PX_COINS.map(coinbaseId);
    var jobs = ids.map(function (id, i) {
      return fetch("https://api.exchange.coinbase.com/products/" + id + "/stats", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        if (!j) return;
        var last = parseFloat(j.last), open = parseFloat(j.open);
        if (last > 0) notePrice(PX_COINS[i], pxWsOk ? null : last, open);
        else if (open > 0) liveOpen[PX_COINS[i]] = open;
      }).catch(function () {});
    });
    return Promise.all(jobs).then(function () {
      if (!pxWsOk) liveSrc = "Coinbase";
      try { apply(); } catch (e) {}
    });
  }
  function connectPx() {
    try {
      var ws = new WebSocket("wss://ws-feed.exchange.coinbase.com");
      ws.onopen = function () {
        ws.send(JSON.stringify({ type: "subscribe", product_ids: PX_COINS.map(coinbaseId), channels: ["ticker"] }));
      };
      ws.onmessage = function (ev) {
        try {
          var m = JSON.parse(ev.data);
          if (m.type !== "ticker" || !m.price) return;
          var sym = String(m.product_id || "").split("-")[0];
          var price = parseFloat(m.price), open = parseFloat(m.open_24h);
          if (!(price > 0)) return;
          pxWsOk = true;
          liveSrc = "Coinbase";
          notePrice(sym, price, open > 0 ? open : null);
        } catch (e) {}
      };
      ws.onclose = function () { pxWsOk = false; setTimeout(connectPx, 5000); };
      ws.onerror = function () { try { ws.close(); } catch (e) {} };
    } catch (e) { setTimeout(connectPx, 10000); }
  }

  pull();
  setInterval(pull, 60000);
  pullPrices();
  setInterval(pullPrices, 60000);
  connectPx();
  setInterval(function () { try { apply(); keepLeft(); } catch (e) {} }, 1000);
})();


/* Compact paper trade journal and stop-protection summary. Paper only. */
;(function () {
  if (window.__bspJournalSummary) return;
  window.__bspJournalSummary = true;
  var summary = null;
  function money(n) {
    var v = Number(n);
    if (!isFinite(v)) return 'n/a';
    return (v < 0 ? '-$' : '+$') + Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function px(n) {
    var v = Number(n);
    if (!isFinite(v)) return 'n/a';
    return '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function render() {
    var anchor = document.querySelector('[data-drop="trades"]');
    if (!anchor || !summary) return;
    var box = document.getElementById('bsp-journal-summary');
    if (!box) {
      box = document.createElement('div');
      box.id = 'bsp-journal-summary';
      box.setAttribute('data-bsp', 'journal-stop-summary');
      box.style.cssText = 'margin:12px 0;padding:10px 12px;border:1px solid rgba(57,255,136,0.45);border-radius:9px;background:#071109;color:#eafff1;font-size:12px;line-height:1.45;';
      anchor.insertAdjacentElement('beforebegin', box);
    }
    var opens = summary.open_positions || [];
    var lines = opens.map(function (o) {
      return (o.pair || '') + ' ' + (o.side || '') + ' · stop ' + px(o.stop_price) + (o.stop_pct != null ? ' (' + Number(o.stop_pct).toFixed(1) + '%)' : '');
    });
    var kc = summary.kill_controls || {};
    var html = '<div style="font-weight:800;color:#39ff88;letter-spacing:.03em">PAPER TRADE JOURNAL · STOP PROTECTION</div>' +
      '<div>' + summary.closed_trades + ' closed trades + ' + summary.partial_closes + ' partial closes = ' + summary.journal_rows + ' journal entries · ' + summary.wins + ' wins and ' + summary.losses + ' losses across those entries · net ' + money(summary.net_pnl_closed_usd) + '</div>' +
      '<div>Open in journal ' + summary.open_count + ' · missing stops ' + summary.missing_stop_count + ' · stops moved further away ' + summary.stops_moved_further_away + ' · halt ' + (kc.halted ? 'on' : 'off') + '</div>' +
      (lines.length ? '<div>' + lines.join('<br>') + '</div>' : '') +
      '<div style="color:#8b95c9">Journal updated ' + (summary.generated_at_pt || '') + ' · paper only. Stops are not moved further away.</div>';
    if (box.getAttribute('data-sig') !== html) {
      box.innerHTML = html;
      box.setAttribute('data-sig', html);
    }
  }
  function useSummary(j) {
    if (!j) return false;
    summary = j;
    render();
    return true;
  }
  function pullLocal() {
    return fetch('./assets/paper-trade-journal-summary.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { useSummary(j); }).catch(function () {});
  }
  function pull() {
    fetch('https://api.github.com/gists/4f9dc9ac03d3859eef9281fc57c7abb7?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (g) {
      var f = g && g.files && g.files['live-desk-state.json'];
      if (!f) return pullLocal();
      var ready = (f.content && !f.truncated) ? Promise.resolve(JSON.parse(f.content)) : fetch(f.raw_url, { cache: 'no-store' }).then(function (r) { return r.json(); });
      return ready.then(function (feed) {
        var live = feed && feed.bullpen && feed.bullpen.journal_summary;
        if (!useSummary(live)) return pullLocal();
      });
    }).catch(function () { return pullLocal(); });
  }
  pull();
  setInterval(pull, 60000);
  setInterval(render, 1000);
})();
