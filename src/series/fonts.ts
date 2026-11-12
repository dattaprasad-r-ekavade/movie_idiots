// Load the self-hosted Mukta faces once per page; rendering waits until they are ready.
import {continueRender, delayRender, staticFile} from 'remotion';

if (typeof document !== 'undefined' && !document.getElementById('series-fonts')) {
  const handle = delayRender('Loading series fonts');
  const link = document.createElement('link');
  link.id = 'series-fonts';
  link.rel = 'stylesheet';
  link.href = staticFile('fonts/fonts.css');
  link.onload = () =>
    Promise.all(['500 40px Mukta', '800 40px Mukta', 'italic 500 40px Mukta'].map((face) => document.fonts.load(face, 'Aa')))
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));
  link.onerror = () => continueRender(handle);
  document.head.appendChild(link);
}
