import type { IonicConfig } from '@ionic/core';
import { iosPopoverEnterAnimation, iosPopoverLeaveAnimation } from '@rdlabo/ionic-theme-utils';
import { iosTransitionAnimation } from './transition/ios.transition';

/** Spread these options into the application's existing Ionic initializer. */
export const ios26ThemeConfig: IonicConfig = {
  mode: 'ios',
  navAnimation: iosTransitionAnimation,
  popoverEnter: iosPopoverEnterAnimation,
  popoverLeave: iosPopoverLeaveAnimation,
};
