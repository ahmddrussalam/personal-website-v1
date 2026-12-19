/**
 * Runs before the first paint so the page never flashes the wrong theme.
 * Order: saved choice in localStorage, otherwise dark (the default look).
 */
const script = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t="dark";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
