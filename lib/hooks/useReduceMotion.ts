import { useEffect, useState } from "react";
import { AccessibilityInfo } from "react-native";

/** True while the person has asked the system to reduce motion; animations then stand still. */
export const useReduceMotion = (): boolean => {
  const [isReduced, setIsReduced] = useState(false);
  useEffect(() => {
    let isMounted = true;
    void AccessibilityInfo.isReduceMotionEnabled().then((value) => {
      if (isMounted) setIsReduced(value);
    });
    const subscription = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      setIsReduced
    );
    return () => {
      isMounted = false;
      subscription.remove();
    };
  }, []);
  return isReduced;
};
