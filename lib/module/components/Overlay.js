import * as React from 'react';
import { Animated, Easing, StyleSheet } from 'react-native';
const DEFAULT_ANIMATE_TIME = 300;
const styles = StyleSheet.create({
  emptyOverlay: {
    backgroundColor: 'transparent',
    height: 0,
    position: 'absolute',
    width: 0
  },
  fullOverlay: {
    backgroundColor: 'transparent',
    bottom: 0,
    left: 0,
    position: 'absolute',
    right: 0,
    top: 0
  }
});
const Overlay = ({
  visible,
  children
}) => {
  const [fadeAnim] = React.useState(() => new Animated.Value(0));
  const [overlayStyle, setOverlayStyle] = React.useState(styles.emptyOverlay);
  React.useEffect(() => {
    if (visible) {
      setOverlayStyle(styles.fullOverlay);
    }
    let active = true;
    const animation = Animated.timing(fadeAnim, {
      toValue: visible ? 1 : 0,
      duration: DEFAULT_ANIMATE_TIME,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true
    });
    animation.start(({
      finished
    }) => {
      if (active && finished && !visible) setOverlayStyle(styles.emptyOverlay);
    });
    return () => {
      active = false;
      animation.stop();
    };
  }, [visible, fadeAnim]);
  return /*#__PURE__*/React.createElement(Animated.View, {
    style: [overlayStyle, {
      opacity: fadeAnim
    }],
    pointerEvents: visible ? 'auto' : 'none',
    accessibilityElementsHidden: !visible,
    importantForAccessibility: visible ? 'auto' : 'no-hide-descendants',
    accessibilityViewIsModal: visible
  }, children);
};
export default Overlay;
//# sourceMappingURL=Overlay.js.map