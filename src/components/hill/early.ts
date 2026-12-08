/* Inline before paint, on the landing and /download: mark that scripts run (screens may fade in),
 * whether this is a phone (the download has nothing to install there), and whether the phone has a
 * share sheet ("Send me the link" rather than "Copy the link"). Set this early so no label flashes
 * after hydration. */
export const EARLY = `(function(){var d=document.documentElement,n=navigator;d.classList.add('hill-js');var u=n.userAgent||'',p=n.platform||'';if(/iPhone|iPad|iPod|Android/i.test(u)||(/Mac/i.test(p)&&n.maxTouchPoints>1)||(matchMedia('(pointer:coarse)').matches&&innerWidth<820))d.classList.add('hill-phone');if(n.share)d.classList.add('hill-share')})()`;
