"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var React = _interopRequireWildcard(require("react"));
var _reactNative = require("react-native");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const DEFAULT_OFFSET = 300;
const DEFAULT_ANIMATE_TIME = 300;
const Sheet = ({
  visible,
  children
}) => {
  const [offset] = React.useState(() => new _reactNative.Animated.Value(DEFAULT_OFFSET));
  const [reduceMotion, setReduceMotion] = React.useState(true);
  React.useEffect(() => {
    let initialQueryPending = true;
    const subscription = _reactNative.AccessibilityInfo.addEventListener('reduceMotionChanged', enabled => {
      initialQueryPending = false;
      setReduceMotion(enabled);
    });
    _reactNative.AccessibilityInfo.isReduceMotionEnabled().then(enabled => {
      if (initialQueryPending) setReduceMotion(enabled);
      return null;
    }).catch(() => {
      // Keep motion disabled if the platform preference cannot be read.
    });
    return () => {
      initialQueryPending = false;
      subscription.remove();
    };
  }, []);
  React.useEffect(() => {
    const animation = _reactNative.Animated.timing(offset, {
      toValue: visible ? 0 : DEFAULT_OFFSET,
      duration: reduceMotion ? 0 : DEFAULT_ANIMATE_TIME,
      easing: _reactNative.Easing.out(_reactNative.Easing.cubic),
      useNativeDriver: true
    });
    animation.start();
    return () => animation.stop();
  }, [visible, offset, reduceMotion]);
  return /*#__PURE__*/React.createElement(_reactNative.Animated.View, {
    style: {
      transform: [{
        translateY: offset
      }]
    },
    pointerEvents: visible ? 'auto' : 'none',
    accessibilityElementsHidden: !visible,
    importantForAccessibility: visible ? 'auto' : 'no-hide-descendants'
  }, children);
};
var _default = exports.default = Sheet;
//# sourceMappingURL=Sheet.js.map