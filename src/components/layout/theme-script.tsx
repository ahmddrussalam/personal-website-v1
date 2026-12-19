/**
 * Runs before the first paint so the page never flashes the wrong theme.
 * Order: saved choice in localStorage, otherwise dark (the default look).
 * Also flags the short intro for the first visit of a browser session.
 */
const script = `(function(){var d=document.documentElement;try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t="dark";d.setAttribute("data-theme",t)}catch(e){}try{if(!sessionStorage.getItem("intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.setAttribute("data-intro","");sessionStorage.setItem("intro","1")}}catch(e){}})()`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
