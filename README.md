# DeLongezzi demo

Try it: **https://centurius222.github.io/**

This is the real web page of the DeLongezzi espresso machine firmware (v2.3.5), running with a
made-up machine inside your browser. The heater warms up, a shot follows the selected profile and
lands in Shot History, and the 66 custom themes work with their brew-button videos and 8 effects.

What to try:
- Hold the top-left corner to switch themes.
- Manual mode: start and stop, and a pressure slider you can move mid-shot.
- Run a profile shot, then open it in Shot History.
- Settings › Diagnostics: the sensors and the error code in words.

Nothing is saved and nothing is sent anywhere. A reload starts over.

- Firmware, release file, WEB FLASHER and source: https://github.com/centurius222/DeLongezzi#readme
- This site is built from that repo's `web/` folder with `vite build --config vite.demo.config.js`;
  the made-up machine is in `web/src/demo/`.

Based on GaggiMate by Caffinnova S.r.l. License: CC BY-NC-SA 4.0 (see LICENSE).
