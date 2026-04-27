(function(){"use strict";try{if(typeof document<"u"){var o=document.createElement("style");o.appendChild(document.createTextNode(`@import"https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100;0,300;0,400;0,500;0,700;0,900;1,100;1,300;1,400;1,500;1,700;1,900&display=swap";.link-tool{position:relative;font-family:Roboto,sans-serif}.link-tool__input{padding-left:38px;padding-right:132px;background-image:url("data:image/svg+xml,%3Csvg width='512' height='512' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M96.356 236.658c16.535-17.067 39.341-26.17 63.288-26.17 23.946 0 46.752 9.103 63.857 26.17l6.842 6.258 12.543-12.516-6.841-6.258c-17.105-17.066-26.228-39.822-26.228-64.284 0-23.894 9.123-46.08 26.228-63.147l70.129-70.542C322.708 9.67 345.514 0 369.46 0c24.517 0 46.753 9.102 63.857 26.169l52.455 52.907C502.877 96.142 512 118.329 512 142.79c0 23.893-9.123 46.649-26.227 63.716l-70.13 69.973c-17.674 16.498-39.91 26.169-63.857 26.169-23.946 0-46.182-9.102-63.857-26.169l-5.702-6.827-13.113 12.516 6.271 6.827c16.535 16.497 26.227 39.822 26.227 63.715s-9.692 46.649-26.227 63.147l-68.989 69.973C188.722 502.33 166.486 512 142.54 512c-23.947 0-46.183-9.102-63.857-26.169l-52.455-52.338C9.123 415.858 0 393.671 0 369.21c0-23.893 9.123-46.08 26.227-63.147l70.13-69.404Zm232.054 0c12.543 12.515 35.35 12.515 48.463 0l68.989-69.974c6.842-6.826 10.263-14.79 10.263-23.893 0-9.102-3.421-17.635-10.263-23.893L392.837 65.99c-5.701-6.258-14.824-9.671-23.946-9.671-9.123 0-17.675 3.413-23.947 9.671l-70.129 69.973c-6.272 6.827-9.692 14.792-9.692 23.894 0 9.102 3.42 17.635 9.692 24.462l6.842 6.258 32.499-32.427c10.263-10.809 28.508-10.809 39.91 0 10.834 10.809 10.834 28.445 0 39.822L321.569 230.4l6.842 6.258ZM55.875 369.208c0 9.672 3.421 18.205 9.693 24.463l52.454 52.907c12.544 12.515 34.78 12.515 47.893 0l70.13-70.542c6.271-6.258 10.262-14.792 10.262-23.894 0-9.102-3.99-17.635-10.262-23.893l-6.272-6.827s-31.359 31.29-33.07 32.427c-10.832 10.809-28.507 10.809-39.34 0-11.403-10.809-11.403-28.445 0-39.822.57-1.707 32.499-32.427 32.499-32.427l-6.842-6.258c-5.702-6.826-14.824-10.24-23.946-10.24-9.123 0-17.675 3.982-23.947 10.24l-70.13 69.405c-5.7 7.395-9.122 15.36-9.122 24.462Z' fill='%235C6B7A' fill-rule='nonzero'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:10px 11px;background-size:16px 16px;white-space:normal;font-family:Roboto,sans-serif;font-size:14px;color:#2d3640;line-height:1.3;min-height:40px;border:1px solid #d3dce6;transition:all .2s ease-out;box-shadow:none}.link-tool__input:hover,.link-tool__input:focus-within{border-color:#0080ff}.link-tool__input-holder{position:relative;z-index:0}.link-tool__input-holder--error .link-tool__input{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Cpath d='M96.356 236.658c16.535-17.067 39.341-26.17 63.288-26.17 23.946 0 46.752 9.103 63.857 26.17l6.842 6.258 12.543-12.516-6.841-6.258c-17.105-17.066-26.228-39.822-26.228-64.284 0-23.894 9.123-46.08 26.228-63.147l70.129-70.542C322.708 9.67 345.514 0 369.46 0c24.517 0 46.753 9.102 63.857 26.169l52.455 52.907C502.877 96.142 512 118.329 512 142.79c0 23.893-9.123 46.649-26.227 63.716l-70.13 69.973c-17.674 16.498-39.91 26.169-63.857 26.169-23.946 0-46.182-9.102-63.857-26.169l-5.702-6.827-13.113 12.516 6.271 6.827c16.535 16.497 26.227 39.822 26.227 63.715s-9.692 46.649-26.227 63.147l-68.989 69.973C188.722 502.33 166.486 512 142.54 512c-23.947 0-46.183-9.102-63.857-26.169l-52.455-52.338C9.123 415.858 0 393.671 0 369.21c0-23.893 9.123-46.08 26.227-63.147l70.13-69.404Zm232.054 0c12.543 12.515 35.35 12.515 48.463 0l68.989-69.974c6.842-6.826 10.263-14.79 10.263-23.893 0-9.102-3.421-17.635-10.263-23.893L392.837 65.99c-5.701-6.258-14.824-9.671-23.946-9.671-9.123 0-17.675 3.413-23.947 9.671l-70.129 69.973c-6.272 6.827-9.692 14.792-9.692 23.894 0 9.102 3.42 17.635 9.692 24.462l6.842 6.258 32.499-32.427c10.263-10.809 28.508-10.809 39.91 0 10.834 10.809 10.834 28.445 0 39.822L321.569 230.4l6.842 6.258ZM55.875 369.208c0 9.672 3.421 18.205 9.693 24.463l52.454 52.907c12.544 12.515 34.78 12.515 47.893 0l70.13-70.542c6.271-6.258 10.262-14.792 10.262-23.894 0-9.102-3.99-17.635-10.262-23.893l-6.272-6.827s-31.359 31.29-33.07 32.427c-10.832 10.809-28.507 10.809-39.34 0-11.403-10.809-11.403-28.445 0-39.822.57-1.707 32.499-32.427 32.499-32.427l-6.842-6.258c-5.702-6.826-14.824-10.24-23.946-10.24-9.123 0-17.675 3.982-23.947 10.24l-70.13 69.405c-5.7 7.395-9.122 15.36-9.122 24.462Z' fill='%23E09393' fill-rule='nonzero'/%3E%3C/svg%3E");background-color:#fff3f6;border-color:#f3e0e0;color:#a95a5a;box-shadow:inset 0 1px 3px #923e3e0d}.link-tool__input[contentEditable=true][data-placeholder]:before{position:absolute!important;content:attr(data-placeholder);color:#5c6b7a;font-weight:400;font-size:14px;line-height:1.3;opacity:0}.link-tool__input[contentEditable=true][data-placeholder]:empty:before{opacity:1}.link-tool__input[contentEditable=true][data-placeholder]:empty:focus:before{opacity:0}.link-tool__editControls{width:100%}.link-tool__button{-webkit-appearance:none;-moz-appearance:none;position:absolute;top:4px;right:4px;height:32px;padding:8px 10px 8px 8px;background-color:#0080ff;border:1px solid #0073e6;color:#fff;font-size:14px;line-height:1.3;border-radius:3px;cursor:pointer;display:inline-flex;justify-content:center;align-items:center;font-family:Roboto,sans-serif;transition:background-color .2s ease-out,border-color .2s ease-out,color .2s ease-out}.link-tool__button:hover{background-color:#0073e6;border:1px solid #0066cd}.link-tool__button:before{content:"";display:block;width:16px;height:16px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 640'%3E%3Cpath fill='%23FFF' fill-rule='evenodd' d='M356 64v219.999L576 284v72H356v220h-72V356H64v-72h220V64h72Z'/%3E%3C/svg%3E");background-size:16px 16px;background-repeat:no-repeat;background-position:center;margin-right:6px}.link-tool__openInNewTabHolder{width:100%;margin-top:6px;margin-bottom:8px}.link-tool__openInNewTabLabel{display:inline-flex;align-items:center;gap:8px;font-size:14px;line-height:1.3;color:#2d3640;cursor:pointer}.link-tool__openInNewTabInput{-webkit-appearance:none;-moz-appearance:none;appearance:none;width:16px;height:16px;margin:0;border:1px solid #d3dce6;border-radius:3px;background-color:#fff;display:inline-grid;place-content:center;transition:border-color .2s ease-out,background-color .2s ease-out,box-shadow .2s ease-out;cursor:pointer}.link-tool__openInNewTabInput:before{content:"";width:10px;height:10px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' fill='%23ffffff' viewBox='0 0 256 256'%3E%3Cpath d='M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z'%3E%3C/path%3E%3C/svg%3E");background-repeat:no-repeat;background-position:center;background-size:contain;opacity:0}.link-tool__openInNewTabInput:hover{border-color:#0080ff}.link-tool__openInNewTabInput:checked{border-color:#0080ff;background-color:#0080ff}.link-tool__openInNewTabInput:checked:before{opacity:1}.link-tool__progress{position:absolute;box-shadow:inset 0 1px 3px #66556b0a;height:100%;width:100%;background-color:#e5f2ff;z-index:-1;transform:scaleX(0);transform-origin:left top}.link-tool__progress--loading{transition:transform .5s ease-in;transform:scaleX(.85)}.link-tool__progress--loaded{transform:scaleX(1)}.link-tool__content{color:initial!important;text-decoration:none!important;border:1px solid #d3dce6;border-radius:6px;padding:24px 24px 24px 32px;margin:0 0 1em;width:100%;background:#ffffff;display:flex;justify-content:space-between}.link-tool__content:after{content:"";clear:both;display:table}.link-tool__content--rendered{will-change:filter;animation:link-in .45s 1 cubic-bezier(.215,.61,.355,1)}.link-tool__details{margin-right:48px}.link-tool__title{font-size:16px;font-weight:500;line-height:1.3;color:#2d3640;margin-bottom:12px}.link-tool__description{font-size:14px;line-height:1.5;color:#2d3640;margin-bottom:24px}.link-tool__anchor{font-size:14px;line-height:1.1;color:#5c6b7a;margin:0}.link-tool__image{background-color:#ebf0f5;background-position:center center;background-repeat:no-repeat;background-size:cover;margin-left:auto;width:100%;height:64px;max-width:64px;border-radius:4px}.link-tool--loading .link-tool__button,.link-tool--loaded .link-tool__button,#editorjs .ce-toolbar .ce-settings .ce-popover-item.ce-popover-item--active[data-item-name=edit-url]{display:none}@keyframes link-in{0%{filter:blur(5px)}to{filter:none}}.codex-editor--narrow .link-tool__image{display:none}`)),document.head.appendChild(o)}}catch(e){console.error("vite-plugin-css-injected-by-js",e)}})();
var I = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function P(k) {
  return k && k.__esModule && Object.prototype.hasOwnProperty.call(k, "default") ? k.default : k;
}
(function(k) {
  var g = function() {
    try {
      return !!Symbol.iterator;
    } catch {
      return !1;
    }
  }, u = g(), v = function(n) {
    var o = {
      next: function() {
        var t = n.shift();
        return { done: t === void 0, value: t };
      }
    };
    return u && (o[Symbol.iterator] = function() {
      return o;
    }), o;
  }, c = function(n) {
    return encodeURIComponent(n).replace(/%20/g, "+");
  }, i = function(n) {
    return decodeURIComponent(String(n).replace(/\+/g, " "));
  }, s = function() {
    var n = function(t) {
      Object.defineProperty(this, "_entries", { writable: !0, value: {} });
      var a = typeof t;
      if (a !== "undefined")
        if (a === "string")
          t !== "" && this._fromString(t);
        else if (t instanceof n) {
          var f = this;
          t.forEach(function(l, h) {
            f.append(h, l);
          });
        } else if (t !== null && a === "object")
          if (Object.prototype.toString.call(t) === "[object Array]")
            for (var e = 0; e < t.length; e++) {
              var y = t[e];
              if (Object.prototype.toString.call(y) === "[object Array]" || y.length !== 2)
                this.append(y[0], y[1]);
              else
                throw new TypeError("Expected [string, any] as entry at index " + e + " of URLSearchParams's input");
            }
          else
            for (var r in t)
              t.hasOwnProperty(r) && this.append(r, t[r]);
        else
          throw new TypeError("Unsupported input's type for URLSearchParams");
    }, o = n.prototype;
    o.append = function(t, a) {
      t in this._entries ? this._entries[t].push(String(a)) : this._entries[t] = [String(a)];
    }, o.delete = function(t) {
      delete this._entries[t];
    }, o.get = function(t) {
      return t in this._entries ? this._entries[t][0] : null;
    }, o.getAll = function(t) {
      return t in this._entries ? this._entries[t].slice(0) : [];
    }, o.has = function(t) {
      return t in this._entries;
    }, o.set = function(t, a) {
      this._entries[t] = [String(a)];
    }, o.forEach = function(t, a) {
      var f;
      for (var e in this._entries)
        if (this._entries.hasOwnProperty(e)) {
          f = this._entries[e];
          for (var y = 0; y < f.length; y++)
            t.call(a, f[y], e, this);
        }
    }, o.keys = function() {
      var t = [];
      return this.forEach(function(a, f) {
        t.push(f);
      }), v(t);
    }, o.values = function() {
      var t = [];
      return this.forEach(function(a) {
        t.push(a);
      }), v(t);
    }, o.entries = function() {
      var t = [];
      return this.forEach(function(a, f) {
        t.push([f, a]);
      }), v(t);
    }, u && (o[Symbol.iterator] = o.entries), o.toString = function() {
      var t = [];
      return this.forEach(function(a, f) {
        t.push(c(f) + "=" + c(a));
      }), t.join("&");
    }, k.URLSearchParams = n;
  }, p = function() {
    try {
      var n = k.URLSearchParams;
      return new n("?a=1").toString() === "a=1" && typeof n.prototype.set == "function";
    } catch {
      return !1;
    }
  };
  p() || s();
  var d = k.URLSearchParams.prototype;
  typeof d.sort != "function" && (d.sort = function() {
    var n = this, o = [];
    this.forEach(function(a, f) {
      o.push([f, a]), n._entries || n.delete(f);
    }), o.sort(function(a, f) {
      return a[0] < f[0] ? -1 : a[0] > f[0] ? 1 : 0;
    }), n._entries && (n._entries = {});
    for (var t = 0; t < o.length; t++)
      this.append(o[t][0], o[t][1]);
  }), typeof d._fromString != "function" && Object.defineProperty(d, "_fromString", {
    enumerable: !1,
    configurable: !1,
    writable: !1,
    value: function(n) {
      if (this._entries)
        this._entries = {};
      else {
        var o = [];
        this.forEach(function(e, y) {
          o.push(y);
        });
        for (var t = 0; t < o.length; t++)
          this.delete(o[t]);
      }
      n = n.replace(/^\?/, "");
      for (var a = n.split("&"), f, t = 0; t < a.length; t++)
        f = a[t].split("="), this.append(
          i(f[0]),
          f.length > 1 ? i(f[1]) : ""
        );
    }
  });
})(
  typeof I < "u" ? I : typeof window < "u" ? window : typeof self < "u" ? self : I
);
(function(k) {
  var g = function() {
    try {
      var c = new k.URL("b", "http://a");
      return c.pathname = "c d", c.href === "http://a/c%20d" && c.searchParams;
    } catch {
      return !1;
    }
  }, u = function() {
    var c = k.URL, i = function(d, n) {
      typeof d != "string" && (d = String(d));
      var o = document, t;
      if (n && (k.location === void 0 || n !== k.location.href)) {
        o = document.implementation.createHTMLDocument(""), t = o.createElement("base"), t.href = n, o.head.appendChild(t);
        try {
          if (t.href.indexOf(n) !== 0)
            throw new Error(t.href);
        } catch (m) {
          throw new Error("URL unable to set base " + n + " due to " + m);
        }
      }
      var a = o.createElement("a");
      a.href = d, t && (o.body.appendChild(a), a.href = a.href);
      var f = o.createElement("input");
      if (f.type = "url", f.value = d, a.protocol === ":" || !/:/.test(a.href) || !f.checkValidity() && !n)
        throw new TypeError("Invalid URL");
      Object.defineProperty(this, "_anchorElement", {
        value: a
      });
      var e = new k.URLSearchParams(this.search), y = !0, r = !0, l = this;
      ["append", "delete", "set"].forEach(function(m) {
        var b = e[m];
        e[m] = function() {
          b.apply(e, arguments), y && (r = !1, l.search = e.toString(), r = !0);
        };
      }), Object.defineProperty(this, "searchParams", {
        value: e,
        enumerable: !0
      });
      var h = void 0;
      Object.defineProperty(this, "_updateSearchParams", {
        enumerable: !1,
        configurable: !1,
        writable: !1,
        value: function() {
          this.search !== h && (h = this.search, r && (y = !1, this.searchParams._fromString(this.search), y = !0));
        }
      });
    }, s = i.prototype, p = function(d) {
      Object.defineProperty(s, d, {
        get: function() {
          return this._anchorElement[d];
        },
        set: function(n) {
          this._anchorElement[d] = n;
        },
        enumerable: !0
      });
    };
    ["hash", "host", "hostname", "port", "protocol"].forEach(function(d) {
      p(d);
    }), Object.defineProperty(s, "search", {
      get: function() {
        return this._anchorElement.search;
      },
      set: function(d) {
        this._anchorElement.search = d, this._updateSearchParams();
      },
      enumerable: !0
    }), Object.defineProperties(s, {
      toString: {
        get: function() {
          var d = this;
          return function() {
            return d.href;
          };
        }
      },
      href: {
        get: function() {
          return this._anchorElement.href.replace(/\?$/, "");
        },
        set: function(d) {
          this._anchorElement.href = d, this._updateSearchParams();
        },
        enumerable: !0
      },
      pathname: {
        get: function() {
          return this._anchorElement.pathname.replace(/(^\/?)/, "/");
        },
        set: function(d) {
          this._anchorElement.pathname = d;
        },
        enumerable: !0
      },
      origin: {
        get: function() {
          var d = { "http:": 80, "https:": 443, "ftp:": 21 }[this._anchorElement.protocol], n = this._anchorElement.port != d && this._anchorElement.port !== "";
          return this._anchorElement.protocol + "//" + this._anchorElement.hostname + (n ? ":" + this._anchorElement.port : "");
        },
        enumerable: !0
      },
      password: {
        // TODO
        get: function() {
          return "";
        },
        set: function(d) {
        },
        enumerable: !0
      },
      username: {
        // TODO
        get: function() {
          return "";
        },
        set: function(d) {
        },
        enumerable: !0
      }
    }), i.createObjectURL = function(d) {
      return c.createObjectURL.apply(c, arguments);
    }, i.revokeObjectURL = function(d) {
      return c.revokeObjectURL.apply(c, arguments);
    }, k.URL = i;
  };
  if (g() || u(), k.location !== void 0 && !("origin" in k.location)) {
    var v = function() {
      return k.location.protocol + "//" + k.location.hostname + (k.location.port ? ":" + k.location.port : "");
    };
    try {
      Object.defineProperty(k.location, "origin", {
        get: v,
        enumerable: !0
      });
    } catch {
      setInterval(function() {
        k.location.origin = v();
      }, 100);
    }
  }
})(
  typeof I < "u" ? I : typeof window < "u" ? window : typeof self < "u" ? self : I
);
var O = { exports: {} };
(function(k, g) {
  (function(u, v) {
    k.exports = v();
  })(window, function() {
    return function(u) {
      var v = {};
      function c(i) {
        if (v[i])
          return v[i].exports;
        var s = v[i] = { i, l: !1, exports: {} };
        return u[i].call(s.exports, s, s.exports, c), s.l = !0, s.exports;
      }
      return c.m = u, c.c = v, c.d = function(i, s, p) {
        c.o(i, s) || Object.defineProperty(i, s, { enumerable: !0, get: p });
      }, c.r = function(i) {
        typeof Symbol < "u" && Symbol.toStringTag && Object.defineProperty(i, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(i, "__esModule", { value: !0 });
      }, c.t = function(i, s) {
        if (1 & s && (i = c(i)), 8 & s || 4 & s && typeof i == "object" && i && i.__esModule)
          return i;
        var p = /* @__PURE__ */ Object.create(null);
        if (c.r(p), Object.defineProperty(p, "default", { enumerable: !0, value: i }), 2 & s && typeof i != "string")
          for (var d in i)
            c.d(p, d, (function(n) {
              return i[n];
            }).bind(null, d));
        return p;
      }, c.n = function(i) {
        var s = i && i.__esModule ? function() {
          return i.default;
        } : function() {
          return i;
        };
        return c.d(s, "a", s), s;
      }, c.o = function(i, s) {
        return Object.prototype.hasOwnProperty.call(i, s);
      }, c.p = "", c(c.s = 3);
    }([function(u, v) {
      var c;
      c = function() {
        return this;
      }();
      try {
        c = c || new Function("return this")();
      } catch {
        typeof window == "object" && (c = window);
      }
      u.exports = c;
    }, function(u, v, c) {
      (function(i) {
        var s = c(2), p = setTimeout;
        function d() {
        }
        function n(r) {
          if (!(this instanceof n))
            throw new TypeError("Promises must be constructed via new");
          if (typeof r != "function")
            throw new TypeError("not a function");
          this._state = 0, this._handled = !1, this._value = void 0, this._deferreds = [], y(r, this);
        }
        function o(r, l) {
          for (; r._state === 3; )
            r = r._value;
          r._state !== 0 ? (r._handled = !0, n._immediateFn(function() {
            var h = r._state === 1 ? l.onFulfilled : l.onRejected;
            if (h !== null) {
              var m;
              try {
                m = h(r._value);
              } catch (b) {
                return void a(l.promise, b);
              }
              t(l.promise, m);
            } else
              (r._state === 1 ? t : a)(l.promise, r._value);
          })) : r._deferreds.push(l);
        }
        function t(r, l) {
          try {
            if (l === r)
              throw new TypeError("A promise cannot be resolved with itself.");
            if (l && (typeof l == "object" || typeof l == "function")) {
              var h = l.then;
              if (l instanceof n)
                return r._state = 3, r._value = l, void f(r);
              if (typeof h == "function")
                return void y((m = h, b = l, function() {
                  m.apply(b, arguments);
                }), r);
            }
            r._state = 1, r._value = l, f(r);
          } catch (w) {
            a(r, w);
          }
          var m, b;
        }
        function a(r, l) {
          r._state = 2, r._value = l, f(r);
        }
        function f(r) {
          r._state === 2 && r._deferreds.length === 0 && n._immediateFn(function() {
            r._handled || n._unhandledRejectionFn(r._value);
          });
          for (var l = 0, h = r._deferreds.length; l < h; l++)
            o(r, r._deferreds[l]);
          r._deferreds = null;
        }
        function e(r, l, h) {
          this.onFulfilled = typeof r == "function" ? r : null, this.onRejected = typeof l == "function" ? l : null, this.promise = h;
        }
        function y(r, l) {
          var h = !1;
          try {
            r(function(m) {
              h || (h = !0, t(l, m));
            }, function(m) {
              h || (h = !0, a(l, m));
            });
          } catch (m) {
            if (h)
              return;
            h = !0, a(l, m);
          }
        }
        n.prototype.catch = function(r) {
          return this.then(null, r);
        }, n.prototype.then = function(r, l) {
          var h = new this.constructor(d);
          return o(this, new e(r, l, h)), h;
        }, n.prototype.finally = s.a, n.all = function(r) {
          return new n(function(l, h) {
            if (!r || r.length === void 0)
              throw new TypeError("Promise.all accepts an array");
            var m = Array.prototype.slice.call(r);
            if (m.length === 0)
              return l([]);
            var b = m.length;
            function w(_, E) {
              try {
                if (E && (typeof E == "object" || typeof E == "function")) {
                  var T = E.then;
                  if (typeof T == "function")
                    return void T.call(E, function(L) {
                      w(_, L);
                    }, h);
                }
                m[_] = E, --b == 0 && l(m);
              } catch (L) {
                h(L);
              }
            }
            for (var S = 0; S < m.length; S++)
              w(S, m[S]);
          });
        }, n.resolve = function(r) {
          return r && typeof r == "object" && r.constructor === n ? r : new n(function(l) {
            l(r);
          });
        }, n.reject = function(r) {
          return new n(function(l, h) {
            h(r);
          });
        }, n.race = function(r) {
          return new n(function(l, h) {
            for (var m = 0, b = r.length; m < b; m++)
              r[m].then(l, h);
          });
        }, n._immediateFn = typeof i == "function" && function(r) {
          i(r);
        } || function(r) {
          p(r, 0);
        }, n._unhandledRejectionFn = function(r) {
          typeof console < "u" && console && console.warn("Possible Unhandled Promise Rejection:", r);
        }, v.a = n;
      }).call(this, c(5).setImmediate);
    }, function(u, v, c) {
      v.a = function(i) {
        var s = this.constructor;
        return this.then(function(p) {
          return s.resolve(i()).then(function() {
            return p;
          });
        }, function(p) {
          return s.resolve(i()).then(function() {
            return s.reject(p);
          });
        });
      };
    }, function(u, v, c) {
      function i(e) {
        return (i = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(y) {
          return typeof y;
        } : function(y) {
          return y && typeof Symbol == "function" && y.constructor === Symbol && y !== Symbol.prototype ? "symbol" : typeof y;
        })(e);
      }
      c(4);
      var s, p, d, n, o, t, a = c(8), f = (p = function(e) {
        return new Promise(function(y, r) {
          e = n(e), e = o(e);
          var l = window.XMLHttpRequest ? new window.XMLHttpRequest() : new window.ActiveXObject("Microsoft.XMLHTTP");
          l.open(e.method, e.url), l.setRequestHeader("X-Requested-With", "XMLHttpRequest"), Object.keys(e.headers).forEach(function(m) {
            var b = e.headers[m];
            l.setRequestHeader(m, b);
          });
          var h = e.ratio;
          l.upload.addEventListener("progress", function(m) {
            var b = Math.round(m.loaded / m.total * 100), w = Math.ceil(b * h / 100);
            e.progress(w);
          }, !1), l.addEventListener("progress", function(m) {
            var b = Math.round(m.loaded / m.total * 100), w = Math.ceil(b * (100 - h) / 100) + h;
            e.progress(w);
          }, !1), l.onreadystatechange = function() {
            if (l.readyState === 4) {
              var m = l.response;
              try {
                m = JSON.parse(m);
              } catch {
              }
              var b = a.parseHeaders(l.getAllResponseHeaders()), w = { body: m, code: l.status, headers: b };
              l.status === 200 ? y(w) : r(w);
            }
          }, l.send(e.data);
        });
      }, d = function(e) {
        return e.method = "POST", p(e);
      }, n = function() {
        var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
        if (e.url && typeof e.url != "string")
          throw new Error("Url must be a string");
        if (e.url = e.url || "", e.method && typeof e.method != "string")
          throw new Error("`method` must be a string or null");
        if (e.method = e.method ? e.method.toUpperCase() : "GET", e.headers && i(e.headers) !== "object")
          throw new Error("`headers` must be an object or null");
        if (e.headers = e.headers || {}, e.type && (typeof e.type != "string" || !Object.values(s).includes(e.type)))
          throw new Error("`type` must be taken from module's «contentType» library");
        if (e.progress && typeof e.progress != "function")
          throw new Error("`progress` must be a function or null");
        if (e.progress = e.progress || function(y) {
        }, e.beforeSend = e.beforeSend || function(y) {
        }, e.ratio && typeof e.ratio != "number")
          throw new Error("`ratio` must be a number");
        if (e.ratio < 0 || e.ratio > 100)
          throw new Error("`ratio` must be in a 0-100 interval");
        if (e.ratio = e.ratio || 90, e.accept && typeof e.accept != "string")
          throw new Error("`accept` must be a string with a list of allowed mime-types");
        if (e.accept = e.accept || "*/*", e.multiple && typeof e.multiple != "boolean")
          throw new Error("`multiple` must be a true or false");
        if (e.multiple = e.multiple || !1, e.fieldName && typeof e.fieldName != "string")
          throw new Error("`fieldName` must be a string");
        return e.fieldName = e.fieldName || "files", e;
      }, o = function(e) {
        switch (e.method) {
          case "GET":
            var y = t(e.data, s.URLENCODED);
            delete e.data, e.url = /\?/.test(e.url) ? e.url + "&" + y : e.url + "?" + y;
            break;
          case "POST":
          case "PUT":
          case "DELETE":
          case "UPDATE":
            var r = function() {
              return (arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}).type || s.JSON;
            }(e);
            (a.isFormData(e.data) || a.isFormElement(e.data)) && (r = s.FORM), e.data = t(e.data, r), r !== f.contentType.FORM && (e.headers["content-type"] = r);
        }
        return e;
      }, t = function() {
        var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
        switch (arguments.length > 1 ? arguments[1] : void 0) {
          case s.URLENCODED:
            return a.urlEncode(e);
          case s.JSON:
            return a.jsonEncode(e);
          case s.FORM:
            return a.formEncode(e);
          default:
            return e;
        }
      }, { contentType: s = { URLENCODED: "application/x-www-form-urlencoded; charset=utf-8", FORM: "multipart/form-data", JSON: "application/json; charset=utf-8" }, request: p, get: function(e) {
        return e.method = "GET", p(e);
      }, post: d, transport: function(e) {
        return e = n(e), a.selectFiles(e).then(function(y) {
          for (var r = new FormData(), l = 0; l < y.length; l++)
            r.append(e.fieldName, y[l], y[l].name);
          return a.isObject(e.data) && Object.keys(e.data).forEach(function(h) {
            var m = e.data[h];
            r.append(h, m);
          }), e.beforeSend && e.beforeSend(y), e.data = r, d(e);
        });
      }, selectFiles: function(e) {
        return delete (e = n(e)).beforeSend, a.selectFiles(e);
      } });
      u.exports = f;
    }, function(u, v, c) {
      c.r(v);
      var i = c(1);
      window.Promise = window.Promise || i.a;
    }, function(u, v, c) {
      (function(i) {
        var s = i !== void 0 && i || typeof self < "u" && self || window, p = Function.prototype.apply;
        function d(n, o) {
          this._id = n, this._clearFn = o;
        }
        v.setTimeout = function() {
          return new d(p.call(setTimeout, s, arguments), clearTimeout);
        }, v.setInterval = function() {
          return new d(p.call(setInterval, s, arguments), clearInterval);
        }, v.clearTimeout = v.clearInterval = function(n) {
          n && n.close();
        }, d.prototype.unref = d.prototype.ref = function() {
        }, d.prototype.close = function() {
          this._clearFn.call(s, this._id);
        }, v.enroll = function(n, o) {
          clearTimeout(n._idleTimeoutId), n._idleTimeout = o;
        }, v.unenroll = function(n) {
          clearTimeout(n._idleTimeoutId), n._idleTimeout = -1;
        }, v._unrefActive = v.active = function(n) {
          clearTimeout(n._idleTimeoutId);
          var o = n._idleTimeout;
          o >= 0 && (n._idleTimeoutId = setTimeout(function() {
            n._onTimeout && n._onTimeout();
          }, o));
        }, c(6), v.setImmediate = typeof self < "u" && self.setImmediate || i !== void 0 && i.setImmediate || this && this.setImmediate, v.clearImmediate = typeof self < "u" && self.clearImmediate || i !== void 0 && i.clearImmediate || this && this.clearImmediate;
      }).call(this, c(0));
    }, function(u, v, c) {
      (function(i, s) {
        (function(p, d) {
          if (!p.setImmediate) {
            var n, o, t, a, f, e = 1, y = {}, r = !1, l = p.document, h = Object.getPrototypeOf && Object.getPrototypeOf(p);
            h = h && h.setTimeout ? h : p, {}.toString.call(p.process) === "[object process]" ? n = function(w) {
              s.nextTick(function() {
                b(w);
              });
            } : function() {
              if (p.postMessage && !p.importScripts) {
                var w = !0, S = p.onmessage;
                return p.onmessage = function() {
                  w = !1;
                }, p.postMessage("", "*"), p.onmessage = S, w;
              }
            }() ? (a = "setImmediate$" + Math.random() + "$", f = function(w) {
              w.source === p && typeof w.data == "string" && w.data.indexOf(a) === 0 && b(+w.data.slice(a.length));
            }, p.addEventListener ? p.addEventListener("message", f, !1) : p.attachEvent("onmessage", f), n = function(w) {
              p.postMessage(a + w, "*");
            }) : p.MessageChannel ? ((t = new MessageChannel()).port1.onmessage = function(w) {
              b(w.data);
            }, n = function(w) {
              t.port2.postMessage(w);
            }) : l && "onreadystatechange" in l.createElement("script") ? (o = l.documentElement, n = function(w) {
              var S = l.createElement("script");
              S.onreadystatechange = function() {
                b(w), S.onreadystatechange = null, o.removeChild(S), S = null;
              }, o.appendChild(S);
            }) : n = function(w) {
              setTimeout(b, 0, w);
            }, h.setImmediate = function(w) {
              typeof w != "function" && (w = new Function("" + w));
              for (var S = new Array(arguments.length - 1), _ = 0; _ < S.length; _++)
                S[_] = arguments[_ + 1];
              var E = { callback: w, args: S };
              return y[e] = E, n(e), e++;
            }, h.clearImmediate = m;
          }
          function m(w) {
            delete y[w];
          }
          function b(w) {
            if (r)
              setTimeout(b, 0, w);
            else {
              var S = y[w];
              if (S) {
                r = !0;
                try {
                  (function(_) {
                    var E = _.callback, T = _.args;
                    switch (T.length) {
                      case 0:
                        E();
                        break;
                      case 1:
                        E(T[0]);
                        break;
                      case 2:
                        E(T[0], T[1]);
                        break;
                      case 3:
                        E(T[0], T[1], T[2]);
                        break;
                      default:
                        E.apply(d, T);
                    }
                  })(S);
                } finally {
                  m(w), r = !1;
                }
              }
            }
          }
        })(typeof self > "u" ? i === void 0 ? this : i : self);
      }).call(this, c(0), c(7));
    }, function(u, v) {
      var c, i, s = u.exports = {};
      function p() {
        throw new Error("setTimeout has not been defined");
      }
      function d() {
        throw new Error("clearTimeout has not been defined");
      }
      function n(h) {
        if (c === setTimeout)
          return setTimeout(h, 0);
        if ((c === p || !c) && setTimeout)
          return c = setTimeout, setTimeout(h, 0);
        try {
          return c(h, 0);
        } catch {
          try {
            return c.call(null, h, 0);
          } catch {
            return c.call(this, h, 0);
          }
        }
      }
      (function() {
        try {
          c = typeof setTimeout == "function" ? setTimeout : p;
        } catch {
          c = p;
        }
        try {
          i = typeof clearTimeout == "function" ? clearTimeout : d;
        } catch {
          i = d;
        }
      })();
      var o, t = [], a = !1, f = -1;
      function e() {
        a && o && (a = !1, o.length ? t = o.concat(t) : f = -1, t.length && y());
      }
      function y() {
        if (!a) {
          var h = n(e);
          a = !0;
          for (var m = t.length; m; ) {
            for (o = t, t = []; ++f < m; )
              o && o[f].run();
            f = -1, m = t.length;
          }
          o = null, a = !1, function(b) {
            if (i === clearTimeout)
              return clearTimeout(b);
            if ((i === d || !i) && clearTimeout)
              return i = clearTimeout, clearTimeout(b);
            try {
              i(b);
            } catch {
              try {
                return i.call(null, b);
              } catch {
                return i.call(this, b);
              }
            }
          }(h);
        }
      }
      function r(h, m) {
        this.fun = h, this.array = m;
      }
      function l() {
      }
      s.nextTick = function(h) {
        var m = new Array(arguments.length - 1);
        if (arguments.length > 1)
          for (var b = 1; b < arguments.length; b++)
            m[b - 1] = arguments[b];
        t.push(new r(h, m)), t.length !== 1 || a || n(y);
      }, r.prototype.run = function() {
        this.fun.apply(null, this.array);
      }, s.title = "browser", s.browser = !0, s.env = {}, s.argv = [], s.version = "", s.versions = {}, s.on = l, s.addListener = l, s.once = l, s.off = l, s.removeListener = l, s.removeAllListeners = l, s.emit = l, s.prependListener = l, s.prependOnceListener = l, s.listeners = function(h) {
        return [];
      }, s.binding = function(h) {
        throw new Error("process.binding is not supported");
      }, s.cwd = function() {
        return "/";
      }, s.chdir = function(h) {
        throw new Error("process.chdir is not supported");
      }, s.umask = function() {
        return 0;
      };
    }, function(u, v, c) {
      function i(p, d) {
        for (var n = 0; n < d.length; n++) {
          var o = d[n];
          o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(p, o.key, o);
        }
      }
      var s = c(9);
      u.exports = function() {
        function p() {
          (function(t, a) {
            if (!(t instanceof a))
              throw new TypeError("Cannot call a class as a function");
          })(this, p);
        }
        var d, n, o;
        return d = p, o = [{ key: "urlEncode", value: function(t) {
          return s(t);
        } }, { key: "jsonEncode", value: function(t) {
          return JSON.stringify(t);
        } }, { key: "formEncode", value: function(t) {
          if (this.isFormData(t))
            return t;
          if (this.isFormElement(t))
            return new FormData(t);
          if (this.isObject(t)) {
            var a = new FormData();
            return Object.keys(t).forEach(function(f) {
              var e = t[f];
              a.append(f, e);
            }), a;
          }
          throw new Error("`data` must be an instance of Object, FormData or <FORM> HTMLElement");
        } }, { key: "isObject", value: function(t) {
          return Object.prototype.toString.call(t) === "[object Object]";
        } }, { key: "isFormData", value: function(t) {
          return t instanceof FormData;
        } }, { key: "isFormElement", value: function(t) {
          return t instanceof HTMLFormElement;
        } }, { key: "selectFiles", value: function() {
          var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          return new Promise(function(a, f) {
            var e = document.createElement("INPUT");
            e.type = "file", t.multiple && e.setAttribute("multiple", "multiple"), t.accept && e.setAttribute("accept", t.accept), e.style.display = "none", document.body.appendChild(e), e.addEventListener("change", function(y) {
              var r = y.target.files;
              a(r), document.body.removeChild(e);
            }, !1), e.click();
          });
        } }, { key: "parseHeaders", value: function(t) {
          var a = t.trim().split(/[\r\n]+/), f = {};
          return a.forEach(function(e) {
            var y = e.split(": "), r = y.shift(), l = y.join(": ");
            r && (f[r] = l);
          }), f;
        } }], (n = null) && i(d.prototype, n), o && i(d, o), p;
      }();
    }, function(u, v) {
      var c = function(s) {
        return encodeURIComponent(s).replace(/[!'()*]/g, escape).replace(/%20/g, "+");
      }, i = function(s, p, d, n) {
        return p = p || null, d = d || "&", n = n || null, s ? function(o) {
          for (var t = new Array(), a = 0; a < o.length; a++)
            o[a] && t.push(o[a]);
          return t;
        }(Object.keys(s).map(function(o) {
          var t, a, f = o;
          if (n && (f = n + "[" + f + "]"), typeof s[o] == "object" && s[o] !== null)
            t = i(s[o], null, d, f);
          else {
            p && (a = f, f = !isNaN(parseFloat(a)) && isFinite(a) ? p + Number(f) : f);
            var e = s[o];
            e = (e = (e = (e = e === !0 ? "1" : e) === !1 ? "0" : e) === 0 ? "0" : e) || "", t = c(f) + "=" + c(e);
          }
          return t;
        })).join(d).replace(/[!'()*]/g, "") : "";
      };
      u.exports = i;
    }]);
  });
})(O);
var j = O.exports;
const N = /* @__PURE__ */ P(j);
class C {
  /**
   * Notify core that read-only mode supported
   *
   * @returns {boolean}
   */
  static get isReadOnlySupported() {
    return !0;
  }
  /**
   * Get Tool toolbox settings
   * icon - Tool icon's SVG
   * title - title to show in toolbox
   *
   * @returns {{icon: string, title: string}}
   */
  static get toolbox() {
    return {
      title: "Weblink",
      icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 641 640"><path fill="black" fill-rule="nonzero" d="M161.356 300.658c16.535-17.067 39.341-26.17 63.288-26.17 23.946 0 46.752 9.103 63.857 26.17l6.842 6.258 12.543-12.516-6.841-6.258c-17.105-17.066-26.228-39.822-26.228-64.284 0-23.894 9.123-46.08 26.228-63.147l70.129-70.542C387.708 73.67 410.514 64 434.46 64c24.517 0 46.753 9.102 63.857 26.169l52.455 52.907C567.877 160.142 577 182.329 577 206.79c0 23.893-9.123 46.649-26.227 63.716l-70.13 69.973c-17.674 16.498-39.91 26.169-63.857 26.169-23.946 0-46.182-9.102-63.857-26.169l-5.702-6.827-13.113 12.516 6.271 6.827c16.535 16.497 26.227 39.822 26.227 63.715s-9.692 46.649-26.227 63.147l-68.989 69.973C253.722 566.33 231.486 576 207.54 576c-23.947 0-46.183-9.102-63.857-26.169l-52.455-52.338C74.123 479.858 65 457.671 65 433.21c0-23.893 9.123-46.08 26.227-63.147l70.13-69.404Zm232.054 0c12.543 12.515 35.35 12.515 48.463 0l68.989-69.974c6.842-6.826 10.263-14.79 10.263-23.893 0-9.102-3.421-17.635-10.263-23.893l-53.025-52.907c-5.701-6.258-14.824-9.671-23.946-9.671-9.123 0-17.675 3.413-23.947 9.671l-70.129 69.973c-6.272 6.827-9.692 14.792-9.692 23.894 0 9.102 3.42 17.635 9.692 24.462l6.842 6.258 32.499-32.427c10.263-10.809 28.508-10.809 39.91 0 10.834 10.809 10.834 28.445 0 39.822L386.569 294.4l6.842 6.258Zm-272.535 132.55c0 9.672 3.421 18.205 9.693 24.463l52.454 52.907c12.544 12.515 34.78 12.515 47.893 0l70.13-70.542c6.271-6.258 10.262-14.792 10.262-23.894 0-9.102-3.99-17.635-10.262-23.893l-6.272-6.827s-31.359 31.29-33.07 32.427c-10.832 10.809-28.507 10.809-39.34 0-11.403-10.809-11.403-28.445 0-39.822.57-1.707 32.499-32.427 32.499-32.427l-6.842-6.258c-5.702-6.826-14.824-10.24-23.946-10.24-9.123 0-17.675 3.982-23.947 10.24l-70.13 69.405c-5.7 7.395-9.122 15.36-9.122 24.462Z"/></svg>'
    };
  }
  /**
   * Allow to press Enter inside the LinkTool input
   *
   * @returns {boolean}
   * @public
   */
  static get enableLineBreaks() {
    return !0;
  }
  /**
   *
   * @returns {{EDIT: number, VIEW: number}}
   * @class
   */
  static get STATE() {
    return {
      EDIT: 0,
      VIEW: 1
    };
  }
  /**
   * @param {object} options - Tool constructor options fot from Editor.js
   * @param {LinkToolData} options.data - previously saved data
   * @param {LinkToolConfig} options.config - user config for Tool
   * @param {object} options.api - Editor.js API
   * @param {boolean} options.readOnly - read-only mode flag
   */
  constructor({ data: g, config: u, api: v, readOnly: c }) {
    this.api = v, this.readOnly = c, this.config = {
      endpoint: u.endpoint || "",
      headers: u.headers || {}
    }, this.nodes = {
      wrapper: null,
      container: null,
      progress: null,
      button: null,
      input: null,
      editControls: null,
      inputHolder: null,
      openInNewTabHolder: null,
      openInNewTabLabel: null,
      openInNewTabInput: null,
      linkContent: null,
      linkDetails: null,
      linkImage: null,
      linkTitle: null,
      linkDescription: null,
      linkText: null,
      state: C.STATE.EDIT
    }, this._data = {
      link: "",
      meta: {},
      openInNewTab: !1
    }, this.data = g, this.linkContentClickEventListener = (i) => {
      i.preventDefault(), this.changeState(C.STATE.EDIT);
    };
  }
  /**
   * Renders Block content
   *
   * @public
   *
   * @returns {HTMLDivElement}
   */
  render() {
    return this.nodes.wrapper = this.make("div", this.CSS.baseClass), this.nodes.container = this.make("div", this.CSS.container), this.nodes.editControls = this.make("div", this.CSS.editControls), this.nodes.inputHolder = this.makeInputHolder(), this.nodes.openInNewTabHolder = this.makeOpenInNewTabHolder(), this.nodes.editControls.appendChild(this.nodes.inputHolder), this.nodes.editControls.appendChild(this.nodes.openInNewTabHolder), this.nodes.linkContent = this.prepareLinkPreview(), Object.keys(this.data.meta).length ? (this.nodes.container.appendChild(this.nodes.linkContent), this.showLinkPreview(this.data.meta)) : this.showInputHolder(), this.nodes.wrapper.appendChild(this.nodes.container), this.nodes.wrapper;
  }
  /**
   * Create Block's settings block
   *
   * @returns {Array}
   */
  renderSettings() {
    return [{
      icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 641 640"><path fill="black" fill-rule="nonzero" d="M161.356 300.658c16.535-17.067 39.341-26.17 63.288-26.17 23.946 0 46.752 9.103 63.857 26.17l6.842 6.258 12.543-12.516-6.841-6.258c-17.105-17.066-26.228-39.822-26.228-64.284 0-23.894 9.123-46.08 26.228-63.147l70.129-70.542C387.708 73.67 410.514 64 434.46 64c24.517 0 46.753 9.102 63.857 26.169l52.455 52.907C567.877 160.142 577 182.329 577 206.79c0 23.893-9.123 46.649-26.227 63.716l-70.13 69.973c-17.674 16.498-39.91 26.169-63.857 26.169-23.946 0-46.182-9.102-63.857-26.169l-5.702-6.827-13.113 12.516 6.271 6.827c16.535 16.497 26.227 39.822 26.227 63.715s-9.692 46.649-26.227 63.147l-68.989 69.973C253.722 566.33 231.486 576 207.54 576c-23.947 0-46.183-9.102-63.857-26.169l-52.455-52.338C74.123 479.858 65 457.671 65 433.21c0-23.893 9.123-46.08 26.227-63.147l70.13-69.404Zm232.054 0c12.543 12.515 35.35 12.515 48.463 0l68.989-69.974c6.842-6.826 10.263-14.79 10.263-23.893 0-9.102-3.421-17.635-10.263-23.893l-53.025-52.907c-5.701-6.258-14.824-9.671-23.946-9.671-9.123 0-17.675 3.413-23.947 9.671l-70.129 69.973c-6.272 6.827-9.692 14.792-9.692 23.894 0 9.102 3.42 17.635 9.692 24.462l6.842 6.258 32.499-32.427c10.263-10.809 28.508-10.809 39.91 0 10.834 10.809 10.834 28.445 0 39.822L386.569 294.4l6.842 6.258Zm-272.535 132.55c0 9.672 3.421 18.205 9.693 24.463l52.454 52.907c12.544 12.515 34.78 12.515 47.893 0l70.13-70.542c6.271-6.258 10.262-14.792 10.262-23.894 0-9.102-3.99-17.635-10.262-23.893l-6.272-6.827s-31.359 31.29-33.07 32.427c-10.832 10.809-28.507 10.809-39.34 0-11.403-10.809-11.403-28.445 0-39.822.57-1.707 32.499-32.427 32.499-32.427l-6.842-6.258c-5.702-6.826-14.824-10.24-23.946-10.24-9.123 0-17.675 3.982-23.947 10.24l-70.13 69.405c-5.7 7.395-9.122 15.36-9.122 24.462Z"/></svg>',
      name: "edit-url",
      label: "Edit URL",
      toggle: "edit",
      isActive: this.nodes.state === C.STATE.EDIT,
      onActivate: () => {
        this.changeState(this.nodes.state === 0 ? 1 : 0);
      }
    }];
  }
  /**
   * Update state
   *
   * @param {number} state - state
   */
  changeState(g) {
    switch (g) {
      case C.STATE.EDIT:
        this.hideLinkPreview(), this.showInputHolder();
        break;
      case C.STATE.VIEW:
        this.startFetching();
        break;
    }
  }
  /**
   * Return Block data
   *
   * @public
   *
   * @returns {LinkToolData}
   */
  save() {
    return this.data;
  }
  /**
   * Validate Block data
   * - check if given link is an empty string or not.
   *
   * @public
   *
   * @returns {boolean} false if saved data is incorrect, otherwise true
   */
  validate() {
    return this.data.link.trim() !== "";
  }
  /**
   * Stores all Tool's data
   *
   * @param {LinkToolData} data - data to store
   */
  set data(g) {
    this._data = Object.assign({}, {
      link: g.link || this._data.link,
      meta: g.meta || this._data.meta,
      openInNewTab: g.openInNewTab === void 0 ? this._data.openInNewTab : !!g.openInNewTab
    });
  }
  /**
   * Return Tool data
   *
   * @returns {LinkToolData}
   */
  get data() {
    return this._data;
  }
  /**
   * @returns {object} - Link Tool styles
   */
  get CSS() {
    return {
      baseClass: this.api.styles.block,
      input: this.api.styles.input,
      /**
       * Tool's classes
       */
      container: "link-tool",
      containerLoading: "link-tool--loading",
      containerLoaded: "link-tool--loaded",
      containerEdit: "link-tool--edit",
      containerView: "link-tool--view",
      containerError: "link-tool--error",
      inputEl: "link-tool__input",
      editControls: "link-tool__editControls",
      inputHolder: "link-tool__input-holder",
      inputError: "link-tool__input-holder--error",
      linkContent: "link-tool__content",
      linkContentRendered: "link-tool__content--rendered",
      linkDetails: "link-tool__details",
      linkImage: "link-tool__image",
      linkTitle: "link-tool__title",
      linkDescription: "link-tool__description",
      linkText: "link-tool__anchor",
      button: "link-tool__button",
      openInNewTabHolder: "link-tool__openInNewTabHolder",
      openInNewTabLabel: "link-tool__openInNewTabLabel",
      openInNewTabInput: "link-tool__openInNewTabInput",
      progress: "link-tool__progress",
      progressLoading: "link-tool__progress--loading",
      progressLoaded: "link-tool__progress--loaded"
    };
  }
  /**
   * Prepare input holder
   *
   * @returns {HTMLElement}
   */
  makeInputHolder() {
    const g = this.make("div", this.CSS.inputHolder);
    return this.nodes.progress = this.make("label", this.CSS.progress), this.nodes.input = this.make("div", [this.CSS.input, this.CSS.inputEl], {
      contentEditable: !this.readOnly
    }), this.nodes.button = this.make("button", this.CSS.button), this.nodes.button.innerHTML = this.api.i18n.t("Add weblink"), this.nodes.input.dataset.placeholder = this.api.i18n.t("Paste or type URL and press enter to add it"), this.readOnly || (this.nodes.button.addEventListener("click", (u) => {
      this.startFetching(u);
    }), this.nodes.input.addEventListener("paste", (u) => {
      this.startFetching(u);
    }), this.nodes.input.addEventListener("keydown", (u) => {
      const [v, c] = [13, 65], i = u.ctrlKey || u.metaKey;
      switch (u.keyCode) {
        case v:
          u.preventDefault(), u.stopPropagation(), this.startFetching(u);
          break;
        case c:
          i && this.selectLinkUrl(u);
          break;
      }
    })), g.appendChild(this.nodes.progress), g.appendChild(this.nodes.input), g.appendChild(this.nodes.button), g;
  }
  /**
   * Prepare open-in-new-tab holder
   *
   * @returns {HTMLElement}
   */
  makeOpenInNewTabHolder() {
    return this.nodes.openInNewTabHolder = this.make("div", this.CSS.openInNewTabHolder), this.nodes.openInNewTabLabel = this.make("label", this.CSS.openInNewTabLabel), this.nodes.openInNewTabInput = this.make("input", this.CSS.openInNewTabInput, {
      type: "checkbox",
      checked: this.data.openInNewTab,
      disabled: this.readOnly
    }), this.nodes.openInNewTabLabel.appendChild(this.nodes.openInNewTabInput), this.nodes.openInNewTabLabel.appendChild(document.createTextNode(this.api.i18n.t("Open link in a new tab"))), this.nodes.openInNewTabHolder.appendChild(this.nodes.openInNewTabLabel), this.readOnly || this.nodes.openInNewTabInput.addEventListener("change", () => {
      this.data = {
        openInNewTab: this.nodes.openInNewTabInput.checked
      };
    }), this.nodes.openInNewTabHolder;
  }
  /**
   * Activates link data fetching by url
   *
   * @param {PasteEvent|KeyboardEvent} event - fetching could be fired by a pase or keydown events
   */
  startFetching(g = {}) {
    let u = this.nodes.input.textContent;
    g.type === "paste" && (u = (g.clipboardData || window.clipboardData).getData("text")), this.removeErrorStyle(), this.fetchLinkData(u);
  }
  /**
   * If previous link data fetching failed, remove error styles
   */
  removeErrorStyle() {
    this.nodes.container.classList.remove(this.CSS.containerError), this.nodes.inputHolder.classList.remove(this.CSS.inputError), this.nodes.inputHolder.insertBefore(this.nodes.progress, this.nodes.input);
  }
  /**
   * Select LinkTool input content by CMD+A
   *
   * @param {KeyboardEvent} event - keydown
   */
  selectLinkUrl(g) {
    g.preventDefault(), g.stopPropagation();
    const u = window.getSelection(), v = new Range(), s = u.anchorNode.parentNode.closest(`.${this.CSS.inputHolder}`).querySelector(`.${this.CSS.inputEl}`);
    v.selectNodeContents(s), u.removeAllRanges(), u.addRange(v);
  }
  /**
   * Prepare link preview holder
   *
   * @returns {HTMLElement}
   */
  prepareLinkPreview() {
    const g = this.make("a", this.CSS.linkContent, {});
    return this.nodes.linkDetails = this.make("div", this.CSS.linkDetails), this.nodes.linkTitle = this.make("div", this.CSS.linkTitle), this.nodes.linkDescription = this.make("p", this.CSS.linkDescription), this.nodes.linkText = this.make("span", this.CSS.linkText), this.nodes.linkImage = this.make("div", this.CSS.linkImage), g;
  }
  /**
   * Compose link preview from fetched data
   *
   * @param {metaData} meta - link meta data
   */
  showLinkPreview({ image: g, title: u, description: v }) {
    this.nodes.state = C.STATE.VIEW, this.nodes.container.appendChild(this.nodes.linkContent), this.nodes.container.classList.remove(this.CSS.containerEdit), this.nodes.container.classList.add(this.CSS.containerView), this.nodes.linkContent.appendChild(this.nodes.linkDetails), u && (this.nodes.linkTitle.textContent = u, this.nodes.linkDetails.appendChild(this.nodes.linkTitle)), v && (this.nodes.linkDescription.textContent = v, this.nodes.linkDetails.appendChild(this.nodes.linkDescription)), this.nodes.linkContent.classList.add(this.CSS.linkContentRendered), this.nodes.linkContent.setAttribute("href", this.data.link), this.data.openInNewTab ? (this.nodes.linkContent.setAttribute("target", "_blank"), this.nodes.linkContent.setAttribute("rel", "nofollow noindex noreferrer")) : (this.nodes.linkContent.removeAttribute("target"), this.nodes.linkContent.removeAttribute("rel")), this.nodes.linkContent.addEventListener("click", this.linkContentClickEventListener), this.nodes.linkDetails.appendChild(this.nodes.linkText);
    try {
      this.nodes.linkText.textContent = new URL(this.data.link).hostname;
    } catch {
      this.nodes.linkText.textContent = this.data.link;
    }
    g && g.url && (this.nodes.linkImage.style.backgroundImage = "url(" + g.url + ")", this.nodes.linkContent.appendChild(this.nodes.linkImage));
  }
  /**
   * Remove link preview from fetched data
   */
  hideLinkPreview() {
    this.nodes.linkContent.removeEventListener("click", this.linkContentClickEventListener), this.nodes.container.removeChild(this.nodes.linkContent);
  }
  /**
   * Compose input holder
   */
  showInputHolder() {
    this.nodes.state = C.STATE.EDIT, this.nodes.container.appendChild(this.nodes.editControls), this.nodes.container.classList.remove(this.CSS.containerLoaded), this.nodes.container.classList.remove(this.CSS.containerView), this.nodes.container.classList.add(this.CSS.containerEdit), this.nodes.progress.classList.remove(this.CSS.progressLoaded), this.nodes.input.textContent = this.data.link, this.nodes.openInNewTabInput.checked = this.data.openInNewTab, this.autofocusLinkInput();
  }
  /**
   * Remove input holder
   */
  hideInputHolder() {
    this.nodes.container.removeChild(this.nodes.editControls);
  }
  /**
   * Autofocus Link Input
   */
  autofocusLinkInput() {
    const g = document.createRange(), u = window.getSelection();
    g.selectNodeContents(this.nodes.input), g.collapse(!1), u.removeAllRanges(), u.addRange(g), this.api.toolbar.close(), this.nodes.input.focus();
  }
  /**
   * Show loading progress bar
   */
  showProgress() {
    this.nodes.container.classList.add(this.CSS.containerLoading), this.nodes.progress.classList.add(this.CSS.progressLoading);
  }
  /**
   * Hide loading progress bar
   *
   * @returns {Promise<void>}
   */
  hideProgress() {
    return new Promise((g) => {
      this.nodes.container.classList.remove(this.CSS.containerLoading), this.nodes.progress.classList.remove(this.CSS.progressLoading), this.nodes.container.classList.add(this.CSS.containerLoaded), this.nodes.progress.classList.add(this.CSS.progressLoaded), setTimeout(g, 500);
    });
  }
  /**
   * If data fetching failed, set input error style
   */
  applyErrorStyle() {
    this.nodes.container.classList.add(this.CSS.containerError), this.nodes.container.classList.remove(this.CSS.containerLoading), this.nodes.inputHolder.classList.add(this.CSS.inputError), this.nodes.progress.remove();
  }
  /**
   * Sends to backend pasted url and receives link data
   *
   * @param {string} url - link source url
   */
  async fetchLinkData(g) {
    this.showProgress(), this.data = { link: g };
    try {
      const { body: u } = await N.get({
        url: this.config.endpoint,
        headers: this.config.headers,
        data: {
          url: g
        }
      });
      this.onFetch(u);
    } catch {
      this.fetchingFailed(this.api.i18n.t("Couldn't fetch the link data"));
    }
  }
  /**
   * Link data fetching callback
   *
   * @param {UploadResponseFormat} response - backend response
   */
  onFetch(g) {
    if (!g || !g.success) {
      this.fetchingFailed(this.api.i18n.t("Couldn't get this link data, try the other one"));
      return;
    }
    const u = g.meta, v = g.link || this.data.link;
    if (this.data = {
      meta: u,
      link: v
    }, !u) {
      this.fetchingFailed(this.api.i18n.t("Wrong response format from the server"));
      return;
    }
    this.hideProgress().then(() => {
      this.hideInputHolder(), this.showLinkPreview(u);
    });
  }
  /**
   * Handle link fetching errors
   *
   * @private
   *
   * @param {string} errorMessage - message to explain user what he should do
   */
  fetchingFailed(g) {
    this.api.notifier.show({
      message: g,
      style: "error"
    }), this.applyErrorStyle();
  }
  /**
   * Helper method for elements creation
   *
   * @param {string} tagName - name of creating element
   * @param {string|string[]} [classNames] - list of CSS classes to add
   * @param {object} [attributes] - object with attributes to add
   * @returns {HTMLElement}
   */
  make(g, u = null, v = {}) {
    const c = document.createElement(g);
    Array.isArray(u) ? c.classList.add(...u) : u && c.classList.add(u);
    for (const i in v)
      c[i] = v[i];
    return c;
  }
}
export {
  C as default
};
